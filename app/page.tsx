'use client';

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { PostCard, type Post } from './components/PostCard';
import { createClient } from '@/utils/supabase/client';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      const supabase = createClient();
      
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        // Implement basic pagination range
        .range((page - 1) * postsPerPage, page * postsPerPage - 1);
        
      if (!error && data) {
        setPosts(data as Post[]);
      }
      setLoading(false);
    }

    fetchPosts();
  }, [page]);

  return (
    <div className="min-h-screen bg-[#0F1117] text-white selection:bg-indigo-500/30 flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              현대적인 개발자를 위한 통찰력.
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-3xl leading-relaxed">
              소프트웨어 엔지니어링의 깊은 탐구, 시스템 디자인 패턴, 우아한 코드 솔루션이 가득한 공간입니다. 집중을 위해 설계된 산만함 없는 공간입니다.
            </p>
          </div>
        </section>

        {/* Content Layout */}
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content: Post Grid */}
            <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-[#1A1D24] h-96 rounded-lg border border-white/5"></div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="mt-16 flex items-center justify-center gap-2">
                <button 
                  disabled={page === 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white border border-white/10 rounded-md disabled:opacity-50 transition-colors"
                >
                  이전
                </button>
                <button className="w-10 h-10 flex items-center justify-center text-sm font-medium text-white bg-blue-600 rounded-md">
                  {page}
                </button>
                <button 
                  onClick={() => setPage(p => p + 1)}
                  className="w-10 h-10 flex items-center justify-center text-sm font-medium text-white/60 hover:text-white border border-white/10 rounded-md transition-colors"
                >
                  {page + 1}
                </button>
                <button 
                  onClick={() => setPage(p => p + 2)}
                  className="w-10 h-10 flex items-center justify-center text-sm font-medium text-white/60 hover:text-white border border-white/10 rounded-md transition-colors"
                >
                  {page + 2}
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-white/60">...</span>
                <button 
                  onClick={() => setPage(p => p + 1)}
                  className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white border border-white/10 rounded-md transition-colors"
                >
                  다음
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 xl:col-span-3">
              <Sidebar />
            </div>
            
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
