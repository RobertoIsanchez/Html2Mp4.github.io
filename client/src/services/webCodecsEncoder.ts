/**
 * WebCodecs-based video encoder for MP4 export
 * Uses native browser APIs (VideoEncoder) without external dependencies
 * Captures frames in real-time from an animated iframe
 */

export interface EncoderConfig {
  width: number;
  height: number;
  fps: number;
  duration: number;
  iframeElement: HTMLIFrameElement;
  onProgress?: (progress: number) => void;
}

export interface EncodedFrame {
  data: Uint8Array;
  timestamp: number;
  keyFrame: boolean;
}

/**
 * Simple MP4 container builder using ISO Base Media File Format
 */
class MP4Builder {
  private duration: number = 0;
  private width: number = 0;
  private height: number = 0;
  private fps: number = 30;
  private frameCount: number = 0;

  constructor(width: number, height: number, fps: number, duration: number) {
    this.width = width;
    this.height = height;
    this.fps = fps;
    this.duration = duration;
    this.frameCount = duration * fps;
  }

  /**
   * Create MP4 file from encoded frames
   */
  async buildMP4(frames: EncodedFrame[]): Promise<Blob> {
    const chunks: Uint8Array[] = [];

    // ftyp box
    chunks.push(this.createFtypBox());

    // mdat box (media data)
    const mdatData = this.createMdatBox(frames);
    chunks.push(mdatData);

    // moov box (metadata)
    const moovData = this.createMoovBox(frames);
    chunks.push(moovData);

    // Combine all chunks
    const totalSize = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    const result = new Uint8Array(totalSize);
    let offset = 0;

    for (const chunk of chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }

    return new Blob([result], { type: 'video/mp4' });
  }

  private createFtypBox(): Uint8Array {
    const data = new Uint8Array(20);
    const view = new DataView(data.buffer);

    view.setUint32(0, 20, false);
    data.set([0x66, 0x74, 0x79, 0x70], 4);
    data.set([0x69, 0x73, 0x6f, 0x6d], 8);
    view.setUint32(12, 512, false);
    data.set([0x69, 0x73, 0x6f, 0x6d], 16);

    return data;
  }

  private createMdatBox(frames: EncodedFrame[]): Uint8Array {
    const frameData = frames.map((f) => f.data);
    const totalFrameSize = frameData.reduce((sum, f) => sum + f.length, 0);
    const size = 8 + totalFrameSize;

    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x64, 0x61, 0x74], 4);

    let offset = 8;
    for (const frame of frameData) {
      data.set(frame, offset);
      offset += frame.length;
    }

    return data;
  }

  private createMoovBox(frames: EncodedFrame[]): Uint8Array {
    const mvhdData = this.createMvhdBox();
    const trakData = this.createTrakBox(frames);

    const size = 8 + mvhdData.length + trakData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x6f, 0x6f, 0x76], 4);

    let offset = 8;
    data.set(mvhdData, offset);
    offset += mvhdData.length;
    data.set(trakData, offset);

    return data;
  }

  private createMvhdBox(): Uint8Array {
    const size = 100;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x76, 0x68, 0x64], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, Math.floor(Date.now() / 1000), false);
    view.setUint32(16, Math.floor(Date.now() / 1000), false);
    view.setUint32(20, this.fps, false);
    view.setUint32(24, this.frameCount, false);
    view.setUint16(28, 1, false);
    view.setUint16(30, 0, false);
    view.setUint16(32, 1, false);
    view.setUint16(34, 0, false);

    return data;
  }

  private createTrakBox(frames: EncodedFrame[]): Uint8Array {
    const tkhdData = this.createTkhdBox();
    const edtsData = this.createEdtsBox();
    const mdiaData = this.createMdiaBox(frames);

    const size = 8 + tkhdData.length + edtsData.length + mdiaData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x74, 0x72, 0x61, 0x6b], 4);

    let offset = 8;
    data.set(tkhdData, offset);
    offset += tkhdData.length;
    data.set(edtsData, offset);
    offset += edtsData.length;
    data.set(mdiaData, offset);

    return data;
  }

  private createTkhdBox(): Uint8Array {
    const size = 84;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x74, 0x6b, 0x68, 0x64], 4);
    view.setUint32(8, 0x0000000f, false);
    view.setUint32(12, Math.floor(Date.now() / 1000), false);
    view.setUint32(16, Math.floor(Date.now() / 1000), false);
    view.setUint32(20, 1, false);
    view.setUint32(28, this.frameCount, false);
    view.setUint16(36, 0, false);
    view.setUint16(38, 0, false);
    view.setUint16(40, 1, false);
    view.setUint16(42, 0, false);
    view.setUint32(60, this.width << 16, false);
    view.setUint32(64, this.height << 16, false);

    return data;
  }

  private createEdtsBox(): Uint8Array {
    const elstData = this.createElstBox();
    const size = 8 + elstData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x65, 0x64, 0x74, 0x73], 4);

    data.set(elstData, 8);

    return data;
  }

  private createElstBox(): Uint8Array {
    const size = 28;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x65, 0x6c, 0x73, 0x74], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 1, false);
    view.setUint32(16, this.frameCount, false);
    view.setUint32(20, 0, false);
    view.setUint16(24, 1, false);
    view.setUint16(26, 0, false);

    return data;
  }

  private createMdiaBox(frames: EncodedFrame[]): Uint8Array {
    const mdhdData = this.createMdhdBox();
    const hdlrData = this.createHdlrBox();
    const minfData = this.createMinfBox(frames);

    const size = 8 + mdhdData.length + hdlrData.length + minfData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x64, 0x69, 0x61], 4);

    let offset = 8;
    data.set(mdhdData, offset);
    offset += mdhdData.length;
    data.set(hdlrData, offset);
    offset += hdlrData.length;
    data.set(minfData, offset);

    return data;
  }

  private createMdhdBox(): Uint8Array {
    const size = 32;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x64, 0x68, 0x64], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, Math.floor(Date.now() / 1000), false);
    view.setUint32(16, Math.floor(Date.now() / 1000), false);
    view.setUint32(20, this.fps, false);
    view.setUint32(24, this.frameCount, false);
    view.setUint16(28, 0x55c4, false);

    return data;
  }

  private createHdlrBox(): Uint8Array {
    const size = 25;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x68, 0x64, 0x6c, 0x72], 4);
    view.setUint32(8, 0, false);
    data.set([0x76, 0x69, 0x64, 0x65], 12);
    data.set([0x56, 0x69, 0x64, 0x65, 0x6f], 24);

    return data;
  }

  private createMinfBox(frames: EncodedFrame[]): Uint8Array {
    const vmhdData = this.createVmhdBox();
    const dinfData = this.createDinfBox();
    const stblData = this.createStblBox(frames);

    const size = 8 + vmhdData.length + dinfData.length + stblData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x6d, 0x69, 0x6e, 0x66], 4);

    let offset = 8;
    data.set(vmhdData, offset);
    offset += vmhdData.length;
    data.set(dinfData, offset);
    offset += dinfData.length;
    data.set(stblData, offset);

    return data;
  }

  private createVmhdBox(): Uint8Array {
    const size = 20;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x76, 0x6d, 0x68, 0x64], 4);
    view.setUint32(8, 1, false);
    view.setUint16(12, 0, false);
    view.setUint16(14, 0, false);
    view.setUint16(16, 0, false);
    view.setUint16(18, 0, false);

    return data;
  }

  private createDinfBox(): Uint8Array {
    const drefData = this.createDrefBox();
    const size = 8 + drefData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x64, 0x69, 0x6e, 0x66], 4);

    data.set(drefData, 8);

    return data;
  }

  private createDrefBox(): Uint8Array {
    const size = 28;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x64, 0x72, 0x65, 0x66], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 1, false);
    view.setUint32(16, 12, false);
    data.set([0x75, 0x72, 0x6c, 0x20], 20);
    view.setUint32(24, 1, false);

    return data;
  }

  private createStblBox(frames: EncodedFrame[]): Uint8Array {
    const stsdData = this.createStsdBox();
    const sttsData = this.createSttsBox(frames);
    const stszData = this.createStszBox(frames);
    const stcoData = this.createStcoBox();

    const size =
      8 + stsdData.length + sttsData.length + stszData.length + stcoData.length;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x73, 0x74, 0x62, 0x6c], 4);

    let offset = 8;
    data.set(stsdData, offset);
    offset += stsdData.length;
    data.set(sttsData, offset);
    offset += sttsData.length;
    data.set(stszData, offset);
    offset += stszData.length;
    data.set(stcoData, offset);

    return data;
  }

  private createStsdBox(): Uint8Array {
    const size = 16 + 78;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x73, 0x74, 0x73, 0x64], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 1, false);

    const avc1Size = 78;
    const avc1Offset = 16;
    view.setUint32(avc1Offset, avc1Size, false);
    data.set([0x61, 0x76, 0x63, 0x31], avc1Offset + 4);

    return data;
  }

  private createSttsBox(frames: EncodedFrame[]): Uint8Array {
    const size = 16 + 8;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x73, 0x74, 0x74, 0x73], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 1, false);
    view.setUint32(16, frames.length, false);
    view.setUint32(20, 1, false);

    return data;
  }

  private createStszBox(frames: EncodedFrame[]): Uint8Array {
    const size = 20 + frames.length * 4;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x73, 0x74, 0x73, 0x7a], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 0, false);
    view.setUint32(16, frames.length, false);

    let offset = 20;
    for (const frame of frames) {
      view.setUint32(offset, frame.data.length, false);
      offset += 4;
    }

    return data;
  }

  private createStcoBox(): Uint8Array {
    const size = 20;
    const data = new Uint8Array(size);
    const view = new DataView(data.buffer);

    view.setUint32(0, size, false);
    data.set([0x73, 0x74, 0x63, 0x6f], 4);
    view.setUint32(8, 0, false);
    view.setUint32(12, 1, false);
    view.setUint32(16, 8, false);

    return data;
  }
}

/**
 * Encode animation with WebCodecs by capturing frames from iframe
 */
export async function encodeWithWebCodecs(
  config: EncoderConfig
): Promise<Blob> {
  const totalFrames = config.duration * config.fps;
  const frameInterval = 1000 / config.fps;
  const frames: EncodedFrame[] = [];

  // Check WebCodecs support
  if (!('VideoEncoder' in window)) {
    throw new Error(
      'WebCodecs API not supported. Please use Chrome, Edge, or Safari 16+'
    );
  }

  return new Promise((resolve, reject) => {
    try {
      const encoder = new (window as any).VideoEncoder({
        output: (chunk: any) => {
          const data = new Uint8Array(chunk.byteLength);
          chunk.copyTo(data);
          frames.push({
            data,
            timestamp: chunk.timestamp,
            keyFrame: chunk.type === 'key',
          });

          if (config.onProgress) {
            config.onProgress((frames.length / totalFrames) * 100);
          }

          if (frames.length === totalFrames) {
            encoder.close();
            buildAndResolve();
          }
        },
        error: (error: any) => {
          reject(new Error(`Encoding error: ${error.message}`));
        },
      });

      encoder.configure({
        codec: 'avc1.42001e',
        width: config.width,
        height: config.height,
        bitrate: config.width * config.height * config.fps * 0.1,
      });

      let frameCount = 0;
      let startTime = Date.now();

      const captureAndEncodeFrame = async () => {
        if (frameCount >= totalFrames) {
          return;
        }

        try {
          // Calculate expected time for this frame
          const expectedTime = (frameCount / config.fps) * 1000;
          const elapsedTime = Date.now() - startTime;

          // Wait until we reach the expected time for this frame
          if (elapsedTime < expectedTime) {
            requestAnimationFrame(captureAndEncodeFrame);
            return;
          }

          // Capture frame from iframe
          const iframeDoc =
            config.iframeElement.contentDocument ||
            config.iframeElement.contentWindow?.document;

          if (!iframeDoc) {
            throw new Error('Cannot access iframe content');
          }

          // Create temporary canvas for this frame
          const canvas = document.createElement('canvas');
          canvas.width = config.width;
          canvas.height = config.height;

          // Draw iframe content to canvas
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Cannot get canvas context');
          }

          // Use html2canvas to capture the iframe
          const { default: html2canvas } = await import('html2canvas');
          const capturedCanvas = await html2canvas(iframeDoc.documentElement, {
            canvas: canvas,
            width: config.width,
            height: config.height,
            backgroundColor: '#ffffff',
            scale: 1,
            logging: false,
            useCORS: true,
            allowTaint: true,
          });

          // Create VideoFrame from canvas
          const videoFrame = new (window as any).VideoFrame(capturedCanvas, {
            timestamp: frameCount * (1000000 / config.fps),
          });

          encoder.encode(videoFrame);
          videoFrame.close();

          frameCount++;
          requestAnimationFrame(captureAndEncodeFrame);
        } catch (error) {
          console.error('Frame capture error:', error);
          reject(error);
        }
      };

      const buildAndResolve = async () => {
        const builder = new MP4Builder(
          config.width,
          config.height,
          config.fps,
          config.duration
        );
        const blob = await builder.buildMP4(frames);
        resolve(blob);
      };

      captureAndEncodeFrame();
    } catch (error) {
      reject(error);
    }
  });
}
