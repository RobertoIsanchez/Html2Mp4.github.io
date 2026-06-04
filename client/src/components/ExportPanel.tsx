'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Download, Play, AlertCircle } from 'lucide-react';
import { encodeWithWebCodecs } from '@/services/webCodecsEncoder';

interface ExportPanelProps {
  htmlCode: string;
  settings: {
    duration: number;
    fps: number;
    width: number;
    height: number;
  };
  isHtmlValid: boolean;
  onExportStart: () => void;
  onExportComplete: () => void;
}

export default function ExportPanel({
  htmlCode,
  settings,
  isHtmlValid,
  onExportStart,
  onExportComplete,
}: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const captureIframeRef = useRef<HTMLIFrameElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const validateSettings = (): string | null => {
    if (settings.duration < 1 || settings.duration > 60) {
      return 'Duration must be between 1 and 60 seconds';
    }
    if (![24, 30, 60].includes(settings.fps)) {
      return 'FPS must be 24, 30, or 60';
    }
    if (settings.width < 320 || settings.width > 3840) {
      return 'Width must be between 320 and 3840 pixels';
    }
    if (settings.height < 180 || settings.height > 2160) {
      return 'Height must be between 180 and 2160 pixels';
    }
    return null;
  };



  const handleExport = async () => {
    try {
      setError(null);
      setProgress(0);

      // Validate settings
      const validationError = validateSettings();
      if (validationError) {
        setError(validationError);
        return;
      }

      if (!isHtmlValid) {
        setError('HTML code is not valid');
        return;
      }

      setIsExporting(true);
      onExportStart();

      // Encode with WebCodecs (captures frames directly from iframe)
      setProgress(10);
      const videoBlob = await encodeWithWebCodecs({
        width: settings.width,
        height: settings.height,
        fps: settings.fps,
        duration: settings.duration,
        iframeElement: captureIframeRef.current!,
        onProgress: (p: number) => {
          setProgress(10 + (p * 85) / 100); // 10-95% for encoding
        },
      });

      // Create download link
      setProgress(95);
      const url = URL.createObjectURL(videoBlob);
      setDownloadUrl(url);

      setProgress(100);
      onExportComplete();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl) return;

    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `animation-${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalFrames = settings.duration * settings.fps;
  const fileSize = Math.round(
    (settings.width * settings.height * settings.fps * settings.duration * 0.1) /
      1024 /
      1024
  );

  return (
    <Card className="p-6 bg-white border border-gray-200">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-black mb-1">RENDER & EXPORT</h3>
          <p className="text-xs text-gray-500 font-mono">
            WebCodecs-based MP4 encoding
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-900">Error</p>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="p-4 bg-pink-50 border border-pink-200 rounded space-y-2">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-gray-600 font-mono">Total Frames</p>
              <p className="text-lg font-bold text-black">{totalFrames}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-mono">Codec</p>
              <p className="text-lg font-bold text-black">H.264</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-mono">Container</p>
              <p className="text-lg font-bold text-black">MP4</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-mono">Est. Size</p>
              <p className="text-lg font-bold text-black">{fileSize} MB</p>
            </div>
          </div>
          <p className="text-xs text-gray-600 font-mono">
            Processing: Browser-based (WebCodecs API)
          </p>
        </div>

        {/* Progress Bar */}
        {isExporting && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-sm font-semibold text-black">Rendering...</p>
              <p className="text-sm text-gray-600">{Math.round(progress)}%</p>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleExport}
            disabled={!isHtmlValid || isExporting}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 rounded"
          >
            <Play className="w-4 h-4 mr-2" />
            {isExporting ? 'RENDERING...' : 'START RENDER'}
          </Button>

          {downloadUrl && (
            <Button
              onClick={handleDownload}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded"
            >
              <Download className="w-4 h-4 mr-2" />
              DOWNLOAD MP4
            </Button>
          )}
        </div>

        {/* Hidden iframe for capturing */}
        <iframe
          ref={captureIframeRef}
          srcDoc={htmlCode}
          className="hidden"
          title="Animation Preview"
          sandbox="allow-scripts"
        />
      </div>
    </Card>
  );
}
