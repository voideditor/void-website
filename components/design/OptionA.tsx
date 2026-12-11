/* eslint-disable @next/next/no-img-element */
// Option A, "Clarity": light, editorial, quiet. The closest evolution of the current site.

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeftRight, ArrowRight, ArrowUpRight, Download, Star } from 'lucide-react'
import { FaDiscord, FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import { inter, interTight, jetbrains } from './fonts'
import { allProviders, core, cta, details, extras, frontierProviders, hero, links, localProviders, openSource, privacy, providerNames, vscode, type Provider } from './content'
import { NOISE_DARK, Shot, VoidCube, formatK } from './shared'

const WINDOW_SHADOW = 'shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_24px_48px_-16px_rgba(0,0,0,0.35),0_60px_120px_-40px_rgba(0,0,0,0.35)]'

const Label = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <span className={`font-jet text-[12px] uppercase tracking-[0.14em] text-black/45 ${className}`}>{children}</span>
)

const Kbd = ({ children }: { children: React.ReactNode }) => (
    <kbd className='inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-black/10 bg-white px-2 font-jet text-[12px] text-black/70 shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)]'>{children}</kbd>
)

const PrimaryButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className='inline-flex h-11 items-center gap-2 rounded-full bg-[#0a0a0b] px-5 text-[15px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition hover:bg-black/80 active:scale-[0.98]'>
        {children}
    </a>
)
const SecondaryButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className='inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white px-5 text-[15px] font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition hover:border-black/25 active:scale-[0.98]'>
        {children}
    </a>
)

// Soft, textured backdrop that product shots sit on
const Stage = ({ children, className = '', rounded = 'rounded-[28px]' }: { children: React.ReactNode; className?: string; rounded?: string }) => (
    <div className={`relative overflow-hidden border border-black/[0.06] bg-[linear-gradient(180deg,#f0efec_0%,#e5e3df_100%)] ${rounded} ${className}`}>
        <div className='pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-multiply' style={{ backgroundImage: NOISE_DARK }} />
        <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80' />
        {children}
    </div>
)

const ProviderIcon = ({ p, className = 'h-5 w-5' }: { p: Provider; className?: string }) =>
    p.logo.endsWith('.svg')
        ? <img src={p.logo} alt='' className={`${className} object-contain [filter:brightness(0)]`} />
        : <Image src={p.logo} alt='' width={40} height={40} className={`${className} object-contain [filter:brightness(0)]`} />

const SectionHead = ({ label, title, body, className = '' }: { label: string; title: React.ReactNode; body?: string; className?: string }) => (
    <div className={`max-w-[720px] ${className}`}>
        <Label>{label}</Label>
        <h2 className='mt-4 font-tight text-[36px] font-semibold leading-[1.04] tracking-[-0.04em] md:text-[52px]'>{title}</h2>
        {body && <p className='mt-5 max-w-[600px] text-[17px] leading-[1.65] text-black/60 md:text-[18px]'>{body}</p>}
    </div>
)

function Nav() {
    return (
        <header className='sticky top-0 z-50 border-b border-black/[0.06] bg-[#fafaf9]/80 backdrop-blur-md'>
            <div className='mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6'>
                <Link href='/' className='flex items-center gap-2.5'>
                    <VoidCube size={24} priority />
                    <span className='font-tight text-[21px] font-semibold tracking-[-0.03em]'>Void</span>
                </Link>
                <nav className='hidden items-center gap-7 text-[14px] text-black/60 md:flex'>
                    <a href='#features' className='transition hover:text-black'>Features</a>
                    <a href='#models' className='transition hover:text-black'>Models</a>
                    <Link href={links.changelog} className='transition hover:text-black'>Changelog</Link>
                    <a href={links.github} className='transition hover:text-black'>GitHub</a>
                </nav>
                <div className='ml-auto flex items-center gap-5'>
                    <a href={links.discord} className='hidden text-[14px] text-black/60 transition hover:text-black sm:block'>Discord</a>
                    <a href={links.download} className='inline-flex h-9 items-center rounded-full bg-[#0a0a0b] px-4 text-[14px] font-medium text-white transition hover:bg-black/80'>Download</a>
                </div>
            </div>
        </header>
    )
}

function Hero({ stars }: { stars: number }) {
    return (
        <section className='relative'>
            <div className='mx-auto max-w-[1200px] px-6 pt-16 text-center md:pt-24'>
                <a href={links.github} className='inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white py-1 pl-2.5 pr-3 text-[13px] text-black/65 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:border-black/20'>
                    <FaGithub className='size-3.5' /> Open source, Apache 2.0
                    <span className='h-3 w-px bg-black/15' />
                    <Star className='size-3.5' /> {formatK(stars)}
                </a>
                <h1 className='mx-auto mt-7 max-w-[960px] font-tight text-[46px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[64px] md:text-[84px]'>
                    The open source<br /> AI code editor.
                </h1>
                <p className='mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.6] text-black/60 md:text-[19px]'>{hero.body}</p>
                <div className='mt-9 flex flex-wrap items-center justify-center gap-3'>
                    <PrimaryButton href={links.download}><Download className='size-4' /> Download</PrimaryButton>
                    <SecondaryButton href={links.github}><FaGithub className='size-4' /> View on GitHub</SecondaryButton>
                </div>
                <div className='mt-7 flex items-center justify-center gap-2 text-[13px] text-black/45'>
                    Backed by <img src='/yc.svg' alt='Y Combinator' className='h-[18px] w-auto' />
                </div>
            </div>

            <div className='mx-auto mt-14 max-w-[1320px] px-3 md:mt-20 md:px-6'>
                <Stage className='p-3 sm:p-6 md:p-14'>
                    <Shot id='hero' priority sizes='(min-width: 1320px) 1210px, 100vw' className={`relative h-auto w-full rounded-[10px] ${WINDOW_SHADOW}`} />
                </Stage>
            </div>
        </section>
    )
}

function ProviderStrip() {
    return (
        <section className='mx-auto max-w-[1200px] px-6 py-16 md:py-20'>
            <p className='text-center'><Label>Works with the models you already use</Label></p>
            <div className='mx-auto mt-8 grid max-w-[900px] grid-cols-3 justify-items-center gap-y-6 sm:grid-cols-4 md:grid-cols-6'>
                {allProviders.map((p) => (
                    <span key={p.name} className='flex items-center gap-2 text-[14px] font-medium text-black/50'>
                        <ProviderIcon p={p} className='h-[18px] w-[18px] opacity-55' />{p.name}
                    </span>
                ))}
            </div>
        </section>
    )
}

function Features() {
    return (
        <section id='features' className='mx-auto max-w-[1200px] scroll-mt-16 px-6 py-20 md:py-28'>
            <SectionHead label='Features' title={<>Autocomplete, inline edits,<br className='hidden md:block' /> and an agent.</>} body='Three ways to work with AI in Void, each with your choice of model.' />
            <div className='mt-14 space-y-20 md:mt-20 md:space-y-28'>
                {core.map((f, i) => (
                    <div key={f.id} className='grid items-center gap-8 md:grid-cols-12 md:gap-14'>
                        <div className={`md:col-span-5 ${i % 2 ? 'md:order-2' : ''}`}>
                            <div className='flex items-center gap-3'><Kbd>{f.kbd}</Kbd><Label>{f.label}</Label></div>
                            <h3 className='mt-5 font-tight text-[30px] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[38px]'>{f.title}</h3>
                            <p className='mt-4 text-[17px] leading-[1.65] text-black/60'>{f.body}</p>
                        </div>
                        <div className='md:col-span-7'>
                            <Stage className={`flex items-center justify-center ${f.id === 'agent' ? 'px-6 py-8 md:py-12' : 'p-5 sm:p-8 md:p-12'}`}>
                                <Shot id={f.id} sizes='(min-width: 1200px) 620px, 100vw'
                                    className={`relative h-auto rounded-[10px] ${WINDOW_SHADOW} ${f.id === 'agent' ? 'w-[72%] max-w-[380px]' : 'w-full'}`} />
                            </Stage>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

function Details() {
    return (
        <section className='mx-auto max-w-[1200px] px-6 pb-20 md:pb-28'>
            <div className='grid gap-5 md:grid-cols-2'>
                {details.map((d) => (
                    <div key={d.id} className='rounded-[26px] border border-black/[0.06] bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'>
                        <Stage rounded='rounded-[20px]' className='flex aspect-[4/3] items-center justify-center p-6'>
                            <Shot id={d.id} sizes='(min-width: 1200px) 460px, 90vw'
                                className={`relative h-auto max-h-full w-auto rounded-[10px] ${WINDOW_SHADOW} ${d.id === 'apply' ? 'max-w-[94%]' : 'max-w-[78%]'}`} />
                        </Stage>
                        <div className='px-5 pb-5 pt-5'>
                            <h3 className='font-tight text-[20px] font-semibold tracking-[-0.02em]'>{d.title}</h3>
                            <p className='mt-1.5 text-[15px] leading-[1.6] text-black/55'>{d.body}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[26px] border border-black/[0.06] bg-black/[0.06] md:grid-cols-4'>
                {extras.map((e) => (
                    <div key={e.title} className='bg-white px-6 py-6'>
                        <h4 className='text-[15px] font-semibold tracking-[-0.01em]'>{e.title}</h4>
                        <p className='mt-1 text-[14px] leading-[1.55] text-black/55'>{e.body}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

const Node = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
    <span className={`shrink-0 rounded-lg border px-2 py-1 text-[11px] font-medium sm:px-3 sm:py-1.5 sm:text-[13px] ${dark ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-black/70'}`}>{children}</span>
)
const Wire = ({ faint }: { faint?: boolean }) => (
    <span className='flex flex-1 items-center'>
        <span className={`h-px flex-1 ${faint ? 'bg-black/15' : 'bg-black/70'}`} />
        <ArrowRight className={`-ml-1 size-3.5 ${faint ? 'text-black/25' : 'text-black/70'}`} />
    </span>
)

function DataPath() {
    return (
        <div className='mt-5 rounded-[26px] border border-black/[0.06] bg-white p-6 md:p-10'>
            <Label>Where your prompts go</Label>
            <div className='mt-6 space-y-5'>
                <div className='grid items-center gap-3 md:grid-cols-[180px_1fr]'>
                    <span className='text-[14px] font-semibold'>Void</span>
                    <div className='flex items-center gap-2 sm:gap-3'><Node dark>Your editor</Node><Wire /><Node dark>Model provider</Node></div>
                </div>
                <div className='grid items-center gap-3 md:grid-cols-[180px_1fr]'>
                    <span className='text-[14px] text-black/50'>Editors with a private backend</span>
                    <div className='flex items-center gap-2 sm:gap-3'><Node>Your editor</Node><Wire faint /><Node>Vendor servers</Node><Wire faint /><Node>Model provider</Node></div>
                </div>
            </div>
        </div>
    )
}

function Models() {
    const card = (title: string, body: string, providers: Provider[], foot: string) => (
        <div className='flex flex-col rounded-[26px] border border-black/[0.06] bg-white p-6 md:p-8'>
            <h3 className='font-tight text-[24px] font-semibold tracking-[-0.03em]'>{title}</h3>
            <p className='mt-2 text-[15px] leading-[1.6] text-black/55'>{body}</p>
            <div className='mt-7 grid grid-cols-4 gap-2 sm:grid-cols-7 md:grid-cols-4 lg:grid-cols-7'>
                {providers.map((p) => (
                    <div key={p.name} title={p.name} className='flex aspect-square items-center justify-center rounded-xl border border-black/[0.06] bg-[#fafaf9]'>
                        <ProviderIcon p={p} className='h-6 w-6 opacity-75' />
                    </div>
                ))}
            </div>
            <p className='mt-auto pt-7 font-jet text-[12px] leading-[1.7] text-black/45'>{foot}</p>
        </div>
    )
    return (
        <section id='models' className='scroll-mt-16 border-t border-black/[0.06] bg-[#f3f2ef]'>
            <div className='mx-auto max-w-[1200px] px-6 py-20 md:py-28'>
                <SectionHead label='Models' title={privacy.title} body={privacy.body} />
                <div className='mt-12 grid gap-5 md:mt-16 md:grid-cols-2'>
                    {card('Run models locally', privacy.local, localProviders, providerNames.local.join(' · '))}
                    {card('Or bring your own key', privacy.frontier, frontierProviders, providerNames.hosted.join(' · '))}
                </div>
                <DataPath />
            </div>
        </section>
    )
}

function VSCodeSection() {
    return (
        <section className='mx-auto max-w-[1200px] px-6 py-20 md:py-28'>
            <div className='grid items-stretch overflow-hidden rounded-[28px] border border-black/[0.06] bg-white md:grid-cols-2'>
                <div className='flex flex-col justify-center p-8 md:p-14'>
                    <div className='flex items-center gap-4 text-black/80'>
                        <VscVscode className='size-9' />
                        <ArrowLeftRight className='size-4 text-black/40' />
                        <VoidCube size={30} />
                    </div>
                    <h2 className='mt-7 font-tight text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[44px]'>{vscode.title}</h2>
                    <p className='mt-4 text-[17px] leading-[1.65] text-black/60'>{vscode.body}</p>
                </div>
                <Stage rounded='rounded-none' className='flex items-center justify-center border-0 p-6 md:p-12'>
                    <Shot id='import' sizes='(min-width: 1200px) 520px, 90vw' className={`relative h-auto w-full max-w-[520px] rounded-[10px] ${WINDOW_SHADOW}`} />
                </Stage>
            </div>
        </section>
    )
}

function OpenSource({ stars, forks }: { stars: number; forks: number }) {
    const stats = [
        { value: formatK(stars), label: 'GitHub stars' },
        { value: formatK(forks), label: 'Forks' },
        { value: 'Apache 2.0', label: 'License' },
    ]
    return (
        <section className='mx-auto max-w-[1200px] px-6 pb-20 md:pb-28'>
            <div className='grid gap-10 md:grid-cols-12'>
                <div className='md:col-span-5'>
                    <SectionHead label='Source' title={openSource.title} body={openSource.body} />
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <SecondaryButton href={links.github}><FaGithub className='size-4' /> voideditor/void <ArrowUpRight className='size-4 text-black/40' /></SecondaryButton>
                        <SecondaryButton href={links.discord}><FaDiscord className='size-4' /> Discord</SecondaryButton>
                    </div>
                </div>
                <div className='grid grid-cols-3 self-end border-t border-black/10 md:col-span-7 md:col-start-6'>
                    {stats.map((s) => (
                        <div key={s.label} className='pt-6'>
                            <div className='whitespace-nowrap font-tight text-[26px] font-semibold tracking-[-0.04em] sm:text-[34px] md:text-[42px]'>{s.value}</div>
                            <div className='mt-1 text-[14px] text-black/50'>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function FinalCTA() {
    return (
        <section className='relative overflow-hidden border-t border-black/[0.06]'>
            <div className='pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply' style={{ backgroundImage: NOISE_DARK }} />
            <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,rgba(255,255,255,0.9),transparent)]' />
            <div className='relative mx-auto max-w-[1200px] px-6 py-24 text-center md:py-36'>
                <VoidCube shadow size={170} className='mx-auto -mb-2' />
                <h2 className='font-tight text-[44px] font-semibold leading-[1] tracking-[-0.05em] md:text-[72px]'>{cta.title}</h2>
                <div className='mt-9 flex flex-wrap items-center justify-center gap-3'>
                    <PrimaryButton href={links.download}><Download className='size-4' /> Download</PrimaryButton>
                    <SecondaryButton href={links.github}><FaGithub className='size-4' /> View on GitHub</SecondaryButton>
                </div>
            </div>
        </section>
    )
}

function Footer() {
    const col = (title: string, items: { label: string; href: string }[]) => (
        <div>
            <div className='text-[13px] font-semibold'>{title}</div>
            <ul className='mt-3 space-y-2 text-[14px] text-black/55'>
                {items.map((i) => <li key={i.label}><a href={i.href} className='transition hover:text-black'>{i.label}</a></li>)}
            </ul>
        </div>
    )
    return (
        <footer className='border-t border-black/[0.06] bg-white'>
            <div className='mx-auto grid max-w-[1200px] gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-[1fr_auto_auto_auto] md:gap-20'>
                <div>
                    <Link href='/' className='flex items-center gap-2.5'>
                        <VoidCube size={22} />
                        <span className='font-tight text-[19px] font-semibold tracking-[-0.03em]'>Void</span>
                    </Link>
                    <p className='mt-4 text-[13px] text-black/45'>&copy; {new Date().getFullYear()} Glass Devtools, Inc.</p>
                    <div className='mt-5 flex items-center gap-4 text-black/40'>
                        <a href={links.github} aria-label='GitHub'><FaGithub className='size-4 transition hover:text-black' /></a>
                        <a href={links.discord} aria-label='Discord'><FaDiscord className='size-4 transition hover:text-black' /></a>
                        <a href={links.x} aria-label='X'><FaXTwitter className='size-4 transition hover:text-black' /></a>
                    </div>
                </div>
                {col('Product', [{ label: 'Download', href: links.download }, { label: 'Changelog', href: links.changelog }])}
                {col('Community', [{ label: 'GitHub', href: links.github }, { label: 'Discord', href: links.discord }, { label: 'X', href: links.x }])}
                {col('Contact', [{ label: links.emailAddress, href: links.email }])}
            </div>
        </footer>
    )
}

export default function OptionA({ stars, forks }: { stars: number; forks: number }) {
    return (
        <div className={`${inter.variable} ${interTight.variable} ${jetbrains.variable} min-h-screen bg-[#fafaf9] font-inter text-[#0a0a0b] antialiased`}>
            <Nav />
            <main>
                <Hero stars={stars} />
                <ProviderStrip />
                <Features />
                <Details />
                <Models />
                <VSCodeSection />
                <OpenSource stars={stars} forks={forks} />
                <FinalCTA />
            </main>
            <Footer />
        </div>
    )
}
