import React, { useState, useEffect, useRef } from 'react';
import { FaBars, FaTimes, FaPaperPlane } from 'react-icons/fa';

export default function Messaging() {
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState({});
  const [inputMessage, setInputMessage] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Sample contacts - in a real app, this would come from an API
  const contacts = [
    {
      id: 1,
      name: 'TechStore Solutions',
      lastMessage: 'Interested in your quote',
      time: '2 min ago',
      unread: 2,
    },
    {
      id: 2,
      name: 'Global Supplies Co.',
      lastMessage: 'Can we discuss pricing?',
      time: '15 min ago',
      unread: 0,
    },
    {
      id: 3,
      name: 'Premium Retail Group',
      lastMessage: 'Thank you for the bid',
      time: '1 hour ago',
      unread: 0,
    },
    {
      id: 4,
      name: 'Metro Trading Ltd.',
      lastMessage: 'Looking forward to working with you',
      time: '3 hours ago',
      unread: 1,
    },
  ];

  // Get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Initialize messages for each contact
  useEffect(() => {
    const initialMessages = {
      1: [
        { id: 1, text: 'Hello, I saw your bid request for the product listing.', sender: 'received', time: '2:30 PM' },
        { id: 2, text: 'Hi! Yes, we can supply that item. What quantity do you need?', sender: 'sent', time: '2:31 PM' },
        { id: 3, text: 'We need 10,000 units. Can you provide a quote?', sender: 'received', time: '2:32 PM' },
      ],
      2: [
        { id: 1, text: 'Hello, regarding your recent bid inquiry...', sender: 'received', time: '1:15 PM' },
        { id: 2, text: 'Yes, we have stock available. What are your requirements?', sender: 'sent', time: '1:20 PM' },
      ],
      3: [
        { id: 1, text: 'Thank you for submitting your bid for the item.', sender: 'received', time: '12:00 PM' },
        { id: 2, text: 'You\'re welcome! Let me know if you have any questions.', sender: 'sent', time: '12:05 PM' },
      ],
      4: [
        { id: 1, text: 'Hello, we received your bid proposal.', sender: 'received', time: '10:00 AM' },
      ],
    };
    setMessages(initialMessages);

    // Set first contact as selected by default
    if (contacts.length > 0 && !selectedContact) {
      setSelectedContact(contacts[0]);
    }
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedContact]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !selectedContact) return;

    const newMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'sent',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMessage],
    }));

    setInputMessage('');
  };

  const handleContactClick = (contact) => {
    setSelectedContact(contact);
    // Close sidebar on mobile after selecting contact
    if (window.innerWidth < 640) {
      setSidebarOpen(false);
    }
  };

  const currentMessages = selectedContact ? messages[selectedContact.id] || [] : [];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F9FAFB' }}>
      {/* Header */}
      <div className="text-white p-4 sm:p-5 shadow-sm" style={{ backgroundColor: '#232F3E' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Messages</h1>
            <p className="text-sm sm:text-base mt-1" style={{ color: '#9CA3AF' }}>Communication Center</p>
          </div>
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="sm:hidden text-white p-2 rounded-lg transition-colors"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
            onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative max-w-7xl mx-auto w-full h-[calc(100vh-140px)]">
        {/* Sidebar - Chat List */}
        <div className={`absolute sm:relative inset-0 sm:inset-auto z-40 sm:z-auto w-full sm:w-80 md:w-96 bg-white border-r flex flex-col transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'
          }`} style={{ borderColor: '#E5E7EB' }}>
          <div className="p-4 sm:p-5 border-b" style={{ borderColor: '#E5E7EB', backgroundColor: '#FFFFFF' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold" style={{ color: '#333333' }}>Conversations</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="sm:hidden p-2 rounded-lg transition-colors"
                style={{ color: '#6B7280' }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#F9FAFB'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                aria-label="Close sidebar"
              >
                <FaTimes size={18} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.length > 0 ? (
              contacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => handleContactClick(contact)}
                  className={`px-4 py-3 border-b cursor-pointer transition-all duration-200 ${selectedContact?.id === contact.id ? 'bg-[#F9FAFB]' : 'bg-white hover:bg-[#F9FAFB]'
                    }`}
                  style={{
                    borderColor: '#E5E7EB',
                    borderLeft: selectedContact?.id === contact.id ? '4px solid #F39C12' : '4px solid transparent',
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                      style={{ backgroundColor: selectedContact?.id === contact.id ? '#F39C12' : '#3FA9F5' }}
                    >
                      {getInitials(contact.name)}
                    </div>

                    {/* Contact Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-sm sm:text-base truncate" style={{ color: '#333333' }}>
                          {contact.name}
                        </h3>
                        {contact.unread > 0 && (
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-bold text-white flex-shrink-0"
                            style={{ backgroundColor: '#F39C12' }}
                          >
                            {contact.unread}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs sm:text-sm truncate" style={{ color: '#6B7280' }}>
                          {contact.lastMessage}
                        </p>
                        <span className="text-xs flex-shrink-0 whitespace-nowrap" style={{ color: '#6B7280' }}>
                          {contact.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <svg
                  className="mx-auto h-12 w-12 mb-4"
                  style={{ color: '#9CA3AF' }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <p className="text-sm font-medium" style={{ color: '#6B7280' }}>No conversations yet</p>
                <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>Start a new conversation to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white w-full">
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 sm:p-5 border-b flex items-center gap-3" style={{ borderColor: '#E5E7EB', backgroundColor: '#FFFFFF' }}>
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="sm:hidden p-2 rounded-lg transition-colors"
                  style={{ color: '#6B7280' }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#F9FAFB'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  aria-label="Open sidebar"
                >
                  <FaBars size={18} />
                </button>
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                  style={{ backgroundColor: '#F39C12' }}
                >
                  {getInitials(selectedContact.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold truncate" style={{ color: '#333333' }}>
                    {selectedContact.name}
                  </h3>
                  <p className="text-xs sm:text-sm truncate" style={{ color: '#6B7280' }}>Active now</p>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6" style={{ backgroundColor: '#F9FAFB' }}>
                <div className="space-y-4 max-w-4xl mx-auto">
                  {currentMessages.length > 0 ? (
                    currentMessages.map((message, index) => {
                      const isSent = message.sender === 'sent';
                      const showTime = index === 0 ||
                        currentMessages[index - 1].sender !== message.sender ||
                        currentMessages[index - 1].time !== message.time;

                      return (
                        <div
                          key={message.id}
                          className={`flex ${isSent ? 'justify-end' : 'justify-start'} ${showTime ? 'mt-4' : 'mt-1'}`}
                        >
                          <div className={`flex items-end gap-2 max-w-[85%] sm:max-w-md ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div
                              className={`px-4 py-2.5 rounded-2xl ${isSent
                                ? 'rounded-br-sm'
                                : 'rounded-bl-sm'
                                }`}
                              style={{
                                backgroundColor: isSent ? '#3FA9F5' : '#FFFFFF',
                                color: isSent ? '#FFFFFF' : '#333333',
                                border: !isSent ? '1px solid #E5E7EB' : 'none',
                                boxShadow: !isSent ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none',
                              }}
                            >
                              <p className="text-sm sm:text-base break-words leading-relaxed whitespace-pre-wrap">
                                {message.text}
                              </p>
                              <p
                                className={`text-xs mt-1.5 ${isSent ? 'text-blue-100' : 'text-gray-500'
                                  }`}
                              >
                                {message.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12">
                      <svg
                        className="mx-auto h-12 w-12 mb-4"
                        style={{ color: '#9CA3AF' }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                      <p className="text-sm font-medium" style={{ color: '#6B7280' }}>No messages yet</p>
                      <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>Start the conversation</p>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 sm:p-5 border-t" style={{ borderColor: '#E5E7EB', backgroundColor: '#FFFFFF' }}>
                <form onSubmit={handleSendMessage} className="flex gap-3 max-w-4xl mx-auto">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 rounded-xl text-sm sm:text-base border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0"
                    style={{
                      borderColor: '#E5E7EB',
                      color: '#333333',
                      backgroundColor: '#FFFFFF',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3FA9F5';
                      e.target.style.boxShadow = '0 0 0 3px rgba(63, 169, 245, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim()}
                    className="px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap flex items-center gap-2"
                    style={{ backgroundColor: '#F39C12', color: '#FFFFFF' }}
                    onMouseEnter={(e) => {
                      if (!e.target.disabled) {
                        e.target.style.backgroundColor = '#d68910';
                        e.target.style.transform = 'scale(1.02)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!e.target.disabled) {
                        e.target.style.backgroundColor = '#F39C12';
                        e.target.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    <span className="hidden sm:inline">Send</span>
                    <FaPaperPlane size={16} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-4">
              <div className="text-center max-w-md">
                <svg
                  className="mx-auto h-16 w-16 sm:h-20 sm:w-20 mb-4"
                  style={{ color: '#9CA3AF' }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <h3 className="mt-4 text-lg sm:text-xl font-bold" style={{ color: '#333333' }}>
                  Select a conversation
                </h3>
                <p className="mt-2 text-sm" style={{ color: '#6B7280' }}>
                  Choose a contact from the sidebar to start messaging
                </p>
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="mt-6 sm:hidden px-6 py-3 rounded-xl font-semibold transition-all duration-200 text-white"
                  style={{ backgroundColor: '#F39C12' }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#d68910'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#F39C12'}
                >
                  View Conversations
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}