'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';
import { PostContent } from '@/app/components/PostContent';
import { TableOfContents } from '@/app/components/TableOfContents';
import { AuthorCard } from '@/app/components/AuthorCard';
import { CommentSection } from '@/app/components/CommentSection';
import { createClient } from '@/utils/supabase/client';
import { Clock, Eye, Heart, MessageSquare, Share2, Bookmark } from 'lucide-react';
import { format } from 'date-fns';

export interface PostDetail {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author_name: string;
  author_avatar?: string | null;
  read_time_minutes: number;
  created_at: string;
  content: string;
  views: number;
  likes: number;
}

export default function PostDetailPage() {
  const params = useParams();
  const [post, setPost] = useState<PostDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      if (!params.id) return;
      
      setLoading(true);
      const supabase = createClient();
      
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', params.id as string)
        .single();
        
      if (!error && data) {
        setPost(data as PostDetail);
      }
      setLoading(false);
    }

    fetchPost();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <h1 className="text-2xl font-bold">Post not found.</h1>
        </main>
        <Footer />
      </div>
    );
  }

  const categoryImageMap: Record<string, string> = {
    'REACT': '/images/react_code.png',
    'SYSTEM DESIGN': '/images/server_racks.png',
    'DATABASE': '/images/database.png',
    'CLI': '/images/terminal.png'
  };

  const imageSrc = categoryImageMap[post.category] || '/images/react_code.png';

  return (
    <div className="min-h-screen bg-[#0F1117] text-white selection:bg-indigo-500/30 flex flex-col">
      <Header />
      
      <main className="flex-grow px-4 py-12 md:py-20">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <article className="lg:col-span-8 xl:col-span-8 flex flex-col">
            
            {/* Header */}
            <header className="mb-10">
              <div className="flex gap-2 mb-6">
                {post.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs font-semibold tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded uppercase">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-white/60 pb-8 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2A2E39] flex items-center justify-center text-white/80 font-bold">
                    {post.author_name.charAt(0)}
                  </div>
                  <span className="font-medium text-white/90">{post.author_name}</span>
                </div>
                <span>•</span>
                <time>{format(new Date(post.created_at), 'yyyy년 MM월 dd일')}</time>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{post.read_time_minutes}분 읽기</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  <span>조회수 {(post.views / 1000).toFixed(1)}k</span>
                </div>
              </div>
            </header>

            {/* Thumbnail */}
            <div className="w-full aspect-[21/9] bg-[#2A2E39] rounded-xl overflow-hidden mb-12 relative border border-white/10">
              <img 
                src={imageSrc} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content body */}
            <div className="prose prose-invert prose-lg max-w-none prose-pre:bg-[#1A1D24] prose-pre:border prose-pre:border-white/10 prose-a:text-indigo-400 hover:prose-a:text-indigo-300 mb-16">
              <PostContent content={post.content} />
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between py-6 border-y border-white/10 mb-16">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1D24] border border-white/10 rounded-full hover:bg-white/5 transition-colors group">
                  <Heart className="w-5 h-5 text-white/60 group-hover:text-pink-500 transition-colors" />
                  <span className="text-sm font-medium text-white/80">좋아요 {post.likes}</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1D24] border border-white/10 rounded-full hover:bg-white/5 transition-colors group">
                  <MessageSquare className="w-5 h-5 text-white/60 group-hover:text-blue-500 transition-colors" />
                  <span className="text-sm font-medium text-white/80">댓글 32</span>
                </button>
              </div>
              <div className="flex items-center gap-4 text-white/60">
                <span className="text-sm font-medium">공유하기:</span>
                <button className="hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="hover:text-white transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Comments Section */}
            <CommentSection />

          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-4 space-y-8">
            <div className="sticky top-8 space-y-8">
              <TableOfContents content={post.content} />
              <AuthorCard authorName={post.author_name} />
            </div>
          </aside>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
