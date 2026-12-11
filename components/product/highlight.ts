// Server-side syntax highlighting for the product shots.
// Uses Shiki with VS Code's own Dark+ theme, then applies VS Code's default
// bracket-pair colorization so code looks exactly like it does in the editor.

import { codeToTokens, type BundledLanguage } from 'shiki'

export type Tok = { t: string; c?: string; i?: boolean }

const BRACKET_COLORS = ['#FFD700', '#DA70D6', '#179FFF']
// strings, comments, regex: brackets inside these are not colorized
const NO_BRACKETS = new Set(['#CE9178', '#6A9955', '#D16969'])

export async function tokenize(code: string, lang: BundledLanguage): Promise<Tok[][]> {
    const { tokens } = await codeToTokens(code, { lang, theme: 'dark-plus' })
    let depth = 0
    return tokens.map((line) => {
        const out: Tok[] = []
        for (const tk of line) {
            const c = tk.color?.toUpperCase()
            const i = !!(tk.fontStyle && tk.fontStyle & 1)
            // template-literal `${ }` keeps its keyword color
            if (!c || NO_BRACKETS.has(c) || (c === '#569CD6' && (tk.content === '${' || tk.content === '}'))) {
                out.push({ t: tk.content, c, i })
                continue
            }
            let buf = ''
            for (const ch of tk.content) {
                if (ch === '(' || ch === '[' || ch === '{') {
                    if (buf) out.push({ t: buf, c, i })
                    buf = ''
                    out.push({ t: ch, c: BRACKET_COLORS[depth % 3] })
                    depth++
                } else if (ch === ')' || ch === ']' || ch === '}') {
                    if (buf) out.push({ t: buf, c, i })
                    buf = ''
                    depth = Math.max(0, depth - 1)
                    out.push({ t: ch, c: BRACKET_COLORS[depth % 3] })
                } else {
                    buf += ch
                }
            }
            if (buf) out.push({ t: buf, c, i })
        }
        return out
    })
}
