"use client";

import { Bell, Search, Menu, MapPin, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export function Header() {
  const { user, userProfile, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      // Clear any remaining browser storage
      localStorage.clear();
      sessionStorage.clear();
      // Force redirect to sign in page
      window.location.href = "/auth/signin";
    } catch (error) {
      console.error("Error signing out:", error);
      // Even if there's an error, try to clear storage and redirect
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/auth/signin";
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-transparent">
      <div className="px-4 py-6">
        {/* Top Bar with User Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={userProfile?.avatar_url} />
              <AvatarFallback>
                {userProfile?.name?.charAt(0).toUpperCase() ||
                  user?.email?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-white">
              <p className="text-sm font-medium">
                {userProfile?.name || user?.email || "User"}
              </p>
              <p className="text-xs text-gray-300">
                {userProfile?.university || "Student"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="text-gray-300 hover:text-white"
          >
            <LogOut className="h-4 w-4 mr-1" />
            Sign Out
          </Button>
        </div>

        {/* Greeting */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-white mb-1">Hi there! 👋</h1>
          <p className="text-gray-300 text-sm">
            What campus service do you need today?
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="What service do you need?"
            className="search-bar pl-10"
          />
        </div>

        {/* Location */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-300">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Campus Location</span>
          </div>
          <Button variant="link" className="text-purple-400 p-0 h-auto text-sm">
            Change
          </Button>
        </div>
      </div>
    </header>
  );
}
