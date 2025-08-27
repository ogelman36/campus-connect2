"use client";

import { useState } from "react";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Send,
  ArrowLeft,
  User,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import { getProviderById } from "@/lib/data";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { notFound } from "next/navigation";
import Link from "next/link";

interface MessageRequestPageProps {
  params: {
    providerId: string;
  };
}

export default function MessageRequestPage({
  params,
}: MessageRequestPageProps) {
  const resolvedParams = use(params);
  const provider = getProviderById(resolvedParams.providerId);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  if (!provider) {
    notFound();
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);

    // Simulate sending message
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real app, this would send to your backend
    console.log("Sending message to:", provider.email);
    console.log("Message:", message);

    setIsSending(false);
    setIsSent(true);
  };

  if (isSent) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-[#0f0f0f]">
          <header className="demo-header">
            <div className="flex items-center gap-4 mb-4">
              <Link
                href={`/provider/${provider.id}`}
                className="demo-button-outline p-2"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <div>
                <h1 className="demo-greeting">Message Sent!</h1>
                <p className="demo-subtitle">
                  Your message has been sent to {provider.name}
                </p>
              </div>
            </div>
          </header>

          <main className="demo-main-content px-4">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Message Sent Successfully
              </h2>
              <p className="text-gray-400 mb-6">
                {provider.name} will receive your message and respond soon.
              </p>
              <div className="space-y-3">
                <Link href="/chat">
                  <button className="demo-button w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Go to Messages
                  </button>
                </Link>
                <Link href={`/provider/${provider.id}`}>
                  <button className="demo-button-outline w-full">
                    Back to Profile
                  </button>
                </Link>
              </div>
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Demo Header */}
        <header className="demo-header">
          <div className="flex items-center gap-4 mb-4">
            <Link
              href={`/provider/${provider.id}`}
              className="demo-button-outline p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="demo-greeting">Send Message</h1>
              <p className="demo-subtitle">Connect with {provider.name}</p>
            </div>
          </div>
        </header>

        <main className="demo-main-content px-4">
          {/* Provider Info */}
          <div className="demo-card mb-6">
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={provider.avatar} />
                <AvatarFallback className="bg-purple-500 text-white">
                  {provider.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-white">{provider.name}</h3>
                <p className="text-gray-400 text-sm">
                  {provider.services[0]?.name || "Service Provider"}
                </p>
              </div>
            </div>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">
                Your Message
              </label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi! I'm interested in your services..."
                className="demo-search-bar min-h-[120px] resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSending || !message.trim()}
              className="demo-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </div>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </>
              )}
            </button>
          </form>

          {/* Tips */}
          <div className="demo-card mt-6">
            <h3 className="text-white font-semibold mb-2">Message Tips</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>• Introduce yourself briefly</li>
              <li>• Mention what service you're interested in</li>
              <li>• Include any specific requirements or questions</li>
              <li>• Be polite and professional</li>
            </ul>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
