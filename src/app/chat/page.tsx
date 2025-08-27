"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import {
  Search,
  MoreVertical,
  Send,
  Phone,
  Video,
  Star,
  Clock,
  MessageCircle,
  UserPlus,
  Check,
  X,
} from "lucide-react";

export default function ChatPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Demo Header */}
        <header className="demo-header">
          <div>
            <h1 className="demo-greeting">Messages</h1>
            <p className="demo-subtitle">Connect with service providers</p>
          </div>

          {/* Search */}
          <div className="demo-search-container">
            <Search className="demo-search-icon" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="demo-search-bar"
            />
          </div>
        </header>

        <main className="demo-main-content px-4">
          {/* Chat Requests */}
          <section className="mb-6">
            <h2 className="demo-section-header">Chat Requests</h2>
            <div className="space-y-3">
              <div className="demo-provider-card">
                <div className="demo-provider-content">
                  <div className="demo-provider-avatar">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div className="demo-provider-info">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="demo-provider-service">David Wilson</h3>
                      <span className="text-gray-400 text-xs">New</span>
                    </div>
                    <p className="demo-provider-name mb-1">
                      Data Science Tutoring
                    </p>
                    <p className="text-gray-500 text-sm">
                      Hi! I need help with machine learning concepts
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="demo-button p-2">
                      <Check className="h-4 w-4" />
                    </button>
                    <button className="demo-button-outline p-2">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="demo-provider-card">
                <div className="demo-provider-content">
                  <div className="demo-provider-avatar">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div className="demo-provider-info">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="demo-provider-service">Lisa Park</h3>
                      <span className="text-gray-400 text-xs">New</span>
                    </div>
                    <p className="demo-provider-name mb-1">Hair Styling</p>
                    <p className="text-gray-500 text-sm">
                      Looking for a haircut this weekend
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="demo-button p-2">
                      <Check className="h-4 w-4" />
                    </button>
                    <button className="demo-button-outline p-2">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Active Conversations */}
          <section>
            <h2 className="demo-section-header">Active Conversations</h2>
            <div className="space-y-3">
              <div className="demo-provider-card">
                <div className="demo-provider-content">
                  <div className="demo-provider-avatar">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="demo-provider-info">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="demo-provider-service">Sarah Chen</h3>
                      <span className="text-gray-400 text-xs">2 min ago</span>
                    </div>
                    <p className="demo-provider-name mb-1">Math Tutoring</p>
                    <p className="text-gray-500 text-sm">
                      Thanks! I'll see you tomorrow at 3 PM
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="demo-button p-2">
                      <MessageCircle className="h-4 w-4" />
                    </button>
                    <button className="demo-button-outline p-2">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="demo-provider-card">
                <div className="demo-provider-content">
                  <div className="demo-provider-avatar">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="demo-provider-info">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="demo-provider-service">Mike Johnson</h3>
                      <span className="text-gray-400 text-xs">1 hour ago</span>
                    </div>
                    <p className="demo-provider-name mb-1">Programming Help</p>
                    <p className="text-gray-500 text-sm">
                      Can you help me debug this React component?
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="demo-button p-2">
                      <MessageCircle className="h-4 w-4" />
                    </button>
                    <button className="demo-button-outline p-2">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="demo-provider-card">
                <div className="demo-provider-content">
                  <div className="demo-provider-avatar">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="demo-provider-info">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="demo-provider-service">Emma Davis</h3>
                      <span className="text-gray-400 text-xs">3 hours ago</span>
                    </div>
                    <p className="demo-provider-name mb-1">
                      Writing Assistance
                    </p>
                    <p className="text-gray-500 text-sm">
                      I've sent you the draft. Can you review it?
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="demo-button p-2">
                      <MessageCircle className="h-4 w-4" />
                    </button>
                    <button className="demo-button-outline p-2">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
