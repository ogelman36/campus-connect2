"use client";

import { useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { RoleGate } from "@/components/RoleGate";
import { ROLE_KEYS } from "@/lib/roles";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  DollarSign,
  Star,
  Users,
  TrendingUp,
  Clock,
  Plus,
  Settings,
} from "lucide-react";

export default function WorkPage() {
  const { user, userProfile } = useAuth();

  return (
    <ProtectedRoute>
      <RoleGate
        allow={[ROLE_KEYS.PROVIDER]}
        role={userProfile?.role as any}
        fallback={
          <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
            <Card className="w-full max-w-md mx-4">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-red-600">
                  Provider Access Required
                </CardTitle>
                <CardDescription>
                  This page is only available to service providers
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  To access the provider dashboard, you need to switch your
                  account type to "Provider" in your profile settings.
                </p>
                <Button onClick={() => (window.location.href = "/profile")}>
                  Go to Profile Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        }
      >
        <div className="min-h-screen bg-[#0f0f0f]">
          {/* Header */}
          <div className="px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Provider Dashboard
                </h1>
                <p className="text-gray-400">
                  Manage your services and bookings
                </p>
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Service
              </Button>
            </div>
          </div>

          <div className="px-4 pb-20">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">12</p>
                      <p className="text-xs text-gray-400">Active Bookings</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">$240</p>
                      <p className="text-xs text-gray-400">This Month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">4.8</p>
                      <p className="text-xs text-gray-400">Rating</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-purple-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">28</p>
                      <p className="text-xs text-gray-400">Total Clients</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Today's Schedule</CardTitle>
                  <CardDescription className="text-gray-400">
                    Your upcoming appointments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div>
                        <p className="text-white font-medium">
                          Calculus Tutoring
                        </p>
                        <p className="text-gray-400 text-sm">
                          John Doe • 2:00 PM
                        </p>
                      </div>
                      <Clock className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div>
                        <p className="text-white font-medium">
                          Physics Lab Help
                        </p>
                        <p className="text-gray-400 text-sm">
                          Jane Smith • 4:30 PM
                        </p>
                      </div>
                      <Clock className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Recent Earnings</CardTitle>
                  <CardDescription className="text-gray-400">
                    Your latest income
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Calculus Session</p>
                        <p className="text-gray-400 text-sm">Today</p>
                      </div>
                      <p className="text-green-400 font-medium">$45</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Physics Help</p>
                        <p className="text-gray-400 text-sm">Yesterday</p>
                      </div>
                      <p className="text-green-400 font-medium">$35</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white">Chemistry Review</p>
                        <p className="text-gray-400 text-sm">2 days ago</p>
                      </div>
                      <p className="text-green-400 font-medium">$40</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Calendar className="h-4 w-4 mr-2" />
                View All Bookings
              </Button>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <Settings className="h-4 w-4 mr-2" />
                Manage Services
              </Button>
            </div>
          </div>
        </div>
      </RoleGate>
    </ProtectedRoute>
  );
}
