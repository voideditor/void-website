// Copy and data shared by every design option, so the options differ in design only.
// Feature claims are taken from the changelog (app/changelog/Changelog.tsx).

import { discordLink, downloadLink, githubStarLink, xLink, changelogLink, emailLink, support_email } from '@/components/links'

export const links = {
    download: downloadLink,
    github: githubStarLink,
    discord: discordLink,
    x: xLink,
    changelog: changelogLink,
    email: emailLink,
    emailAddress: support_email,
}

export const hero = {
    title: 'The open source AI code editor.',
    body: 'Void is an open source AI IDE. Write code with the best AI tools, use any model, and retain full control over your data.',
}

// Product shots rendered by scripts/render-shots.mjs (sizes are CSS px; files are 2x)
export const shots = {
    hero: { src: '/product/hero.png', w: 1440, h: 900, alt: 'Void with an agent change to rateLimit.ts under review: inline Accept and Reject buttons in the editor, the agent conversation in the chat panel.' },
    tab: { src: '/product/tab.png', w: 800, h: 590, alt: 'Autocomplete suggestion shown as gray ghost text, with a hint to press Tab to accept.' },
    quickEdit: { src: '/product/quick-edit.png', w: 816, h: 528, alt: 'Quick Edit prompt above a React component, with the resulting change shown as an inline diff.' },
    agent: { src: '/product/agent.png', w: 529, h: 856, alt: 'Agent mode chat: running tests, reading files, editing, checking lint errors and re-running tests.' },
    checkpoints: { src: '/product/checkpoints.png', w: 529, h: 460, alt: 'A chat restored to an earlier checkpoint, with the later messages dimmed.' },
    lint: { src: '/product/lint.png', w: 529, h: 460, alt: 'The agent reading lint errors after an edit and fixing them.' },
    apply: { src: '/product/apply.png', w: 805, h: 598, alt: 'Diffs applied around line 1,241 of a Go file, with a command bar to step through each diff.' },
    models: { src: '/product/models.png', w: 529, h: 483, alt: 'Model picker listing Claude, GPT, Gemini and Grok next to local Ollama and vLLM models.' },
    import: { src: '/product/import.png', w: 768, h: 504, alt: 'Void onboarding screen offering to transfer settings from VS Code, Cursor or Windsurf.' },
    mcp: { src: '/product/mcp.png', w: 529, h: 490, alt: 'Void settings listing two MCP servers, each with its tools, launch command and an on/off switch.' },
    mentions: { src: '/product/mentions.png', w: 529, h: 490, alt: 'Typing @ in the chat box opens a list of matching files and folders; picked ones show as chips above the text.' },
    commit: { src: '/product/commit.png', w: 529, h: 460, alt: 'Source Control view with a commit message written by the Generate Commit Message button.' },
    thinking: { src: '/product/thinking.png', w: 528, h: 386, alt: 'Two chat boxes: a Thinking slider set to 4608 tokens for claude-sonnet-4, and one set to Medium for o3.' },
} as const
export type ShotId = keyof typeof shots

export const core: { id: ShotId; label: string; kbd: string; title: string; body: string }[] = [
    {
        id: 'tab', label: 'Autocomplete', kbd: 'Tab',
        title: 'Press Tab to accept.',
        body: 'Void suggests the next few lines as you type. Use a hosted model, or run your own FIM model like Qwen 2.5 Coder with Ollama.',
    },
    {
        id: 'quickEdit', label: 'Quick Edit', kbd: '⌘K',
        title: 'Edit a selection in place.',
        body: 'Select code, press ⌘K, and say what to change. The edit streams into the file as a diff, and you accept or reject each change.',
    },
    {
        id: 'agent', label: 'Chat', kbd: '⌘L',
        title: 'An agent that works in your codebase.',
        body: 'Agent mode reads and writes files, searches your code, runs terminal commands, and fixes the lint errors it introduces. Gather mode reads but never edits. Chat mode just talks.',
    },
]

export const details: { id: ShotId; title: string; body: string }[] = [
    { id: 'checkpoints', title: 'Checkpoints', body: 'Jump back to any point in a conversation and your files go back with it.' },
    { id: 'lint', title: 'Lint error detection', body: 'After an edit, the agent reads the lint errors and fixes the ones it caused.' },
    { id: 'apply', title: 'Fast Apply', body: 'Edits are written as search-and-replace blocks, so 1,000-line files update quickly.' },
    { id: 'models', title: 'Any model, per message', body: 'Switch between Claude, GPT and Gemini, or DeepSeek and Qwen running on your machine.' },
]

export const extras: { title: string; body: string }[] = [
    { title: 'MCP servers', body: 'Give the agent tools over the Model Context Protocol.' },
    { title: 'Commit messages', body: 'Generate a commit message from your changes.' },
    { title: '@ mentions', body: 'Add files and folders to the conversation.' },
    { title: 'Reasoning controls', body: 'Set thinking budget and effort per model.' },
    { title: 'SSH and WSL', body: 'Work on remote machines and inside WSL.' },
    { title: 'Ollama auto-detect', body: 'Local models show up without setup.' },
    { title: 'Model settings', body: 'Context length, tool format, thinking support.' },
    { title: 'Symbol links', body: 'Chat links to the code it talks about.' },
]

export type Provider = { name: string; logo: string; models?: string }
export const localProviders: Provider[] = [
    { name: 'Ollama', logo: '/ollama.png' },
    { name: 'vLLM', logo: '/vllm.png' },
    { name: 'DeepSeek', logo: '/deepseek.png' },
    { name: 'Llama', logo: '/meta.svg' },
    { name: 'Qwen', logo: '/qwen.png' },
    { name: 'Gemma', logo: '/gemma3.png' },
    { name: 'Mistral', logo: '/mistral_small.png' },
]
export const frontierProviders: Provider[] = [
    { name: 'Anthropic', logo: '/claude-icon.png' },
    { name: 'OpenAI', logo: '/openai-logomark.png' },
    { name: 'Gemini', logo: '/gemini.png' },
    { name: 'xAI', logo: '/grok.png' },
    { name: 'OpenRouter', logo: '/openrouter.png' },
]
export const allProviders = [...frontierProviders, ...localProviders]

// Every provider Void ships with (common/voidSettingsTypes.ts)
export const providerNames = {
    local: ['Ollama', 'vLLM', 'LM Studio', 'LiteLLM', 'Any OpenAI-compatible endpoint'],
    hosted: ['Anthropic', 'OpenAI', 'Gemini', 'xAI', 'DeepSeek', 'Mistral', 'Groq', 'OpenRouter', 'Google Vertex AI', 'Azure OpenAI', 'AWS Bedrock'],
}

export const privacy = {
    title: 'Any LLM, anywhere.',
    body: "Void doesn't send your messages through a private backend like Cursor or Windsurf. Cut out the middleman and connect directly.",
    local: 'Host any open source model with Void: DeepSeek, Llama, Gemma, Qwen, Mistral, and more.',
    frontier: 'Use your own key with Anthropic, OpenAI, Google, xAI, or OpenRouter.',
}

export const vscode = {
    title: 'Built on VS Code.',
    body: 'Void is a fork of VS Code. Transfer your themes, keybinds, and settings in one click, from VS Code, Cursor, or Windsurf.',
}

export const openSource = {
    title: 'Open source.',
    body: "Void's source is on GitHub under the Apache 2.0 license. Read it, fork it, or build it yourself.",
}

export const cta = { title: 'Get started with Void.' }
