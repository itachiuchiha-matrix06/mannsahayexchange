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
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              💡 Try starting with: "Hey, I'm feeling stressed about..." or "Can we just chat about..."
            </p>
          </CardContent>
        </Card>

        {/* Quick Access Activities */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            ⚡ Quick Mood Boosters
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActivities.map((activity, index) => (
              <Card 
                key={activity.title}
                className="group hover:shadow-wellness transition-all duration-300 hover:-translate-y-1 cursor-pointer border-wellness-primary/20"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-3 group-hover:animate-float">
                    {activity.emoji}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {activity.description}
                  </p>
                  <Button variant="calm" size="sm" className="w-full">
                    Try Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Activity Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {activities.map((category, index) => (
            <Card 
              key={category.title}
              className="shadow-wellness border-wellness-primary/20 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="bg-gradient-warm">
                <CardTitle className="flex items-center gap-3">
                  <span className="text-2xl">{category.emoji}</span>
                  <span className="text-accent-foreground">{category.title}</span>
                </CardTitle>
                <p className="text-accent-foreground/80">
                  {category.description}
                </p>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {category.items.map((item) => (
                    <div 
                      key={item}
                      className="flex items-center justify-between p-3 rounded-lg bg-wellness-calm/30 hover:bg-wellness-calm/50 transition-colors cursor-pointer group"
                    >
                      <span className="text-foreground group-hover:text-wellness-primary transition-colors">
                        {item}
                      </span>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        ▶️
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="wellness" className="w-full mt-6">
                  Explore All {category.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Wellness Tip */}
        <Card className="mt-12 bg-gradient-wellness text-primary-foreground border-none">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">
              💡 Wellness Tip
            </h3>
            <p className="text-lg leading-relaxed">
              "Taking a few minutes to laugh, stretch, or play isn't procrastination — 
              it's maintenance for your mind. You deserve these moments of joy."
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MannMitra;