import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === 'development' ? 1.0 : 0.1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  enableLogs: true,
})

// Session replay is a large add-on to the client bundle (about 1.3 s of main-thread time on a mid-range
// phone in Lighthouse). Load it from Sentry's CDN only after the page has finished loading AND the visitor
// has interacted, or after a 10 s fallback, so it never competes with the first render or first input.
if (typeof window !== 'undefined') {
  let replayRequested = false
  const addReplay = () => {
    if (replayRequested) return
    replayRequested = true
    Sentry.lazyLoadIntegration('replayIntegration')
      .then((replayIntegration) => Sentry.addIntegration(replayIntegration()))
      .catch(() => {
        // Replay is optional; error and performance reporting keep working without it.
      })
  }
  const schedule = () => {
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    const trigger = () => {
      events.forEach((e) => window.removeEventListener(e, trigger))
      addReplay()
    }
    events.forEach((e) => window.addEventListener(e, trigger, { once: true, passive: true }))
    window.setTimeout(trigger, 10000)
  }
  if (document.readyState === 'complete') schedule()
  else window.addEventListener('load', schedule, { once: true })
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
