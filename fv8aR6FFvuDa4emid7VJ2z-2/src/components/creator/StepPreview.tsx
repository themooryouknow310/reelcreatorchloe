import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Download, RefreshCw, Share2, CheckCircle2, Clock, Hash, MessageSquare, Film, FileJson } from 'lucide-react';
import { ReelData } from '../sections/ReelCreator';
import { toast } from 'sonner';
import { getVideoRenderer, RenderProgress } from '@/lib/videoRenderer';

interface StepPreviewProps {
  data: ReelData;
  onBack: () => void;
  onRestart: () => void;
}

export default function StepPreview({ data, onBack, onRestart }: StepPreviewProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState<RenderProgress | null>(null);
  const [renderedVideoUrl, setRenderedVideoUrl] = useState<string | null>(null);

  const handleRenderVideo = async () => {
    if (!data.videos || data.videos.length === 0) {
      toast.error('No videos selected', {
        description: 'Please select at least one video clip'
      });
      return;
    }

    setIsRendering(true);
    setRenderProgress({
      stage: 'downloading',
      progress: 0,
      message: 'Initializing video renderer...'
    });

    try {
      const renderer = getVideoRenderer();

      const videoBlob = await renderer.renderReel(data, (progress) => {
        setRenderProgress(progress);
      });

      // Create download URL
      const url = URL.createObjectURL(videoBlob);
      setRenderedVideoUrl(url);

      // Auto-download the video
      const link = document.createElement('a');
      link.href = url;
      link.download = `reel-${Date.now()}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setShowSuccess(true);
      toast.success('Video rendered successfully!', {
        description: 'Your viral-ready reel is ready to post'
      });
    } catch (error) {
      console.error('Rendering error:', error);
      toast.error('Failed to render video', {
        description: error instanceof Error ? error.message : 'Please try again'
      });
    } finally {
      setIsRendering(false);
    }
  };

  const handleExportJSON = () => {
    // Create a downloadable JSON file with all the reel data
    const reelJSON = JSON.stringify(data, null, 2);
    const blob = new Blob([reelJSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `reel-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success('Reel data exported successfully!', {
      description: 'Use this data with your video editing software'
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const totalDuration = data.videos.reduce((sum, v) => sum + v.duration, 0);

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="mb-8 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-green-500/20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Reel Created!</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Your viral-ready reel data has been exported successfully
          </p>
        </div>

        <Card className="glass-effect p-8 mb-8">
          <h3 className="text-xl font-bold mb-4">Your Reel is Ready!</h3>
          <div className="space-y-4 text-muted-foreground">
            <p className="text-lg">
              Your video has been professionally edited with:
            </p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Hook text overlay in the first 3 seconds</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Clips trimmed to 3 seconds each for optimal pacing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Smooth transitions between clips</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Fade in/out effects</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>1080x1920 vertical format (9:16)</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-white/10">
              <p className="font-semibold mb-2">Ready to post!</p>
              <ol className="text-left space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-bold">1</span>
                  <span>Copy your caption and hashtags below</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-bold">2</span>
                  <span>Upload the video to Instagram or TikTok</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-bold">3</span>
                  <span>Paste your caption, hashtags, and CTA</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-bold">4</span>
                  <span>Post and watch it go viral!</span>
                </li>
              </ol>
            </div>
          </div>
        </Card>

        {/* Video Preview if rendered */}
        {renderedVideoUrl && (
          <Card className="glass-effect p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 text-center">Preview Your Reel</h3>
            <div className="max-w-sm mx-auto">
              <div className="aspect-[9/16] rounded-lg overflow-hidden bg-black">
                <video
                  src={renderedVideoUrl}
                  controls
                  className="w-full h-full object-contain"
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </Card>
        )}

        {/* Caption and Hashtags for easy copying */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="glass-effect p-6">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-5 h-5 text-brand-purple" />
              <h4 className="font-semibold">Caption</h4>
            </div>
            <div className="bg-white/5 rounded-lg p-4 mb-3 max-h-32 overflow-y-auto">
              <p className="whitespace-pre-wrap text-sm">{data.caption}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(data.caption, 'Caption')}
              className="w-full border-white/20"
            >
              Copy Caption
            </Button>
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center gap-2 mb-3">
              <Hash className="w-5 h-5 text-brand-pink" />
              <h4 className="font-semibold">Hashtags</h4>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {data.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-brand-gradient rounded-full text-xs text-white"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(data.hashtags.map(t => `#${t}`).join(' '), 'Hashtags')}
              className="w-full border-white/20"
            >
              Copy Hashtags
            </Button>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {renderedVideoUrl && (
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const link = document.createElement('a');
                link.href = renderedVideoUrl;
                link.download = `reel-${Date.now()}.mp4`;
                link.click();
              }}
              className="border-white/20"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Again
            </Button>
          )}
          <Button
            size="lg"
            onClick={onRestart}
            className="bg-brand-gradient hover:opacity-90 text-white"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Create Another Reel
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20"
            asChild
          >
            <a href="https://chloepixel.com" target="_blank" rel="noopener noreferrer">
              <Share2 className="w-5 h-5 mr-2" />
              Visit chloepixel.com
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-bold mb-2">
          Preview Your <span className="text-gradient">Viral Reel</span>
        </h3>
        <p className="text-muted-foreground">
          Review your reel details before exporting
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Video Preview */}
        <div>
          <Card className="glass-effect p-6">
            <h4 className="text-xl font-semibold mb-4">Video Content</h4>
            
            {/* Hook Display */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 mb-2 text-sm text-brand-purple">
                <span className="font-semibold">{data.hook.type.toUpperCase()}</span>
              </div>
              <div className="bg-black/50 rounded-lg p-6 text-center">
                <p className="text-2xl font-bold text-white drop-shadow-lg">
                  {data.hook.text}
                </p>
              </div>
            </div>

            {/* Video Clips */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Selected Videos</span>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {totalDuration.toFixed(1)}s total
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {data.videos.map((video, index) => (
                  <div key={video.id} className="relative">
                    <div className="aspect-[9/16] rounded-lg overflow-hidden bg-black/50">
                      <img
                        src={video.thumbnail}
                        alt={`Clip ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-1 right-1 bg-black/70 px-2 py-0.5 rounded text-xs">
                        {video.duration}s
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Caption & Details */}
        <div className="space-y-4">
          <Card className="glass-effect p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-brand-purple" />
              <h4 className="text-xl font-semibold">Caption</h4>
            </div>
            <div className="bg-white/5 rounded-lg p-4 mb-3 max-h-48 overflow-y-auto">
              <p className="whitespace-pre-wrap text-sm">{data.caption}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(data.caption, 'Caption')}
              className="w-full border-white/20"
            >
              Copy Caption
            </Button>
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center gap-2 mb-4">
              <Hash className="w-5 h-5 text-brand-pink" />
              <h4 className="text-xl font-semibold">Hashtags</h4>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {data.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-brand-gradient rounded-full text-sm text-white"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(data.hashtags.map(t => `#${t}`).join(' '), 'Hashtags')}
              className="w-full border-white/20"
            >
              Copy Hashtags
            </Button>
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center gap-2 mb-4">
              <Share2 className="w-5 h-5 text-brand-purple" />
              <h4 className="text-xl font-semibold">Call to Action</h4>
            </div>
            <div className="bg-white/5 rounded-lg p-4 mb-3">
              <p className="text-sm">{data.cta}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(data.cta, 'CTA')}
              className="w-full border-white/20"
            >
              Copy CTA
            </Button>
          </Card>
        </div>
      </div>

      {/* Rendering Progress */}
      {isRendering && renderProgress && (
        <Card className="glass-effect p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Film className="w-6 h-6 text-brand-purple animate-pulse" />
                <div>
                  <h4 className="font-semibold">Rendering Your Viral Reel</h4>
                  <p className="text-sm text-muted-foreground">{renderProgress.message}</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-brand-purple">
                {Math.round(renderProgress.progress)}%
              </span>
            </div>
            <Progress value={renderProgress.progress} className="h-2" />
            <p className="text-xs text-muted-foreground text-center">
              This may take a few minutes depending on your video length...
            </p>
          </div>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isRendering}
          className="border-white/20"
        >
          Back to Edit
        </Button>
        <Button
          size="lg"
          onClick={handleRenderVideo}
          disabled={isRendering}
          className="bg-brand-gradient hover:opacity-90 text-white"
        >
          {isRendering ? (
            <>
              <Film className="w-5 h-5 mr-2 animate-spin" />
              Rendering...
            </>
          ) : (
            <>
              <Film className="w-5 h-5 mr-2" />
              Render Video
            </>
          )}
        </Button>
        <Button
          variant="outline"
          onClick={handleExportJSON}
          disabled={isRendering}
          className="border-white/20"
        >
          <FileJson className="w-5 h-5 mr-2" />
          Export JSON
        </Button>
      </div>

      {/* Pro Tips */}
      <Card className="glass-effect p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
        <h4 className="text-lg font-bold mb-3">💡 Pro Tips for Viral Success</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-brand-purple">•</span>
            <span>Post on Thursday midmorning or Saturday midday for optimal engagement</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-purple">•</span>
            <span>The first 3 seconds determine 90% of retention - make your hook count!</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-purple">•</span>
            <span>Add trending audio within 24-48 hours of trend emergence for maximum boost</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-purple">•</span>
            <span>Respond to comments within the first hour to signal active engagement</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-purple">•</span>
            <span>Track completion rate and shares - these are your primary success metrics</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
