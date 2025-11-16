import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Sparkles, Target, TrendingUp, Users, Zap } from 'lucide-react';
import { ReelData } from '../sections/ReelCreator';

interface StepContentProps {
  data: Partial<ReelData>;
  onUpdate: (data: Partial<ReelData>) => void;
  onNext: () => void;
}

export default function StepContent({ data, onUpdate, onNext }: StepContentProps) {
  const [selectedPillar, setSelectedPillar] = useState(data.contentPillar || '');
  const [selectedType, setSelectedType] = useState(data.contentType || '');
  const [selectedAudience, setSelectedAudience] = useState(data.targetAudience || '');

  const contentPillars = [
    {
      id: 'dating-tips',
      name: 'Dating Tips & Advice',
      icon: Heart,
      color: 'from-pink-500 to-red-500',
      description: 'Profile optimization, first date advice, dating psychology'
    },
    {
      id: 'success-stories',
      name: 'Success Stories',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      description: 'Real couple testimonials, transformation stories'
    },
    {
      id: 'ai-features',
      name: 'AI Features Showcase',
      icon: Zap,
      color: 'from-blue-500 to-purple-500',
      description: 'RealConnection AI matching intelligence, smart features'
    },
    {
      id: 'data-insights',
      name: 'Data & Insights',
      icon: TrendingUp,
      color: 'from-green-500 to-blue-500',
      description: 'Dating behavior insights, trend reports, statistics'
    },
    {
      id: 'humor',
      name: 'Humor & Relatability',
      icon: Users,
      color: 'from-yellow-500 to-pink-500',
      description: 'POV content, dating struggles, relatable moments'
    }
  ];

  const contentTypes = [
    { id: 'quick-tip', name: 'Quick Tip', duration: '15-30s', engagement: 'High saves' },
    { id: 'story', name: 'Story/Testimonial', duration: '45-60s', engagement: 'High completion' },
    { id: 'tutorial', name: 'Tutorial/How-to', duration: '30-45s', engagement: 'High shares' },
    { id: 'pov', name: 'POV/Relatable', duration: '15-30s', engagement: 'High comments' },
    { id: 'transformation', name: 'Before/After', duration: '30-60s', engagement: 'High engagement' }
  ];

  const targetAudiences = [
    { id: 'women-25-35', name: 'Women 25-35', description: 'Career-focused, dating actively' },
    { id: 'men-25-35', name: 'Men 25-35', description: 'Looking for meaningful connections' },
    { id: 'dating-tired', name: 'Dating App Fatigued', description: 'Exhausted by modern dating' },
    { id: 'relationship-seekers', name: 'Relationship Seekers', description: 'Ready for commitment' }
  ];

  const handleNext = () => {
    if (selectedPillar && selectedType && selectedAudience) {
      onUpdate({
        contentPillar: selectedPillar,
        contentType: selectedType,
        targetAudience: selectedAudience
      });
      onNext();
    }
  };

  return (
    <div className="space-y-8">
      {/* Content Pillar Selection */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Select Content Pillar</h3>
        <p className="text-muted-foreground mb-6">
          Choose the main theme for your reel based on Chloe Pixel's content strategy
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contentPillars.map((pillar) => (
            <Card
              key={pillar.id}
              className={`p-6 cursor-pointer transition-all hover:scale-105 ${
                selectedPillar === pillar.id
                  ? 'ring-2 ring-brand-purple bg-white/10'
                  : 'hover:bg-white/5'
              }`}
              onClick={() => setSelectedPillar(pillar.id)}
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${pillar.color} mb-4`}>
                <pillar.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">{pillar.name}</h4>
              <p className="text-sm text-muted-foreground">{pillar.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Content Type Selection */}
      {selectedPillar && (
        <div className="animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">Select Content Type</h3>
          <p className="text-muted-foreground mb-6">
            Choose the format that best fits your message
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contentTypes.map((type) => (
              <Card
                key={type.id}
                className={`p-6 cursor-pointer transition-all hover:scale-105 ${
                  selectedType === type.id
                    ? 'ring-2 ring-brand-pink bg-white/10'
                    : 'hover:bg-white/5'
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <h4 className="text-lg font-semibold mb-2">{type.name}</h4>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{type.duration}</span>
                  <span className="text-brand-purple">{type.engagement}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Target Audience Selection */}
      {selectedType && (
        <div className="animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">Select Target Audience</h3>
          <p className="text-muted-foreground mb-6">
            Who is this reel primarily for?
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {targetAudiences.map((audience) => (
              <Card
                key={audience.id}
                className={`p-6 cursor-pointer transition-all hover:scale-105 ${
                  selectedAudience === audience.id
                    ? 'ring-2 ring-brand-purple bg-white/10'
                    : 'hover:bg-white/5'
                }`}
                onClick={() => setSelectedAudience(audience.id)}
              >
                <Target className="w-8 h-8 text-brand-purple mb-3" />
                <h4 className="text-lg font-semibold mb-2">{audience.name}</h4>
                <p className="text-sm text-muted-foreground">{audience.description}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Next Button */}
      {selectedPillar && selectedType && selectedAudience && (
        <div className="flex justify-end pt-6 animate-fade-in">
          <Button
            size="lg"
            onClick={handleNext}
            className="bg-brand-gradient hover:opacity-90 text-white"
          >
            Continue to Hook Generator
          </Button>
        </div>
      )}
    </div>
  );
}
