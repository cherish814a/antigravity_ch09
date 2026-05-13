export function TableOfContents({ content }: { content: string | null }) {
  if (!content) return null;

  // Very basic regex to extract markdown headers (e.g. ### Title)
  const headings = content.split('\n').filter(line => line.startsWith('#'));
  
  if (headings.length === 0) return null;

  return (
    <div className="bg-[#1A1D24] border border-white/10 rounded-lg p-6">
      <h3 className="text-sm font-bold text-white mb-4">이 페이지의 내용</h3>
      <ul className="space-y-3">
        {headings.map((heading, idx) => {
          const text = heading.replace(/^#+\s/, '');
          return (
            <li key={idx} className="text-sm">
              <a href="#" className="text-white/60 hover:text-indigo-400 transition-colors">
                {text}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
