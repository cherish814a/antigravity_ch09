import { Clock, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export interface Post {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author_name: string;
  author_avatar?: string | null;
  read_time_minutes: number;
  created_at: string;
}

export function PostCard({ post }: { post: Post }) {
  const categoryImageMap: Record<string, string> = {
    'REACT': '/images/react_code.png',
    'SYSTEM DESIGN': '/images/server_racks.png',
    'DATABASE': '/images/database.png',
    'CLI': '/images/terminal.png'
  };

  const imageSrc = categoryImageMap[post.category] || '/images/react_code.png';

  return (
    <Link href={`/posts/${post.id}`} className="block group">
      <article className="flex flex-col bg-[#1A1D24] rounded-lg overflow-hidden border border-white/5 hover:border-white/20 transition-colors h-full cursor-pointer">
        {/* Thumbnail */}
        <div className="aspect-[16/9] bg-[#2A2E39] w-full relative overflow-hidden">
          <img 
            src={imageSrc} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] to-transparent opacity-40"></div>
        </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex gap-2 mb-4 flex-wrap">
          {post.tags.map(tag => (
            <span key={tag} className="px-2 py-1 text-[10px] font-semibold tracking-wider text-indigo-300 bg-indigo-500/10 rounded uppercase">
              {tag}
            </span>
          ))}
        </div>
        
        <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-indigo-400 transition-colors">
          {post.title}
        </h2>
        
        <p className="text-white/60 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
          {post.description}
        </p>
        
        <div className="flex items-center gap-4 text-xs font-medium text-white/50 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#2A2E39] flex items-center justify-center text-white/80 font-bold text-[10px]">
              {post.author_name.charAt(0)}
            </div>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.read_time_minutes}분 읽기</span>
          </div>
        </div>
      </div>
    </article>
    </Link>
  );
}
