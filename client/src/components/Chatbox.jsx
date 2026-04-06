import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Chatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const [messages, setMessages] = useState([
    { text: `Hi ${user?.name ? user.name.split(' ')[0] : 'there'}! 👋 How can I help you today?`, isBot: true, timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasStartedContext, setHasStartedContext] = useState(false);
  const messagesEndRef = useRef(null);

  // Context-aware prompt when opening chat on specific routes
  useEffect(() => {
    if (isOpen && !hasStartedContext) {
      setHasStartedContext(true);
      if (location.pathname === '/housing') {
        setTimeout(() => {
          setMessages(prev => [...prev, { text: "I see you're looking at properties. Need help filtering or booking?", isBot: true, timestamp: new Date() }]);
        }, 1000);
      } else if (location.pathname === '/roommates') {
        setTimeout(() => {
          setMessages(prev => [...prev, { text: "Looking for a roommate? Make sure to complete your profile to get the best matches!", isBot: true, timestamp: new Date() }]);
        }, 1000);
      }
    }
  }, [isOpen, location.pathname, hasStartedContext]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const generateReply = (userMsg) => {
    const text = userMsg.toLowerCase();
    if (text.includes("sell") || text.includes("list") || text.includes("post")) {
      return "You can list a property by going to the 'List Property' page from the navigation bar! Make sure you are logged in first.";
    }
    if (text.includes("login") || text.includes("signup") || text.includes("register")) {
      return "You can create an account or log in by clicking the 'Login/Signup' button at the top right of the screen.";
    }
    if (text.includes("roommate") || text.includes("find a match")) {
      return "Looking for a roommate? Check out our 'Roommates' section to find verified students matching your vibe!";
    }
    if (text.includes("price") || text.includes("pricing") || text.includes("cost")) {
      return "Browsing RoomRadar is completely free! We do not charge students for finding housing or roommates.";
    }
    if (text.includes("contact") || text.includes("support") || text.includes("help") || text.includes("agent")) {
      return "I've notified our support team. An agent will get back to you shortly during working hours (9 AM - 6 PM).";
    }
    return "Thanks for your message! If you need urgent help, please check our FAQ or contact support.";
  };

  const handleSend = (e, customText = null) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    // Add user message
    const userMessage = { text: textToSend.trim(), isBot: false, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    if (!customText) setInputText('');
    setIsTyping(true);

    // Simulate bot reply
    setTimeout(() => {
      const botReply = { text: generateReply(textToSend), isBot: true, timestamp: new Date() };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 1200);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const quickActions = ["🔍 Find Roommate", "🏠 List Property", "💸 Pricing"];

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
      {/* Chat Window */}
      {isOpen && (
        <div 
          className="glass-card fade-in-up" 
          style={{ 
            width: 350, 
            height: 480, 
            marginBottom: 16, 
            display: 'flex', 
            flexDirection: 'column', 
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(15,10,30,0.95), rgba(13,27,75,0.95))',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            border: '1px solid rgba(124,58,237,0.3)'
          }}
        >
          {/* Header */}
          <div style={{ 
            padding: '16px', 
            background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ 
                width: 34, height: 34, 
                background: 'rgba(255,255,255,0.2)', 
                borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 10px rgba(255,255,255,0.2)'
              }}>
                🤖
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#fff' }}>RoomRadar Support</h3>
                <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, background: '#10B981', borderRadius: '50%', display: 'inline-block' }}></span>
                  We typically reply instantly
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer', padding: 6, borderRadius: '50%', display: 'flex', transition: 'background 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                alignSelf: msg.isBot ? 'flex-start' : 'flex-end', 
                maxWidth: '85%',
                display: 'flex',
                flexDirection: 'column',
                gap: 4
              }}>
                <div style={{ 
                  background: msg.isBot ? 'rgba(255,255,255,0.08)' : 'linear-gradient(135deg, #7C3AED, #3B82F6)', 
                  padding: '12px 14px', 
                  borderRadius: msg.isBot ? '14px 14px 14px 4px' : '14px 14px 4px 14px',
                  color: '#fff',
                  fontSize: 14,
                  lineHeight: '1.45',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                  {msg.text}
                </div>
                <div style={{ 
                  fontSize: 10, 
                  color: 'rgba(255,255,255,0.4)', 
                  alignSelf: msg.isBot ? 'flex-start' : 'flex-end', 
                  padding: '0 4px',
                  fontWeight: 500
                }}>
                  {msg.isBot ? 'Support Bot' : 'You'} • {formatTime(msg.timestamp)}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.08)', padding: '12px 14px', borderRadius: '14px 14px 14px 4px', display: 'inline-flex' }}>
                 <span style={{ display: 'flex', gap: 4, alignItems: 'center', height: 20 }}>
                    <div style={{ width: 6, height: 6, background: 'rgba(255,255,255,0.6)', borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
                    <div style={{ width: 6, height: 6, background: 'rgba(255,255,255,0.6)', borderRadius: '50%', animation: 'pulse 1.5s infinite 0.2s' }} />
                    <div style={{ width: 6, height: 6, background: 'rgba(255,255,255,0.6)', borderRadius: '50%', animation: 'pulse 1.5s infinite 0.4s' }} />
                 </span>
              </div>
            )}
            
            {!isTyping && messages[messages.length - 1]?.isBot && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                {quickActions.map((action, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSend(null, action)}
                    style={{
                      background: 'rgba(124,58,237,0.15)',
                      border: '1px solid rgba(124,58,237,0.3)',
                      color: '#a78bfa',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: 12,
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(124,58,237,0.3)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(124,58,237,0.15)'; e.currentTarget.style.color = '#a78bfa'; }}
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={(e) => handleSend(e)} style={{ 
            padding: '12px 16px', 
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            gap: 10,
            background: 'rgba(0,0,0,0.25)'
          }}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="form-input"
              style={{ flex: 1, padding: '10px 14px', height: '44px', margin: 0, borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            />
            <button 
              type="submit" 
              disabled={!inputText.trim() || isTyping}
              style={{ 
                background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', 
                border: 'none', 
                width: 44, 
                height: 44, 
                borderRadius: '12px', 
                color: '#fff', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: inputText.trim() && !isTyping ? 'pointer' : 'not-allowed',
                opacity: inputText.trim() && !isTyping ? 1 : 0.6,
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { if(inputText.trim() && !isTyping) e.currentTarget.style.transform = 'scale(1.05)' }}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7C3AED, #3B82F6)',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
          position: 'absolute',
          right: 0,
          bottom: 0,
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(124,58,237,0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(124,58,237,0.4)';
        }}
      >
        {isOpen ? <X size={30} /> : <MessageCircle size={30} />}
      </button>
    </div>
  );
}
