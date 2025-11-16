import { Button } from '@/components/ui/button';
import { Sparkles, TrendingUp, Zap, Heart } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-pink-900/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-effect px-4 py-2 rounded-full mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-purple" />
            <span className="text-sm font-medium">Powered by AI & Pexels</span>
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Create{' '}
            <span className="text-gradient">Viral Reels</span>
            <br />
            in Minutes
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-fade-in">
            AI-powered reel creator for Chloe Pixel. Generate engaging Instagram & TikTok content with proven viral formulas.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in">
            <Button 
              size="lg" 
              className="bg-brand-gradient hover:opacity-90 text-white text-lg px-8 py-6"
              onClick={onGetStarted}
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Creating
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 hover:bg-white/5 text-lg px-8 py-6"
              asChild
            >
              <a href="https://chloepixel.com" target="_blank" rel="noopener noreferrer">
                <Heart className="w-5 h-5 mr-2 text-brand-pink" />
                Visit Chloe Pixel
              </a>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="glass-effect p-6 rounded-xl">
              <div className="text-4xl font-bold text-gradient mb-2">7+</div>
              <p className="text-muted-foreground">Viral Hook Types</p>
            </div>
            <div className="glass-effect p-6 rounded-xl">
              <div className="text-4xl font-bold text-gradient mb-2">5+</div>
              <p className="text-muted-foreground">Story Frameworks</p>
            </div>
            <div className="glass-effect p-6 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-8 h-8 text-brand-purple" />
                <span className="text-4xl font-bold text-gradient">Viral</span>
              </div>
              <p className="text-muted-foreground">Proven Strategies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
