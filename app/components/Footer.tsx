import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0F1117] py-8 mt-20">
      <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/60 font-medium">
          © 2024 DevLog. 개발자를 위해, 개발자가 만듭니다.
        </p>
        <div className="flex items-center gap-6 text-sm text-white/60">
          <Link href="#" className="hover:text-white transition-colors">게시글</Link>
          <Link href="#" className="hover:text-white transition-colors">소개</Link>
          <Link href="#" className="hover:text-white transition-colors">개인정보처리방침</Link>
          <Link href="#" className="hover:text-white transition-colors">이용약관</Link>
          <Link href="#" className="hover:text-white transition-colors">RSS</Link>
        </div>
      </div>
    </footer>
  );
}
