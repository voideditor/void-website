// Styles shared by pages inside the dark site frame (components/site/DarkShell.tsx).
// Kept apart from the frame so client components can use them without pulling in the header and footer.

export const WHITE_BUTTON = 'inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-black shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_8px_30px_-6px_rgba(255,255,255,0.35)] transition hover:bg-white/90 active:scale-[0.98]'
export const GHOST_BUTTON = 'inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 text-[15px] font-medium text-white transition hover:border-white/30 hover:bg-white/[0.06] active:scale-[0.98]'
export const CARD = 'relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[linear-gradient(180deg,#111113_0%,#0a0a0b_100%)]'
export const CardLine = () => <div aria-hidden className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent' />
export const PAGE_TITLE = 'text-4xl font-black tracking-tight text-white lg:text-5xl'
