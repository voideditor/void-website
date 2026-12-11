'use client'

import GlassProvider from 'glass-js'
import { usePathname } from 'next/navigation'

// Routes that render their own chrome (the design previews and the product-shot studio).
export const isStandaloneRoute = (pathname: string | null) =>
    !!pathname && (pathname.startsWith('/design') || pathname.startsWith('/shots'))

// Old pages that keep the original light header and footer: the blog (its posts are dev-only) and the
// /email waitlist. Every other page (home, changelog, download, 404) renders inside components/site/DarkShell.tsx.
const isLightRoute = (pathname: string | null) =>
    !!pathname && (pathname.startsWith('/blog') || pathname.startsWith('/email'))

const LIGHT_BG = 'linear-gradient(90deg, rgba(228, 229, 231, 0.85) 0%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 75%, rgba(228, 229, 231, 0.85) 100%)'

export function SiteChrome({ header, footer, children }: { header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
    const pathname = usePathname()
    if (isStandaloneRoute(pathname)) return <>{children}</>

    if (isLightRoute(pathname)) return (
        <div className='min-h-screen overflow-hidden rounded-sm text-black [color-scheme:light]' style={{ background: LIGHT_BG }}>
            <GlassProvider>
                {header}
                {children}
                {footer}
            </GlassProvider>
        </div>
    )

    return <GlassProvider>{children}</GlassProvider>
}
