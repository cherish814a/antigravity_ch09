import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

export function PostContent({ content }: { content: string | null }) {
  return (
    <ReactMarkdown
      components={{
        code({ node, inline, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || '');
          return !inline && match ? (
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match[1]}
              PreTag="div"
              className="rounded-md !bg-[#0F1117] !my-6 text-sm"
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          ) : (
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-indigo-300 text-sm" {...props}>
              {children}
            </code>
          );
        },
        h2({ children }) {
          return <h2 className="text-2xl font-bold mt-12 mb-6 text-white">{children}</h2>;
        },
        h3({ children }) {
          return <h3 className="text-xl font-bold mt-8 mb-4 text-white">{children}</h3>;
        },
        p({ children }) {
          return <p className="mb-6 leading-relaxed text-white/80">{children}</p>;
        },
        ul({ children }) {
          return <ul className="list-disc list-inside mb-6 space-y-2 text-white/80">{children}</ul>;
        },
        li({ children }) {
          return <li>{children}</li>;
        },
        blockquote({ children }) {
          return (
            <blockquote className="border-l-4 border-indigo-500 pl-6 py-2 my-8 bg-[#1A1D24] italic text-white/70 rounded-r-md">
              {children}
            </blockquote>
          );
        }
      }}
    >
      {content || ''}
    </ReactMarkdown>
  );
}
