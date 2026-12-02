/* eslint-disable @next/next/no-img-element -- AI Markdown may contain arbitrary remote image URLs. */
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"

interface MarkdownRendererProps {
  content: string
}

const components: Components = {
  a: ({ children, href, ...props }) => (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium break-all text-primary underline underline-offset-4"
    >
      {children}
    </a>
  ),
  p: ({ children, ...props }) => (
    <p {...props} className="mb-2 leading-6 last:mb-0">
      {children}
    </p>
  ),
  h1: ({ children, ...props }) => (
    <h1
      {...props}
      className="mt-3 mb-2 text-lg leading-tight font-semibold first:mt-0"
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      {...props}
      className="mt-3 mb-2 text-base leading-tight font-semibold first:mt-0"
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3 {...props} className="mt-2 mb-1.5 text-sm font-semibold first:mt-0">
      {children}
    </h3>
  ),
  ul: ({ children, ...props }) => (
    <ul {...props} className="mb-2 ml-5 list-disc space-y-1 last:mb-0">
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol {...props} className="mb-2 ml-5 list-decimal space-y-1 last:mb-0">
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li {...props} className="ps-0.5">
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      {...props}
      className="my-2 border-l-2 border-primary/40 pl-3 text-muted-foreground"
    >
      {children}
    </blockquote>
  ),
  table: ({ children, ...props }) => (
    <div className="my-3 w-full overflow-x-auto rounded-lg border">
      <table {...props} className="w-full border-collapse text-xs">
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      {...props}
      className="border-b bg-muted px-3 py-2 text-left font-semibold"
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td {...props} className="border-b px-3 py-2 align-top last:border-b-0">
      {children}
    </td>
  ),
  img: ({ alt, ...props }) => (
    <img
      {...props}
      alt={alt ?? ""}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="my-2 h-auto max-w-full rounded-lg"
    />
  ),
  pre: ({ children, ...props }) => (
    <pre
      {...props}
      className="my-2 max-w-full overflow-x-auto rounded-lg bg-background/80 p-3 text-xs leading-5"
    >
      {children}
    </pre>
  ),
  code: ({ children, className, ...props }) => (
    <code
      {...props}
      className={
        className ??
        "rounded bg-background/70 px-1 py-0.5 font-mono text-[0.9em]"
      }
    >
      {children}
    </code>
  ),
  hr: (props) => <hr {...props} className="my-3 border-border" />,
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="rich-text-content assistant-markdown w-full min-w-0 wrap-break-word">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
