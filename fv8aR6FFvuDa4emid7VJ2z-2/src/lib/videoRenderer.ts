import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { ReelData } from '@/components/sections/ReelCreator';

export interface RenderProgress {
  stage: 'downloading' | 'processing' | 'rendering' | 'complete';
  progress: number;
  message: string;
}

export class VideoRenderer {
  private ffmpeg: FFmpeg;
  private loaded: boolean = false;

  constructor() {
    this.ffmpeg = new FFmpeg();
  }

  async load(onProgress?: (progress: RenderProgress) => void): Promise<void> {
    if (this.loaded) return;

    try {
      onProgress?.({
        stage: 'downloading',
        progress: 10,
        message: 'Loading video processing engine...'
      });

      const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

      this.ffmpeg.on('log', ({ message }) => {
        console.log('FFmpeg log:', message);
      });

      this.ffmpeg.on('progress', ({ progress, time }) => {
        onProgress?.({
          stage: 'rendering',
          progress: Math.min(90, 50 + progress * 40),
          message: `Rendering video... ${Math.round(progress * 100)}%`
        });
      });

      await this.ffmpeg.load({
        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
      });

      this.loaded = true;
      onProgress?.({
        stage: 'downloading',
        progress: 20,
        message: 'Video engine loaded successfully'
      });
    } catch (error) {
      console.error('Failed to load FFmpeg:', error);
      throw new Error('Failed to initialize video processing engine');
    }
  }

  async renderReel(
    data: ReelData,
    onProgress?: (progress: RenderProgress) => void
  ): Promise<Blob> {
    if (!this.loaded) {
      await this.load(onProgress);
    }

    try {
      // Step 1: Download videos
      onProgress?.({
        stage: 'downloading',
        progress: 25,
        message: 'Downloading video clips...'
      });

      const videoFiles: string[] = [];
      for (let i = 0; i < data.videos.length; i++) {
        const video = data.videos[i];
        const videoData = await fetchFile(video.url);
        const fileName = `input${i}.mp4`;
        await this.ffmpeg.writeFile(fileName, videoData);
        videoFiles.push(fileName);

        onProgress?.({
          stage: 'downloading',
          progress: 25 + (i + 1) / data.videos.length * 20,
          message: `Downloaded clip ${i + 1} of ${data.videos.length}`
        });
      }

      // Step 2: Create text overlay image for hook
      onProgress?.({
        stage: 'processing',
        progress: 50,
        message: 'Creating text overlays...'
      });

      const hookOverlay = this.createTextOverlay(data.hook.text, 1080, 1920, 'hook');
      await this.ffmpeg.writeFile('hook.png', hookOverlay);

      // Step 3: Create filter complex for video composition
      onProgress?.({
        stage: 'processing',
        progress: 55,
        message: 'Composing video clips...'
      });

      const filterComplex = this.buildFilterComplex(videoFiles, data);

      // Step 4: Render final video
      onProgress?.({
        stage: 'rendering',
        progress: 60,
        message: 'Rendering final video...'
      });

      const inputArgs = videoFiles.flatMap(f => ['-i', f]);

      await this.ffmpeg.exec([
        ...inputArgs,
        '-i', 'hook.png',
        '-filter_complex', filterComplex,
        '-map', '[outv]',
        '-map', '[outa]',
        '-c:v', 'libx264',
        '-preset', 'medium',
        '-crf', '23',
        '-c:a', 'aac',
        '-b:a', '128k',
        '-ar', '44100',
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        'output.mp4'
      ]);

      // Step 5: Read the output file
      onProgress?.({
        stage: 'complete',
        progress: 95,
        message: 'Finalizing video...'
      });

      const data_output = await this.ffmpeg.readFile('output.mp4');
      const blob = new Blob([data_output], { type: 'video/mp4' });

      // Cleanup
      for (const file of videoFiles) {
        await this.ffmpeg.deleteFile(file);
      }
      await this.ffmpeg.deleteFile('hook.png');
      await this.ffmpeg.deleteFile('output.mp4');

      onProgress?.({
        stage: 'complete',
        progress: 100,
        message: 'Video ready!'
      });

      return blob;
    } catch (error) {
      console.error('Video rendering failed:', error);
      throw new Error('Failed to render video. Please try again.');
    }
  }

  private buildFilterComplex(videoFiles: string[], data: ReelData): string {
    const filters: string[] = [];
    const clipDuration = 3; // 3 seconds per clip for optimal pacing

    // Scale and trim each video
    videoFiles.forEach((_, index) => {
      filters.push(
        `[${index}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,trim=duration=${clipDuration},setpts=PTS-STARTPTS[v${index}]`
      );
      filters.push(
        `[${index}:a]atrim=duration=${clipDuration},asetpts=PTS-STARTPTS[a${index}]`
      );
    });

    // Concatenate all clips
    const videoInputs = videoFiles.map((_, i) => `[v${i}]`).join('');
    const audioInputs = videoFiles.map((_, i) => `[a${i}]`).join('');
    filters.push(
      `${videoInputs}concat=n=${videoFiles.length}:v=1:a=0[vconcat]`
    );
    filters.push(
      `${audioInputs}concat=n=${videoFiles.length}:v=0:a=1[aconcat]`
    );

    // Add hook text overlay (first 3 seconds)
    const hookInput = `[${videoFiles.length}:v]`;
    filters.push(
      `${hookInput}scale=1080:1920[hook]`
    );
    filters.push(
      `[vconcat][hook]overlay=0:0:enable='between(t,0,3)'[vtext]`
    );

    // Add fade in/out
    filters.push(
      `[vtext]fade=t=in:st=0:d=0.5,fade=t=out:st=${videoFiles.length * clipDuration - 0.5}:d=0.5[outv]`
    );
    filters.push(
      `[aconcat]afade=t=in:st=0:d=0.5,afade=t=out:st=${videoFiles.length * clipDuration - 0.5}:d=0.5[outa]`
    );

    return filters.join(';');
  }

  private createTextOverlay(text: string, width: number, height: number, type: 'hook' | 'caption'): Uint8Array {
    // Create canvas for text rendering
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Failed to create canvas context');
    }

    // Transparent background
    ctx.clearRect(0, 0, width, height);

    // Configure text styling
    if (type === 'hook') {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 8;
      ctx.font = 'bold 80px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 4;
      ctx.font = 'bold 60px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
    }

    // Word wrap text
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    const maxWidth = width * 0.9;

    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }

    // Draw text lines
    const lineHeight = type === 'hook' ? 100 : 75;
    const totalHeight = lines.length * lineHeight;
    const startY = type === 'hook' ? height * 0.3 : height * 0.85;

    lines.forEach((line, index) => {
      const y = startY + (index - (lines.length - 1) / 2) * lineHeight;
      ctx.strokeText(line, width / 2, y);
      ctx.fillText(line, width / 2, y);
    });

    // Convert canvas to PNG
    const dataUrl = canvas.toDataURL('image/png');
    const base64 = dataUrl.split(',')[1];
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    return bytes;
  }

  async cleanup(): Promise<void> {
    if (this.loaded) {
      // FFmpeg cleanup if needed
      this.loaded = false;
    }
  }
}

// Singleton instance
let rendererInstance: VideoRenderer | null = null;

export function getVideoRenderer(): VideoRenderer {
  if (!rendererInstance) {
    rendererInstance = new VideoRenderer();
  }
  return rendererInstance;
}
