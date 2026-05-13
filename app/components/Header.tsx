import Link from 'next/link';

export function Header() {
  return (
    <header className="w-full border-b border-white/10 bg-[#0F1117] py-4">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
            DevLog
          </Link>
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="포스트 검색..."
              className="w-64 rounded-md border border-white/10 bg-[#1A1D24] px-4 py-2 text-sm text-white placeholder-white/40 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/write"
            className="text-sm font-medium text-white/80 hover:text-white transition-colors mr-2"
          >
            새 글 작성
          </Link>
          <Link
            href="/login"
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            로그인
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            회원가입
          </Link>
        </div>
      </div>
    </header>
  );
}
