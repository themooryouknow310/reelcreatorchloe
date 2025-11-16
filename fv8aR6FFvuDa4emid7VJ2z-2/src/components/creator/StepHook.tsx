import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Lightbulb, RefreshCw, Sparkles } from 'lucide-react';
import { ReelData } from '../sections/ReelCreator';
import { toast } from 'sonner';

interface StepHookProps {
  data: Partial<ReelData>;
  onUpdate: (data: Partial<ReelData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepHook({ data, onUpdate, onNext, onBack }: StepHookProps) {
  const [selectedHookType, setSelectedHookType] = useState(data.hook?.type || '');
  const [hookText, setHookText] = useState(data.hook?.text || '');
  const [isGenerating, setIsGenerating] = useState(false);

  const hookTypes = [
    {
      id: 'contradiction',
      name: 'Contradiction Hook',
      description: 'Creates cognitive dissonance that demands resolution',
      example: '"I ghosted him… and it saved our relationship"',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'specificity',
      name: 'Hyper-Specific Hook',
      description: 'Paint a specific scenario viewers instantly recognize',
      example: '"If you\'ve ever pretended your phone died to avoid ending a bad date..."',
      color: 'from-pink-500 to-red-500'
    },
    {
      id: 'timeframe',
      name: 'Time Compression Hook',
      description: 'Dramatic transformation in unexpected timeframe',
      example: '"3 dates in… and I knew I\'d marry them"',
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: 'pov',
      name: 'POV Advice Hook',
      description: 'Advice disguised as relatable scenarios',
      example: '"POV: You finally learned to spot red flags before the first date"',
      color: 'from-green-500 to-blue-500'
    },
    {
      id: 'question',
      name: 'Question Hook',
      description: 'Ask a question the video will answer',
      example: '"What\'s the #1 thing that kills attraction?"',
      color: 'from-yellow-500 to-pink-500'
    },
    {
      id: 'pattern-interrupt',
      name: 'Pattern Interrupt',
      description: 'Something unexpected, loud, or visually jarring',
      example: '"STOP swiping right on everyone"',
      color: 'from-red-500 to-purple-500'
    },
    {
      id: 'social-proof',
      name: 'Social Proof Hook',
      description: 'Lead with credibility indicators or results',
      example: '"After matching with 500+ people, here\'s what I learned..."',
      color: 'from-purple-500 to-blue-500'
    }
  ];

  const generateHook = async () => {
    if (!selectedHookType) {
      toast.error('Please select a hook type first');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const generatedHooks: Record<string, string[]> = {
      'contradiction': [
        `I deleted ${data.contentPillar === 'dating-tips' ? 'all my dating apps' : 'my profile'}... and found the one`,
        `The worst ${data.contentPillar === 'dating-tips' ? 'first date advice' : 'match'} became my best relationship`,
        `I said no to a second date... best decision ever`
      ],
      'specificity': [
        `When they say "I'm 5 minutes away" but you know they just left their house...`,
        `POV: You spent 45 minutes crafting a reply to look casual`,
        `If you've ever re-read their messages wondering if you actually like them...`
      ],
      'timeframe': [
        `48 hours after deleting the apps... this happened`,
        `One message changed my entire dating strategy`,
        `3 dates in and I knew they were the one`
      ],
      'pov': [
        `POV: You finally learned to spot red flags before the first date`,
        `POV: You stopped trying to impress them and they got more interested`,
        `POV: Your date checks their phone constantly (here's what you do)`
      ],
      'question': [
        `Why do your matches keep fizzling out?`,
        `What's the #1 thing that kills attraction on first dates?`,
        `Are you making this texting mistake?`
      ],
      'pattern-interrupt': [
        `STOP swiping right on everyone`,
        `DELETE these photos from your profile`,
        `This dating "advice" is ruining your chances`
      ],
      'social-proof': [
        `After analyzing 500+ dating profiles, here's what works...`,
        `Dating coaches don't want you to know this...`,
        `The profile that got me 10x more quality matches`
      ]
    };

    const hooks = generatedHooks[selectedHookType] || [];
    const randomHook = hooks[Math.floor(Math.random() * hooks.length)];
    setHookText(randomHook);
    setIsGenerating(false);
    
    toast.success('Hook generated! Feel free to customize it.');
  };

  const handleNext = () => {
    if (!selectedHookType || !hookText.trim()) {
      toast.error('Please select a hook type and add hook text');
      return;
    }

    onUpdate({
      hook: {
        type: selectedHookType,
        text: hookText
      }
    });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-2">Choose Your Hook Type</h3>
        <p className="text-muted-foreground">
          The first 0.5-3 seconds determine 90% of retention. Choose wisely!
        </p>
      </div>

      {/* Hook Type Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hookTypes.map((hook) => (
          <Card
            key={hook.id}
            className={`p-6 cursor-pointer transition-all hover:scale-105 ${
              selectedHookType === hook.id
                ? 'ring-2 ring-brand-purple bg-white/10'
                : 'hover:bg-white/5'
            }`}
            onClick={() => setSelectedHookType(hook.id)}
          >
            <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${hook.color} mb-3`}>
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-lg font-semibold mb-2">{hook.name}</h4>
            <p className="text-sm text-muted-foreground mb-3">{hook.description}</p>
            <div className="text-xs text-brand-purple italic">{hook.example}</div>
          </Card>
        ))}
      </div>

      {/* AI Generation Section */}
      {selectedHookType && (
        <div className="animate-fade-in">
          <Card className="p-6 glass-effect">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-semibold">Your Hook Text</h4>
              <Button
                onClick={generateHook}
                disabled={isGenerating}
                variant="outline"
                className="border-white/20"
              >
                {isGenerating ? (
                  <>
                    <div className="spinner w-4 h-4 mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 text-brand-purple" />
                    Generate with AI
                  </>
                )}
              </Button>
            </div>
            
            <Textarea
              value={hookText}
              onChange={(e) => setHookText(e.target.value)}
              placeholder="Enter your hook text or click 'Generate with AI'..."
              className="min-h-32 text-lg resize-none"
            />
            
            <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
              <Lightbulb className="w-4 h-4 mt-0.5 text-brand-purple flex-shrink-0" />
              <p>
                Tip: Front-load power words like "Stop," "Secret," "Finally," or "Proven" for maximum impact.
                Keep it under 8 words for quick comprehension.
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="border-white/20"
        >
          Back
        </Button>
        <Button
          size="lg"
          onClick={handleNext}
          disabled={!selectedHookType || !hookText.trim()}
          className="bg-brand-gradient hover:opacity-90 text-white"
        >
          Continue to Video Selection
        </Button>
      </div>
    </div>
  );
}
