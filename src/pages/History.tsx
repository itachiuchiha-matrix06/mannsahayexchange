// History.jsx
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { History as HistoryIcon, MessageSquare, Activity, BookOpen } from "lucide-react";
import { db, auth } from "@/firebaseConfig";
import {
  collection,
  query,
  orderBy,
  onSnapshot
} from "firebase/firestore";

const History = () => {
  const [chatHistory] = useState([
    { date: "Today, 10:30 AM", topic: "Dealing with exam stress", duration: "15 min" },
    { date: "Yesterday, 3:45 PM", topic: "Sleep and anxiety", duration: "20 min" },
    { date: "2 days ago", topic: "Work-life balance", duration: "18 min" },
  ]);

  const [journalEntries, setJournalEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null); // for modal

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      // if user not signed in, show none; you may want to redirect to login
      setJournalEntries([]);
      return;
    }

    const entriesRef = collection(db, "journals", user.uid, "entries");
    const q = query(entriesRef, orderBy("createdAt", "desc"));

    // Realtime listener
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || "Untitled",
          preview: (data.content && data.content.slice(0, 200)) || "",
          content: data.content || "",
          createdISO: data.createdISO || null,
          createdAt: data.createdAt ? data.createdAt.toDate() : (data.createdISO ? new Date(data.createdISO) : null)
        };
      });
      setJournalEntries(items);
    }, (err) => {
      console.error("Error fetching journal entries:", err);
    });

    return () => unsub();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HistoryIcon className="w-8 h-8 text-wellness-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Your Journey</h1>
          </div>
          <p className="text-lg text-muted-foreground">Track your wellness activities and conversations</p>
        </div>

        <Tabs defaultValue="chats" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-card border border-wellness-primary/20">
            <TabsTrigger value="chats" className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground">
              <MessageSquare className="w-4 h-4 mr-2" />Mann Sahay
            </TabsTrigger>
            <TabsTrigger value="chats2" className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground">
              <Activity className="w-4 h-4 mr-2" />Mann Mitra
            </TabsTrigger>
            <TabsTrigger value="journals" className="data-[state=active]:bg-wellness-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="w-4 h-4 mr-2" />Journals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chats" className="space-y-4">
            {chatHistory.map((chat, index) => (
              <Card key={index} className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20">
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
              <Card key={index} className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20">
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

          <TabsContent value="journals" className="space-y-4">
            {journalEntries.length === 0 && (
              <div className="text-center text-muted-foreground p-6">No journal entries yet. Write one in Activity Zone → Journal.</div>
            )}

            {journalEntries.map((entry) => (
              <Card key={entry.id} className="hover:shadow-wellness transition-all duration-300 cursor-pointer border-wellness-primary/20" onClick={() => setSelectedEntry(entry)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{entry.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{entry.preview}</p>
                      <span className="text-xs text-muted-foreground">{entry.createdAt ? entry.createdAt.toLocaleString() : ""}</span>
                    </div>
                    <BookOpen className="w-5 h-5 text-wellness-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Simple modal for full entry view */}
        {selectedEntry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-card rounded-lg max-w-2xl w-full p-6 overflow-auto">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold">{selectedEntry.title}</h2>
                <div>
                  <button className="text-muted-foreground" onClick={() => setSelectedEntry(null)}>Close ✕</button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{selectedEntry.createdAt ? selectedEntry.createdAt.toLocaleString() : ""}</p>
              <div className="whitespace-pre-wrap text-foreground">{selectedEntry.content}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
