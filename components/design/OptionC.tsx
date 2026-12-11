/* eslint-disable @next/next/no-img-element */
// Option C, "Blueprint": a technical datasheet. Numbered sections, a spec table, figures with captions.

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaDiscord, FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { plexMono, plexSans } from './fonts'
import { core, cta, details, extras, frontierProviders, hero, links, localProviders, openSource, privacy, providerNames, vscode, type Provider, type ShotId } from './content'
import { Shot, VoidCube, formatK } from './shared'

const INK = '#141414'
const BLUE = '#2f54eb'

const Mono = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <span className={`font-plexmono text-[12px] uppercase tracking-[0.08em] ${className}`}>{children}</span>
)
const Primary = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className='inline-flex h-11 items-center gap-2.5 bg-[#141414] px-5 text-[15px] font-medium text-white transition hover:bg-black/80'>{children}</a>
)
const Secondary = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className='inline-flex h-11 items-center gap-2.5 border border-[#141414] px-5 text-[15px] font-medium text-[#141414] transition hover:bg-[#141414] hover:text-white'>{children}</a>
)
const ProviderIcon = ({ p, className = 'h-4 w-4' }: { p: Provider; className?: string }) =>
    p.logo.endsWith('.svg')
        ? <img src={p.logo} alt='' className={`${className} object-contain [filter:brightness(0)]`} />
        : <Image src={p.logo} alt='' width={32} height={32} className={`${className} object-contain [filter:brightness(0)]`} />

// Isometric line drawing of the logo cube, with hidden edges dashed
function WireCube({ className = '' }: { className?: string }) {
    const s = 92, cx = 150, cy = 150
    const P = (x: number, y: number, z: number) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.44 * s - z * 0.98 * s + 0.45 * s] as const
    const L = (a: readonly number[], b: readonly number[], dashed?: boolean, key?: string) => (
        <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={dashed ? 1 : 1.4} strokeDasharray={dashed ? '4 4' : undefined} opacity={dashed ? 0.45 : 1} />
    )
    const v = { o: P(0, 0, 0), x: P(1, 0, 0), y: P(0, 1, 0), xy: P(1, 1, 0), z: P(0, 0, 1), xz: P(1, 0, 1), yz: P(0, 1, 1), xyz: P(1, 1, 1) }
    return (
        <svg viewBox='0 0 300 300' className={className} aria-hidden>
            {L(v.o, v.x, true, 'h1')}{L(v.o, v.y, true, 'h2')}{L(v.o, v.z, true, 'h3')}
            {L(v.z, v.xz)}{L(v.z, v.yz)}{L(v.xz, v.xyz)}{L(v.yz, v.xyz)}
            {L(v.x, v.xz)}{L(v.y, v.yz)}{L(v.xy, v.xyz)}
            {L(v.x, v.xy)}{L(v.y, v.xy)}
            {/* dimension line */}
            <g stroke={BLUE} strokeWidth={1} fill='none'>
                <line x1={v.y[0] - 26} y1={v.y[1]} x2={v.yz[0] - 26} y2={v.yz[1]} />
                <line x1={v.y[0] - 32} y1={v.y[1]} x2={v.y[0] - 20} y2={v.y[1]} />
                <line x1={v.yz[0] - 32} y1={v.yz[1]} x2={v.yz[0] - 20} y2={v.yz[1]} />
            </g>
            <text x={v.y[0] - 34} y={(v.y[1] + v.yz[1]) / 2} fill={BLUE} fontSize='10' textAnchor='end' dominantBaseline='middle' className='font-plexmono'>1u</text>
            <ellipse cx={v.xy[0]} cy={v.xy[1] + 28} rx={70} ry={9} fill='none' stroke={INK} strokeDasharray='2 4' opacity={0.35} />
        </svg>
    )
}

// Product shot inside a frame with crop marks, plus a caption
function Figure({ id, n, caption, className = '', imgClass = 'w-full', sizes }: { id: ShotId; n: number; caption: string; className?: string; imgClass?: string; sizes?: string }) {
    const mark = 'absolute h-3 w-3 border-[#141414]'
    return (
        <figure className={className}>
            <div className='relative bg-[#e9e9e3] p-5 md:p-8'>
                <span className={`${mark} -left-px -top-px border-l border-t`} />
                <span className={`${mark} -right-px -top-px border-r border-t`} />
                <span className={`${mark} -bottom-px -left-px border-b border-l`} />
                <span className={`${mark} -bottom-px -right-px border-b border-r`} />
                <div className='flex justify-center'>
                    <Shot id={id} sizes={sizes ?? '(min-width: 1240px) 700px, 100vw'} className={`h-auto rounded-[8px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] ${imgClass}`} />
                </div>
            </div>
            <figcaption className='mt-3 flex gap-3 text-[13px] leading-[1.5] text-[#55554f]'>
                <Mono className='shrink-0 text-[#141414]'>Fig. {n}</Mono>
                <span>{caption}</span>
            </figcaption>
        </figure>
    )
}

const Section = ({ n, title, id, children }: { n: string; title: string; id?: string; children: React.ReactNode }) => (
    <section id={id} className='grid scroll-mt-14 border-t border-[#d5d5cc] md:grid-cols-[96px_1fr]'>
        <div className='flex items-start gap-3 border-[#d5d5cc] px-6 pt-6 md:block md:border-r md:px-5 md:pt-8'>
            <Mono className='text-[#141414]'>{n}</Mono>
            <Mono className='text-[#8a8a82] md:mt-2 md:block md:[writing-mode:vertical-rl] md:rotate-180'>{title}</Mono>
        </div>
        <div className='px-6 py-10 md:px-12 md:py-14'>{children}</div>
    </section>
)

const Facts = ({ rows }: { rows: [string, string][] }) => (
    <dl className='mt-7 border-t border-[#d5d5cc]'>
        {rows.map(([k, v]) => (
            <div key={k} className='grid grid-cols-[120px_1fr] border-b border-[#d5d5cc] py-2.5 text-[14px]'>
                <dt><Mono className='text-[11.5px] text-[#8a8a82]'>{k}</Mono></dt>
                <dd className='text-[#141414]'>{v}</dd>
            </div>
        ))}
    </dl>
)

const FACTS: Record<string, [string, string][]> = {
    tab: [['Accept', 'Tab'], ['Models', 'Any FIM model, local or hosted'], ['Runs', 'As you type']],
    quickEdit: [['Shortcut', '⌘K on a selection'], ['Output', 'Inline diff'], ['Review', 'Accept or reject each change']],
    agent: [['Modes', 'Agent, Gather, Chat'], ['Tools', 'Files, search, terminal, lint errors, MCP'], ['Undo', 'Checkpoints']],
}

function Nav({ stars }: { stars: number }) {
    return (
        <header className='sticky top-0 z-50 border-b border-[#d5d5cc] bg-[#f3f3ee]/90 backdrop-blur'>
            <div className='mx-auto flex h-14 max-w-[1240px] items-center gap-8 border-x border-[#d5d5cc] px-6'>
                <Link href='/' className='flex items-center gap-2.5'>
                    <VoidCube size={22} priority />
                    <span className='text-[19px] font-semibold tracking-[-0.02em]'>Void</span>
                </Link>
                <nav className='hidden items-center gap-6 md:flex'>
                    {[['Features', '#features'], ['Models', '#models'], ['Changelog', links.changelog], ['GitHub', links.github]].map(([l, h]) => (
                        <a key={l} href={h} className='font-plexmono text-[12px] uppercase tracking-[0.08em] text-[#55554f] transition hover:text-[#141414]'>{l}</a>
                    ))}
                </nav>
                <div className='ml-auto flex items-center gap-5'>
                    <a href={links.github} className='hidden items-center gap-1.5 font-plexmono text-[12px] text-[#55554f] hover:text-[#141414] sm:flex'><FaGithub className='size-3.5' />★ {formatK(stars)}</a>
                    <a href={links.download} className='inline-flex h-8 items-center bg-[#141414] px-3.5 text-[13px] font-medium text-white hover:bg-black/80'>Download</a>
                </div>
            </div>
        </header>
    )
}

function Hero() {
    const spec: [string, React.ReactNode][] = [
        ['Type', 'AI code editor'],
        ['Base', 'Fork of VS Code'],
        ['License', 'Apache 2.0'],
        ['Models', 'Any, local or hosted'],
        ['Data path', 'Direct to your provider'],
        ['Modes', 'Chat, Gather, Agent'],
        ['Platforms', 'macOS, Windows, Linux'],
        ['Backed by', <span key='yc' className='inline-flex items-center'><img src='/yc.svg' alt='Y Combinator' className='h-[16px] w-auto' /></span>],
    ]
    return (
        <section className='grid md:grid-cols-[96px_1fr]'>
            <div className='hidden border-r border-[#d5d5cc] px-5 pt-8 md:block'><Mono className='text-[#141414]'>00</Mono></div>
            <div className='grid gap-12 px-6 pb-12 pt-12 md:grid-cols-12 md:px-12 md:pb-16 md:pt-20'>
                <div className='md:col-span-7'>
                    <Mono className='text-[#8a8a82]'>Void / Datasheet</Mono>
                    <h1 className='mt-6 text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[56px] md:text-[68px]'>The open source<br /> AI code editor.</h1>
                    <p className='mt-6 max-w-[540px] text-[18px] leading-[1.6] text-[#55554f]'>{hero.body}</p>
                    <div className='mt-9 flex flex-wrap gap-3'>
                        <Primary href={links.download}>Download <ArrowRight className='size-4' /></Primary>
                        <Secondary href={links.github}><FaGithub className='size-4' /> View source</Secondary>
                    </div>
                </div>
                <div className='md:col-span-5'>
                    <WireCube className='mx-auto -mt-4 mb-2 h-[200px] w-[200px] md:h-[220px] md:w-[220px]' />
                    <dl className='border-t border-[#141414]'>
                        {spec.map(([k, v]) => (
                            <div key={k} className='grid grid-cols-[110px_1fr] items-center border-b border-[#d5d5cc] py-2 text-[14px]'>
                                <dt><Mono className='text-[11.5px] text-[#8a8a82]'>{k}</Mono></dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}

function HeroFigure() {
    return (
        <section className='grid border-t border-[#d5d5cc] md:grid-cols-[96px_1fr]'>
            <div className='hidden border-r border-[#d5d5cc] md:block' />
            <div className='px-3 py-8 md:px-12 md:py-12'>
                <Figure id='hero' n={1} sizes='(min-width: 1240px) 1060px, 100vw' imgClass='w-full'
                    caption='Agent mode rewriting a fixed-window rate limiter as a sliding window. Each change is held in the editor until you accept or reject it.' />
            </div>
        </section>
    )
}

function CoreSections() {
    const nums = ['01', '02', '03']
    return (
        <div id='features' className='scroll-mt-14'>
            {core.map((f, i) => (
                <Section key={f.id} n={nums[i]} title={f.label}>
                    <div className='grid items-start gap-10 md:grid-cols-12'>
                        <div className='md:col-span-5'>
                            <span className='inline-flex h-7 min-w-7 items-center justify-center border border-[#141414] px-2 font-plexmono text-[12px]'>{f.kbd}</span>
                            <h2 className='mt-5 text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]'>{f.title}</h2>
                            <p className='mt-4 text-[16px] leading-[1.65] text-[#55554f]'>{f.body}</p>
                            <Facts rows={FACTS[f.id]} />
                        </div>
                        <Figure className='md:col-span-7' id={f.id} n={i + 2}
                            imgClass={f.id === 'agent' ? 'w-[70%] max-w-[380px]' : 'w-full'}
                            caption={[
                                'An autocomplete suggestion, shown as ghost text until you press Tab.',
                                'A Quick Edit prompt and the diff it produced. Each hunk can be accepted or rejected.',
                                'Agent mode fixing a failing test: run, read, edit, check lint, run again.',
                            ][i]} />
                    </div>
                </Section>
            ))}
        </div>
    )
}

function DetailSection() {
    return (
        <Section n='04' title='Details'>
            <h2 className='text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]'>The parts that make it usable.</h2>
            <div className='mt-10 grid border-l border-t border-[#d5d5cc] md:grid-cols-2'>
                {details.map((d, i) => (
                    <div key={d.id} className='border-b border-r border-[#d5d5cc] p-6 md:p-8'>
                        <div className='flex items-baseline justify-between'>
                            <h3 className='text-[20px] font-semibold tracking-[-0.02em]'>{d.title}</h3>
                            <Mono className='text-[#8a8a82]'>4.{i + 1}</Mono>
                        </div>
                        <p className='mt-2 text-[15px] leading-[1.6] text-[#55554f]'>{d.body}</p>
                        <div className='mt-6 flex aspect-[4/3] items-center justify-center bg-[#e9e9e3] p-5'>
                            <Shot id={d.id} sizes='(min-width: 1240px) 460px, 90vw' className={`h-auto max-h-full w-auto rounded-[8px] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] ${d.id === 'apply' ? 'max-w-[96%]' : 'max-w-[80%]'}`} />
                        </div>
                    </div>
                ))}
            </div>
            <div className='mt-10 grid gap-x-10 sm:grid-cols-2 md:grid-cols-4'>
                {extras.map((e) => (
                    <div key={e.title} className='border-t border-[#141414] py-4'>
                        <h4 className='text-[15px] font-semibold'>{e.title}</h4>
                        <p className='mt-1 text-[14px] leading-[1.55] text-[#55554f]'>{e.body}</p>
                    </div>
                ))}
            </div>
        </Section>
    )
}

function ModelsSection() {
    const box = (label: string, short: string, strong?: boolean) => (
        <div className={`shrink-0 border px-2 py-1.5 font-plexmono text-[11px] uppercase tracking-[0.06em] sm:px-3 sm:py-2 sm:text-[12px] ${strong ? 'border-[#141414] bg-white text-[#141414]' : 'border-[#bdbdb4] text-[#8a8a82]'}`}>
            <span className='sm:hidden'>{short}</span><span className='hidden sm:inline'>{label}</span>
        </div>
    )
    const wire = (strong?: boolean) => (
        <div className='relative flex flex-1 items-center'>
            <div className={`h-px flex-1 ${strong ? 'bg-[#2f54eb]' : 'border-t border-dashed border-[#bdbdb4]'}`} />
            <div className={`h-0 w-0 border-y-[4px] border-l-[7px] border-y-transparent ${strong ? 'border-l-[#2f54eb]' : 'border-l-[#bdbdb4]'}`} />
        </div>
    )
    const list = (title: string, body: string, providers: Provider[], names: string[]) => (
        <div className='border-t border-[#141414] pt-5'>
            <h3 className='text-[20px] font-semibold tracking-[-0.02em]'>{title}</h3>
            <p className='mt-2 text-[15px] leading-[1.6] text-[#55554f]'>{body}</p>
            <div className='mt-5 flex flex-wrap gap-x-5 gap-y-3'>
                {providers.map((p) => <span key={p.name} className='flex items-center gap-2 text-[14px]'><ProviderIcon p={p} />{p.name}</span>)}
            </div>
            <p className='mt-5 font-plexmono text-[12px] leading-[1.8] text-[#8a8a82]'>Supported providers: {names.join(', ')}.</p>
        </div>
    )
    return (
        <Section n='05' title='Models' id='models'>
            <div className='grid gap-10 md:grid-cols-12'>
                <div className='md:col-span-5'>
                    <h2 className='text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]'>{privacy.title}</h2>
                    <p className='mt-4 text-[16px] leading-[1.65] text-[#55554f]'>{privacy.body}</p>
                </div>
                <div className='md:col-span-7'>
                    <div className='border border-[#d5d5cc] bg-white/60 p-5 md:p-7'>
                        <Mono className='text-[#8a8a82]'>Fig. 5 · Request path</Mono>
                        <div className='mt-6 space-y-6'>
                            <div>
                                <Mono className='text-[11px] text-[#2f54eb]'>A. Void</Mono>
                                <div className='mt-2 flex items-center gap-2'>{box('Your editor', 'Editor', true)}{wire(true)}{box('Model provider', 'Provider', true)}</div>
                            </div>
                            <div>
                                <Mono className='text-[11px] text-[#8a8a82]'>B. Editors with a private backend</Mono>
                                <div className='mt-2 flex items-center gap-2'>{box('Your editor', 'Editor')}{wire()}{box('Vendor servers', 'Vendor')}{wire()}{box('Model provider', 'Provider')}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-12 grid gap-10 md:grid-cols-2'>
                {list('Local', privacy.local, localProviders, providerNames.local)}
                {list('Hosted', privacy.frontier, frontierProviders, providerNames.hosted)}
            </div>
        </Section>
    )
}

function BaseSection() {
    return (
        <Section n='06' title='Base'>
            <div className='grid items-start gap-10 md:grid-cols-12'>
                <div className='md:col-span-5'>
                    <h2 className='text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]'>{vscode.title}</h2>
                    <p className='mt-4 text-[16px] leading-[1.65] text-[#55554f]'>{vscode.body}</p>
                    <Facts rows={[['Upstream', 'VS Code'], ['Transfers', 'Themes, keybinds, settings'], ['From', 'VS Code, Cursor, Windsurf']]} />
                </div>
                <Figure className='md:col-span-7' id='import' n={6} imgClass='w-full max-w-[560px]' caption='First launch: bring over your settings from the editor you use today.' />
            </div>
        </Section>
    )
}

function SourceSection({ stars, forks }: { stars: number; forks: number }) {
    return (
        <Section n='07' title='Source'>
            <div className='grid gap-10 md:grid-cols-12'>
                <div className='md:col-span-5'>
                    <h2 className='text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]'>{openSource.title}</h2>
                    <p className='mt-4 text-[16px] leading-[1.65] text-[#55554f]'>{openSource.body}</p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <Secondary href={links.github}><FaGithub className='size-4' /> voideditor/void <ArrowUpRight className='size-4' /></Secondary>
                        <Secondary href={links.discord}><FaDiscord className='size-4' /> Discord</Secondary>
                    </div>
                </div>
                <div className='grid grid-cols-3 self-end border-t border-[#141414] md:col-span-7'>
                    {[[formatK(stars), 'Stars'], [formatK(forks), 'Forks'], ['Apache 2.0', 'License']].map(([v, l], i) => (
                        <div key={l} className={`pt-4 ${i ? 'border-l border-[#d5d5cc] pl-4 md:pl-6' : ''}`}>
                            <Mono className='text-[#8a8a82]'>{l}</Mono>
                            <div className='mt-2 whitespace-nowrap text-[24px] font-semibold tracking-[-0.03em] sm:text-[30px] md:text-[34px]'>{v}</div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}

function CTA() {
    return (
        <section className='grid border-t border-[#d5d5cc] md:grid-cols-[96px_1fr]'>
            <div className='hidden border-r border-[#d5d5cc] md:block' />
            <div className='flex flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-end md:px-12 md:py-24'>
                <div>
                    <VoidCube shadow size={120} className='-mb-3 -ml-3' />
                    <h2 className='text-[44px] font-semibold leading-[1] tracking-[-0.04em] md:text-[64px]'>{cta.title}</h2>
                </div>
                <div className='flex flex-wrap gap-3'>
                    <Primary href={links.download}>Download <ArrowRight className='size-4' /></Primary>
                    <Secondary href={links.github}><FaGithub className='size-4' /> GitHub</Secondary>
                </div>
            </div>
        </section>
    )
}

function Footer() {
    return (
        <footer className='mx-auto max-w-[1240px] border-x border-t border-[#d5d5cc] px-6 py-8'>
            <div className='flex flex-col gap-6 md:flex-row md:items-center md:justify-between'>
                <div className='flex items-center gap-3 font-plexmono text-[12px] text-[#55554f]'>
                    <VoidCube size={18} />
                    <span>&copy; {new Date().getFullYear()} Glass Devtools, Inc.</span>
                    <span className='hidden text-[#bdbdb4] sm:inline'>/</span>
                    <span className='hidden sm:inline'>Set in IBM Plex</span>
                </div>
                <div className='flex flex-wrap items-center gap-x-6 gap-y-3 font-plexmono text-[12px] uppercase tracking-[0.08em] text-[#55554f]'>
                    <a href={links.download} className='hover:text-[#141414]'>Download</a>
                    <a href={links.changelog} className='hover:text-[#141414]'>Changelog</a>
                    <a href={links.email} className='normal-case tracking-normal hover:text-[#141414]'>{links.emailAddress}</a>
                    <span className='flex items-center gap-4 text-[#141414]'>
                        <a href={links.github} aria-label='GitHub'><FaGithub className='size-4' /></a>
                        <a href={links.discord} aria-label='Discord'><FaDiscord className='size-4' /></a>
                        <a href={links.x} aria-label='X'><FaXTwitter className='size-4' /></a>
                    </span>
                </div>
            </div>
        </footer>
    )
}

export default function OptionC({ stars, forks }: { stars: number; forks: number }) {
    return (
        <div className={`${plexSans.variable} ${plexMono.variable} min-h-screen bg-[#f3f3ee] font-plex text-[#141414] antialiased`}>
            <Nav stars={stars} />
            <main className='mx-auto max-w-[1240px] border-x border-[#d5d5cc]'>
                <Hero />
                <HeroFigure />
                <CoreSections />
                <DetailSection />
                <ModelsSection />
                <BaseSection />
                <SourceSection stars={stars} forks={forks} />
                <CTA />
            </main>
            <Footer />
            <div className='h-20' />
        </div>
    )
}
