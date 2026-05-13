import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { X } from 'lucide-react';

interface PublishModalProps {
  onClose: () => void;
  title: string;
  content: string;
}

export function PublishModal({ onClose, title, content }: PublishModalProps) {
  const router = useRouter();
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('REACT'); // Default category
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handlePublish = async () => {
    if (!description.trim()) {
      setError('게시글 설명을 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const supabase = createClient();
    
    // Parse comma-separated tags
    const tagsArray = tags
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    // Provide a default author_name for now (since we don't have user session context set up in this demo)
    const postData = {
      title,
      content,
      description,
      category,
      tags: tagsArray,
      author_name: 'DevLog User', // Hardcoded default
      read_time_minutes: Math.max(1, Math.ceil(content.length / 500)), // Rough estimation
      views: 0,
      likes: 0
    };

    const { data, error: submitError } = await supabase
      .from('posts')
      .insert(postData)
      .select()
      .single();

    setIsSubmitting(false);

    if (submitError) {
      console.error(submitError);
      setError('발행 중 오류가 발생했습니다: ' + submitError.message);
    } else if (data) {
      // Redirect to the newly created post
      router.push(`/posts/${data.id}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#1A1D24] border border-white/10 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">게시물 발행</h2>
          <button 
            onClick={onClose}
            className="p-1 text-white/50 hover:text-white transition-colors rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-md">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#0F1117] border border-white/10 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="REACT">React</option>
              <option value="SYSTEM DESIGN">System Design</option>
              <option value="DATABASE">Database</option>
              <option value="CLI">CLI / Rust</option>
              <option value="ARCHITECTURE">Architecture</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              태그 (쉼표로 구분)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="예: NEXTJS, PERFORMANCE, UI"
              className="w-full bg-[#0F1117] border border-white/10 rounded-md px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              짧은 설명 (목록에 표시됨)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="게시글을 요약해 주세요..."
              className="w-full bg-[#0F1117] border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500 transition-colors h-24 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10 bg-[#0F1117]/50">
          <button 
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
            disabled={isSubmitting}
          >
            취소
          </button>
          <button 
            onClick={handlePublish}
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? '발행 중...' : '출간하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
