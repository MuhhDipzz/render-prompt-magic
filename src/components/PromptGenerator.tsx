import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Wand2 } from "lucide-react";

export const PromptGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Glowing background effect */}
      <div className="absolute -inset-4 bg-gradient-glow opacity-50 blur-3xl animate-glow" />
      
      {/* Main card */}
      <div className="relative bg-card/40 backdrop-blur-xl border-2 border-primary/30 rounded-3xl p-8 shadow-[0_0_60px_hsl(var(--glow-primary)/0.3)]">
        {/* Beam effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-beam opacity-60 animate-beam" />
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4 animate-pulse-glow">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2">
            AI Prompt Generator
          </h2>
          <p className="text-muted-foreground">
            Ciptakan prompt AI yang sempurna untuk kebutuhan Anda
          </p>
        </div>

        {/* Input area */}
        <div className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="Deskripsikan apa yang ingin Anda buat..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[150px] resize-none bg-background/50 border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground rounded-2xl text-lg transition-all"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Wand2 className="w-3 h-3" />
              <span>{prompt.length} karakter</span>
            </div>
          </div>

          {/* Generate button */}
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary via-accent to-primary hover:shadow-[0_0_40px_hsl(var(--glow-primary)/0.6)] transition-all duration-300 rounded-2xl group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  Menghasilkan...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Generate Prompt AI
                </>
              )}
            </span>
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          </Button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-primary/20">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">🎨</div>
            <div className="text-xs text-muted-foreground">Kreatif</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">⚡</div>
            <div className="text-xs text-muted-foreground">Cepat</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">✨</div>
            <div className="text-xs text-muted-foreground">Akurat</div>
          </div>
        </div>
      </div>
    </div>
  );
};
