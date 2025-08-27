import { requireUserRole } from "@/lib/guard";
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
  Clock,
  MapPin,
  User,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

export default async function MyBookingsPage() {
  const user = await requireUserRole();

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Header */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">My Bookings</h1>
            <p className="text-gray-400">View and manage your appointments</p>
          </div>
        </div>
      </div>

      <div className="px-4 pb-20">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">5</div>
              <p className="text-gray-400 text-sm">Total Bookings</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">2</div>
              <p className="text-gray-400 text-sm">Upcoming</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">3</div>
              <p className="text-gray-400 text-sm">Completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Recent Bookings</h2>

          {/* Upcoming Booking */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">
                  Calculus I & II Tutoring
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-yellow-400" />
                  <span className="text-yellow-400 text-sm">Upcoming</span>
                </div>
              </div>
              <CardDescription className="text-gray-400">
                with David Thompson
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">Tomorrow, 2:00 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">1 hour</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">Library Study Room 3</span>
                </div>
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">David Thompson</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300"
                >
                  Reschedule
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-red-600 text-red-400"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Completed Booking */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Physics Lab Help</CardTitle>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">Completed</span>
                </div>
              </div>
              <CardDescription className="text-gray-400">
                with Sarah Chen
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">Yesterday, 4:30 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">1.5 hours</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-gray-300">5.0 ★★★★★</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300"
                >
                  Book Again
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-blue-600 text-blue-400"
                >
                  Leave Review
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Cancelled Booking */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Chemistry Review</CardTitle>
                <div className="flex items-center space-x-2">
                  <XCircle className="h-4 w-4 text-red-400" />
                  <span className="text-red-400 text-sm">Cancelled</span>
                </div>
              </div>
              <CardDescription className="text-gray-400">
                with Mike Johnson
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">Last week, 3:00 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-300">1 hour</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-600 text-gray-300"
                >
                  Book Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
