import { Sparkles, Video, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-gradient blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-brand-gradient p-2 rounded-lg">
                <Video className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">RealConnection</h1>
              <p className="text-xs text-muted-foreground">AI Reel Creator</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-brand-purple" />
              <span className="text-muted-foreground">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-brand-pink" />
              <span className="text-muted-foreground">Viral Ready</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
