import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import chatbotBg from "@/assets/chatbot-bg.jpg";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! 👋 I'm MannSahay, your wellness companion. I'm here to listen without judgment and support you through whatever you're feeling. What's on your mind today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I hear you, and thank you for sharing that with me. It takes courage to open up. How are you feeling right now in this moment? 🌸",
        "That sounds really challenging. You're not alone in feeling this way. What would feel most supportive for you right now? 💙",
        "I appreciate you trusting me with this. Your feelings are completely valid. Would you like to explore this feeling together, or would you prefer some calming activities? 🌿",
        "Thank you for being so open. It's okay to not be okay sometimes. What's one small thing that usually brings you comfort? ✨",
        "I'm glad you're here and taking time for yourself. That's already a positive step. What would help you feel a little lighter today? 🕊️",
      ];

      const aiMessage: Message = {
        id: Date.now(),
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedPrompts = [
    "I'm feeling overwhelmed with work",
    "I've been anxious lately", 
    "I need someone to talk to",
    "I'm having trouble sleeping",
    "I want to practice gratitude"
  ];

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8 pt-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            💬 Your Supportive Guide
          </h1>
          <p className="text-lg text-muted-foreground">
            An empathetic space for meaningful conversations
          </p>
        </div>

        <Card className="h-[600px] flex flex-col shadow-wellness border-wellness-primary/20">
          <CardHeader 
            className="bg-gradient-wellness text-primary-foreground rounded-t-lg"
            style={{ backgroundImage: `url(${chatbotBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div className="bg-wellness-primary/90 rounded-lg p-4">
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🌿</span>
                <span>MannSahay</span>
                <span className="text-sm opacity-80 ml-auto">Online</span>
              </CardTitle>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.isUser
                          ? 'bg-wellness-primary text-primary-foreground ml-12'
                          : 'bg-card border border-wellness-primary/20 mr-12'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-card border border-wellness-primary/20 p-3 rounded-lg mr-12">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* Suggested Prompts */}
            {messages.length === 1 && (
              <div className="p-4 border-t">
                <p className="text-sm text-muted-foreground mb-3">Try asking about:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedPrompts.map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setInput(prompt)}
                      className="text-xs hover:border-wellness-primary hover:text-wellness-primary"
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t bg-card/50">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Share what's on your mind... I'm here to listen 💙"
                  className="min-h-[60px] resize-none border-wellness-primary/30 focus:border-wellness-primary"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  variant="wellness"
                  size="lg"
                  className="self-end"
                >
                  Send
                </Button>
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  variant="wellness"
                  size="lg"
                  className="self-end"
                >
                  📖
                </Button>
                <Button
                  onClick={handleSend}
                  
                  variant="wellness"
                  size="lg"
                  className="self-end"
                >
                  🎙️
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Chatbot;