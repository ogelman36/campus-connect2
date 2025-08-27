"use client";

import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function ReviewsPage() {
  // Mock data - in a real app this would come from an API
  const reviews = [
    {
      id: "review-1",
      providerName: "Alex Johnson",
      service: "Math Tutoring",
      rating: 5,
      comment:
        "Alex is an amazing tutor! He explained complex calculus concepts in a way that finally made sense to me. Very patient and knowledgeable.",
      date: "2024-01-10",
      providerAvatar: "AJ",
    },
    {
      id: "review-2",
      providerName: "Sarah Wilson",
      service: "Python Programming",
      rating: 4,
      comment:
        "Great session! Sarah helped me understand object-oriented programming much better. Would definitely recommend.",
      date: "2024-01-05",
      providerAvatar: "SW",
    },
  ];

  const hasReviews = reviews.length > 0;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-400"
        }`}
      />
    ));
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Header */}
        <header className="demo-header">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/profile" className="demo-button-outline p-2">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="demo-greeting">My Reviews</h1>
              <p className="demo-subtitle">See your service reviews</p>
            </div>
          </div>
        </header>

        <main className="demo-main-content px-4">
          {hasReviews ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="demo-card">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white font-semibold">
                      {review.providerAvatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">
                        {review.providerName}
                      </h3>
                      <p className="text-gray-400 text-sm">{review.service}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-gray-400 text-xs">
                        {new Date(review.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                <Star className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">
                No Reviews Yet
              </h2>
              <p className="text-gray-400 mb-6">
                Start booking services to leave reviews!
              </p>
              <Link href="/">
                <button className="demo-button">Browse Services</button>
              </Link>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
