import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  text: "Hello! I'm DropX AI. How can I help you today? I can assist with tracking orders, finding products, or vendor info.",
  sender: 'bot',
  timestamp: new Date(),
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI delay and response
    setTimeout(() => {
      const botResponse = generateResponse(userMsg.text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes('track') || lower.includes('order')) return "To track your order, please visit our Tracking page linked in the header, or provide your Order ID here.";
    if (lower.includes('return') || lower.includes('refund')) return "We offer a 7-day return policy for unused items. Check our Refund Policy page for more details.";
    if (lower.includes('vendor') || lower.includes('sell')) return "Interested in selling? Click 'Become a Vendor' in the menu to start your application!";
    if (lower.includes('hello') || lower.includes('hi')) return "Hi there! Looking for anything specific today?";
    if (lower.includes('price') || lower.includes('cost')) return "Our prices are set by individual vendors. Ensure you check for deals on the Deals page!";
    return "I'm still learning! Can you please rephrase that? Or you can contact human support at support@dropx.ph.";
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end pointer-events-none font-sans">
      {/* Chat Window */}
      <div
        className={cn(
          "bg-background/80 backdrop-blur-2xl border border-white/20 shadow-neon-lg rounded-2xl overflow-hidden transition-all duration-500 ease-spring pointer-events-auto origin-bottom-right mb-6 flex flex-col",
          isOpen ? "w-[90vw] sm:w-[380px] h-[500px] sm:h-[600px] max-h-[80vh] opacity-100 scale-100 translate-y-0" : "w-[100px] h-[100px] opacity-0 scale-50 translate-y-20 rounded-[50%]"
        )}
      >
        {/* Futuristic Header */}
        <div className="relative overflow-hidden p-6 shrink-0 bg-gradient-to-r from-primary/90 via-orange-600/90 to-primary/90">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="relative">
                 <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-white/30 shadow-lg">
                   <Bot className="h-7 w-7" />
                 </div>
                 <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 border-2 border-white/20 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)] animate-pulse"></span>
               </div>
               <div>
                 <h3 className="font-bold text-white text-lg tracking-tight">DropX AI</h3>
                 <p className="text-white/80 text-xs font-medium flex items-center gap-1.5">
                   <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                   Always Online
                 </p>
               </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/20 hover:scale-110 transition-transform rounded-full" 
              onClick={() => setIsOpen(false)}
            >
              <Minimize2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Messages Area with Glassmorphism */}
        <div 
          className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-background/50 to-background"
          ref={scrollRef}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex w-full animate-fade-in-up",
                msg.sender === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] p-4 text-sm shadow-md backdrop-blur-sm relative group",
                  msg.sender === 'user' 
                    ? "bg-gradient-to-br from-primary to-orange-600 text-white rounded-2xl rounded-tr-sm" 
                    : "bg-card/80 border border-border/50 text-foreground rounded-2xl rounded-tl-sm"
                )}
              >
                <p className="leading-relaxed">{msg.text}</p>
                <div className={cn(
                  "text-[10px] mt-2 font-medium opacity-60 flex justify-end", 
                  msg.sender === 'user' ? "text-white" : "text-muted-foreground"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
             <div className="flex justify-start animate-fade-in">
               <div className="bg-card/50 border border-border/50 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-1.5 backdrop-blur-sm">
                 <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                 <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                 <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
               </div>
             </div>
          )}
        </div>

        {/* Modern Input Area */}
        <div className="p-4 bg-background/80 backdrop-blur-xl border-t border-border/50 shrink-0">
          <form 
            onSubmit={handleSendMessage}
            className="flex items-center gap-3 relative"
          >
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-muted/30 border-2 border-transparent focus:border-primary/30 focus:bg-background transition-all rounded-2xl h-12 pl-4 pr-12 shadow-inner"
            />
            <Button 
              type="submit" 
              size="icon" 
              className={cn(
                "absolute right-1.5 rounded-xl h-9 w-9 transition-all duration-300 shadow-md", 
                inputValue.trim() ? "bg-primary text-white scale-100" : "bg-muted text-muted-foreground scale-90 opacity-50"
              )}
              disabled={!inputValue.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <div className="flex justify-center mt-3 gap-4">
             <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-semibold">DropX Intelligence</span>
          </div>
        </div>
      </div>

      {/* Floating Toggle Button with Pulse Glow */}
      <div className={cn("relative transition-transform duration-500", isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100")}>
        <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping blur-xl"></div>
        <Button
          onClick={() => setIsOpen(true)}
          className="relative h-16 w-16 rounded-full shadow-neon hover:shadow-neon-lg bg-gradient-to-br from-primary to-orange-600 text-white hover:scale-110 transition-all duration-300 pointer-events-auto border-4 border-white/10 backdrop-blur-md"
        >
          <MessageCircle className="h-8 w-8" />
          <span className="sr-only">Open Chat</span>
          
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 border-2 border-white"></span>
          </span>
        </Button>
      </div>
    </div>
  );
}
