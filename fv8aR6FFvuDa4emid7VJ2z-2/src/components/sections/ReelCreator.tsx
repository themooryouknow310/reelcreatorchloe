import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StepContent from '@/components/creator/StepContent';
import StepHook from '@/components/creator/StepHook';
import StepVideo from '@/components/creator/StepVideo';
import StepCaption from '@/components/creator/StepCaption';
import StepPreview from '@/components/creator/StepPreview';

interface ReelCreatorProps {
  onBack: () => void;
}

export interface ReelData {
  contentPillar: string;
  contentType: string;
  targetAudience: string;
  hook: {
    type: string;
    text: string;
  };
  videos: Array<{
    id: number;
    url: string;
    thumbnail: string;
    duration: number;
  }>;
  caption: string;
  hashtags: string[];
  cta: string;
}

export default function ReelCreator({ onBack }: ReelCreatorProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [reelData, setReelData] = useState<Partial<ReelData>>({});

  const steps = [
    { id: 1, name: 'Content Type', icon: '🎯' },
    { id: 2, name: 'Hook Generator', icon: '🪝' },
    { id: 3, name: 'Video Footage', icon: '🎬' },
    { id: 4, name: 'Caption & CTA', icon: '✍️' },
    { id: 5, name: 'Preview & Export', icon: '🚀' }
  ];

  const updateReelData = (data: Partial<ReelData>) => {
    setReelData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 hover:bg-white/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <h2 className="text-4xl font-bold mb-2">
            Create Your <span className="text-gradient">Viral Reel</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Follow our guided workflow to create engaging content
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-2 transition-all ${
                      step.id < currentStep
                        ? 'bg-green-500/20 border-2 border-green-500'
                        : step.id === currentStep
                        ? 'bg-brand-gradient animate-glow'
                        : 'glass-effect border border-white/10'
                    }`}
                  >
                    {step.id < currentStep ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <span>{step.icon}</span>
                    )}
                  </div>
                  <span
                    className={`text-xs md:text-sm text-center hidden md:block ${
                      step.id === currentStep
                        ? 'text-foreground font-semibold'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded-full ${
                      step.id < currentStep
                        ? 'bg-green-500'
                        : 'bg-white/10'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-6xl mx-auto">
          {currentStep === 1 && (
            <StepContent
              data={reelData}
              onUpdate={updateReelData}
              onNext={nextStep}
            />
          )}
          {currentStep === 2 && (
            <StepHook
              data={reelData}
              onUpdate={updateReelData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 3 && (
            <StepVideo
              data={reelData}
              onUpdate={updateReelData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 4 && (
            <StepCaption
              data={reelData}
              onUpdate={updateReelData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 5 && (
            <StepPreview
              data={reelData as ReelData}
              onBack={prevStep}
              onRestart={() => {
                setCurrentStep(1);
                setReelData({});
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
