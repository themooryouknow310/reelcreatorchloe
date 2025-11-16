import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Hash, MessageSquare, RefreshCw } from 'lucide-react';
import { ReelData } from '../sections/ReelCreator';
import { toast } from 'sonner';

interface StepCaptionProps {
  data: Partial<ReelData>;
  onUpdate: (data: Partial<ReelData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepCaption({ data, onUpdate, onNext, onBack }: StepCaptionProps) {
  const [caption, setCaption] = useState(data.caption || '');
  const [hashtags, setHashtags] = useState<string[]>(data.hashtags || []);
  const [cta, setCta] = useState(data.cta || '');
  const [isGenerating, setIsGenerating] = useState(false);

  const suggestedHashtags = [
    'DatingAdvice',
    'RelationshipTips',
    'ModernDating',
    'DatingOver30',
    'HealthyRelationships',
    'DatingPsychology',
    'RealConnection',
    'DatingCoach',
    'RelationshipGoals',
    'SingleLife',
    'DatingApps',
    'LoveLife'
  ];

  const ctaSuggestions = [
    {
      id: 'comment',
      text: 'Drop your thoughts below 👇',
      type: 'Comment Driver',
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: 'save',
      text: '💾 Save this for your next date',
      type: 'Save Driver',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'share',
      text: 'Tag someone who needs to see this 👥',
      type: 'Share Driver',
      color: 'from-pink-500 to-red-500'
    },
    {
      id: 'follow',
      text: 'Follow @chloepixel for more dating tips ✨',
      type: 'Follow Driver',
      color: 'from-green-500 to-blue-500'
    },
    {
      id: 'link',
      text: 'Visit chloepixel.com for more 🔗',
      type: 'Link Driver',
      color: 'from-yellow-500 to-pink-500'
    }
  ];

  const generateCaption = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const captions = [
      `${data.hook?.text || 'Here\'s the truth about dating...'}\n\nAfter helping hundreds navigate modern dating, I've learned this: authenticity beats perfection every time. Your profile should filter OUT the wrong people, not try to please everyone.\n\nThe shift? Stop trying to appeal to everyone. Show your actual personality—weird jokes and all. Suddenly, the right people show up.`,
      
      `The #1 dating mistake? ${data.hook?.text || 'Not being yourself'}\n\nMost people think it's their photos or bio. But there's something more subtle happening that kills attraction instantly...\n\nYour conversation pace matters. If they send paragraphs and you send one-word replies—or vice versa—it signals incompatibility. Match their energy and message length.\n\nThat's it. Simple but powerful.`,
      
      `${data.hook?.text || 'Let me tell you something...'}\n\nFor months, I watched people struggle with the same dating patterns. Then I realized: we're all looking for connection in a world designed for swiping.\n\nThe real secret? Quality over quantity. Intentional matches, not endless swiping. Deeper conversations, not surface-level small talk.\n\nReady to try a different approach?`
    ];

    const randomCaption = captions[Math.floor(Math.random() * captions.length)];
    setCaption(randomCaption);
    setIsGenerating(false);
    
    toast.success('Caption generated! Customize it to match your voice.');
  };

  const toggleHashtag = (tag: string) => {
    if (hashtags.includes(tag)) {
      setHashtags(hashtags.filter(h => h !== tag));
    } else {
      if (hashtags.length >= 5) {
        toast.error('Maximum 5 hashtags recommended for optimal reach');
        return;
      }
      setHashtags([...hashtags, tag]);
    }
  };

  const handleNext = () => {
    if (!caption.trim()) {
      toast.error('Please add a caption');
      return;
    }

    if (hashtags.length === 0) {
      toast.error('Please select at least one hashtag');
      return;
    }

    if (!cta.trim()) {
      toast.error('Please add a call-to-action');
      return;
    }

    onUpdate({
      caption: caption.trim(),
      hashtags,
      cta: cta.trim()
    });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-2">Create Your Caption & CTA</h3>
        <p className="text-muted-foreground">
          Craft an engaging caption optimized for Instagram and TikTok algorithms
        </p>
      </div>

      {/* Caption Section */}
      <Card className="p-6 glass-effect">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-brand-purple" />
            <h4 className="text-xl font-semibold">Caption</h4>
          </div>
          <Button
            onClick={generateCaption}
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
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write your caption here or use AI to generate one..."
          className="min-h-48 resize-none"
        />

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 mt-0.5 text-brand-purple flex-shrink-0" />
            Hook (first 125 chars): Visible without clicking "more" - make it compelling
          </p>
          <p className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 mt-0.5 text-brand-purple flex-shrink-0" />
            Character count: {caption.length} / 2200 (Instagram limit)
          </p>
        </div>
      </Card>

      {/* Hashtags Section */}
      <Card className="p-6 glass-effect">
        <div className="flex items-center gap-2 mb-4">
          <Hash className="w-5 h-5 text-brand-pink" />
          <h4 className="text-xl font-semibold">Hashtags</h4>
          <span className="text-sm text-muted-foreground">
            ({hashtags.length}/5 selected)
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {suggestedHashtags.map((tag) => (
            <Badge
              key={tag}
              variant={hashtags.includes(tag) ? 'default' : 'outline'}
              className={`cursor-pointer transition-all hover:scale-105 ${
                hashtags.includes(tag)
                  ? 'bg-brand-gradient text-white'
                  : 'border-white/20 hover:bg-white/5'
              }`}
              onClick={() => toggleHashtag(tag)}
            >
              #{tag}
            </Badge>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Tip: Use 2-5 relevant hashtags for optimal reach. Mix trending and niche tags.
        </p>
      </Card>

      {/* CTA Section */}
      <Card className="p-6 glass-effect">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-brand-purple" />
          <h4 className="text-xl font-semibold">Call to Action (CTA)</h4>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {ctaSuggestions.map((suggestion) => (
            <Card
              key={suggestion.id}
              className="p-4 cursor-pointer transition-all hover:scale-105 hover:bg-white/5"
              onClick={() => setCta(suggestion.text)}
            >
              <div className={`inline-flex px-2 py-1 rounded text-xs font-semibold mb-2 bg-gradient-to-r ${suggestion.color} text-white`}>
                {suggestion.type}
              </div>
              <p className="text-sm">{suggestion.text}</p>
            </Card>
          ))}
        </div>

        <Textarea
          value={cta}
          onChange={(e) => setCta(e.target.value)}
          placeholder="Select a CTA from above or write your own..."
          className="min-h-20 resize-none"
        />

        <p className="mt-4 text-sm text-muted-foreground">
          Tip: Match CTA difficulty to value delivered. Comment/Save for tips, Follow for high-value content.
        </p>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onBack} className="border-white/20">
          Back
        </Button>
        <Button
          size="lg"
          onClick={handleNext}
          disabled={!caption.trim() || hashtags.length === 0 || !cta.trim()}
          className="bg-brand-gradient hover:opacity-90 text-white"
        >
          Preview Your Reel
        </Button>
      </div>
    </div>
  );
}
