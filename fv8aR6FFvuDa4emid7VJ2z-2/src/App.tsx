import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import ReelCreator from '@/components/sections/ReelCreator';
import Features from '@/components/sections/Features';

function App() {
  const [showCreator, setShowCreator] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <Header />
      
      {!showCreator ? (
        <>
          <Hero onGetStarted={() => setShowCreator(true)} />
          <Features />
        </>
      ) : (
        <ReelCreator onBack={() => setShowCreator(false)} />
      )}
      
      <footer className="border-t border-white/10 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="mb-2">Built for Chloe Pixel</p>
          <a 
            href="https://chloepixel.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand-purple hover:text-brand-pink transition-colors"
          >
            Visit chloepixel.com
          </a>
          <p className="mt-4 text-sm">Powered by Pexels & OnSpace AI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
