import Link from 'next/link'
import { notFound } from 'next/navigation'
import { OPTIONS } from '@/components/design/shared'

export const metadata = { title: 'Website options', robots: { index: false, follow: false } }

const DETAILS: Record<string, { type: string; palette: string[]; notes: string[] }> = {
    a: {
        type: 'Inter Tight + Inter',
        palette: ['#fafaf9', '#e5e3df', '#0a0a0b'],
        notes: ['Keeps today’s light look, with real hierarchy and spacing', 'Shots sit on a soft, grainy stage that echoes the logo', 'Alternating feature rows, then a grid of details'],
    },
    b: {
        type: 'Instrument Sans',
        palette: ['#050506', '#111113', '#ffffff'],
        notes: ['Near-black page with a faint static texture', 'The cube floats in the hero; the editor glows below it', 'Bento grid of features; nothing but black, white and grey'],
    },
    c: {
        type: 'IBM Plex Sans + Plex Mono',
        palette: ['#f3f3ee', '#e9e9e3', '#141414', '#2f54eb'],
        notes: ['Reads like a datasheet: numbered sections, spec table', 'Product shots are captioned figures with crop marks', 'Most distinctive; also the most opinionated'],
    },
}

export default function DesignIndex() {
    if (process.env.VERCEL_ENV === 'production') notFound()
    return (
        <main className='min-h-screen bg-[#f4f4f2] px-6 py-14 text-neutral-900 md:px-12' style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            <div className='mx-auto max-w-[1280px]'>
                <h1 className='text-[28px] font-semibold tracking-tight'>Website options</h1>
                <p className='mt-2 max-w-[720px] text-[15px] leading-relaxed text-neutral-600'>
                    Three directions for voideditor.com. They share the same copy and the same new product shots, so the difference is purely design.
                    The shots are rendered from code; see them all at <Link href='/shots' className='underline'>/shots</Link>.
                </p>
                <div className='mt-10 grid gap-8 lg:grid-cols-3'>
                    {OPTIONS.map((o) => {
                        const d = DETAILS[o.slug]
                        return (
                            <Link key={o.slug} href={`/design/${o.slug}`} className='group block overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:shadow-lg'>
                                <div className='relative aspect-[16/10] overflow-hidden border-b border-black/10 bg-neutral-100'>
                                    <iframe src={`/design/${o.slug}?embed=1`} title={o.name} loading='lazy' tabIndex={-1}
                                        className='pointer-events-none absolute left-0 top-0 h-[900px] w-[1440px] origin-top-left scale-[0.2] sm:scale-[0.28] lg:scale-[0.27]' />
                                </div>
                                <div className='p-6'>
                                    <div className='flex items-center justify-between'>
                                        <h2 className='text-[18px] font-semibold'>{o.slug.toUpperCase()} · {o.name}</h2>
                                        <div className='flex'>
                                            {d.palette.map((c) => <span key={c} className='-ml-1 h-5 w-5 rounded-full border border-black/10' style={{ background: c }} />)}
                                        </div>
                                    </div>
                                    <p className='mt-1.5 text-[14px] text-neutral-600'>{o.blurb}</p>
                                    <ul className='mt-4 space-y-1.5 text-[14px] text-neutral-700'>
                                        {d.notes.map((n) => <li key={n} className='flex gap-2'><span className='text-neutral-400'>·</span>{n}</li>)}
                                    </ul>
                                    <p className='mt-4 text-[13px] text-neutral-500'>Type: {d.type}</p>
                                    <span className='mt-5 inline-block text-[14px] font-medium group-hover:underline'>Open option {o.slug.toUpperCase()} →</span>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </main>
    )
}
