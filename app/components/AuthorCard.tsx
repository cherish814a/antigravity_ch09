export function AuthorCard({ authorName }: { authorName: string }) {
  return (
    <div className="bg-[#1A1D24] border border-white/10 rounded-lg p-6 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-[#2A2E39] flex items-center justify-center text-white text-xl font-bold mb-4 border border-white/10 shadow-lg">
        {authorName.charAt(0)}
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{authorName}</h3>
      <p className="text-sm text-white/60 mb-6 leading-relaxed">
        TechCorp의 시니어 백엔드 엔지니어입니다. 분산 시스템과 Go에 대해 글을 씁니다.
      </p>
      <button className="w-full py-2 bg-transparent border border-white/20 rounded-md text-sm font-medium text-white hover:bg-white/5 transition-colors">
        팔로우
      </button>
    </div>
  );
}
