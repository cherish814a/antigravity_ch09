'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { EditorToolbar } from './components/EditorToolbar';
import { PublishModal } from './components/PublishModal';
import { PostContent } from '@/app/components/PostContent';

export default function WritePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInsertFormat = (prefix: string, suffix: string = '') => {
    if (!textareaRef.current) return;
    
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    
    const newText = 
      content.substring(0, start) + 
      prefix + selectedText + suffix + 
      content.substring(end);
      
    setContent(newText);
    
    // Focus and reset selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length, 
        end + prefix.length
      );
    }, 0);
  };

  return (
    <div className="min-h-screen bg-[#0F1117] text-white flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          나가기
        </Link>
        <div className="text-xl font-bold tracking-tighter">DevLog</div>
        <div className="w-20"></div> {/* Spacer for centering */}
      </header>

      {/* Editor Toolbar */}
      <EditorToolbar onInsert={handleInsertFormat} />

      {/* Main Split Pane */}
      <main className="flex-grow flex overflow-hidden">
        
        {/* Editor Pane */}
        <section className="w-1/2 h-full flex flex-col border-r border-white/10 bg-[#0F1117]">
          <input
            type="text"
            placeholder="게시글 제목..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent px-8 py-10 text-4xl font-bold text-white placeholder-white/20 focus:outline-none"
          />
          <textarea
            ref={textareaRef}
            placeholder="마크다운으로 내용을 작성해 보세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full flex-grow bg-transparent px-8 pb-8 text-lg text-white/80 placeholder-white/20 focus:outline-none resize-none leading-relaxed font-mono"
          />
        </section>

        {/* Preview Pane */}
        <section className="w-1/2 h-full bg-[#1A1D24] overflow-y-auto px-12 py-10">
          <h1 className="text-4xl font-bold text-white mb-12 break-words">
            {title || '게시글 제목...'}
          </h1>
          <div className="prose prose-invert prose-lg max-w-none prose-pre:bg-[#0F1117] prose-pre:border prose-pre:border-white/10 prose-a:text-indigo-400 hover:prose-a:text-indigo-300">
            {content ? (
              <PostContent content={content} />
            ) : (
              <div className="text-white/40 italic">미리보기가 여기에 표시됩니다.</div>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Bar */}
      <footer className="flex items-center justify-between px-6 py-4 border-t border-white/10 shrink-0 bg-[#0F1117]">
        <div className="text-sm font-medium text-white/40">
          글자 수: {content.length}
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 text-sm font-medium text-white/80 bg-transparent border border-white/20 rounded-md hover:bg-white/5 transition-colors">
            임시 저장
          </button>
          <button 
            onClick={() => setIsPublishModalOpen(true)}
            disabled={!title.trim() || !content.trim()}
            className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            게시물 발행
          </button>
        </div>
      </footer>

      {/* Publish Modal */}
      {isPublishModalOpen && (
        <PublishModal 
          onClose={() => setIsPublishModalOpen(false)} 
          title={title}
          content={content}
        />
      )}
    </div>
  );
}
