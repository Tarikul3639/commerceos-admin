/* eslint-disable @next/next/no-img-element -- AI Markdown may contain arbitrary remote image URLs. */
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"

interface MarkdownRendererProps {
  content: string
}

const components: Components = {
  a: ({ children, href, ...props }) => (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  table: ({ children, ...props }) => (
    <div className="my-3 w-full overflow-x-auto">
      <table {...props}>{children}</table>
    </div>
  ),
  img: ({ alt, ...props }) => (
    // Keep Markdown images responsive and prevent the source page from receiving referrer data.
    <img
      {...props}
      alt={alt ?? ""}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  ),
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="rich-text-content assistant-markdown w-full min-w-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
