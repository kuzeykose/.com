import type { Metadata } from 'next'
import { GithubLogo } from '@phosphor-icons/react/dist/ssr'

const description =
  'A VS Code and Cursor extension that draws a bracket beside each code block with a one-line description in the right margin.'

export const metadata: Metadata = {
  title: 'Sidenote',
  description,
  openGraph: {
    title: 'Sidenote',
    description,
    url: '/sidenote',
  },
}

const MARKETPLACE_URL = 'https://marketplace.visualstudio.com/items?itemName=kuzeykose.sidenote'
const OPEN_VSX_URL = 'https://open-vsx.org/extension/kuzeykose/sidenote'
const GITHUB_URL = 'https://github.com/kuzeykose/sidenote'

function SidenoteLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <rect width="128" height="128" rx="26" fill="#1F2430" />
      <g
        transform="translate(16 16) scale(4)"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      >
        <g stroke="#C9CED8">
          <path d="M3 6h7" />
          <path d="M3 10h5" />
          <path d="M3 14h7" />
          <path d="M3 18h4" />
        </g>
        <g stroke="#7AA2F7">
          <path d="M13 4h2v16h-2" />
          <path d="M15 12h2" />
          <path d="M19 9.5h2.5" />
          <path d="M19 12h2.5" />
          <path d="M19 14.5h1.5" />
        </g>
      </g>
    </svg>
  )
}

/** One code block with its bracket and margin note, drawn the way the extension does. */
function Preview() {
  const code = [
    'export async function write(',
    '  hash: string,',
    '  value: Description,',
    '): Promise<void> {',
    '  const next = { ...read(), [hash]: value };',
    '  await state.update(KEY, next);',
    '}',
  ]
  const note = ['Saves the description', 'for one hash, keeping', 'the rest of the cache.']
  const noteStart = 2

  return (
    <figure className="mb-8">
      <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 py-3 pl-3 pr-4">
        <div className="grid w-max grid-cols-[auto_1.25rem_auto] gap-x-3 font-mono text-[12px] leading-6">
          {code.map((line, index) => (
            <div key={`code-${index}`} className="contents">
              <span className="whitespace-pre text-neutral-800 dark:text-neutral-200">{line}</span>
              <span
                aria-hidden="true"
                className={[
                  'border-r-2 border-[#7AA2F7]',
                  index === 0 ? 'mt-3 border-t-2 rounded-tr-sm' : '',
                  index === code.length - 1 ? 'mb-3 border-b-2 rounded-br-sm' : '',
                ].join(' ')}
              />
              <span className="whitespace-nowrap font-sans italic text-neutral-500 dark:text-neutral-400">
                {note[index - noteStart] ?? ''}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        A sidenote beside a function. Hover it in the editor for the longer explanation.
      </figcaption>
    </figure>
  )
}

const features = [
  {
    title: 'Only when you ask',
    body: 'Opening, typing and scrolling never call a model. Click the Sidenote button at the top right of the editor, or run “Add sidenotes to this file”.',
  },
  {
    title: 'Bring your own model',
    body: 'Claude Code (your Claude subscription, no API key) by default, or ChatGPT, Anthropic, Gemini, Grok, or any OpenAI-compatible endpoint such as Ollama.',
  },
  {
    title: 'No backend',
    body: 'Your code goes only to the provider you pick. Keys stay in your editor’s secure storage, never in settings.json.',
  },
  {
    title: 'Cached and honest about change',
    body: 'Notes are cached per block. Edit a block and its note is marked outdated instead of silently going stale; re-explain just that block from the hover.',
  },
  {
    title: 'An overview in the sidebar',
    body: 'See every block in the file with its note and line number, jump to one with a click, and check that Sidenote is ready to explain.',
  },
]

const linkClass =
  'inline-flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-sm text-neutral-800 dark:text-neutral-200 transition-all hover:border-orange-600 dark:hover:border-orange-600 focus-visible:outline-none focus-visible:border-orange-600 focus-visible:ring-2 focus-visible:ring-orange-600'

export default function Page() {
  return (
    <section>
      <div className="mb-2 flex flex-row items-center gap-3">
        <SidenoteLogo className="w-8 h-8 rounded-md" />
        <h1 className="font-semibold text-2xl tracking-tighter">Sidenote</h1>
      </div>
      <p className="text-neutral-600 dark:text-neutral-400 mb-8">
        Margin notes for your code, in VS Code and Cursor.
      </p>

      <p className="mb-8">
        Sidenote draws a bracket beside each function, class or block and writes a one-line
        description of it in the right margin, so you can skim what a file does before you
        read it line by line.
      </p>

      <Preview />

      <div className="mb-8 flex flex-row flex-wrap gap-2">
        <a className={linkClass} href={MARKETPLACE_URL} target="_blank" rel="noopener noreferrer">
          VS Code Marketplace
        </a>
        <a className={linkClass} href={OPEN_VSX_URL} target="_blank" rel="noopener noreferrer">
          Open VSX (Cursor)
        </a>
        <a className={linkClass} href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <GithubLogo size={16} weight="bold" aria-hidden="true" />
          Source
        </a>
      </div>

      <ul className="mb-8 space-y-6 text-neutral-700 dark:text-neutral-300">
        {features.map((feature) => (
          <li key={feature.title}>
            <p className="font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">
              {feature.title}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400">{feature.body}</p>
          </li>
        ))}
      </ul>

      <hr className="my-8 border-neutral-200 dark:border-neutral-800" />

      <h2 className="font-semibold text-lg tracking-tight mb-2">Get started</h2>
      <ol className="mb-8 list-decimal space-y-2 pl-5 text-neutral-700 dark:text-neutral-300">
        <li>
          Install <strong>Sidenote</strong> from the Extensions view. VS Code installs from the
          Marketplace; Cursor installs from Open VSX.
        </li>
        <li>
          Using the default provider? Install{' '}
          <a
            className="underline"
            href="https://code.claude.com/docs/en/quickstart"
            target="_blank"
            rel="noopener noreferrer"
          >
            Claude Code
          </a>{' '}
          and sign in. For another model, open the Sidenote sidebar and click Settings.
        </li>
        <li>Open a file and click the Sidenote button at the top right of the editor.</li>
      </ol>

      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Free and open source under the MIT license. Found a bug?{' '}
        <a className="underline" href={`${GITHUB_URL}/issues`} target="_blank" rel="noopener noreferrer">
          Open an issue
        </a>
        .
      </p>
    </section>
  )
}
