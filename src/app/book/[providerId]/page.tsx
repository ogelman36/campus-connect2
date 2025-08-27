"use client";

import { useState, useEffect } from "react";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Mail,
} from "lucide-react";
import { getProviderById } from "@/lib/data";
import { addBooking } from "@/lib/bookings";
import { sendAppointmentConfirmation } from "@/lib/emailService";
import { useAuth } from "@/lib/auth";
import { notFound } from "next/navigation";
import Link from "next/link";

interface BookingPageProps {
  params: {
    providerId: string;
  };
}

interface TimeSlot {
  time: string;
  available: boolean;
  booked: boolean;
}

interface DaySlots {
  date: string;
  dayName: string;
  slots: TimeSlot[];
}

export default function BookingPage({ params }: BookingPageProps) {
  const resolvedParams = use(params);
  const provider = getProviderById(resolvedParams.providerId);
  const { user, userProfile } = useAuth();
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(0);

  if (!provider) {
    notFound();
  }

  // Generate available time slots based on provider's availability
  const generateTimeSlots = (dayName: string): TimeSlot[] => {
    const dayAvailability = provider.availability.find(
      (day) => day.day.toLowerCase() === dayName.toLowerCase()
    );

    if (!dayAvailability || !dayAvailability.available) {
      return [];
    }

    const slots: TimeSlot[] = [];
    const startHour = parseInt(dayAvailability.startTime.split(":")[0]);
    const endHour = parseInt(dayAvailability.endTime.split(":")[0]);

    for (let hour = startHour; hour < endHour; hour++) {
      slots.push({
        time: `${hour}:00`,
        available: true,
        booked: false,
      });
      slots.push({
        time: `${hour}:30`,
        available: true,
        booked: false,
      });
    }

    return slots;
  };

  // Generate next 4 weeks of availability
  const generateWeeks = (): DaySlots[] => {
    const days: DaySlots[] = [];
    const today = new Date();

    for (let i = 0; i < 28; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      // Use local date string instead of ISO to avoid timezone issues
      const dateString = date.toLocaleDateString("en-CA"); // YYYY-MM-DD format

      days.push({
        date: dateString,
        dayName,
        slots: generateTimeSlots(dayName),
      });
    }

    return days;
  };

  const allDays = generateWeeks();
  const currentWeekDays = allDays.slice(currentWeek * 7, (currentWeek + 1) * 7);

  const handleTimeSelect = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setSelectedService(provider.services[0]);
  };

  const handleBooking = async () => {
    setIsBooking(true);

    // Add booking to our system
    if (selectedService) {
      addBooking({
        providerId: provider.id,
        providerName: provider.name,
        service: selectedService.name,
        date: selectedDate,
        time: selectedTime,
        duration: selectedService.unit,
        status: "confirmed",
        price: selectedService.price,
      });
    }

    // Get user's email and name from auth context
    const getUserEmail = () => {
      if (userProfile?.email) {
        return userProfile.email;
      }
      if (user?.email) {
        return user.email;
      }
      return "student@university.edu"; // Fallback email
    };

    const getUserName = () => {
      if (userProfile?.name) {
        return userProfile.name;
      }
      if (user?.user_metadata?.name) {
        return user.user_metadata.name;
      }
      return "Student"; // Fallback name
    };

    const userEmail = getUserEmail();
    const userName = getUserName();

    // Format the appointment date for display
    const formattedDate = new Date(
      selectedDate + "T00:00:00"
    ).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    // Send appointment confirmation emails to both parties
    const emailData = {
      providerName: provider.name,
      providerEmail: provider.email,
      userEmail: userEmail,
      userName: userName, // Add user's name
      serviceName: selectedService?.name || "Service",
      appointmentDate: formattedDate,
      appointmentTime: selectedTime,
      duration: selectedService?.unit || "1 hour",
      price: selectedService?.price || provider.hourlyRate,
      location: "Campus Location (TBD)",
    };

    try {
      const emailSent = await sendAppointmentConfirmation(emailData);

      if (emailSent) {
        console.log("✅ Appointment confirmation emails sent successfully!");
        console.log("📧 Emails sent to:", {
          provider: provider.email,
          user: userEmail,
        });
        console.log("👤 User details:", {
          name: userName,
          email: userEmail,
        });
      } else {
        console.log("⚠️ Email sending failed, but booking was saved");
      }
    } catch (error) {
      console.error("❌ Error sending appointment emails:", error);
    }

    setIsBooking(false);
    setIsBooked(true);
  };

  if (isBooked) {
    return (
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
              <h1 className="demo-greeting">Booking Confirmed!</h1>
              <p className="demo-subtitle">Your session has been scheduled</p>
            </div>
          </div>
        </header>

        <main className="demo-main-content px-4">
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">
              Booking Successful!
            </h2>
            <p className="text-gray-400 mb-6">
              Your session with {provider.name} has been scheduled for{" "}
              {new Date(selectedDate + "T00:00:00").toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                }
              )}{" "}
              at {selectedTime}.
            </p>

            <div className="demo-card mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-white font-medium">
                  Confirmation Emails Sent
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-3">
                Appointment confirmation emails have been sent to both you and{" "}
                {provider.name}.
              </p>
              <div className="bg-gray-700 rounded-lg p-3">
                <p className="text-gray-300 text-sm">
                  <strong>What happens next:</strong>
                </p>
                <ul className="text-gray-400 text-sm mt-2 space-y-1">
                  <li>• Check your email for appointment details</li>
                  <li>• {provider.name} will receive a notification</li>
                  <li>• Contact your provider if you need to reschedule</li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/bookings">
                <button className="demo-button w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  View My Bookings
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
    );
  }

  return (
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
            <h1 className="demo-greeting">Book Session</h1>
            <p className="demo-subtitle">Schedule with {provider.name}</p>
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
                ${provider.hourlyRate}/hour •{" "}
                {provider.services[0]?.name || "Service"}
              </p>
            </div>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
            className="demo-button-outline p-2"
            disabled={currentWeek === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-white font-medium">Week {currentWeek + 1}</span>
          <button
            onClick={() => setCurrentWeek(Math.min(3, currentWeek + 1))}
            className="demo-button-outline p-2"
            disabled={currentWeek === 3}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2 mb-6">
          {currentWeekDays.map((day) => (
            <div key={day.date} className="text-center">
              <div className="text-gray-400 text-xs mb-1">
                {day.dayName.slice(0, 3)}
              </div>
              <div className="text-white text-sm font-medium mb-2">
                {new Date(day.date + "T00:00:00").getDate()}
              </div>

              {/* Time Slots */}
              <div className="space-y-1">
                {day.slots.slice(0, 3).map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => handleTimeSelect(day.date, slot.time)}
                    disabled={!slot.available || slot.booked}
                    className={`w-full text-xs p-1 rounded ${
                      selectedDate === day.date && selectedTime === slot.time
                        ? "bg-purple-600 text-white"
                        : slot.available && !slot.booked
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-gray-800 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
                {day.slots.length > 3 && (
                  <div className="text-gray-500 text-xs">
                    +{day.slots.length - 3} more
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Time Confirmation */}
        {selectedDate && selectedTime && (
          <div className="demo-card mb-6">
            <h3 className="font-semibold text-white mb-3">Selected Time</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </p>
                <p className="text-gray-400">{selectedTime}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">
                  ${provider.hourlyRate}
                </p>
                <p className="text-gray-400 text-sm">per hour</p>
              </div>
            </div>

            <button
              onClick={() => setShowConfirmation(true)}
              className="demo-button w-full mt-4"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Confirm Booking
            </button>
          </div>
        )}

        {/* Booking Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-lg p-6 mx-4 max-w-md w-full">
              <h3 className="text-xl font-bold text-white mb-4">
                Confirm Booking
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Provider:</span>
                  <span className="text-white">{provider.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Date:</span>
                  <span className="text-white">
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Time:</span>
                  <span className="text-white">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Service:</span>
                  <span className="text-white">
                    {selectedService?.name || "General Session"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Price:</span>
                  <span className="text-white font-semibold">
                    ${provider.hourlyRate}
                  </span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="demo-button-outline flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBooking}
                  disabled={isBooking}
                  className="demo-button flex-1 disabled:opacity-50"
                >
                  {isBooking ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Booking...
                    </div>
                  ) : (
                    "Confirm & Book"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
