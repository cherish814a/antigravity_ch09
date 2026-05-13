import { Bold, Italic, Link, Code, Image as ImageIcon, Quote } from 'lucide-react';

interface EditorToolbarProps {
  onInsert: (prefix: string, suffix?: string) => void;
}

export function EditorToolbar({ onInsert }: EditorToolbarProps) {
  return (
    <div className="flex items-center gap-2 px-6 py-3 border-b border-white/10 shrink-0 bg-[#1A1D24]">
      <button 
        onClick={() => onInsert('**', '**')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="굵게"
      >
        <Bold className="w-4 h-4" />
      </button>
      <button 
        onClick={() => onInsert('_', '_')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="기울임꼴"
      >
        <Italic className="w-4 h-4" />
      </button>
      
      <div className="w-px h-5 bg-white/10 mx-2"></div>
      
      <button 
        onClick={() => onInsert('[', '](url)')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="링크"
      >
        <Link className="w-4 h-4" />
      </button>
      <button 
        onClick={() => onInsert('```\n', '\n```')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="코드 블록"
      >
        <Code className="w-4 h-4" />
      </button>
      <button 
        onClick={() => onInsert('![설명](', ')')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="이미지"
      >
        <ImageIcon className="w-4 h-4" />
      </button>
      
      <div className="w-px h-5 bg-white/10 mx-2"></div>
      
      <button 
        onClick={() => onInsert('> ')}
        className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        title="인용구"
      >
        <Quote className="w-4 h-4" />
      </button>
    </div>
  );
}
