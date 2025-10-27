import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { BookOpen, Calendar, Save } from "lucide-react";

const Journaling = () => {
  const [entryTitle, setEntryTitle] = useState("");
  const [journalEntry, setJournalEntry] = useState("");

  const journalPrompts = [
    "How am I feeling right now, and what might be behind these feelings?",
    "What's one thing that went well today, no matter how small?",
    "What would I say to a friend who was going through what I'm experiencing?",
    "What are three things I can control in my current situation?",
    "If today had a color, what would it be and why?",
    "What did I learn about myself today?",
    "What boundaries do I need to set for myself?",
    "What am I most proud of this week?",
  ];

  const savedEntries = [
    { title: "Morning Reflections", date: "Today, 9:00 AM", preview: "Feeling anxious about..." },
    { title: "Evening Thoughts", date: "Yesterday", preview: "Today was challenging..." },
    { title: "Gratitude List", date: "2 days ago", preview: "I'm grateful for..." },
  ];

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-wellness-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Your Journal
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            A private space for your thoughts, feelings, and reflections
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Journal Entry Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-wellness border-wellness-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  New Entry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Input
                    value={entryTitle}
                    onChange={(e) => setEntryTitle(e.target.value)}
                    placeholder="Give your entry a title..."
                    className="border-wellness-primary/30 focus:border-wellness-primary"
                  />
                </div>

                <div>
                  <Textarea
                    value={journalEntry}
                    onChange={(e) => setJournalEntry(e.target.value)}
                    placeholder="Start writing your thoughts here... There's no right or wrong way to journal."
                    className="min-h-[400px] border-wellness-primary/30 focus:border-wellness-primary"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="wellness" className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Entry
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setEntryTitle("");
                      setJournalEntry("");
                    }}
                  >
                    Clear
                  </Button>
                  <div className="flex-1" />
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Entries */}
            <Card className="shadow-wellness border-wellness-primary/20">
              <CardHeader>
                <CardTitle>Recent Entries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {savedEntries.map((entry, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-lg bg-wellness-calm/30 hover:bg-wellness-calm/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{entry.title}</h3>
                      <span className="text-xs text-muted-foreground">{entry.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{entry.preview}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Prompts */}
          <div className="space-y-6">
            <Card className="shadow-wellness border-wellness-primary/20 sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Writing Prompts</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Not sure where to start? Try these:
                </p>
              </CardHeader>
              <CardContent className="space-y-2">
                {journalPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setJournalEntry(prompt + "\n\n")}
                    className="w-full text-left p-3 rounded-lg bg-wellness-calm/30 hover:bg-wellness-calm/50 transition-colors text-sm text-muted-foreground hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journaling;