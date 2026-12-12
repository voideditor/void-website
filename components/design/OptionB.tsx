/* eslint-disable @next/next/no-img-element */
// Option B, now the homepage: hero, feature sections (no cards inside cards), "Any LLM, Anywhere." and
// "Get Started". The header, footer and dark page background come from components/site/DarkShell.tsx.

import Image from 'next/image'
import { ArrowRight, Download, Star } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import { FaArrowsLeftRight } from 'react-icons/fa6'
import { instrument } from './fonts'
import { hero, links, type ShotId } from './content'
import { Shot, VoidCube, formatK } from './shared'
import { CARD, CardLine, GHOST_BUTTON, WHITE_BUTTON } from '@/components/site/styles'
import { TrackedLink } from './TrackedLink'

const SHOT_SHADOW = 'shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_30px_60px_-20px_rgba(0,0,0,0.8)]'

const Glow = ({ className }: { className: string }) => (
    <div aria-hidden className={`pointer-events-none absolute rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)] blur-2xl ${className}`} />
)

// ─── top: header and hero ───────────────────────────────────────────────────

function Hero({ stars }: { stars: number }) {
    return (
        <section className='relative overflow-hidden pt-32 md:pt-40'>
            <Glow className='left-1/2 top-16 h-[560px] w-[980px] -translate-x-1/2' />
            <div className='relative mx-auto max-w-[1200px] px-6 text-center'>
                <VoidCube shadow size={250} priority className='relative mx-auto -mb-4 pt-3 max-sm:scale-75' />
                <h1 className='relative mx-auto max-w-[1000px] text-3xl font-bold tracking-tighter text-white md:text-7xl'>
                    The open source<br /> AI code editor.
                </h1>
                <p className='mx-auto mt-10 max-w-[800px] text-balance text-xl font-semibold leading-tight tracking-tight text-white/60 max-sm:text-base'>{hero.body}</p>
                <div className='mt-10 flex flex-wrap items-center justify-center gap-3'>
                    <TrackedLink event='ButtonGetAccess' posthogLabel='hero' href={links.download} className={WHITE_BUTTON}>
                        <Download className='size-4' /> Download
                    </TrackedLink>
                    <TrackedLink event='ButtonContribute' posthogLabel='hero' href={links.github} className={GHOST_BUTTON}>
                        <FaGithub className='size-4' /> GitHub {stars > 0 && <span className='flex items-center gap-1 text-white/50'><Star className='size-3.5' />{formatK(stars)}</span>}
                    </TrackedLink>
                </div>
                <div className='mt-10 flex items-center justify-center gap-2 font-semibold text-white/40'>
                    Backed by <img src='/yc.svg' alt='Y Combinator' className='h-5 w-auto' />
                </div>
            </div>

            <div className='relative mx-auto mt-20 max-w-[1280px] px-3 md:mt-24 md:px-6'>
                <Glow className='-top-24 left-1/2 h-64 w-[80%] -translate-x-1/2' />
                <div className='relative rounded-[14px] bg-gradient-to-b from-white/30 via-white/10 to-white/[0.02] p-px shadow-[0_40px_120px_-30px_rgba(255,255,255,0.12)]'>
                    <Shot id='hero' priority sizes='(min-width: 1280px) 1230px, 100vw' className='h-auto w-full rounded-[13px]' />
                </div>
                <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050506] to-transparent' />
            </div>
        </section>
    )
}

// ─── middle: sections ───────────────────────────────────────────────────────

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h2 className='mx-auto text-center text-4xl font-black tracking-tight text-white lg:text-5xl'>{children}</h2>
)

// item: the shot is a single UI piece with its own border (no window around it), so it gets
// no outline ring, just a soft shadow, and sits centered in the card
const Feature = ({ title, body, id, className = '', imgClass = 'w-full', centerShot, item }: { title: string; body: string; id: ShotId; className?: string; imgClass?: string; centerShot?: boolean; item?: boolean }) => (
    <div className={`${CARD} ${className}`}>
        <CardLine />
        <div className='relative p-6 md:p-8'>
            <h3 className='text-2xl font-bold tracking-tight text-white'>{title}</h3>
            <p className='mt-2 text-base text-white/55'>{body}</p>
        </div>
        <div className={`relative flex justify-center px-6 pb-6 md:px-8 md:pb-8 ${centerShot || item ? 'flex-1 items-center' : 'mt-auto'}`}>
            <Shot id={id} sizes='(min-width: 1200px) 560px, 90vw'
                className={`h-auto ${item ? 'drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)]' : `rounded-[10px] ${SHOT_SHADOW}`} ${imgClass}`} />
        </div>
    </div>
)

function AIFeatures() {
    return (
        <section id='features' className='scroll-mt-16 py-20 md:py-28'>
            <SectionTitle>The AI Features You Love.</SectionTitle>
            <div className='mt-12 grid gap-4 md:mt-16 md:grid-cols-2'>
                <Feature className='md:row-span-2' title='Chat' body='Agent Mode, Gather Mode, and normal chat.' id='agent' centerShot />
                <Feature title='Tab' body="Press 'Tab' to apply autocomplete. Unlike other tools, we support every custom autocomplete (FIM) model, even ones running locally." id='tab' />
                <Feature title='Quick Edit' body='Edit any code selection inline, and see it stream in character-by-character.' id='quickEdit' />
            </div>
        </section>
    )
}

function LatestFeatures() {
    return (
        <section className='py-20 md:py-28'>
            <SectionTitle>The Latest Features.</SectionTitle>
            <div className='mt-12 grid gap-4 md:mt-16 md:grid-cols-2'>
                <Feature title='Checkpoints' body='Rewind your chat and your files to any previous state in time.' id='checkpoints' imgClass='w-full max-w-[440px]' />
                <Feature title='Lint error detection' body='Auto-fix lint errors.' id='lint' imgClass='w-full max-w-[440px]' />
                <Feature title='Fast Apply' body='Works quickly even on 1000-line files, using our custom unified diff format.' id='apply' />
                <Feature title='AI commit messages' body='Auto-commit with a fast model of your choice.' id='commit' imgClass='w-full max-w-[440px]' />
                <Feature title='MCP support' body='Give Agent mode more tools with MCP servers.' id='mcp' imgClass='w-full max-w-[440px]' />
                <Feature title='@file and @folder' body='Add files and folders to your chat with @.' id='mentions' imgClass='w-full max-w-[440px]' />
                <Feature title='Works with any model' body='Void is 100% private and supports BYOK.' id='models' imgClass='w-full max-w-[440px]' />
                <Feature item title='Fully configurable' body='Our custom LLM router supports reasoning sliders and custom local models.' id='thinking' imgClass='w-full max-w-[440px]' />
            </div>
        </section>
    )
}

function PoweredByVSCode() {
    return (
        <section className='flex flex-col items-center py-20 text-center md:py-28'>
            <SectionTitle>Powered by Monaco and VS Code.</SectionTitle>
            <p className='mx-auto mt-6 max-w-[600px] text-balance px-4 text-xl text-white/60 max-sm:text-base'>Transfer your themes, keybinds, and settings in one click.</p>
            <div className='mt-10 flex items-center gap-8 text-white/85'>
                <VscVscode className='size-20' />
                <FaArrowsLeftRight className='size-6 text-white/50' />
                <VoidCube size={70} className='ml-2' />
            </div>
        </section>
    )
}

type Logo = { src: string; name: string }
const PRIVATE_LLMS: Logo[] = [
    { src: '/ollama.png', name: 'Ollama (Provider)' },
    { src: '/deepseek.png', name: 'DeepSeek R1, V3' },
    { src: '/gemma3.png', name: 'Google Gemma 3' },
    { src: '/meta.svg', name: 'Llama 4' },
    { src: '/qwen.png', name: 'Qwen 2.5 Coder, QwQ' },
    { src: '/mistral_small.png', name: 'Mistral, Codestral' },
    { src: '/vllm.png', name: 'vLLM (Provider)' },
    { src: '/openai-logomark.png', name: 'Any OpenAI-Compatible Endpoint' },
]
const FRONTIER_LLMS: Logo[] = [
    { src: '/claude-icon.png', name: 'Anthropic' },
    { src: '/openai-logomark.png', name: 'OpenAI' },
    { src: '/gemini.png', name: 'Google Gemini' },
    { src: '/grok.png', name: 'xAI (Grok)' },
]

const LogoIcon = ({ logo }: { logo: Logo }) => {
    const cls = 'h-11 w-11 object-contain opacity-80 [filter:brightness(0)_invert(1)] sm:h-14 sm:w-14'
    return (
        <span title={logo.name} className='flex items-center justify-center'>
            {logo.src.endsWith('.svg')
                ? <img src={logo.src} alt={logo.name} className={cls} />
                : <Image src={logo.src} alt={logo.name} width={112} height={112} className={cls} />}
        </span>
    )
}

const LLMBox = ({ title, logos, body }: { title: string; logos: Logo[]; body: string }) => (
    <div className={`${CARD} items-center px-6 py-10 text-center md:px-10`}>
        <CardLine />
        <h3 className='text-3xl font-black text-white'>{title}</h3>
        {/* flex-1 + items-center: a single row of logos sits in the middle, level with the two rows in the other box */}
        <div className='flex flex-1 items-center pt-10'>
            <div className='grid grid-cols-4 gap-x-8 gap-y-8 sm:gap-x-12'>
                {logos.map((l) => <LogoIcon key={l.name} logo={l} />)}
            </div>
        </div>
        <p className='max-w-[80%] text-balance pt-10 text-white/50'>{body}</p>
    </div>
)

function AnyLLM() {
    return (
        <section id='models' className='scroll-mt-16 py-20 md:py-28'>
            <SectionTitle>Any LLM, Anywhere.</SectionTitle>
            <p className='mx-auto mt-6 max-w-2xl text-balance text-center text-xl text-white/60 max-sm:text-base'>
                Void doesn&apos;t send your messages through a private backend like Cursor or Windsurf. Cut out the middleman and connect directly.
            </p>
            <div className='mt-12 grid gap-4 md:mt-16 lg:grid-cols-2'>
                <LLMBox title='Private LLMs' logos={PRIVATE_LLMS}
                    body='Never run out of API credits again. Host any open source model with Void: DeepSeek, Llama, Gemini, Qwen, and more.' />
                <LLMBox title='Frontier LLMs' logos={FRONTIER_LLMS}
                    body='Directly connect to any provider. Use models like Gemini 2.5, Claude 3.7, Grok 3, o4-mini, and Qwen 3.' />
            </div>
        </section>
    )
}

// ─── bottom: get started and footer ─────────────────────────────────────────

function GetStarted() {
    return (
        <section className={`${instrument.variable} relative overflow-hidden border-t border-white/[0.06] font-instrument`}>
            <Glow className='left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2' />
            <div className='relative mx-auto max-w-[1200px] px-6 py-28 text-center md:py-40'>
                <div className='void-float mx-auto w-fit'><VoidCube size={110} /></div>
                <div aria-hidden className='void-shadow mx-auto -mt-1 h-3 w-24 rounded-[50%] bg-white/[0.07] blur-md' />
                <h2 className='mt-10 text-[44px] font-medium leading-[1] tracking-[-0.05em] text-white md:text-[80px]'>Get Started with Void.</h2>
                <div className='mt-10 flex flex-wrap items-center justify-center gap-3'>
                    <TrackedLink event='ButtonGetAccess' posthogLabel='cta' href={links.download} className={WHITE_BUTTON}>
                        <Download className='size-4' /> Download
                    </TrackedLink>
                    <TrackedLink event='ButtonContribute' posthogLabel='cta' href={links.github} className={GHOST_BUTTON}>
                        <FaGithub className='size-4' /> View on GitHub <ArrowRight className='size-4 text-white/40' />
                    </TrackedLink>
                </div>
            </div>
        </section>
    )
}

export default function OptionB({ stars = 0 }: { stars?: number; forks?: number }) {
    return (
        <>
            <style>{`
                @keyframes voidFloat { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
                @keyframes voidShadow { 0%, 100% { transform: scale(1); opacity: 1 } 50% { transform: scale(0.82); opacity: 0.6 } }
                .void-float { animation: voidFloat 6s ease-in-out infinite }
                .void-shadow { animation: voidShadow 6s ease-in-out infinite }
                @media (prefers-reduced-motion: reduce) { .void-float, .void-shadow { animation: none } }
            `}</style>
            <main className='relative'>
                <Hero stars={stars} />
                <div className='mx-auto max-w-[1200px] px-6'>
                    <AIFeatures />
                    <LatestFeatures />
                    <PoweredByVSCode />
                    <AnyLLM />
                </div>
                <GetStarted />
            </main>
        </>
    )
}
