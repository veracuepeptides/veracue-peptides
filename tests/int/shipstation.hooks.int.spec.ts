// @vitest-environment node
//
// Order hook -> ShipStation wiring (no network, no database). Here the paid hand-off lives at the end of finalizeOrder (which only
// runs when an order is actually paid); afterOrderChange adds two things: the "Send to ShipStation again" tickbox and pulling a
// refunded / cancelled order back out of ShipStation. These tests pin both.
import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest'

const h = vi.hoisted(() => ({ push: vi.fn(), cancel: vi.fn(), finalize: vi.fn() }))
vi.mock('@/lib/shipstation/sync', () => ({ pushOrderToShipStation: h.push, cancelInShipStation: h.cancel }))
vi.mock('@/lib/orders/finalizeOrder', () => ({ finalizeOrder: h.finalize }))
vi.mock('@/lib/google/sheets', () => ({ appendOrderToSheet: vi.fn(async () => undefined) }))
vi.mock('@/lib/orders/reserve', () => ({ releaseStock: vi.fn(async () => undefined), releaseCouponUsage: vi.fn(async () => undefined), releasePoints: vi.fn(async () => undefined) }))
vi.mock('@/lib/emails/sendTrackedEmail', () => ({ sendTrackedEmail: vi.fn(async () => undefined) }))
vi.mock('@/lib/emails/generateOrderEmail', () => ({ generateOrderInvoiceHtml: vi.fn(async () => '<p>invoice</p>') }))

import { afterOrderChange } from '@/hooks/orders'

const settle = () => new Promise((r) => setTimeout(r, 40)) // the hand-off is deliberately not awaited by the hook

function makeReq(context: Record<string, any> = {}) {
  const logs: any[] = []
  return {
    logs,
    req: {
      context,
      payload: {
        find: async () => ({ docs: [] }),
        update: async () => ({}),
        findByID: async () => null,
        sendEmail: async () => ({}),
        logger: { info() {}, warn() {}, error: (...a: any[]) => logs.push(a) },
      },
    } as any,
  }
}
const run = (args: { doc: any; previousDoc?: any; operation?: string; context?: Record<string, any> }) => {
  const { req, logs } = makeReq(args.context)
  return afterOrderChange({ doc: args.doc, previousDoc: args.previousDoc, operation: (args.operation || 'update') as any, req } as any).then(async (r: any) => { await settle(); return { r, req, logs } })
}

beforeAll(async () => { await import('@/lib/shipstation/sync') }) // do the slow first dynamic import up front so timing never decides a test
beforeEach(() => {
  h.push.mockReset().mockResolvedValue({ outcome: 'synced' })
  h.cancel.mockReset().mockResolvedValue('cancelled')
  h.finalize.mockReset().mockResolvedValue(true)
})

describe('afterOrderChange: "Send to ShipStation again" tickbox', () => {
  it('sends a paid order right away', async () => {
    const { req } = await run({ previousDoc: { paymentStatus: 'captured', status: 'paid' }, doc: { id: 5, paymentStatus: 'captured', status: 'paid', isFinalized: true }, context: { retryShipStation: true } })
    expect(h.push).toHaveBeenCalledTimes(1)
    expect(h.push).toHaveBeenCalledWith(req.payload, 5)
  })

  it('never sends an unpaid order', async () => {
    await run({ previousDoc: { paymentStatus: 'unpaid', status: 'pending' }, doc: { id: 5, paymentStatus: 'unpaid', status: 'pending' }, context: { retryShipStation: true } })
    expect(h.push).not.toHaveBeenCalled()
  })

  it('an ordinary edit of a paid order does not hand it over again (the paid hand-off lives in finalizeOrder)', async () => {
    await run({ previousDoc: { paymentStatus: 'captured', status: 'paid' }, doc: { id: 5, paymentStatus: 'captured', status: 'paid', isFinalized: true } })
    expect(h.push).not.toHaveBeenCalled()
  })

  it('a failing retry never breaks the save; it is logged', async () => {
    h.push.mockRejectedValue(new Error('down'))
    const { logs } = await run({ previousDoc: { paymentStatus: 'captured' }, doc: { id: 5, paymentStatus: 'captured', status: 'paid' }, context: { retryShipStation: true } })
    expect(logs.some((l: any[]) => String(l[1]).includes('ShipStation retry failed for order 5'))).toBe(true)
  })
})

describe('afterOrderChange: pull a refunded / cancelled order back out of ShipStation', () => {
  const sent = { shipstationOrderId: '555', shipstationSyncStatus: 'synced', guestEmail: 'zz@example.invalid', items: [] }

  it.each(['refunded', 'cancelled'])('an order that is %s while still waiting in ShipStation is cancelled there (joining the save transaction)', async (status) => {
    const { req } = await run({ previousDoc: { status: 'paid', paymentStatus: 'captured' }, doc: { id: 5, status, paymentStatus: 'captured', ...sent } })
    expect(h.cancel).toHaveBeenCalledTimes(1)
    expect(h.cancel.mock.calls[0][0]).toBe(req.payload)
    expect(h.cancel.mock.calls[0][1]).toMatchObject({ id: 5, shipstationOrderId: '555' })
    expect(h.cancel.mock.calls[0][2]).toEqual({ req })
  })

  it.each([
    ['never sent to ShipStation', { id: 5, status: 'cancelled', guestEmail: 'zz@example.invalid', items: [] }],
    ['its hand-off had failed', { id: 5, status: 'cancelled', shipstationOrderId: '1', shipstationSyncStatus: 'failed', guestEmail: 'zz@example.invalid', items: [] }],
    ['already cancelled in ShipStation', { id: 5, status: 'cancelled', shipstationOrderId: '1', shipstationSyncStatus: 'cancelled', guestEmail: 'zz@example.invalid', items: [] }],
  ])('does not call ShipStation when the order was %s', async (_l, doc) => {
    await run({ previousDoc: { status: 'paid' }, doc })
    expect(h.cancel).not.toHaveBeenCalled()
  })

  it('an order that was already cancelled before this save does not cancel again', async () => {
    await run({ previousDoc: { status: 'cancelled' }, doc: { id: 5, status: 'cancelled', ...sent } })
    expect(h.cancel).not.toHaveBeenCalled()
  })

  it('a cancel that throws is logged and does not break the save', async () => {
    h.cancel.mockRejectedValue(new Error('boom'))
    const { logs } = await run({ previousDoc: { status: 'paid' }, doc: { id: 5, status: 'refunded', ...sent } })
    expect(logs.some((l: any[]) => String(l[1]).includes('Failed to cancel ShipStation order for order 5'))).toBe(true)
  })
})
