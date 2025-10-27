import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Loader2, Send } from "lucide-react";

const ChatWithAnyone = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string }>>([]);

  const handleConnect = () => {
    setIsConnecting(true);
    
    // Simulate connecting animation
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setChatMessages([
        { sender: "system", text: "You've been connected with someone who's here to listen 💚" },
        { sender: "stranger", text: "Hey! I'm here if you want to talk about anything." }
      ]);
    }, 3000);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      setChatMessages([...chatMessages, { sender: "you", text: message }]);
      setMessage("");
      
      // Simulate stranger response
      setTimeout(() => {
        const responses = [
          "I understand how you're feeling.",
          "That sounds really challenging.",
          "Thank you for sharing that with me.",
          "I'm here to listen, take your time.",
          "That must be tough to deal with."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setChatMessages(prev => [...prev, { sender: "stranger", text: randomResponse }]);
      }, 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-calm p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="w-8 h-8 text-wellness-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Chat with Anyone
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect anonymously with someone who's ready to listen without judgment
          </p>
        </div>

        {!isConnected && !isConnecting && (
          <Card className="shadow-wellness border-wellness-primary/20 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Ready to Connect?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="text-6xl animate-float">💬</div>
                <p className="text-muted-foreground leading-relaxed">
                  We'll connect you with another person who wants to share and listen. 
                  All conversations are anonymous and judgment-free.
                </p>
              </div>

              <div className="bg-wellness-calm/20 p-4 rounded-lg border border-wellness-primary/20 space-y-2">
                <p className="font-semibold text-foreground">Guidelines:</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Be respectful and kind</li>
                  <li>Listen actively and empathetically</li>
                  <li>Keep personal information private</li>
                  <li>If you feel uncomfortable, you can end the chat anytime</li>
                </ul>
              </div>

              <Button 
                variant="wellness" 
                className="w-full" 
                size="lg"
                onClick={handleConnect}
              >
                <Users className="w-5 h-5 mr-2" />
                Find Someone to Chat With
              </Button>
            </CardContent>
          </Card>
        )}

        {isConnecting && (
          <Card className="shadow-wellness border-wellness-primary/20 max-w-2xl mx-auto">
            <CardContent className="p-12">
              <div className="text-center space-y-6">
                <Loader2 className="w-16 h-16 animate-spin text-wellness-primary mx-auto" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Connecting you with someone...
                  </h3>
                  <p className="text-muted-foreground">
                    Finding a good listener for you
                  </p>
                </div>
                <div className="flex justify-center gap-2">
                  <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-wellness-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isConnected && (
          <Card className="shadow-wellness border-wellness-primary/20">
            <CardHeader className="border-b border-wellness-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-wellness-primary rounded-full animate-pulse" />
                  <CardTitle className="text-lg">Connected</CardTitle>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setIsConnected(false);
                    setChatMessages([]);
                  }}
                >
                  End Chat
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Chat Messages */}
              <div className="h-[400px] overflow-y-auto p-6 space-y-4">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.sender === "you" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        msg.sender === "you"
                          ? "bg-wellness-primary text-primary-foreground"
                          : msg.sender === "system"
                          ? "bg-wellness-calm/30 text-muted-foreground text-sm text-center w-full"
                          : "bg-card border border-wellness-primary/20 text-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="border-t border-wellness-primary/20 p-4">
                <div className="flex gap-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 border-wellness-primary/30 focus:border-wellness-primary"
                  />
                  <Button 
                    variant="wellness" 
                    size="icon"
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Cards */}
        {!isConnected && !isConnecting && (
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="border-wellness-primary/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-3">🔒</div>
                <h3 className="font-semibold text-foreground mb-2">Anonymous</h3>
                <p className="text-sm text-muted-foreground">
                  No names, no profiles. Just genuine conversation.
                </p>
              </CardContent>
            </Card>
            <Card className="border-wellness-primary/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-3">💚</div>
                <h3 className="font-semibold text-foreground mb-2">Safe Space</h3>
                <p className="text-sm text-muted-foreground">
                  Share your thoughts in a judgment-free environment.
                </p>
              </CardContent>
            </Card>
            <Card className="border-wellness-primary/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-3">🤝</div>
                <h3 className="font-semibold text-foreground mb-2">Mutual Support</h3>
                <p className="text-sm text-muted-foreground">
                  Help each other by listening and sharing.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatWithAnyone;