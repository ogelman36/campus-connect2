"use client";

import { Header } from "@/components/layout/Header";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import {
  MessageCircle,
  Mail,
  Phone,
  Shield,
  Clock,
  Users,
  Star,
} from "lucide-react";

export default function SupportPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        <Header />

        <main className="pb-20 md:pb-0 px-4">
          {/* Support Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">
              Support & Help
            </h1>
            <p className="text-gray-400">We're here to help you succeed</p>
          </div>

          {/* Contact Options */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Get in Touch</h2>
            <div className="grid grid-cols-1 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-auto p-0 text-white hover:bg-gray-700"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                        <MessageCircle className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Live Chat</div>
                        <div className="text-gray-400 text-sm">
                          Chat with our support team
                        </div>
                      </div>
                    </div>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-auto p-0 text-white hover:bg-gray-700"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Email Support</div>
                        <div className="text-gray-400 text-sm">
                          support@campusconnect.com
                        </div>
                      </div>
                    </div>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-auto p-0 text-white hover:bg-gray-700"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">Phone Support</div>
                        <div className="text-gray-400 text-sm">
                          1-800-CAMPUS-1
                        </div>
                      </div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem
                value="item-1"
                className="bg-gray-800 border-gray-700 rounded-lg"
              >
                <AccordionTrigger className="text-white hover:text-gray-300 px-4">
                  How do I book a session?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 px-4 pb-4">
                  Browse our service providers, select one that fits your needs,
                  and click "Book Now" to schedule a session. You can choose
                  your preferred date and time from their available slots.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="bg-gray-800 border-gray-700 rounded-lg"
              >
                <AccordionTrigger className="text-white hover:text-gray-300 px-4">
                  What if I need to cancel a booking?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 px-4 pb-4">
                  You can cancel or reschedule your booking up to 24 hours
                  before the scheduled time. Go to your bookings page and select
                  the booking you want to modify.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="bg-gray-800 border-gray-700 rounded-lg"
              >
                <AccordionTrigger className="text-white hover:text-gray-300 px-4">
                  How do payments work?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 px-4 pb-4">
                  Payments are processed securely through our platform. You'll
                  be charged after your session is completed. We accept all
                  major credit cards and digital payment methods.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-4"
                className="bg-gray-800 border-gray-700 rounded-lg"
              >
                <AccordionTrigger className="text-white hover:text-gray-300 px-4">
                  How do I become a service provider?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 px-4 pb-4">
                  To become a service provider, complete your profile and
                  indicate that you want to offer services. You'll need to
                  provide information about your skills, experience, and
                  availability.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Trust & Safety */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">
              Trust & Safety
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    Verified Providers
                  </h3>
                  <p className="text-gray-400 text-sm">
                    All service providers are background-checked and verified
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mx-auto mb-3">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    24/7 Support
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Our support team is available around the clock
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center mx-auto mb-3">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    Quality Guarantee
                  </h3>
                  <p className="text-gray-400 text-sm">
                    We guarantee the quality of all services on our platform
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
