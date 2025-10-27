import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Chatbot from "./pages/Chatbot";
import MannMitra from "./pages/MannMitra";
import ActivityZone from "./pages/ActivityZone";
import DailyQuotes from "./pages/DailyQuotes";
import History from "./pages/History";
import Journaling from "./pages/Journaling";
import UserProfile from "./pages/UserProfile";
import SessionTherapy from "./pages/SessionTherapy";
import ChatWithAnyone from "./pages/ChatWithAnyone";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/mannmitra" element={<MannMitra />} />
            <Route path="/activities" element={<ActivityZone />} />
            <Route path="/quotes" element={<DailyQuotes />} />
            <Route path="/history" element={<History />} />
            <Route path="/journaling" element={<Journaling />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/session-therapy" element={<SessionTherapy />} />
            <Route path="/chat-anyone" element={<ChatWithAnyone />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
