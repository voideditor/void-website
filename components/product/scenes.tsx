/* eslint-disable @next/next/no-img-element */
// Product shot compositions. Each scene renders at a fixed CSS size and is
// captured at 2x by scripts/render-shots.mjs into public/product/<id>.png.

import React from 'react'
import { X, ArrowUp, ChevronDown, ChevronLeft, ChevronRight, Ellipsis, Check } from 'lucide-react'
import { VscSparkle, VscCheck, VscRefresh, VscEllipsis, VscChevronDown, VscChevronRight } from 'react-icons/vsc'
import {
    C, UI_FONT, CODE_FONT, code, CodeView, Frame, TitleBar, ActivityBar, Explorer, TabBar, Breadcrumbs, StatusBar,
    StatusBranch, StatusProblems, Minimap, CommandBar, ChatPanel, UserBubble, Said, IC, ToolRow, ToolOutput, LintList,
    Checkpoint, ChangesSummary, ChatInput, DropdownList, Kbd, Chip, MentionMenu, FileIcon,
} from './kit'

// ─── hero: the full editor ──────────────────────────────────────────────────

const HERO_CODE = `
  import type { Request, Response, NextFunction } from 'express'
  import crypto from 'node:crypto'
  import { redis } from '../lib/redis'

  export type RateLimitOptions = {
    /** Max requests allowed inside the window */
    limit: number
    /** Window length in milliseconds */
    windowMs: number
    /** Bucket key for a request (defaults to the API key, then IP) */
    keyFor?: (req: Request) => string
  }

  const byApiKey = (req: Request) => req.header('x-api-key') ?? req.ip ?? ''

  export function rateLimit(opts: RateLimitOptions) {
    const { limit, windowMs, keyFor = byApiKey } = opts

    return async (req: Request, res: Response, next: NextFunction) => {
      const key = \`rl:\${keyFor(req)}\`
-     const count = await redis.incr(key) ⟦ar⟧
-     if (count === 1) await redis.pexpire(key, windowMs)
-     if (count > limit) {
+     const now = Date.now()
+     await redis.zremrangebyscore(key, 0, now - windowMs)
+     const count = await redis.zcard(key)
+     if (count >= limit) {
        res.setHeader('Retry-After', Math.ceil(windowMs / 1000))
        return res.status(429).json({ error: 'rate_limited' })
      }

+     const member = \`\${now}:\${crypto.randomUUID()}\` ⟦ar⟧
+     await redis.zadd(key, now, member)
+     await redis.pexpire(key, windowMs) ⟦act⟧
      next()
    }
  }
`

export async function HeroScene() {
    const rows = await code(HERO_CODE, 'typescript')
    const W = 1440, H = 900
    const editorH = H - 35 - 22
    return (
        <Frame width={W} height={H}>
            <TitleBar title="api-server" />
            <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
                <ActivityBar active="files" badge={1} />
                <Explorer project="api-server" width={220} items={[
                    { name: '.github', depth: 0, folder: true },
                    { name: 'node_modules', depth: 0, folder: true },
                    { name: 'src', depth: 0, folder: true, open: true },
                    { name: 'lib', depth: 1, folder: true, open: true },
                    { name: 'redis.ts', depth: 2 },
                    { name: 'stripe.ts', depth: 2 },
                    { name: 'middleware', depth: 1, folder: true, open: true },
                    { name: 'auth.ts', depth: 2 },
                    { name: 'rateLimit.ts', depth: 2, git: 'M', active: true },
                    { name: 'routes', depth: 1, folder: true, open: true },
                    { name: 'charges.ts', depth: 2 },
                    { name: 'customers.ts', depth: 2 },
                    { name: 'webhooks.ts', depth: 2 },
                    { name: 'server.ts', depth: 1 },
                    { name: 'test', depth: 0, folder: true, open: true },
                    { name: 'charges.test.ts', depth: 1 },
                    { name: 'rateLimit.test.ts', depth: 1 },
                    { name: '.env', depth: 0 },
                    { name: '.gitignore', depth: 0 },
                    { name: 'package.json', depth: 0 },
                    { name: 'README.md', depth: 0 },
                    { name: 'tsconfig.json', depth: 0 },
                ]} />
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', background: C.editor, position: 'relative' }}>
                    <TabBar tabs={[
                        { name: 'rateLimit.ts', active: true, git: 'M' },
                        { name: 'charges.ts' },
                        { name: 'server.ts' },
                    ]} />
                    <Breadcrumbs parts={['src', 'middleware', 'rateLimit.ts']} symbol="rateLimit" />
                    <div style={{ display: 'flex', flex: 1, minHeight: 0, paddingTop: 2 }}>
                        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                            <CodeView rows={rows} />
                        </div>
                        <Minimap rows={rows} height={editorH - 59} width={70} viewport={{ top: 0, height: 78 }}
                            marks={[{ line: 20, color: '#f14c4c', len: 3 }, { line: 23, color: '#2ea043', len: 4 }, { line: 32, color: '#2ea043', len: 3 }]} />
                    </div>
                    <div style={{ position: 'absolute', left: 0, right: 70, bottom: 22, display: 'flex', justifyContent: 'center' }}>
                        <CommandBar diff={[1, 2]} file={[1, 1]} />
                    </div>
                </div>
                <ChatPanel width={412}
                    footer={<ChatInput mode="Agent" model="claude-sonnet-4" above={<ChangesSummary files={[{ name: 'rateLimit.ts', diffs: 2 }]} />} />}
                >
                    <UserBubble>We need to change the rate limiter for charges to be sliding window (instead of rolling). Make the change and make sure all tests pass.</UserBubble>
                    <Said>I&apos;ll start with the current limiter and where it&apos;s used.</Said>
                    <ToolRow title="Read file" desc="rateLimit.ts" />
                    <ToolRow title="Searched" desc={'"rateLimit("'} meta={<span style={{ fontSize: 12 }}>3 results</span>} />
                    <ToolRow title="Read file" desc="test/rateLimit.test.ts" />
                    <Said>It&apos;s a fixed-window counter (<IC>INCR</IC> + <IC>PEXPIRE</IC>), so a client can send up to twice the limit across a window boundary. I&apos;ll keep request timestamps in a sorted set instead.</Said>
                    <Checkpoint />
                    <ToolRow title="Edited file" desc="rateLimit.ts" edit />
                    <ToolRow title="Read lint errors" desc="rateLimit.ts" meta={<span style={{ fontSize: 12 }}>No errors</span>} />
                    <ToolRow title="Ran terminal" desc="npm test -- rateLimit" open>
                        <ToolOutput>{`PASS  test/rateLimit.test.ts
  ✓ allows 100 requests per window (38 ms)
  ✓ returns 429 on the 101st request (11 ms)
  ✓ does not reset at the window boundary (64 ms)

Tests:  3 passed, 3 total`}</ToolOutput>
                    </ToolRow>
                    <Said>Done. Requests are now counted over a sliding 60 second window, and all 3 tests pass.</Said>
                </ChatPanel>
            </div>
            <StatusBar items={{
                left: [<StatusBranch key="b" branch="main*" />, <StatusProblems key="p" />],
                right: [<span key="l">Ln 32, Col 41</span>, <span key="s">Spaces: 2</span>, <span key="e">UTF-8</span>, <span key="f">LF</span>, <span key="t">{'{ }'} TypeScript</span>],
            }} />
        </Frame>
    )
}

// ─── editor crop helper ─────────────────────────────────────────────────────

function EditorCrop({ width, height, tabs, crumbs, symbol, children, below }: {
    width: number; height: number; tabs: React.ComponentProps<typeof TabBar>['tabs']; crumbs: string[]; symbol?: string; children: React.ReactNode; below?: React.ReactNode
}) {
    return (
        <Frame width={width} height={height}>
            <TabBar tabs={tabs} />
            <Breadcrumbs parts={crumbs} symbol={symbol} />
            <div style={{ flex: 1, minHeight: 0, display: 'flex', position: 'relative', paddingTop: 4 }}>
                {children}
                {below}
            </div>
        </Frame>
    )
}

// ─── Tab autocomplete ───────────────────────────────────────────────────────

const TAB_CODE = `
  from dataclasses import dataclass


  @dataclass
  class Node:
      value: int
      left: "Node | None" = None
      right: "Node | None" = None


  def level_order(root: Node | None) -> list[list[int]]:
      """Node values grouped by depth, top to bottom."""
      if root is None:
          return []

@@ hint
      ⟨|~⟩levels, queue = [], [root] ⟦act⟧
~     while queue:
~         levels.append([n.value for n in queue])
~         queue = [c for n in queue for c in (n.left, n.right) if c]
~     return levels
`

const InlineHint = () => (
    <div style={{ position: 'relative', height: 0 }}>
        <div style={{
            position: 'absolute', left: 64 + 4 * 7.8, top: -20, display: 'flex', alignItems: 'center', gap: 6, height: 20, padding: '0 6px',
            background: '#202020', border: '1px solid #454545', borderRadius: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.36)',
            fontFamily: UI_FONT, fontSize: 11.5, color: C.fg, zIndex: 5, whiteSpace: 'nowrap',
        }}>
            <ChevronLeft style={{ width: 14, height: 14, opacity: 0.6 }} />
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>1/1</span>
            <ChevronRight style={{ width: 14, height: 14, opacity: 0.6 }} />
            <span style={{ width: 1, height: 14, background: '#454545', margin: '0 2px' }} />
            Accept <Kbd>Tab</Kbd>
            <span style={{ marginLeft: 4 }}>Accept Word</span> <Kbd>⌘→</Kbd>
            <Ellipsis style={{ width: 14, height: 14, opacity: 0.7, marginLeft: 2 }} />
        </div>
    </div>
)

export async function TabScene() {
    const rows = await code(TAB_CODE, 'python', { tab: 4, start: 1 })
    return (
        <div style={{ zoom: 1.25 }}>
            <EditorCrop width={640} height={472} tabs={[{ name: 'tree.py', active: true, git: 'M' }, { name: 'test_tree.py' }]} crumbs={['algos', 'tree.py']} symbol="level_order">
                <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                    <CodeView rows={rows} tab={4} widgets={{ hint: <InlineHint /> }} quickDiff={false} />
                </div>
            </EditorCrop>
        </div>
    )
}

// ─── Quick Edit (Cmd+K) ─────────────────────────────────────────────────────

const QUICK_CODE = `
  type Plan = { id: string; name: string; price: number; popular?: boolean }

  export function PricingPlans({ plans }: { plans: Plan[] }) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-semibold">Pricing</h2>
@@ cmdk
-       <div className="mt-8 flex flex-col gap-4"> ⟦ar⟧
+       <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
-           <PlanCard key={plan.id} plan={plan} /> ⟦ar⟧
+           <PlanCard key={plan.id} plan={plan} featured={plan.popular} />
          ))}
        </div>
      </section>
    )
  }
`

const QuickEditBox = ({ prompt, model }: { prompt: string; model: string }) => (
    <div style={{ padding: '6px 0 8px 0', fontFamily: UI_FONT }}>
        <div style={{
            marginLeft: 6 * 7.8 + 64, marginRight: 18, background: '#2b2b2b', border: '1px solid #474747', borderRadius: 8,
            padding: '9px 10px 8px 12px', boxShadow: '0 4px 14px rgba(0,0,0,0.25)', position: 'relative',
        }}>
            <X style={{ position: 'absolute', right: 9, top: 9, width: 14, height: 14, color: C.fgMuted }} />
            <div style={{ fontSize: 13.5, lineHeight: '20px', color: C.fgBright, paddingRight: 24 }}>{prompt}</div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 8, fontSize: 12, color: C.fgMuted, gap: 3 }}>
                {model} <ChevronDown style={{ width: 12, height: 12 }} />
                <span style={{ marginLeft: 'auto', width: 22, height: 22, borderRadius: 11, background: '#fff', color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowUp style={{ width: 14, height: 14, strokeWidth: 2.5 }} />
                </span>
            </div>
        </div>
    </div>
)

export async function QuickEditScene() {
    const rows = await code(QUICK_CODE, 'tsx', { start: 12 })
    return (
        <div style={{ zoom: 1.2 }}>
            <EditorCrop width={680} height={440} tabs={[{ name: 'PricingPlans.tsx', active: true, git: 'M' }, { name: 'PlanCard.tsx' }]} crumbs={['app', 'pricing', 'PricingPlans.tsx']} symbol="PricingPlans">
                <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                    <CodeView rows={rows} widgets={{ cmdk: <QuickEditBox prompt="Make this a 3-column grid on desktop and feature the popular plan" model="claude-sonnet-4" /> }} />
                </div>
            </EditorCrop>
        </div>
    )
}

// ─── Agent mode ─────────────────────────────────────────────────────────────

export function AgentScene() {
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={744}>
                <ChatPanel width="100%" style={{ borderLeft: 'none', flex: 1 }}
                    footer={<ChatInput mode="Agent" model="claude-opus-4" thinking={{ value: '8192 tokens', pct: 100 }} />}
                >
                    <UserBubble>npm test is failing on the date parser. Can you fix it?</UserBubble>
                    <ToolRow title="Ran terminal" desc="npm test" open warn>
                        <ToolOutput>{`FAIL  src/parseDate.test.ts
  ✕ parses ISO week dates (4 ms)
Tests:  1 failed, 11 passed, 12 total`}</ToolOutput>
                    </ToolRow>
                    <Said>The parser reads <IC>2025-W03-2</IC> as an ordinal date. I&apos;ll add a branch for ISO week dates.</Said>
                    <ToolRow title="Read file" desc="src/parseDate.ts" />
                    <Checkpoint />
                    <ToolRow title="Edited file" desc="parseDate.ts" edit />
                    <ToolRow title="Read lint errors" desc="parseDate.ts" open>
                        <LintList items={["Lines 42-42: 'isoWeekStart' is declared but its value is never read."]} />
                    </ToolRow>
                    <ToolRow title="Edited file" desc="parseDate.ts" edit />
                    <ToolRow title="Ran terminal" desc="npm test" open>
                        <ToolOutput>{`Tests:  12 passed, 12 total`}</ToolOutput>
                    </ToolRow>
                    <Said>Fixed. Week dates go through <IC>isoWeekStart()</IC> now, and all 12 tests pass.</Said>
                </ChatPanel>
            </Frame>
        </div>
    )
}

// ─── Checkpoints ────────────────────────────────────────────────────────────

export function CheckpointsScene() {
    const ghost: React.CSSProperties = { opacity: 0.45, display: 'flex', flexDirection: 'column', gap: 10 }
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={400}>
                <ChatPanel width="100%" style={{ borderLeft: 'none', flex: 1 }}
                    footer={<ChatInput mode="Agent" model="claude-sonnet-4" />}
                >
                    <UserBubble>Add a dark mode toggle to the navbar.</UserBubble>
                    <ToolRow title="Edited file" desc="Navbar.tsx" edit />
                    <Checkpoint current />
                    <div style={ghost}>
                        <UserBubble>Also remember the choice in localStorage.</UserBubble>
                        <ToolRow title="Created" desc="useTheme.ts" />
                        <ToolRow title="Edited file" desc="Navbar.tsx" edit />
                    </div>
                </ChatPanel>
            </Frame>
        </div>
    )
}

// ─── Lint errors ────────────────────────────────────────────────────────────

export function LintScene() {
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={400}>
                <ChatPanel width="100%" style={{ borderLeft: 'none', flex: 1 }}>
                    <ToolRow title="Edited file" desc="Checkout.tsx" edit />
                    <ToolRow title="Read lint errors" desc="Checkout.tsx" open warn>
                        <LintList items={[
                            "Lines 12-12: Cannot find name 'formatPrice'.",
                            "Lines 27-27: Property 'currency' does not exist on type 'CartItem'.",
                            "Lines 31-31: 'total' is declared but its value is never read.",
                        ]} />
                    </ToolRow>
                    <Said>All three came from my edit. I&apos;ll import <IC>formatPrice</IC>, read the currency from the cart, and drop the unused <IC>total</IC>.</Said>
                    <ToolRow title="Edited file" desc="Checkout.tsx" edit />
                    <ToolRow title="Read lint errors" desc="Checkout.tsx" meta={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#3fb950' }}><Check style={{ width: 13, height: 13 }} />No errors</span>} />
                    <Said>Clean now.</Said>
                </ChatPanel>
            </Frame>
        </div>
    )
}

// ─── Fast Apply on a large file ─────────────────────────────────────────────

const APPLY_CODE = `
  func (s *Server) handleUpload(w http.ResponseWriter, r *http.Request) {
  	ctx, cancel := context.WithTimeout(r.Context(), 30*time.Second)
  	defer cancel()

- 	file, header, err := r.FormFile("file") ⟦ar⟧
+ 	r.Body = http.MaxBytesReader(w, r.Body, s.cfg.MaxUploadBytes)
+ 	file, header, err := r.FormFile("file")
  	if err != nil {
- 		http.Error(w, "bad upload", 400) ⟦ar⟧
+ 		s.writeError(w, http.StatusBadRequest, "invalid_upload", err)
  		return
  	}
  	defer file.Close()

  	key := path.Join(s.cfg.Bucket, uuid.NewString(), header.Filename)
  	if err := s.store.Put(ctx, key, file, header.Size); err != nil {
  		s.writeError(w, http.StatusBadGateway, "store_failed", err)
  		return
  	}
  	s.writeJSON(w, http.StatusCreated, map[string]string{"key": key})
`

export async function ApplyScene() {
    const rows = await code(APPLY_CODE, 'go', { tab: 4, start: 1241 })
    return (
        <div style={{ zoom: 1.15 }}>
            <EditorCrop width={700} height={520} tabs={[{ name: 'server.go', active: true, git: 'M' }, { name: 'store.go', git: 'M' }]} crumbs={['internal', 'api', 'server.go']} symbol="handleUpload"
                below={<div style={{ position: 'absolute', left: 0, right: 64, bottom: 16, display: 'flex', justifyContent: 'center' }}><CommandBar diff={[2, 5]} file={[1, 2]} /></div>}
            >
                <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                    <CodeView rows={rows} tab={4} gutter={70} />
                </div>
                <Minimap rows={rows} height={459} width={64} extraLines={230} viewport={{ top: 196, height: 46 }} seed={11}
                    marks={[{ line: 22, color: '#2ea043' }, { line: 61, color: '#f14c4c', len: 2 }, { line: 61, color: '#2ea043', len: 2 }, { line: 103, color: '#2ea043', len: 3 }, { line: 103, color: '#f14c4c', len: 1 }, { line: 104, color: '#2ea043', len: 3 }, { line: 140, color: '#2ea043', len: 4 }]} />
            </EditorCrop>
        </div>
    )
}

// ─── Any model ──────────────────────────────────────────────────────────────

export function ModelsScene() {
    const models = [
        { name: 'claude-opus-4', detail: 'anthropic' },
        { name: 'claude-sonnet-4', detail: 'anthropic' },
        { name: 'gpt-4.1', detail: 'openAI' },
        { name: 'o3', detail: 'openAI' },
        { name: 'gemini-2.5-pro', detail: 'gemini' },
        { name: 'grok-3', detail: 'xAI' },
        { name: 'deepseek-r1:14b', detail: 'ollama' },
        { name: 'qwen2.5-coder:7b', detail: 'ollama' },
        { name: 'devstral:24b', detail: 'ollama' },
        { name: 'Llama-3.3-70B-Instruct', detail: 'vLLM' },
    ]
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={420}>
                <ChatPanel width="100%" style={{ borderLeft: 'none', flex: 1 }}
                    footer={<ChatInput mode="Agent" model="deepseek-r1:14b" text="Explain what this migration does before I run it."
                        modelOpen={<DropdownList items={models} selected={6} width={300} style={{ left: 66, bottom: 26 }} />} />}
                >
                    <UserBubble>Add an index on orders.customer_id.</UserBubble>
                </ChatPanel>
            </Frame>
        </div>
    )
}

// ─── VS Code settings transfer (onboarding) ─────────────────────────────────

export function ImportScene() {
    const btn: React.CSSProperties = {
        width: '100%', height: 36, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13,
        background: '#2b2b2b', border: '1px solid #3c3c3c', color: C.fg,
    }
    return (
        <div style={{ zoom: 1.2 }}>
            <Frame width={640} height={420} style={{ background: C.side }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 40px' }}>
                    <img src="/void/logo_cube_noshadow.png" alt="" style={{ width: 52, height: 'auto', opacity: 0.95, marginBottom: 18 }} />
                    <div style={{ fontSize: 34, fontWeight: 300, color: C.fgBright, letterSpacing: -0.3 }}>Settings and Themes</div>
                    <div style={{ color: C.placeholder, marginTop: 12, marginBottom: 22 }}>Transfer your settings from an existing editor?</div>
                    <div style={{ width: 300, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ ...btn, background: C.accent, borderColor: '#1a8ae6', color: '#fff' }}>Transfer from VS Code</div>
                        <div style={btn}>Transfer from Cursor</div>
                        <div style={btn}>Transfer from Windsurf</div>
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '0 22px 20px', fontSize: 13 }}>
                    <span style={{ padding: '6px 14px', borderRadius: 4, color: C.fgMuted }}>Previous</span>
                    <span style={{ padding: '6px 14px', borderRadius: 4, background: '#2b2b2b', border: '1px solid #3c3c3c', color: C.fg }}>Enter the Void</span>
                </div>
            </Frame>
        </div>
    )
}

// ─── MCP servers (Void's Settings → MCP, Settings.tsx MCPServerComponent) ───

const McpSwitch = ({ on }: { on: boolean }) => (
    <span style={{ position: 'relative', flex: 'none', width: 28, height: 16, borderRadius: 8, background: on ? '#ffffff' : '#52525b' }}>
        <span style={{ position: 'absolute', top: 3, left: on ? 14 : 2, width: 10, height: 10, borderRadius: 5, background: '#18181b', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }} />
    </span>
)

const McpServer = ({ name, on, tools = [], command }: { name: string; on: boolean; tools?: string[]; command?: string }) => (
    <div style={{ border: '1px solid rgba(204,204,204,0.2)', background: C.input, padding: '12px 16px', borderRadius: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: 4, background: on ? '#22c55e' : C.placeholder }} />
                <span style={{ fontSize: 11, fontWeight: 500, color: C.fg }}>{name}</span>
            </div>
            <McpSwitch on={on} />
        </div>
        {on && <>
            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {tools.map((t) => <span key={t} style={{ padding: '2px 8px', background: C.side, color: C.placeholder, borderRadius: 2, fontSize: 10 }}>{t}</span>)}
            </div>
            {command && (
                <div style={{ marginTop: 12 }}>
                    <div style={{ fontSize: 10, color: C.placeholder, marginBottom: 4 }}>Command:</div>
                    <div style={{ padding: '4px 8px', background: C.side, color: C.fg, borderRadius: 2, fontSize: 10, fontFamily: CODE_FONT, whiteSpace: 'nowrap', overflow: 'hidden' }}>{command}</div>
                </div>
            )}
        </>}
    </div>
)

export function McpScene() {
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={426}>
                <div style={{ flex: 1, padding: '18px 22px', lineHeight: '18.2px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 20, lineHeight: '28px' }}>MCP</div>
                    <div style={{ color: C.placeholder, marginTop: 8 }}>Use Model Context Protocol to provide Agent mode with more tools.</div>
                    <div style={{ marginTop: 16, width: 192, padding: '4px 16px', textAlign: 'center', background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>Add MCP Server</div>
                    <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <McpServer name="context7" on tools={['resolve-library-id', 'get-library-docs']} command="npx -y @upstash/context7-mcp" />
                        <McpServer name="postgres" on tools={['query']} command="npx -y @modelcontextprotocol/server-postgres postgresql://localhost:5432/shop" />
                    </div>
                </div>
            </Frame>
        </div>
    )
}

// ─── @file and @folder (new thread, so the input sits at the top) ───────────

export function MentionsScene() {
    const thread = (title: string, n: number, when: string) => (
        <div key={title} style={{
            display: 'flex', justifyContent: 'space-between', gap: 4, padding: '4px 8px', borderRadius: 4, fontSize: 11, lineHeight: '18px',
            background: 'rgba(212,212,216,0.05)', color: C.placeholder, opacity: 0.8,
        }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
            <span style={{ opacity: 0.6, flex: 'none' }}><span style={{ opacity: 0.6 }}>{n}</span> {when}</span>
        </div>
    )
    return (
        <div style={{ zoom: 1.15 }}>
            <Frame width={460} height={426}>
                <ChatPanel width="100%" style={{ borderLeft: 'none', flex: 1 }}>
                    <div style={{ padding: '26px 4px 0' }}>
                        <ChatInput mode="Agent" model="claude-sonnet-4"
                            chips={<><Chip name="stripe.ts" /><Chip name="webhooks" folder /></>}
                            text="Add retries with backoff to every Stripe call in @" caret
                            overlay={<MentionMenu filter="billing" selected={0} style={{ left: 0, right: 0, top: 'calc(100% + 2px)' }} items={[
                                { name: 'billing', path: '/src/billing', folder: true },
                                { name: 'billing', path: '/test/billing', folder: true },
                                { name: 'billing.ts', path: 'src/config/billing.ts' },
                                { name: 'billingPortal.ts', path: 'src/routes/billingPortal.ts' },
                            ]} />}
                        />
                        <div style={{ paddingTop: 32, marginBottom: 8, color: C.placeholder }}>Previous Threads</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {thread('We need to change the rate limiter for charges to be sliding window (instead of rolling). Make the change and make sure all tests pass.', 12, 'Today')}
                            {thread('Why are some charges created twice?', 6, 'Today')}
                            {thread('Add an index on orders.customer_id.', 4, 'Yesterday')}
                            <div style={{ padding: 4, fontSize: 10, lineHeight: '18px', color: C.placeholder, opacity: 0.8 }}>Show 9 more...</div>
                        </div>
                    </div>
                </ChatPanel>
            </Frame>
        </div>
    )
}

// ─── AI commit messages (Source Control input, voidSCMService.ts) ───────────

const COMMIT_H = 320

export function CommitScene() {
    const viewHeader: React.CSSProperties = { height: 22, flex: 'none', display: 'flex', alignItems: 'center', gap: 2, padding: '0 8px 0 4px', fontSize: 11, fontWeight: 700, color: C.fg }
    const icon = { width: 16, height: 16 }
    const resource = (name: string, dir: string) => (
        <div key={name} style={{ height: 22, display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px 0 28px' }}>
            <FileIcon name={name} />
            <span style={{ color: C.gitM, whiteSpace: 'nowrap' }}>{name}</span>
            <span style={{ color: C.fgDim, fontSize: 12, whiteSpace: 'nowrap' }}>{dir}</span>
            <span style={{ marginLeft: 'auto', color: C.gitM, fontSize: 12 }}>M</span>
        </div>
    )
    return (
        <div style={{ zoom: 1.4375 }}>
            <Frame width={368} height={COMMIT_H} style={{ background: C.side }}>
                <div style={{ height: 35, flex: 'none', display: 'flex', alignItems: 'center', padding: '0 8px 0 20px', fontSize: 11, letterSpacing: 0.2, color: C.fgMuted }}>
                    SOURCE CONTROL <VscEllipsis style={{ ...icon, marginLeft: 'auto' }} />
                </div>
                <div style={viewHeader}>
                    <VscChevronDown style={icon} /> CHANGES
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, fontWeight: 400 }}>
                        <VscCheck style={icon} /><VscRefresh style={icon} /><VscEllipsis style={icon} />
                    </div>
                </div>
                <div style={{ padding: '6px 12px 0 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', background: C.input, border: `1px solid ${C.inputBorder}`, borderRadius: 2 }}>
                        <div style={{ flex: 1, minWidth: 0, padding: '4px 0 4px 6px', lineHeight: '20px', color: C.fg }}>
                            Switch the charges rate limiter to a sliding window and update its tests
                        </div>
                        <div style={{ position: 'relative', padding: '1px 3px 1px 1px' }}>
                            <span style={{ width: 22, height: 22, borderRadius: 5, background: 'rgba(90,93,94,0.31)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c5c5c5' }}>
                                <VscSparkle style={icon} />
                            </span>
                            <div style={{
                                position: 'absolute', top: 27, right: 0, zIndex: 5, whiteSpace: 'nowrap', padding: '3px 8px', fontSize: 12.5,
                                background: '#202020', border: '1px solid #454545', borderRadius: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.36)', color: C.fg,
                            }}>Void: Generate Commit Message</div>
                        </div>
                    </div>
                    <div style={{ marginTop: 6, height: 26, display: 'flex', background: C.accent, borderRadius: 2, color: '#fff' }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><VscCheck style={icon} /> Commit</div>
                        <div style={{ width: 1, margin: '4px 0', background: 'rgba(255,255,255,0.4)' }} />
                        <div style={{ width: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><VscChevronDown style={icon} /></div>
                    </div>
                </div>
                <div style={{ marginTop: 6 }}>
                    <div style={{ height: 22, display: 'flex', alignItems: 'center', gap: 2, padding: '0 12px 0 10px' }}>
                        <VscChevronDown style={icon} /> Changes
                        <span style={{ marginLeft: 'auto', minWidth: 18, height: 18, padding: '0 5px', borderRadius: 9, background: '#616161', color: '#f8f8f8', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
                    </div>
                    {resource('rateLimit.ts', 'src/middleware')}
                    {resource('rateLimit.test.ts', 'test')}
                </div>
                <div style={{ ...viewHeader, marginTop: 'auto', borderTop: `1px solid ${C.border}` }}>
                    <VscChevronRight style={icon} /> GRAPH
                </div>
            </Frame>
        </div>
    )
}

// ─── Thinking slider: just the chat box, no panel around it ─────────────────
// The chat box has its own border and corners, so the shot is the box alone on a transparent background.

// Two chat boxes: a token-budget model (Claude) and an effort-level model (o3, Low / Medium / High).
export function ThinkingScene() {
    return (
        <div style={{ zoom: 1.65, width: 320, fontFamily: UI_FONT, color: C.fg, WebkitFontSmoothing: 'antialiased', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <ChatInput mode="Agent" model="claude-sonnet-4" text="Write that Lua script, then add a test that sends 200 requests at once."
                thinking={{ value: '4608 tokens', pct: (4608 - 128) / (8192 - 128) * 100 }} />
            <ChatInput mode="Chat" model="o3" text="Why can two requests both pass the limit check at the same time?"
                thinking={{ value: 'Medium', pct: 50, width: 30 }} />
        </div>
    )
}

// ─── registry ───────────────────────────────────────────────────────────────
// w/h are the CSS size of the scene (after zoom). Capture is 2x.

export const SCENES: Record<string, { w: number; h: number; title: string; Comp: () => React.ReactNode | Promise<React.ReactNode> }> = {
    hero: { w: 1440, h: 900, title: 'Full editor: agent edit with diff review', Comp: HeroScene },
    tab: { w: 800, h: 590, title: 'Tab autocomplete', Comp: TabScene },
    'quick-edit': { w: 816, h: 528, title: 'Quick Edit (⌘K)', Comp: QuickEditScene },
    agent: { w: 529, h: 856, title: 'Agent mode', Comp: AgentScene },
    checkpoints: { w: 529, h: 460, title: 'Checkpoints', Comp: CheckpointsScene },
    lint: { w: 529, h: 460, title: 'Lint error detection', Comp: LintScene },
    apply: { w: 805, h: 598, title: 'Fast Apply on a 1,200-line file', Comp: ApplyScene },
    models: { w: 529, h: 483, title: 'Any model, local or hosted', Comp: ModelsScene },
    import: { w: 768, h: 504, title: 'Transfer settings from VS Code', Comp: ImportScene },
    mcp: { w: 529, h: 490, title: 'MCP servers in settings', Comp: McpScene },
    mentions: { w: 529, h: 490, title: '@file and @folder mentions', Comp: MentionsScene },
    commit: { w: 529, h: 460, title: 'AI commit message', Comp: CommitScene },
    thinking: { w: 528, h: 386, title: 'Thinking sliders: token budget and effort level', Comp: ThinkingScene },
}

export { CODE_FONT }
