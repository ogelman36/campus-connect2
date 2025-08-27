"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useRouter } from "next/navigation";
import { ROLE_KEYS, ROLE_LABELS, getRoleLabel } from "@/lib/roles";
import { RoleGate } from "@/components/RoleGate";
import {
  Calendar,
  MessageSquare,
  Settings,
  LogOut,
  Star,
  Clock,
  MapPin,
  Edit,
  User,
  Mail,
  Phone,
  GraduationCap,
  Save,
  Briefcase,
  Shield,
} from "lucide-react";
import {
  getRecentActivity,
  formatTimestamp,
  RecentActivity,
} from "@/lib/bookings";

export default function ProfilePage() {
  const { user, userProfile, updateProfile, signOut } = useAuth();
  const router = useRouter();

  // Profile data from database
  const [profile, setProfile] = useState({
    fullName: userProfile?.name || "Loading...",
    email: userProfile?.email || user?.email || "Loading...",
    university: userProfile?.university || "Loading...",
    major: userProfile?.major || "Not specified",
    year: userProfile?.year || null,
  });

  const [originalProfile, setOriginalProfile] = useState(profile);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);

  // Update profile when userProfile changes
  useEffect(() => {
    if (userProfile) {
      const newProfile = {
        fullName: userProfile.name,
        email: userProfile.email,
        university: userProfile.university,
        major: userProfile.major || "Not specified",
        year: userProfile.year || null,
      };
      setProfile(newProfile);
      setOriginalProfile(newProfile);
    }
  }, [userProfile]);

  // Check if there are changes compared to original data
  useEffect(() => {
    const changed = Object.keys(profile).some(
      (key) =>
        profile[key as keyof typeof profile] !==
        originalProfile[key as keyof typeof profile]
    );
    setHasChanges(changed);
  }, [profile, originalProfile]);

  // Load recent activity
  useEffect(() => {
    setRecentActivity(getRecentActivity());
  }, []);

  // Handle input changes
  const handleInputChange = (field: keyof typeof profile, value: string) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle save changes
  const handleSaveChanges = async () => {
    if (!user) return;

    setIsSaving(true);

    try {
      // Update profile in database
      await updateProfile({
        name: profile.fullName,
        university: profile.university,
        major: profile.major === "Not specified" ? null : profile.major,
        year: profile.year,
      });

      // Update original profile to match current state
      setOriginalProfile(profile);
      setHasChanges(false);
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Handle logout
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
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Demo Header */}
        <header className="demo-header">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="demo-greeting">Profile</h1>
              <p className="demo-subtitle">Manage your account</p>
            </div>
            {hasChanges && (
              <Button
                onClick={handleSaveChanges}
                disabled={isSaving}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>{isSaving ? "Saving..." : "Save Changes"}</span>
              </Button>
            )}
          </div>
        </header>

        <main className="demo-main-content px-4">
          {/* Profile Header */}
          <div className="text-center mb-6">
            <div className="relative inline-block mb-4">
              <div className="w-20 h-20 rounded-full bg-purple-500 flex items-center justify-center text-white text-xl font-semibold">
                {profile.fullName
                  ? profile.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                  : "U"}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center">
                <Edit className="h-4 w-4 text-gray-300" />
              </button>
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">
              {profile.fullName}
            </h1>
            <p className="text-gray-400">
              {profile.major !== "Not specified"
                ? `${profile.major} Student`
                : "Student"}
              {profile.year && ` • Year ${profile.year}`}
            </p>
            <div className="flex items-center justify-center space-x-4 mt-2">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-400 text-sm">
                  {profile.university}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="demo-card">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">24</div>
                <p className="text-gray-400 text-sm">Sessions</p>
              </div>
            </div>
            <div className="demo-card">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">4.8</div>
                <p className="text-gray-400 text-sm">Rating</p>
              </div>
            </div>
            <div className="demo-card">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">12</div>
                <p className="text-gray-400 text-sm">Chats</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <section className="mb-6">
            <h2 className="demo-section-header">Personal Information</h2>
            <div className="space-y-3">
              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">Full Name</div>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      className="demo-search-bar mt-1"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              </div>

              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">Email</div>
                    <input
                      type="email"
                      value={profile.email}
                      readOnly
                      className="demo-search-bar mt-1 bg-gray-700 cursor-not-allowed"
                      placeholder="Email (managed by account)"
                    />
                    <p className="text-gray-400 text-xs mt-1">
                      Email is managed by your account settings
                    </p>
                  </div>
                </div>
              </div>

              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">Major</div>
                    <input
                      type="text"
                      value={profile.major}
                      onChange={(e) =>
                        handleInputChange("major", e.target.value)
                      }
                      className="demo-search-bar mt-1"
                      placeholder="Enter your major"
                    />
                  </div>
                </div>
              </div>

              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">University</div>
                    <input
                      type="text"
                      value={profile.university}
                      onChange={(e) =>
                        handleInputChange("university", e.target.value)
                      }
                      className="demo-search-bar mt-1"
                      placeholder="Enter your university"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Role Information */}
          <section className="mb-6">
            <h2 className="demo-section-header">Role Information</h2>
            <div className="space-y-3">
              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">Current Role</div>
                    <p className="text-gray-400 text-sm">
                      {userProfile?.role
                        ? getRoleLabel(userProfile.role)
                        : "N/A"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="demo-card">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">
                      Role Preference
                    </div>
                    <select
                      value={userProfile?.role || ""}
                      onChange={(e) => {
                        try {
                          updateProfile({ role: e.target.value as any });
                        } catch (error) {
                          console.error("Error updating role:", error);
                          alert(
                            "Please run the database migration first. See the add-role-column.sql file."
                          );
                        }
                      }}
                      className="demo-search-bar mt-1"
                    >
                      <option value="">Select a role</option>
                      {Object.entries(ROLE_LABELS).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Menu Items */}
          <div className="space-y-3">
            <Link href="/bookings" className="demo-card block">
              <div className="w-full text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">My Bookings</div>
                    <div className="text-gray-400 text-sm">
                      View your scheduled sessions
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/reviews" className="demo-card block">
              <div className="w-full text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">My Reviews</div>
                    <div className="text-gray-400 text-sm">
                      See your service reviews
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            <div className="demo-card">
              <button className="w-full text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                    <Settings className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">Settings</div>
                    <div className="text-gray-400 text-sm">
                      Account preferences
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="demo-card">
              <button onClick={handleSignOut} className="w-full text-left">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
                    <LogOut className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-red-400">Sign Out</div>
                    <div className="text-gray-400 text-sm">
                      Log out of your account
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <section className="mt-8">
            <h2 className="demo-section-header">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.slice(0, 3).map((activity) => (
                  <div key={activity.id} className="demo-card">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          activity.type === "booking"
                            ? "bg-green-500"
                            : activity.type === "review"
                            ? "bg-blue-500"
                            : "bg-purple-500"
                        }`}
                      >
                        <span className="text-white text-sm font-semibold">
                          {activity.type === "booking"
                            ? "✓"
                            : activity.type === "review"
                            ? "★"
                            : "💬"}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm">{activity.title}</p>
                        <p className="text-gray-400 text-xs">
                          {formatTimestamp(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="demo-card">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">
                        📝
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">No recent activity</p>
                      <p className="text-gray-400 text-xs">
                        Start booking services to see your activity here
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
