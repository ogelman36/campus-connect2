"use client";

import { use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Star,
  Clock,
  MapPin,
  MessageSquare,
  Calendar,
  CheckCircle,
  Award,
  Users,
  ArrowLeft,
} from "lucide-react";
import { getProviderById, getReviewsByProviderId } from "@/lib/data";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { notFound } from "next/navigation";
import Link from "next/link";

interface ProviderProfilePageProps {
  params: {
    id: string;
  };
}

export default function ProviderProfilePage({
  params,
}: ProviderProfilePageProps) {
  const resolvedParams = use(params);
  const provider = getProviderById(resolvedParams.id);
  const reviews = getReviewsByProviderId(resolvedParams.id);

  if (!provider) {
    notFound();
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Demo Header */}
        <header className="demo-header">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="demo-button-outline p-2">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="demo-greeting">Provider Profile</h1>
              <p className="demo-subtitle">View provider details and reviews</p>
            </div>
          </div>
        </header>

        <main className="demo-main-content px-4">
          {/* Provider Header */}
          <div className="text-center mb-6">
            <Avatar className="w-24 h-24 mx-auto mb-4">
              <AvatarImage src={provider.avatar} />
              <AvatarFallback className="bg-purple-500 text-white text-2xl">
                {provider.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold text-white mb-1">
              {provider.name}
            </h1>
            <p className="text-gray-400 mb-2">
              {provider.major} • {provider.university}
            </p>
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="text-white font-semibold">
                  {provider.rating}
                </span>
                <span className="text-gray-400">
                  ({reviews.length} reviews)
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-400">{provider.location}</span>
              </div>
            </div>
            <div className="flex justify-center space-x-3">
              <Link href={`/message/${provider.id}`}>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </Button>
              </Link>
              <Link href={`/book/${provider.id}`}>
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Services */}
          <section className="mb-6">
            <h2 className="demo-section-header">Services</h2>
            <div className="space-y-3">
              {provider.services.map((service) => (
                <div key={service.id} className="demo-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold">
                        {service.name}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {service.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">
                        ${service.price}
                      </div>
                      <div className="text-gray-400 text-sm">
                        per {service.unit}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About */}
          <section className="mb-6">
            <h2 className="demo-section-header">About</h2>
            <div className="demo-card">
              <p className="text-gray-300 leading-relaxed">
                {provider.description}
              </p>
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="demo-section-header">Reviews</h2>
            <div className="space-y-3">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="demo-card">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold">
                        {review.userName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-white font-semibold">
                            {review.userName}
                          </h3>
                          <div className="flex items-center space-x-1">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-400"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {review.comment}
                        </p>
                        <p className="text-gray-400 text-xs mt-2">
                          {new Date(review.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="demo-card">
                  <div className="text-center py-6">
                    <Star className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-gray-400">No reviews yet</p>
                    <p className="text-gray-500 text-sm">
                      Be the first to review this provider!
                    </p>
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
