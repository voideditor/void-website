// The site's dark frame (from design option B): a fixed header, static film grain and the footer, on a
// near-black page. Used by the homepage, changelog, download page and 404. The dev-only blog and the old
// /email waitlist still use the original light header and footer (see components/SiteChrome.tsx).

import Link from 'next/link'
import { FaDiscord, FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { instrument } from '@/components/design/fonts'
import { links } from '@/components/design/content'
import { NOISE_LIGHT, VoidCube } from '@/components/design/shared'
import { TrackedLink } from '@/components/design/TrackedLink'

export function SiteNav() {
    return (
        <header className='fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050506]/60 backdrop-blur-xl'>
            <div className='mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6'>
                <Link href='/' className='flex items-center gap-2.5'>
                    <VoidCube size={24} priority />
                    <span className='text-[20px] font-semibold tracking-[-0.03em] text-white'>Void</span>
                </Link>
                <nav className='hidden items-center gap-7 text-[14px] text-white/55 md:flex'>
                    <a href={links.github} className='transition hover:text-white'>GitHub</a>
                </nav>
                <div className='ml-auto flex items-center gap-5'>
                    <a href={links.discord} className='hidden text-[14px] text-white/55 transition hover:text-white sm:block'>Discord</a>
                    <TrackedLink event='ButtonGetAccess' posthogLabel='nav' href={links.download}
                        className='inline-flex h-9 items-center rounded-full bg-white px-4 text-[14px] font-medium text-black transition hover:bg-white/90'>Download</TrackedLink>
                </div>
            </div>
        </header>
    )
}

export function SiteFooter() {
    const col = (title: string, items: { label: string; href: string }[]) => (
        <div>
            <div className='text-[13px] font-medium text-white'>{title}</div>
            <ul className='mt-3 space-y-2 text-[14px] text-white/45'>
                {items.map((i) => <li key={i.label}><a href={i.href} className='transition hover:text-white'>{i.label}</a></li>)}
            </ul>
        </div>
    )
    return (
        <footer className={`${instrument.variable} border-t border-white/[0.06] font-instrument`}>
            <div className='mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-[1fr_auto_auto_auto] md:gap-20'>
                <div>
                    <Link href='/' className='flex items-center gap-2.5'>
                        <VoidCube size={22} />
                        <span className='text-[19px] font-semibold tracking-[-0.03em] text-white'>Void</span>
                    </Link>
                    <p className='mt-4 text-[13px] text-white/35'>&copy; {new Date().getFullYear()} Glass Devtools, Inc.</p>
                    <div className='mt-5 flex items-center gap-4 text-white/35'>
                        <a href={links.github} aria-label='GitHub'><FaGithub className='size-4 transition hover:text-white' /></a>
                        <a href={links.discord} aria-label='Discord'><FaDiscord className='size-4 transition hover:text-white' /></a>
                        <a href={links.x} aria-label='X'><FaXTwitter className='size-4 transition hover:text-white' /></a>
                    </div>
                </div>
                {col('Product', [{ label: 'Download', href: links.download }, { label: 'Changelog', href: links.changelog }])}
                {col('Community', [{ label: 'GitHub', href: links.github }, { label: 'Discord', href: links.discord }, { label: 'X', href: links.x }])}
                {col('Contact', [{ label: links.emailAddress, href: links.email }])}
            </div>
        </footer>
    )
}

export function DarkShell({ children }: { children: React.ReactNode }) {
    return (
        <div className='relative min-h-screen bg-[#050506] text-white antialiased [color-scheme:dark]'>
            {/* film grain; static, like the logo */}
            <div aria-hidden className='pointer-events-none fixed inset-0 opacity-[0.05]' style={{ backgroundImage: NOISE_LIGHT }} />
            <SiteNav />
            {children}
            <SiteFooter />
        </div>
    )
}
