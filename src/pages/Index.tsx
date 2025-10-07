import { PromptGenerator } from "@/components/PromptGenerator";
import { FloatingShapes } from "@/components/FloatingShapes";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-cosmic relative overflow-hidden">
      {/* Animated background shapes */}
      <FloatingShapes />
      
      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <PromptGenerator />
      </div>

      {/* Footer */}
      <div className="relative z-10 pb-8 text-center">
        <p className="text-sm text-muted-foreground">
          Dibuat dengan ✨ menggunakan AI
        </p>
      </div>
    </div>
  );
};

export default Index;
