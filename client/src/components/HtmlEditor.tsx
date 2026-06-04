import { useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-javascript';

interface HtmlEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function HtmlEditor({ value, onChange }: HtmlEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.innerHTML = Prism.highlight(
        value,
        Prism.languages.markup,
        'markup'
      );
    }
  }, [value]);

  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  return (
    <div className="relative h-96 bg-white rounded-sm overflow-hidden border-t border-border">
      <div className="absolute inset-0 flex">
        {/* Números de línea */}
        <div className="bg-muted text-muted-foreground text-xs font-mono p-3 select-none overflow-hidden border-r border-border min-w-fit">
          {value.split('\n').map((_, i) => (
            <div key={i} className="h-6 leading-6 text-right pr-2">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Editor */}
        <div className="flex-1 relative overflow-hidden">
          {/* Highlight */}
          <pre
            ref={highlightRef}
            className="absolute inset-0 text-xs font-mono p-3 m-0 overflow-hidden pointer-events-none bg-transparent"
            style={{
              color: 'transparent',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              lineHeight: '1.5',
            }}
          />

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            className="absolute inset-0 text-xs font-mono p-3 bg-transparent text-foreground resize-none outline-none border-none"
            style={{
              color: 'rgba(0, 0, 0, 0.85)',
              caretColor: 'rgb(102, 126, 234)',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              lineHeight: '1.5',
            }}
            spellCheck="false"
          />
        </div>
      </div>

      <style>{`
        .token.tag { color: #667eea; font-weight: 600; }
        .token.attr-name { color: #764ba2; }
        .token.attr-value { color: #f0a8d8; }
        .token.string { color: #f0a8d8; }
        .token.punctuation { color: #999; }
        .token.comment { color: #999; font-style: italic; }
        .token.keyword { color: #667eea; font-weight: 600; }
        .token.function { color: #764ba2; }
        .token.property { color: #764ba2; }
      `}</style>
    </div>
  );
}
