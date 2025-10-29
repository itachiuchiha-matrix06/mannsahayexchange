import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MannMitra = () => {
  const activities = [
    {
      emoji: "🎮",
      title: "Quick Games",
      description: "Fun distractions to lighten your mood",
      items: ["Breathing Bubbles", "Color Matching", "Word Puzzles", "Memory Games"]
    },
    {
      emoji: "🧘",
      title: "Yoga Snippets", 
      description: "Gentle stretches and breathing exercises",
      items: ["5-Minute Morning Flow", "Desk Stretches", "Evening Wind-down", "Breathing Exercises"]
    },
    {
      emoji: "🎤", 
      title: "Comedy Corner",
      description: "Stand-up clips and funny stories",
      items: ["Daily Dose of Laughter", "Feel-Good Stories", "Wholesome Memes", "Uplifting Videos"]
    },
    {
      emoji: "🎬",
      title: "Movies & Stories",
      description: "Escape for a while with good content", 
      items: ["Short Films", "Motivational Stories", "Nature Documentaries", "Feel-Good Clips"]
    }
  ];

  const quickActivities = [
    { emoji: "🫧", title: "Breathing Bubbles", description: "Watch and breathe with floating bubbles" },
    { emoji: "🌈", title: "Color Therapy", description: "Relax with soothing color gradients" },
    { emoji: "🎵", title: "Calming Sounds", description: "Nature sounds and peaceful music" },
    { emoji: "🎯", title: "Focus Game", description: "Simple concentration exercise" },
  ];

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            👥 MannMitra
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Your friendly companion - talk like friends, no judgment, just real conversations
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with your digital buddy who talks like a real friend. Share your thoughts, get support, 
            and discover activities to boost your mood together.
          </p>
        </div>

        {/* Friendly Chat Section */}
        <Card className="mb-12 shadow-wellness border-wellness-primary/20">
          <CardHeader className="bg-gradient-warm">
            <CardTitle className="flex items-center gap-3">
              <span className="text-2xl">💬</span>
              <span className="text-accent-foreground">Chat with Your MannMitra</span>
            </CardTitle>
            <p className="text-accent-foreground/80">
              Talk like you would with a close friend - casual, honest, and judgment-free
            </p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="bg-wellness-calm/20 rounded-lg p-4 mb-4 max-h-64 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-wellness-primary flex items-center justify-center text-white text-sm">
                    👥
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Hey! What's on your mind today? I'm here to listen 😊</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message... (talk like you would to a friend)"
                className="flex-1 p-3 border border-wellness-primary/30 rounded-lg focus:border-wellness-primary focus:outline-none"
              />
              <Button variant="wellness">
                Send
              </Button>
              <Button variant="wellness">
                🎙️
              </Button>
              <Button variant="wellness">
                📖
              </Button>

            </div>
            <p className="text-xs text-muted-foreground mt-2">
              💡 Try starting with: "Hey, I'm feeling stressed about..." or "Can we just chat about..."
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MannMitra;