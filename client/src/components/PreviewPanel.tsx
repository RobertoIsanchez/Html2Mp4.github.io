import { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface PreviewPanelProps {
  htmlCode: string;
  width: number;
  height: number;
  isActive: boolean;
}

export default function PreviewPanel({
  htmlCode,
  width,
  height,
  isActive,
}: PreviewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!iframeRef.current || !isActive) return;

    try {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
              <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { width: 100%; height: 100%; }
              </style>
            </head>
            <body>
              ${htmlCode}
            </body>
          </html>
        `);
        doc.close();
      }
    } catch (error) {
      console.error('Error rendering preview:', error);
    }
  }, [htmlCode, isActive]);

  return (
    <Card className="border border-border rounded-sm overflow-hidden">
      <div className="bg-white border-b border-border p-4">
        <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
          <span className="w-2 h-2 bg-accent rounded-full"></span>
          LIVE PREVIEW
        </h2>
      </div>

      <div className="bg-white p-4">
        {!isActive && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-sm z-10 flex-col gap-2">
            <AlertCircle className="w-8 h-8 text-white" />
            <p className="text-white text-sm font-mono">RENDERING IN PROGRESS</p>
          </div>
        )}

        <div
          className="bg-muted rounded-sm overflow-hidden border border-border"
          style={{
            aspectRatio: `${width} / ${height}`,
            maxWidth: '100%',
            margin: '0 auto',
          }}
        >
          <iframe
            ref={iframeRef}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin"
            title="HTML Preview"
          />
        </div>
      </div>

      {/* Info técnica */}
      <div className="bg-muted border-t border-border p-3 text-xs font-mono text-muted-foreground">
        <p>Resolution: {width}x{height}px</p>
        <p>Aspect Ratio: {(width / height).toFixed(2)}:1</p>
      </div>
    </Card>
  );
}
