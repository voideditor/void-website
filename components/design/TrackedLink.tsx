'use client'

import posthog from 'posthog-js'

// A link that reports a click to PostHog, using the same event names as app/Buttons.tsx
export function TrackedLink({ event, posthogLabel, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { event: 'ButtonGetAccess' | 'ButtonContribute'; posthogLabel?: string }) {
    return <a {...props} onClick={(e) => { posthog.capture(event, { posthogLabel }); props.onClick?.(e) }} />
}
