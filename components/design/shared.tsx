/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import Link from 'next/link'
import { shots, type ShotId } from './content'
import { githubRepo } from '@/components/links'

export function Shot({ id, className, priority, sizes, style }: { id: ShotId; className?: string; priority?: boolean; sizes?: string; style?: React.CSSProperties }) {
    const s = shots[id]
    return (
        <Image src={s.src} width={s.w} height={s.h} alt={s.alt} className={className} style={style} priority={priority} quality={90}
            sizes={sizes ?? '(min-width: 1280px) 1200px, 100vw'} />
    )
}

// Live GitHub numbers for the linked repo (cached for a day). 0 when the API can't say, for example while the
// repo is private; the homepage then leaves the count off rather than showing a made-up number.
export async function getRepoStats() {
    try {
        const res = await fetch(`https://api.github.com/repos/${githubRepo}`, { next: { revalidate: 86400 } })
        if (!res.ok) throw new Error(String(res.status))
        const d = await res.json()
        return { stars: d.stargazers_count as number, forks: d.forks_count as number }
    } catch {
        return { stars: 0, forks: 0 }
    }
}
export const formatK = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n))

// Static-noise textures, echoing the logo
const noise = (rgb: string, alpha: number, freq = 0.85) =>
    `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 ${alpha} 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
    )}")`
export const NOISE_DARK = noise('0', 0.55)
export const NOISE_LIGHT = noise('1', 0.6)

export const OPTIONS = [
    { slug: 'a', name: 'Clarity', blurb: 'Light and editorial. The closest evolution of today’s site.' },
    { slug: 'b', name: 'Void', blurb: 'Dark and atmospheric. Leans into the static texture of the logo.' },
    { slug: 'c', name: 'Blueprint', blurb: 'A technical datasheet. Numbered sections, specs and figures.' },
] as const

// Review helper shown on the preview pages only
export function OptionSwitcher({ current }: { current: 'a' | 'b' | 'c' }) {
    return (
        <div className='fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1 rounded-full bg-neutral-900/90 p-1 text-[13px] text-white shadow-2xl ring-1 ring-white/10 backdrop-blur font-[system-ui]'>
            <Link href='/design' className='whitespace-nowrap rounded-full px-3 py-1.5 text-white/60 hover:text-white'>All<span className='hidden sm:inline'> options</span></Link>
            {OPTIONS.map((o) => (
                <Link key={o.slug} href={`/design/${o.slug}`}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 ${o.slug === current ? 'bg-white text-neutral-900' : 'text-white/80 hover:text-white'}`}>
                    {o.slug.toUpperCase()}<span className='hidden sm:inline'> · {o.name}</span>
                </Link>
            ))}
        </div>
    )
}

// The logo PNGs are large (800KB+), so always go through next/image
export const VoidCube = ({ size, className, shadow, priority }: { size: number; className?: string; shadow?: boolean; priority?: boolean }) =>
    shadow
        ? <Image src='/void/slice_of_void.png' width={size} height={size} alt='Void logo' className={className} draggable={false} priority={priority} />
        : <Image src='/void/logo_cube_noshadow.png' width={size} height={Math.round(size * 970 / 872)} alt='Void logo' className={className} draggable={false} priority={priority} />
