import { Brain, Sparkles, Target, TrendingUp, Wand2, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Hooks',
      description: '7 proven hook types including contradictions, specificity, and timeframe tension to stop the scroll instantly.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Wand2,
      title: 'Story Frameworks',
      description: '5 viral storytelling structures: Problem-Solution, Before-After-Bridge, Curiosity Loop, and more.',
      gradient: 'from-pink-500 to-purple-500'
    },
    {
      icon: Target,
      title: 'Pexels Integration',
      description: 'Access millions of high-quality stock videos to create professional reels without filming.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: Sparkles,
      title: 'Smart Captions',
      description: 'Auto-generated captions optimized for accessibility and engagement with keyword SEO.',
      gradient: 'from-purple-500 to-blue-500'
    },
    {
      icon: TrendingUp,
      title: 'Viral Formulas',
      description: 'Built on 2025 TikTok & Instagram algorithm insights for maximum reach and engagement.',
      gradient: 'from-pink-500 to-red-500'
    },
    {
      icon: Zap,
      title: 'Fast Creation',
      description: 'Create engaging 15-60 second reels in minutes with our guided workflow.',
      gradient: 'from-yellow-500 to-pink-500'
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{' '}
            <span className="text-gradient">Go Viral</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Backed by comprehensive research and proven strategies from thousands of viral reels
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300 group"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center glass-effect p-12 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20">
          <h3 className="text-3xl font-bold mb-4">Ready to Create Your First Viral Reel?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join Chloe Pixel in creating content that drives engagement and promotes meaningful connections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://chloepixel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold rounded-lg bg-brand-gradient hover:opacity-90 transition-opacity text-white"
            >
              Learn More About Chloe Pixel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
