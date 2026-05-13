export function Sidebar() {
  const topics = [
    { name: 'React', count: 42 },
    { name: 'Go', count: 18 },
    { name: 'System Design', count: 27 },
    { name: 'Rust', count: 15 },
    { name: 'Architecture', count: 31 },
    { name: 'CSS', count: 22 },
  ];

  return (
    <aside className="space-y-8">
      {/* Topics */}
      <div>
        <h3 className="text-sm font-semibold text-white/80 mb-4">주제별 탐색</h3>
        <div className="flex flex-wrap gap-2">
          {topics.map(topic => (
            <button
              key={topic.name}
              className="px-3 py-1.5 text-xs font-medium text-white/70 bg-[#1A1D24] border border-white/10 rounded-md hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2"
            >
              {topic.name}
              <span className="text-white/30">{topic.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-[#1A1D24] border border-white/10 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-2">뉴스레터 구독</h3>
        <p className="text-sm text-white/60 mb-6 leading-relaxed">
          최신 딥다이브 내용을 편안하게 이메일로 받아보세요. 스팸 없이 코드만 전달합니다.
        </p>
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="이메일 주소"
            className="w-full rounded-md border border-white/10 bg-[#0F1117] px-4 py-2.5 text-sm text-white placeholder-white/40 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
          <button
            type="submit"
            className="w-full rounded-md border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5 transition-colors"
          >
            구독하기
          </button>
        </form>
      </div>
    </aside>
  );
}
