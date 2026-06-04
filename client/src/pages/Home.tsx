import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Upload, Play, Download, Zap, AlertCircle, CheckCircle } from 'lucide-react';
import HtmlEditor from '@/components/HtmlEditor';
import PreviewPanel from '@/components/PreviewPanel';
import ExportPanel from '@/components/ExportPanel';
import { useHtmlValidation } from '@/hooks/useHtmlValidation';

export default function Home() {
  const [htmlCode, setHtmlCode] = useState(`<div style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
  <div style="animation: pulse 2s infinite; font-size: 48px; font-weight: bold; color: white;">
    Animación HTML
  </div>
</div>

<style>
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.8; }
  }
</style>`);

  const [isPreviewActive, setIsPreviewActive] = useState(true);
  const [exportSettings, setExportSettings] = useState({
    duration: 5,
    fps: 30,
    width: 1280,
    height: 720,
  });

  const { validationResult, validateHtml } = useHtmlValidation();

  // Validar HTML cuando cambia
  const handleHtmlChange = (code: string) => {
    setHtmlCode(code);
    validateHtml(code);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea archivo HTML
    if (!file.name.endsWith('.html') && file.type !== 'text/html' && file.type !== 'text/plain') {
      alert('Please upload a valid HTML file (.html)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      handleHtmlChange(content);
    };
    reader.onerror = () => {
      alert('Error reading file');
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header técnico */}
      <header className="border-b border-border bg-white sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <Zap className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">HTML to MP4</h1>
                <p className="text-xs text-muted-foreground font-mono tracking-widest">ANIMATION RENDERER</p>
              </div>
            </div>
            <div className="text-right text-xs text-muted-foreground font-mono">
              <p>v1.0.0</p>
              <p className="text-cyan-pastel">TECHNICAL EDITION</p>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel izquierdo: Editor y configuración */}
          <div className="space-y-6">
            {/* Editor de código */}
            <Card className="border border-border rounded-sm overflow-hidden">
              <div className="bg-white border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    HTML CODE EDITOR
                  </h2>
                  {validationResult.isValid && validationResult.hasContent && (
                    <span className="text-xs text-accent flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Valid
                    </span>
                  )}
                  {!validationResult.isValid && (
                    <span className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Invalid
                    </span>
                  )}
                </div>
              </div>
              <Tabs defaultValue="editor" className="w-full">
                <TabsList className="w-full rounded-none border-b border-border bg-white">
                  <TabsTrigger value="editor" className="rounded-none">
                    EDITOR
                  </TabsTrigger>
                  <TabsTrigger value="upload" className="rounded-none">
                    UPLOAD
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="editor" className="p-0">
                  <HtmlEditor value={htmlCode} onChange={handleHtmlChange} />
                </TabsContent>
                <TabsContent value="upload" className="p-4">
                  <div className="border-2 border-dashed border-border rounded-sm p-8 text-center hover:border-accent transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept=".html"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="html-upload"
                    />
                    <label htmlFor="html-upload" className="cursor-pointer block">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm font-mono text-muted-foreground mb-1">DRAG OR CLICK TO UPLOAD</p>
                      <p className="text-xs text-muted-foreground">Supported: .html files</p>
                    </label>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Mensaje de validación */}
              {!validationResult.isValid && validationResult.error && (
                <div className="bg-destructive/10 border-t border-destructive p-3">
                  <p className="text-xs text-destructive font-mono flex items-center gap-2">
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    {validationResult.error}
                  </p>
                </div>
              )}
            </Card>

            {/* Panel de configuración */}
            <Card className="border border-border rounded-sm p-6">
              <h3 className="text-sm font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-pink-soft rounded-full"></span>
                EXPORT PARAMETERS
              </h3>

              <div className="space-y-6">
                {/* Duración */}
                <div className="space-y-2">
                  <Label className="label-technical">Duration (seconds)</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[exportSettings.duration]}
                      onValueChange={(val) =>
                        setExportSettings({ ...exportSettings, duration: val[0] })
                      }
                      min={1}
                      max={60}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={exportSettings.duration}
                      onChange={(e) =>
                        setExportSettings({
                          ...exportSettings,
                          duration: Math.max(1, Math.min(60, parseInt(e.target.value) || 1)),
                        })
                      }
                      min={1}
                      max={60}
                      className="w-20 rounded-sm"
                    />
                  </div>
                </div>

                {/* FPS */}
                <div className="space-y-2">
                  <Label className="label-technical">Frames Per Second</Label>
                  <div className="flex gap-2">
                    {[24, 30, 60].map((fps) => (
                      <Button
                        key={fps}
                        variant={exportSettings.fps === fps ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setExportSettings({ ...exportSettings, fps })}
                        className="flex-1 rounded-sm"
                      >
                        {fps} FPS
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Resolución */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="label-technical">Width (px)</Label>
                    <Input
                      type="number"
                      value={exportSettings.width}
                      onChange={(e) =>
                        setExportSettings({
                          ...exportSettings,
                          width: Math.max(320, Math.min(3840, parseInt(e.target.value) || 1280)),
                        })
                      }
                      min={320}
                      max={3840}
                      step={160}
                      className="rounded-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="label-technical">Height (px)</Label>
                    <Input
                      type="number"
                      value={exportSettings.height}
                      onChange={(e) =>
                        setExportSettings({
                          ...exportSettings,
                          height: Math.max(180, Math.min(2160, parseInt(e.target.value) || 720)),
                        })
                      }
                      min={180}
                      max={2160}
                      step={180}
                      className="rounded-sm"
                    />
                  </div>
                </div>

                {/* Info técnica */}
                <div className="bg-muted rounded-sm p-3 text-xs font-mono text-muted-foreground space-y-1">
                  <p>Total Frames: {exportSettings.duration * exportSettings.fps}</p>
                  <p>Aspect Ratio: {(exportSettings.width / exportSettings.height).toFixed(2)}:1</p>
                  <p>Est. File Size: ~{Math.round((exportSettings.duration * exportSettings.fps * 0.5) / 1024)}MB</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Panel derecho: Preview y exportación */}
          <div className="space-y-6">
            {/* Vista previa */}
            <PreviewPanel
              htmlCode={htmlCode}
              width={exportSettings.width}
              height={exportSettings.height}
              isActive={isPreviewActive}
            />

            {/* Panel de exportación */}
            <ExportPanel
              htmlCode={htmlCode}
              settings={exportSettings}
              isHtmlValid={validationResult.isValid}
              onExportStart={() => setIsPreviewActive(false)}
              onExportComplete={() => setIsPreviewActive(true)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
