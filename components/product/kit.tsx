// A small, faithful recreation of Void's UI (VS Code "Dark Modern" + Void's own
// chat, quick-edit and diff widgets), used to render the website's product shots.
// Colors, labels and layout follow the Void source (voideditor/void), e.g.
// common/helpers/colors.ts and browser/react/src/sidebar-tsx/SidebarChat.tsx.

import React from 'react'
import type { BundledLanguage } from 'shiki'
import { tokenize, type Tok } from './highlight'
import {
    VscFiles, VscSearch, VscSourceControl, VscDebugAlt, VscExtensions, VscAccount, VscSettingsGear,
    VscChevronRight, VscChevronDown, VscEllipsis, VscSplitHorizontal, VscArrowLeft, VscArrowRight,
    VscLayoutSidebarLeft, VscLayoutPanel, VscLayoutSidebarRight, VscBell, VscError, VscWarning, VscRemote,
    VscSync, VscSymbolMethod, VscGitCompare, VscLayout,
} from 'react-icons/vsc'
import {
    ChevronRight, ChevronDown, ChevronUp, Circle, Copy, FileSymlink, RotateCw, ArrowUp, X, Check,
    MoveUp, MoveDown, MoveLeft, MoveRight, EllipsisVertical, Plus, History, Settings, TriangleAlert, File, Folder,
} from 'lucide-react'

// ─── theme ──────────────────────────────────────────────────────────────────

export const C = {
    editor: '#1f1f1f',
    side: '#181818',
    border: '#2b2b2b',
    fg: '#cccccc',
    fgBright: '#e7e7e7',
    fgMuted: '#9d9d9d',
    fgDim: '#8b8b8b',
    lineNo: '#6e7681',
    input: '#313131',
    inputBorder: '#3c3c3c',
    placeholder: '#989898',
    accent: '#0078d4',
    guide: '#404040',
    cursor: '#aeafad',
    ghost: 'rgba(255,255,255,0.42)',
    sel: '#264f78',
    // Void diff + buttons (common/helpers/colors.ts, slightly stronger bg so it reads at small sizes)
    addBg: 'rgba(155, 185, 85, 0.17)',
    delBg: 'rgba(255, 0, 0, 0.15)',
    acceptBg: 'rgb(26, 116, 48)',
    acceptBorder: 'rgb(20, 86, 38)',
    rejectBg: 'rgb(180, 35, 49)',
    rejectBorder: 'rgb(142, 28, 39)',
    acceptAll: 'rgb(30, 133, 56)',
    rejectAll: 'rgb(207, 40, 56)',
    gitM: '#e2c08d',
    gitU: '#73c991',
    warn: '#cca700',
}

export const UI_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif'
export const CODE_FONT = 'Menlo, Monaco, "Courier New", monospace'

// ─── code model ─────────────────────────────────────────────────────────────
// Source format: every line starts with a 2-char prefix
//   "  " context   "+ " added   "- " deleted   "~ " ghost (inline suggestion)
//   "@@ name" inserts a widget row
// Inline markers: ⟨|⟩ cursor, ⟨|~⟩ cursor followed by ghost text
// Trailing flags: ⟦ar⟧ accept/reject buttons, ⟦act⟧ active line, ⟦sel⟧ selected

export type RowKind = 'ctx' | 'add' | 'del' | 'ghost'
export type Row =
    | { k: 'code'; kind: RowKind; n?: number; toks: Tok[]; guides: number; cursor?: number; ghostFrom?: number; ar?: boolean; act?: boolean; sel?: boolean }
    | { k: 'widget'; id: string }

const CURG = '⟨|~⟩'
const CUR = '⟨|⟩'

export async function code(src: string, lang: BundledLanguage, opts: { start?: number; tab?: number } = {}): Promise<Row[]> {
    const tab = opts.tab ?? 2
    const raw = src.replace(/^\n+/, '').replace(/\n\s*$/, '').split('\n')

    type L = { widget: string } | { kind: RowKind; text: string; cursor?: number; ghostFrom?: number; ar?: boolean; act?: boolean; sel?: boolean }
    const lines: L[] = raw.map((r) => {
        if (r.startsWith('@@')) return { widget: r.slice(2).trim() }
        const p = r.slice(0, 2)
        let text = r.slice(2).replace(/\t/g, ' '.repeat(tab))
        const kind: RowKind = p === '+ ' ? 'add' : p === '- ' ? 'del' : p === '~ ' ? 'ghost' : 'ctx'
        const flags: { ar?: boolean; act?: boolean; sel?: boolean } = {}
        let m: RegExpMatchArray | null
        while ((m = text.match(/\s*⟦(ar|act|sel)⟧\s*$/))) {
            flags[m[1] as 'ar' | 'act' | 'sel'] = true
            text = text.slice(0, m.index)
        }
        let cursor: number | undefined, ghostFrom: number | undefined
        let idx = text.indexOf(CURG)
        if (idx >= 0) { cursor = idx; ghostFrom = idx; text = text.replace(CURG, '') }
        idx = text.indexOf(CUR)
        if (idx >= 0) { cursor = idx; text = text.replace(CUR, '') }
        return { kind, text, cursor, ghostFrom, ...flags }
    })

    const codeLines = lines.filter((l): l is Exclude<L, { widget: string }> => !('widget' in l))
    const toks = await tokenize(codeLines.map((l) => l.text).join('\n'), lang)

    const level = (s: string) => (s.trim() === '' ? -1 : Math.floor((s.match(/^ */)![0].length) / tab))
    const levels = codeLines.map((l) => level(l.text))
    const guides = levels.map((lv, i) => {
        if (lv >= 0) return lv
        let a = 0, b = 0
        for (let j = i - 1; j >= 0; j--) if (levels[j] >= 0) { a = levels[j]; break }
        for (let j = i + 1; j < levels.length; j++) if (levels[j] >= 0) { b = levels[j]; break }
        return Math.min(a, b)
    })

    let n = opts.start ?? 1
    let ci = 0
    return lines.map((l): Row => {
        if ('widget' in l) return { k: 'widget', id: l.widget }
        const i = ci++
        const numbered = l.kind === 'ctx' || l.kind === 'add'
        return {
            k: 'code', kind: l.kind, toks: toks[i] ?? [], guides: l.kind === 'del' ? 0 : guides[i],
            n: numbered ? n++ : undefined, cursor: l.cursor, ghostFrom: l.ghostFrom, ar: l.ar, act: l.act, sel: l.sel,
        }
    })
}

function splitToks(toks: Tok[], at: number): [Tok[], Tok[]] {
    const a: Tok[] = [], b: Tok[] = []
    let pos = 0
    for (const tk of toks) {
        const end = pos + tk.t.length
        if (end <= at) a.push(tk)
        else if (pos >= at) b.push(tk)
        else { a.push({ ...tk, t: tk.t.slice(0, at - pos) }); b.push({ ...tk, t: tk.t.slice(at - pos) }) }
        pos = end
    }
    return [a, b]
}

const Toks = ({ toks, ghost }: { toks: Tok[]; ghost?: boolean }) => <>
    {toks.map((tk, i) => (
        <span key={i} style={ghost ? { color: C.ghost, fontStyle: 'italic' } : { color: tk.c, fontStyle: tk.i ? 'italic' : undefined }}>{tk.t}</span>
    ))}
</>

const Caret = ({ lh }: { lh: number }) => (
    <span style={{ position: 'relative', display: 'inline-block', width: 0, height: lh, verticalAlign: 'top' }}>
        <span style={{ position: 'absolute', left: -1, top: Math.round(lh * 0.1), width: 2, height: Math.round(lh * 0.8), background: C.cursor }} />
    </span>
)

export const AcceptRejectInline = ({ lh }: { lh: number }) => {
    const base: React.CSSProperties = {
        color: '#fff', fontSize: 11, padding: '1px 5px', borderTop: 'none', borderRadius: '0 0 6px 6px',
        boxShadow: '0 2px 3px rgba(0,0,0,0.2)', fontFamily: UI_FONT, height: lh, lineHeight: `${lh - 2}px`, whiteSpace: 'nowrap',
    }
    return (
        <div style={{ position: 'absolute', right: 18, top: 0, display: 'flex', gap: 4, zIndex: 2 }}>
            <span style={{ ...base, background: C.acceptBg, border: `1px solid ${C.acceptBorder}`, borderTop: 'none' }}>Accept ⌃⌥↵</span>
            <span style={{ ...base, background: C.rejectBg, border: `1px solid ${C.rejectBorder}`, borderTop: 'none' }}>Reject ⌃⌥⌫</span>
        </div>
    )
}

export function CodeView({ rows, widgets = {}, fontSize = 13, lineHeight = 20, gutter = 64, tab = 2, quickDiff = true }: {
    rows: Row[]; widgets?: Record<string, React.ReactNode>; fontSize?: number; lineHeight?: number; gutter?: number; tab?: number; quickDiff?: boolean
}) {
    const lh = lineHeight
    return (
        <div style={{ fontFamily: CODE_FONT, fontSize, lineHeight: `${lh}px`, color: '#d4d4d4', fontVariantLigatures: 'none' }}>
            {rows.map((r, idx) => {
                if (r.k === 'widget') return <React.Fragment key={idx}>{widgets[r.id] ?? null}</React.Fragment>
                const bg = r.kind === 'add' ? C.addBg : r.kind === 'del' ? C.delBg : r.sel ? 'rgba(38,79,120,0.55)' : undefined
                const [before, after] = r.cursor !== undefined ? splitToks(r.toks, r.cursor) : [r.toks, [] as Tok[]]
                return (
                    <div key={idx} style={{ display: 'flex', height: lh, position: 'relative', background: bg }}>
                        {r.act && <div style={{ position: 'absolute', inset: 0, left: gutter, border: '1px solid #282828', pointerEvents: 'none' }} />}
                        <div style={{ width: gutter - 26, flex: 'none', textAlign: 'right', color: r.act ? C.fg : C.lineNo, fontVariantNumeric: 'tabular-nums' }}>
                            {r.n ?? ''}
                        </div>
                        <div style={{ width: 26, flex: 'none', position: 'relative' }}>
                            {quickDiff && r.kind === 'add' && <div style={{ position: 'absolute', left: 5, top: 0, bottom: 0, width: 3, background: '#2ea043' }} />}
                        </div>
                        <div style={{ position: 'relative', flex: 1, whiteSpace: 'pre', minWidth: 0 }}>
                            {Array.from({ length: r.guides }).map((_, g) => (
                                <span key={g} style={{ position: 'absolute', top: 0, bottom: 0, left: `${g * tab}ch`, width: 1, background: C.guide }} />
                            ))}
                            {r.kind === 'ghost' ? <Toks toks={r.toks} ghost /> : <>
                                <Toks toks={before} />
                                {r.cursor !== undefined && <Caret lh={lh} />}
                                <Toks toks={after} ghost={r.ghostFrom !== undefined} />
                            </>}
                        </div>
                        {r.ar && <AcceptRejectInline lh={lh} />}
                    </div>
                )
            })}
        </div>
    )
}

// ─── small pieces ───────────────────────────────────────────────────────────

const FILE_ICONS: Record<string, [string, string, number?]> = {
    ts: ['TS', '#519aba'], tsx: ['⚛', '#519aba', 13], js: ['JS', '#cbcb41'], mjs: ['JS', '#cbcb41'], json: ['{}', '#cbcb41'],
    md: ['ⓘ', '#519aba', 12], py: ['py', '#519aba'], go: ['GO', '#519aba'], env: ['⚙', '#6d8086', 12], yml: ['≡', '#a074c4', 12],
    gitignore: ['◆', '#41535b', 10], lock: ['🔒', '#6d8086', 9], sql: ['DB', '#f55385'], css: ['#', '#519aba', 12], toml: ['⚙', '#6d8086', 12],
}

export const FileIcon = ({ name, size = 13 }: { name: string; size?: number }) => {
    const ext = name.startsWith('.') ? name.slice(1) : name.split('.').pop() ?? ''
    const [g, color, fs] = FILE_ICONS[ext] ?? ['▤', '#6d8086', 11]
    const isText = g.length > 1
    return (
        <span style={{
            width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color,
            fontSize: isText ? Math.round(size * 0.66) : (fs ?? size), fontWeight: isText ? 700 : 400, letterSpacing: isText ? -0.4 : 0,
            fontFamily: isText ? UI_FONT : undefined,
        }}>{g}</span>
    )
}

export const Kbd = ({ children }: { children: React.ReactNode }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', padding: '0 4px', height: 15, borderRadius: 3, fontSize: 10.5,
        background: 'rgba(128,128,128,0.17)', border: '1px solid rgba(51,51,51,0.6)', borderBottomColor: 'rgba(68,68,68,0.6)',
        boxShadow: 'inset 0 -1px 0 rgba(68,68,68,0.6)', color: C.fg, fontFamily: UI_FONT,
    }}>{children}</span>
)

// ─── window chrome ──────────────────────────────────────────────────────────

export function Frame({ width, height, children, radius = 10, style }: { width: number; height: number; children: React.ReactNode; radius?: number; style?: React.CSSProperties }) {
    return (
        <div style={{
            width, height, borderRadius: radius, overflow: 'hidden', background: C.editor, color: C.fg, fontFamily: UI_FONT, fontSize: 13,
            position: 'relative', display: 'flex', flexDirection: 'column', WebkitFontSmoothing: 'antialiased',
            ...style,
        }}>
            {children}
            <div style={{ position: 'absolute', inset: 0, borderRadius: radius, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.09)', pointerEvents: 'none', zIndex: 20 }} />
        </div>
    )
}

export function TitleBar({ title }: { title: string }) {
    const iconStyle = { width: 16, height: 16, color: C.fg, opacity: 0.85 }
    return (
        <div style={{ height: 35, flex: 'none', background: C.side, borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', position: 'relative' }}>
            <div style={{ display: 'flex', gap: 8, paddingLeft: 13 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                    <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.25)' }} />
                ))}
            </div>
            <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <VscArrowLeft style={{ ...iconStyle, opacity: 0.7 }} />
                <VscArrowRight style={{ ...iconStyle, opacity: 0.35 }} />
                <div style={{
                    width: 480, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: C.fg, fontSize: 12.5,
                }}>
                    <VscSearch style={{ width: 13, height: 13, opacity: 0.8 }} /> {title}
                </div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, paddingRight: 12 }}>
                <VscLayoutSidebarLeft style={iconStyle} />
                <VscLayoutPanel style={iconStyle} />
                <VscLayoutSidebarRight style={iconStyle} />
                <VscLayout style={iconStyle} />
            </div>
        </div>
    )
}

export function ActivityBar({ active = 'files', badge }: { active?: 'files' | 'search' | 'scm'; badge?: number }) {
    const item = (key: string, Icon: React.ComponentType<{ style?: React.CSSProperties }>, extra?: React.ReactNode) => (
        <div key={key} style={{ height: 48, width: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {active === key && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: C.accent }} />}
            <Icon style={{ width: 24, height: 24, color: active === key ? '#d7d7d7' : '#868686' }} />
            {extra}
        </div>
    )
    return (
        <div style={{ width: 48, flex: 'none', background: C.side, borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column' }}>
            {item('files', VscFiles)}
            {item('search', VscSearch)}
            {item('scm', VscSourceControl, badge ? (
                <span style={{ position: 'absolute', right: 7, bottom: 9, minWidth: 16, height: 16, borderRadius: 8, background: C.accent, color: '#fff', fontSize: 9, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{badge}</span>
            ) : null)}
            {item('debug', VscDebugAlt)}
            {item('ext', VscExtensions)}
            <div style={{ marginTop: 'auto' }} />
            {item('account', VscAccount)}
            {item('settings', VscSettingsGear)}
        </div>
    )
}

export type TreeItem = { name: string; depth: number; folder?: boolean; open?: boolean; git?: 'M' | 'U'; active?: boolean }

export function Explorer({ project, items, width = 240 }: { project: string; items: TreeItem[]; width?: number }) {
    return (
        <div style={{ width, flex: 'none', background: C.side, borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', fontSize: 13 }}>
            <div style={{ height: 35, display: 'flex', alignItems: 'center', padding: '0 8px 0 20px', fontSize: 11, letterSpacing: 0.2, color: C.fgMuted }}>
                EXPLORER <VscEllipsis style={{ marginLeft: 'auto', width: 16, height: 16 }} />
            </div>
            <div style={{ height: 22, display: 'flex', alignItems: 'center', gap: 2, padding: '0 4px', fontSize: 11, fontWeight: 700, color: C.fg }}>
                <VscChevronDown style={{ width: 16, height: 16 }} /> {project.toUpperCase()}
            </div>
            {items.map((it, i) => {
                const color = it.git === 'M' ? C.gitM : it.git === 'U' ? C.gitU : C.fg
                return (
                    <div key={i} style={{
                        height: 22, display: 'flex', alignItems: 'center', gap: 5, paddingLeft: 8 + it.depth * 12, paddingRight: 12,
                        background: it.active ? '#37373d' : undefined, color,
                    }}>
                        {it.folder
                            ? (it.open ? <VscChevronDown style={{ width: 16, height: 16, flex: 'none', color: C.fg }} /> : <VscChevronRight style={{ width: 16, height: 16, flex: 'none', color: C.fg }} />)
                            : <FileIcon name={it.name} />}
                        <span style={{ whiteSpace: 'nowrap' }}>{it.name}</span>
                        {it.git && <span style={{ marginLeft: 'auto', fontSize: 12, opacity: 0.9 }}>{it.git}</span>}
                    </div>
                )
            })}
            <div style={{ marginTop: 'auto' }}>
                {['OUTLINE', 'TIMELINE'].map((s) => (
                    <div key={s} style={{ height: 22, borderTop: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 2, padding: '0 4px', fontSize: 11, fontWeight: 700, color: C.fg }}>
                        <VscChevronRight style={{ width: 16, height: 16 }} /> {s}
                    </div>
                ))}
            </div>
        </div>
    )
}

export type TabSpec = { name: string; active?: boolean; git?: 'M' | 'U'; dirty?: boolean; preview?: boolean }

export function TabBar({ tabs, actions = true }: { tabs: TabSpec[]; actions?: boolean }) {
    return (
        <div style={{ height: 35, flex: 'none', display: 'flex', background: C.side, borderBottom: `1px solid ${C.border}`, position: 'relative' }}>
            {tabs.map((t, i) => {
                const color = t.git === 'M' ? C.gitM : t.git === 'U' ? C.gitU : t.active ? C.fgBright : C.fgMuted
                return (
                    <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px 0 12px', borderRight: `1px solid ${C.border}`,
                        background: t.active ? C.editor : C.side, position: 'relative', marginBottom: t.active ? -1 : 0, whiteSpace: 'nowrap',
                    }}>
                        {t.active && <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: C.accent }} />}
                        <FileIcon name={t.name} />
                        <span style={{ color, fontStyle: t.preview ? 'italic' : undefined, opacity: t.active || t.git ? 1 : 0.95 }}>{t.name}</span>
                        {t.git && <span style={{ color, fontSize: 12 }}>{t.git}</span>}
                        <span style={{ width: 16, display: 'inline-flex', justifyContent: 'center', color: C.fg }}>
                            {t.active ? <X style={{ width: 14, height: 14 }} /> : t.dirty ? <span style={{ width: 8, height: 8, borderRadius: 4, background: C.fg }} /> : null}
                        </span>
                    </div>
                )
            })}
            {actions && (
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, paddingRight: 12, color: C.fg }}>
                    <VscGitCompare style={{ width: 16, height: 16 }} />
                    <VscSplitHorizontal style={{ width: 16, height: 16 }} />
                    <VscEllipsis style={{ width: 16, height: 16 }} />
                </div>
            )}
        </div>
    )
}

export function Breadcrumbs({ parts, symbol }: { parts: string[]; symbol?: string }) {
    const file = parts[parts.length - 1]
    return (
        <div style={{ height: 22, flex: 'none', display: 'flex', alignItems: 'center', gap: 4, padding: '0 16px', color: '#a9a9a9', fontSize: 12.5 }}>
            {parts.slice(0, -1).map((p, i) => (
                <React.Fragment key={i}>{p}<VscChevronRight style={{ width: 14, height: 14, opacity: 0.8 }} /></React.Fragment>
            ))}
            <FileIcon name={file} size={12} />{file}
            {symbol && <><VscChevronRight style={{ width: 14, height: 14, opacity: 0.8 }} /><VscSymbolMethod style={{ width: 14, height: 14, color: '#b180d7' }} />{symbol}</>}
        </div>
    )
}

export function StatusBar({ items }: { items: { left: React.ReactNode[]; right: React.ReactNode[] } }) {
    return (
        <div style={{
            height: 22, flex: 'none', background: C.side, borderTop: `1px solid ${C.border}`, display: 'flex', alignItems: 'center',
            fontSize: 12, color: C.fg,
        }}>
            <div style={{ height: '100%', width: 34, background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <VscRemote style={{ width: 15, height: 15 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 10 }}>{items.left}</div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16, paddingRight: 12 }}>
                {items.right}
                <VscBell style={{ width: 15, height: 15 }} />
            </div>
        </div>
    )
}

export const StatusBranch = ({ branch }: { branch: string }) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <VscSourceControl style={{ width: 15, height: 15 }} /> {branch} <VscSync style={{ width: 14, height: 14, marginLeft: 4 }} />
    </span>
)
export const StatusProblems = ({ errors = 0, warnings = 0 }: { errors?: number; warnings?: number }) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <VscError style={{ width: 15, height: 15 }} /> {errors} <VscWarning style={{ width: 15, height: 15, marginLeft: 2 }} /> {warnings}
    </span>
)

// Minimap: tiny blocks for each token, with diff marks in the gutter.
export function Minimap({ rows, height, width = 64, viewport, extraLines = 0, seed = 7, marks = [] }: {
    rows: Row[]; height: number; width?: number; viewport?: { top: number; height: number }; extraLines?: number; seed?: number;
    marks?: { line: number; color: string; len?: number }[]
}) {
    let s = seed
    const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
    const palette = ['#569CD6', '#9CDCFE', '#DCDCAA', '#CE9178', '#C586C0', '#4EC9B0', '#D4D4D4', '#6A9955']
    const code = rows.filter((r): r is Extract<Row, { k: 'code' }> => r.k === 'code' && r.kind !== 'del')
    const lineH = 2
    const lines: { indent: number; blocks: { w: number; c: string }[] }[] = []
    for (let i = 0; i < extraLines; i++) {
        const blank = rand() < 0.12
        const indent = Math.floor(rand() * 4) * 2
        const blocks = blank ? [] : Array.from({ length: 1 + Math.floor(rand() * 5) }, () => ({ w: 2 + Math.floor(rand() * 9), c: palette[Math.floor(rand() * palette.length)] }))
        lines.push({ indent, blocks })
    }
    const realStart = Math.floor(extraLines * 0.55)
    const real = code.map((r) => {
        let col = 0
        const blocks: { w: number; c: string }[] = []
        for (const tk of r.toks) {
            const lead = tk.t.match(/^ */)![0].length
            if (col === 0 && lead === tk.t.length) { col += lead; continue }
            blocks.push({ w: Math.max(1, Math.round(tk.t.trim().length * 0.9)), c: tk.c ?? '#D4D4D4' })
            col += tk.t.length
        }
        const indent = (r.toks[0]?.t.match(/^ */)?.[0].length ?? 0)
        return { indent, blocks }
    })
    lines.splice(realStart, 0, ...real)
    return (
        <div style={{ width, flex: 'none', position: 'relative', height, overflow: 'hidden', boxShadow: '-6px 0 6px -6px rgba(0,0,0,0.4)' }}>
            {viewport && <div style={{ position: 'absolute', left: 0, right: 0, top: viewport.top, height: viewport.height, background: 'rgba(121,121,121,0.13)' }} />}
            {lines.slice(0, Math.floor(height / lineH)).map((l, i) => (
                <div key={i} style={{ height: lineH, display: 'flex', gap: 1, paddingLeft: 6 + l.indent, opacity: 0.55 }}>
                    {l.blocks.map((b, j) => <span key={j} style={{ width: b.w, height: 1.4, marginTop: 0.3, background: b.c, borderRadius: 0.5 }} />)}
                </div>
            ))}
            {marks.map((m, i) => <div key={i} style={{ position: 'absolute', left: 0, width: 2, top: m.line * lineH, height: (m.len ?? 3) * lineH, background: m.color }} />)}
        </div>
    )
}

// Void's bottom command bar (VoidCommandBar.tsx)
export function CommandBar({ diff, file }: { diff: [number, number]; file: [number, number] }) {
    const sep = { borderRight: `1px solid ${C.inputBorder}` }
    return (
        <div style={{
            display: 'inline-flex', alignItems: 'stretch', background: C.side, border: `1px solid ${C.inputBorder}`, borderRadius: 4,
            boxShadow: '0 4px 12px rgba(0,0,0,0.35)', fontSize: 12, color: C.fg, height: 26, overflow: 'hidden',
        }}>
            <div style={{ ...sep, display: 'flex', alignItems: 'center', gap: 4, padding: '0 10px' }}>
                <MoveUp style={{ width: 12, height: 12, opacity: 0.7 }} /> Diff {diff[0]} of {diff[1]} <MoveDown style={{ width: 12, height: 12, opacity: 0.7 }} />
            </div>
            <div style={{ ...sep, display: 'flex', alignItems: 'center', gap: 4, padding: '0 10px' }}>
                <MoveLeft style={{ width: 12, height: 12, opacity: 0.7 }} /> File {file[0]} of {file[1]} <MoveRight style={{ width: 12, height: 12, opacity: 0.7 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 10px', background: C.acceptAll, color: '#fff' }}>Accept File</div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 10px', background: C.rejectAll, color: '#fff' }}>Reject File</div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px' }}><EllipsisVertical style={{ width: 12, height: 12 }} /></div>
        </div>
    )
}

// ─── Void chat (SidebarChat.tsx) ────────────────────────────────────────────

export function ChatPanel({ width, children, footer, style }: { width?: number | string; children: React.ReactNode; footer?: React.ReactNode; style?: React.CSSProperties }) {
    return (
        <div style={{ width, flex: 'none', background: C.side, borderLeft: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', minHeight: 0, ...style }}>
            <div style={{ height: 35, flex: 'none', display: 'flex', alignItems: 'center', padding: '0 10px 0 16px', fontSize: 11, color: C.fgBright, gap: 12 }}>
                <span style={{ letterSpacing: 0.2, borderBottom: `1px solid ${C.fgBright}`, paddingBottom: 3, marginTop: 4 }}>CHAT</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, color: C.fg }}>
                    <Plus style={{ width: 16, height: 16 }} />
                    <History style={{ width: 15, height: 15 }} />
                    <Settings style={{ width: 15, height: 15 }} />
                    <X style={{ width: 16, height: 16 }} />
                </div>
            </div>
            <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', padding: '6px 12px 0 12px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gridAutoRows: 'max-content', alignContent: 'start', gap: 10, fontSize: 13, lineHeight: '19px' }}>
                {children}
            </div>
            {footer && <div style={{ flex: 'none', padding: '8px 10px 10px 10px' }}>{footer}</div>}
        </div>
    )
}

export const UserBubble = ({ children }: { children: React.ReactNode }) => (
    <div style={{ justifySelf: 'end', alignSelf: 'flex-end', maxWidth: '100%', background: C.input, color: C.fg, borderRadius: 8, padding: '7px 9px', whiteSpace: 'pre-wrap' }}>
        {children}
    </div>
)

export const Said = ({ children }: { children: React.ReactNode }) => (
    <div style={{ color: C.fg, padding: '0 2px' }}>{children}</div>
)

export const IC = ({ children }: { children: React.ReactNode }) => (
    <code style={{ fontFamily: CODE_FONT, fontSize: '0.88em', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4, padding: '0 4px' }}>{children}</code>
)

export function ToolRow({ title, desc, open, edit, children, warn, meta }: {
    title: string; desc?: string; open?: boolean; edit?: boolean; children?: React.ReactNode; warn?: boolean; meta?: React.ReactNode
}) {
    const expandable = children !== undefined
    return (
        <div style={{ border: '1px solid rgba(255,255,255,0.09)', borderRadius: 4, background: C.editor, padding: '3px 8px', overflow: 'hidden' }}>
            <div style={{ minHeight: 24, display: 'flex', alignItems: 'center', gap: 2 }}>
                {expandable
                    ? <ChevronRight style={{ width: 16, height: 16, color: C.placeholder, flex: 'none', transform: open ? 'rotate(90deg)' : undefined }} />
                    : <span style={{ width: 4 }} />}
                <span style={{ color: '#b9b9b9', whiteSpace: 'nowrap' }}>{title}</span>
                {desc && <span style={{ marginLeft: 8, color: C.fgDim, fontSize: 12, fontStyle: 'italic', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{desc}</span>}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 9, color: C.fgDim, flex: 'none', paddingLeft: 8 }}>
                    {meta}
                    {warn && <TriangleAlert style={{ width: 14, height: 14, color: C.warn }} />}
                    {edit && <>
                        <Circle style={{ width: 10, height: 10, color: '#3fb950', fill: '#3fb950' }} />
                        <FileSymlink style={{ width: 14, height: 14 }} />
                        <Copy style={{ width: 13, height: 13 }} />
                        <RotateCw style={{ width: 13, height: 13 }} />
                    </>}
                </div>
            </div>
            {open && children && <div style={{ padding: '4px 0 5px 0' }}>{children}</div>}
        </div>
    )
}

export const ToolOutput = ({ children, mono = true }: { children: React.ReactNode; mono?: boolean }) => (
    <div style={{
        background: C.side, borderRadius: 4, border: '1px solid rgba(255,255,255,0.06)', padding: '7px 9px', fontFamily: mono ? CODE_FONT : UI_FONT,
        fontSize: 11.5, lineHeight: '17px', color: C.fg, whiteSpace: 'pre',
    }}>{children}</div>
)

export const LintList = ({ items }: { items: string[] }) => (
    <div style={{ borderLeft: `2px solid ${C.warn}`, paddingLeft: 9, display: 'flex', flexDirection: 'column', gap: 2, fontSize: 11.5, color: C.fgDim }}>
        {items.map((t, i) => <div key={i} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t}</div>)}
    </div>
)

export const Checkpoint = ({ current }: { current?: boolean }) => (
    <div style={{ display: 'flex', justifyContent: 'center', fontSize: 11.5, color: current ? C.fgBright : C.fgDim, padding: '1px 0' }}>
        <span style={current ? { background: 'rgba(255,255,255,0.08)', borderRadius: 4, padding: '1px 8px' } : undefined}>Checkpoint</span>
    </div>
)

export const ChangesSummary = ({ files }: { files: { name: string; diffs: number }[] }) => {
    const row = (left: React.ReactNode, key: string, bold?: boolean) => (
        <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 24, padding: '0 10px', fontSize: 12, color: bold ? C.fg : C.fgMuted }}>
            {left}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, color: C.fgMuted }}>
                <X style={{ width: 14, height: 14 }} />
                <Check style={{ width: 14, height: 14 }} />
                <span style={{ fontSize: 11.5 }}>Done</span>
                <Circle style={{ width: 8, height: 8 }} />
            </div>
        </div>
    )
    return (
        <div style={{ background: C.editor, border: '1px solid rgba(255,255,255,0.09)', borderBottom: 'none', borderRadius: '6px 6px 0 0', margin: '0 6px', paddingTop: 2 }}>
            {files.map((f) => row(<><span style={{ color: C.fg }}>{f.name}</span><span>{f.diffs} {f.diffs === 1 ? 'diff' : 'diffs'}</span></>, f.name))}
            {row(<><ChevronUp style={{ width: 14, height: 14 }} />{files.length} {files.length === 1 ? 'file' : 'files'} with changes</>, 'total', true)}
        </div>
    )
}

// ReasoningOptionSlider + VoidSlider size "xs" (SidebarChat.tsx, inputs.tsx). Token-budget models use a
// 50px slider and "<n> tokens"; effort models (o3, Grok) use a 30px slider and "Low" / "Medium" / "High".
export type ThinkingSpec = { value: string; pct: number; width?: number }

export const ThinkingSlider = ({ value, pct, width = 50 }: ThinkingSpec) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, lineHeight: '14px', color: C.placeholder }}>
        <span style={{ display: 'inline-block', width: 40, paddingRight: 4 }}>Thinking</span>
        <span style={{ position: 'relative', flex: 'none', width, height: 4, borderRadius: 2, background: C.side }}>
            <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 2, background: C.fg }} />
            <span style={{
                position: 'absolute', left: `${pct}%`, top: '50%', width: 10, height: 10, borderRadius: 5, background: C.fg, border: `1px solid ${C.fg}`,
                transform: 'translate(-50%, -50%)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -2px rgba(0,0,0,0.3)',
            }} />
        </span>
        <span>{value}</span>
    </div>
)

// A staged file or folder above the chat text (SelectedFiles in SidebarChat.tsx)
export const Chip = ({ name, folder }: { name: string; folder?: boolean }) => {
    const Icon = folder ? Folder : File
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4, padding: '0 4px', fontSize: 10, lineHeight: '18px', whiteSpace: 'nowrap',
            color: C.fg, border: '1px solid rgba(204,204,204,0.3)', borderRadius: 2,
        }}>
            <Icon style={{ width: 10, height: 10 }} />
            {name}
            <X style={{ width: 10, height: 10, strokeWidth: 2 }} />
        </span>
    )
}

// The @-mention menu (VoidInputBox2 in inputs.tsx): header shows the typed filter, folders list first.
export function MentionMenu({ filter, items, selected, style }: {
    filter?: string; items: { name: string; path?: string; folder?: boolean; more?: boolean }[]; selected: number; style?: React.CSSProperties
}) {
    const border = '1px solid rgba(204,204,204,0.15)'
    return (
        <div style={{
            position: 'absolute', zIndex: 10, background: '#1a1a1a', border, borderRadius: 4, overflow: 'hidden', fontSize: 13, lineHeight: '18px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)', ...style,
        }}>
            {filter !== undefined && (
                <div style={{ padding: '4px 8px', color: C.fg, borderBottom: border }}>{filter || <span style={{ opacity: 0.5 }}>Enter text to filter...</span>}</div>
            )}
            {items.map((it, i) => {
                const Icon = it.folder ? Folder : File
                const on = i === selected
                return (
                    <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 8, padding: '4px 12px', whiteSpace: 'nowrap',
                        background: on ? '#3b82f6' : undefined, color: on ? 'rgba(255,255,255,0.8)' : C.fg,
                    }}>
                        <Icon style={{ width: 12, height: 12, flex: 'none' }} />
                        <span>{it.name}</span>
                        {it.path && <span style={{ opacity: 0.6, fontSize: 11 }}>{it.path}</span>}
                        {it.more && <ChevronRight style={{ width: 12, height: 12 }} />}
                    </div>
                )
            })}
        </div>
    )
}

export function ChatInput({ mode = 'Agent', model, text, placeholder = '@ to mention, ⌘L to add a selection. Enter instructions...', thinking, modeOpen, modelOpen, above, chips, caret, overlay }: {
    mode?: string; model: string; text?: React.ReactNode; placeholder?: string; thinking?: ThinkingSpec; modeOpen?: React.ReactNode; modelOpen?: React.ReactNode; above?: React.ReactNode
    chips?: React.ReactNode; caret?: boolean; overlay?: React.ReactNode
}) {
    return (
        <div style={{ position: 'relative' }}>
            {above}
            <div style={{ background: '#222222', border: `1px solid ${C.inputBorder}`, borderRadius: 8, padding: '8px 10px 8px 10px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {chips && <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 2px', marginBottom: -4 }}>{chips}</div>}
                <div style={{ position: 'relative', minHeight: 38, fontSize: 13, lineHeight: '19px', color: text ? C.fg : C.placeholder }}>
                    {text ?? placeholder}
                    {caret && <span style={{ display: 'inline-block', width: 1, height: 15, marginLeft: 1, verticalAlign: 'text-bottom', background: C.fgBright }} />}
                    {overlay}
                </div>
                {thinking && <ThinkingSlider {...thinking} />}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: C.fgMuted, position: 'relative' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, border: `1px solid ${C.inputBorder}`, borderRadius: 4, padding: '1px 4px 1px 6px', color: C.fg }}>
                        {mode} <ChevronDown style={{ width: 12, height: 12 }} />
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: C.fg }}>
                        {model} <ChevronDown style={{ width: 12, height: 12 }} />
                    </span>
                    <span style={{
                        marginLeft: 'auto', width: 24, height: 24, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: text ? '#ffffff' : '#5a5a5a', color: text ? '#111' : '#2a2a2a',
                    }}>
                        <ArrowUp style={{ width: 15, height: 15, strokeWidth: 2.5 }} />
                    </span>
                    {modeOpen}
                    {modelOpen}
                </div>
            </div>
        </div>
    )
}

// Dropdown list used by Void's mode / model pickers (VoidCustomDropdownBox)
export function DropdownList({ items, selected, width = 280, style }: {
    items: { name: string; detail?: string }[]; selected: number; width?: number; style?: React.CSSProperties
}) {
    return (
        <div style={{
            position: 'absolute', width, background: '#252526', border: `1px solid ${C.inputBorder}`, borderRadius: 6, padding: 4,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)', zIndex: 10, fontSize: 12.5, ...style,
        }}>
            {items.map((it, i) => (
                <div key={i} style={{
                    height: 26, display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px', borderRadius: 4,
                    background: i === selected ? '#04395e' : undefined, outline: i === selected ? `1px solid ${C.accent}` : undefined,
                    color: i === selected ? '#ffffff' : C.fg,
                }}>
                    <span style={{ whiteSpace: 'nowrap' }}>{it.name}</span>
                    {it.detail && <span style={{ marginLeft: 'auto', color: i === selected ? '#c8d8e8' : C.fgDim, whiteSpace: 'nowrap', fontSize: 11.5 }}>{it.detail}</span>}
                </div>
            ))}
        </div>
    )
}
