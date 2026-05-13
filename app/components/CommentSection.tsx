export function CommentSection() {
  const comments = [
    {
      id: 1,
      author: 'Sarah Jenkins',
      time: '2일 전',
      content: '좋은 글이네요! 성능 향상을 위해 Python 서비스 중 일부를 Go로 마이그레이션하는 것을 고려하고 있었습니다. 고루틴 모델은 스레드 풀을 관리하는 것보다 훨씬 더 우아해 보입니다.',
    }
  ];

  return (
    <div className="pt-12">
      <h2 className="text-2xl font-bold text-white mb-8">댓글</h2>
      
      {/* Comment Input */}
      <div className="flex gap-4 mb-12">
        <div className="w-10 h-10 rounded-full bg-[#2A2E39] flex-shrink-0 flex items-center justify-center text-white/60">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
        <div className="flex-grow flex flex-col items-end gap-3">
          <textarea 
            placeholder="댓글을 입력하세요..."
            className="w-full h-32 bg-[#1A1D24] border border-white/10 rounded-lg p-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
          ></textarea>
          <button className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-md transition-colors">
            댓글 등록
          </button>
        </div>
      </div>

      {/* Comment List */}
      <div className="space-y-8">
        {comments.map(comment => (
          <div key={comment.id} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-[#2A2E39] flex-shrink-0 flex items-center justify-center text-white/80 font-bold text-sm">
              {comment.author.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-bold text-white text-sm">{comment.author}</span>
                <span className="text-xs text-white/50">{comment.time}</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-3">
                {comment.content}
              </p>
              <button className="text-xs font-medium text-white/50 hover:text-white transition-colors flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>
                답글 달기
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
