"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MessagesPage() {
  // Mock data - in a real app this would come from an API
  const messages = [
    {
      id: "msg-1",
      providerName: "Alex Johnson",
      providerAvatar: "AJ",
      lastMessage:
        "Hi! I'm available for tutoring tomorrow at 2 PM. Would that work for you?",
      timestamp: "2 hours ago",
      unread: true,
      service: "Math Tutoring",
    },
    {
      id: "msg-2",
      providerName: "Sarah Wilson",
      providerAvatar: "SW",
      lastMessage: "Thanks for the booking! I'll see you on Friday.",
      timestamp: "1 day ago",
      unread: false,
      service: "Python Programming",
    },
  ];

  const hasMessages = messages.length > 0;

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Header */}
      <header className="demo-header">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/profile" className="demo-button-outline p-2">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="demo-greeting">Messages</h1>
            <p className="demo-subtitle">Chat with service providers</p>
          </div>
        </div>
      </header>

      <main className="demo-main-content px-4">
        {hasMessages ? (
          <div className="space-y-3">
            {messages.map((message) => (
              <div key={message.id} className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold">
                    {message.providerAvatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-white font-semibold truncate">
                        {message.providerName}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-400 text-xs">
                          {message.timestamp}
                        </span>
                        {message.unread && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-1 truncate">
                      {message.service}
                    </p>
                    <p className="text-gray-300 text-sm truncate">
                      {message.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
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
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">
              No Messages Yet
            </h2>
            <p className="text-gray-400 mb-6">
              You haven't started any conversations yet. Book a session to start
              chatting with providers!
            </p>
            <Link href="/" className="demo-button-primary">
              Browse Services
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
