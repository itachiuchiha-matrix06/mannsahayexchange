import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { History as HistoryIcon, MessageSquare, Activity, BookOpen } from "lucide-react";

const History = () => {
  const chatHistory = [
    { date: "Today, 10:30 AM", topic: "Dealing with exam stress", duration: "15 min" },
    { date: "Yesterday, 3:45 PM", topic: "Sleep and anxiety", duration: "20 min" },
    { date: "2 days ago", topic: "Work-life balance", duration: "18 min" },
  ];

  /*const activityHistory = [
    { date: "Today", activity: "5-4-3-2-1 Grounding", type: "Mindfulness", completed: true },
    { date: "Today", activity: "Gratitude Journal", type: "Journaling", completed: true },
    { date: "Yesterday", activity: "Box Breathing", type: "Mindfulness", completed: true },
  ];*/

  const journalEntries = [
    { date: "Today, 9:00 AM", title: "Morning Reflections", preview: "Feeling anxious about the upcoming presentation..." },
    { date: "Yesterday, 8:30 PM", title: "Evening Thoughts", preview: "Today was challenging but I managed to..." },
    { date: "2 days ago", title: "Gratitude List", preview: "I'm grateful for my supportive friends and..." },
  ];

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HistoryIcon className="w-8 h-8 text-wellness-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Your Journey
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Track your wellness activities and conversations
          </p>
        </div>

        <Tabs defaultValue="chats" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-card border border-wellness-primary/20">
            <TabsTrigger 
              value="chats" 
              className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Mann Sahay
            </TabsTrigger>
            <TabsTrigger 
              value="chats2" 
              className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground"
            >
              <Activity className="w-4 h-4 mr-2" />
              Mann Mitra
            </TabsTrigger>
            <TabsTrigger 
              value="journals" 
              className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Journals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chats" className="space-y-4">
            {chatHistory.map((chat, index) => (
              <Card 
                key={index} 
                className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{chat.topic}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{chat.date}</span>
                        <span>•</span>
                        <span>{chat.duration}</span>
                      </div>
                    </div>
                    <MessageSquare className="w-5 h-5 text-wellness-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="chats2" className="space-y-4">
            {chatHistory.map((chat, index) => (
              <Card 
                key={index} 
                className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{chat.topic}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{chat.date}</span>
                        <span>•</span>
                        <span>{chat.duration}</span>
                      </div>
                    </div>
                    <MessageSquare className="w-5 h-5 text-wellness-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>



          {/*<TabsContent value="activities" className="space-y-4">
            {activityHistory.map((item, index) => (
              <Card 
                key={index} 
                className="hover:shadow-wellness transition-all duration-300 border-wellness-primary/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{item.activity}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{item.date}</span>
                        <span>•</span>
                        <span className="text-wellness-primary">{item.type}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.completed && (
                        <span className="text-wellness-primary">✓</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>*/}

          <TabsContent value="journals" className="space-y-4">
            {journalEntries.map((entry, index) => (
              <Card 
                key={index} 
                className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{entry.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {entry.preview}
                      </p>
                      <span className="text-xs text-muted-foreground">{entry.date}</span>
                    </div>
                    <BookOpen className="w-5 h-5 text-wellness-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default History;