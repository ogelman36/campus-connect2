"use client";

import { Header } from "@/components/layout/Header";
import { ProviderCard } from "@/components/cards/ProviderCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import {
  GraduationCap,
  Scissors,
  Truck,
  Sparkles,
  BookOpen,
  Code,
  PenTool,
  FlaskConical,
  Star,
  Clock,
  MapPin,
  Search,
} from "lucide-react";
import Link from "next/link";
import { getFeaturedProviders } from "@/lib/data";

const popularServices = [
  {
    id: "mathematics",
    name: "Tutoring",
    icon: GraduationCap,
    gradient: "gradient-tutoring",
  },
  {
    id: "computer science",
    name: "Programming",
    icon: Code,
    gradient: "gradient-haircuts",
  },
  {
    id: "writing",
    name: "Writing",
    icon: PenTool,
    gradient: "gradient-moving",
  },
  {
    id: "science",
    name: "Science",
    icon: FlaskConical,
    gradient: "gradient-cleaning",
  },
];

export default function HomePage() {
  const featuredProviders = getFeaturedProviders();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0f0f0f]">
        {/* Demo Header */}
        <header className="demo-header">
          {/* Greeting */}
          <div>
            <h1 className="demo-greeting">Hi there! 👋</h1>
            <p className="demo-subtitle">
              What campus service do you need today?
            </p>
          </div>

          {/* Search Bar */}
          <form
            className="demo-search-container"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const query = formData.get("search") as string;
              if (query.trim()) {
                window.location.href = `/search?q=${encodeURIComponent(
                  query.trim()
                )}`;
              }
            }}
          >
            <Search className="demo-search-icon" />
            <input
              type="text"
              name="search"
              placeholder="What service do you need?"
              className="demo-search-bar"
            />
          </form>

          {/* Location */}
          <div className="demo-location">
            <div className="demo-location-left">
              <MapPin className="w-4 h-4" />
              <span>Campus Location</span>
            </div>
            <button className="demo-location-change">Change</button>
          </div>
        </header>

        <main className="demo-main-content px-4">
          {/* Popular Services Section */}
          <section>
            <h2 className="demo-section-header">Popular Services</h2>
            <div className="demo-services-grid">
              {popularServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.id}
                    href={`/search?category=${service.id}`}
                  >
                    <div className={`demo-service-card ${service.gradient}`}>
                      <Icon className="demo-service-icon" />
                      <span className="demo-service-name">{service.name}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recommended for You Section */}
          <section>
            <h2 className="demo-section-header">Recommended for You</h2>
            <div>
              {featuredProviders.slice(0, 3).map((provider) => (
                <Link key={provider.id} href={`/provider/${provider.id}`}>
                  <div className="demo-provider-card">
                    <div className="demo-provider-content">
                      {/* Avatar with status */}
                      <div className="demo-provider-avatar">
                        {provider.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                        <div className="demo-status-online"></div>
                      </div>

                      {/* Provider info */}
                      <div className="demo-provider-info">
                        <h3 className="demo-provider-service">
                          {provider.services[0]?.name || "Math Tutoring"}
                        </h3>
                        <p className="demo-provider-name">{provider.name}</p>
                        <div className="demo-provider-rating">
                          <Star className="demo-rating-star" />
                          <span className="demo-rating-text">
                            {provider.rating}
                          </span>
                        </div>
                      </div>

                      {/* Price and availability */}
                      <div className="demo-provider-right">
                        <div className="demo-price-badge">
                          ${provider.hourlyRate}/hr
                        </div>
                        <div className="demo-availability">
                          <Clock className="demo-clock-icon" />
                          <span>Available now</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Additional Services Grid */}
          <section>
            <h2 className="demo-section-header">More Services</h2>
            <div className="demo-services-grid">
              <Link href="/search?category=writing">
                <div className="demo-service-card gradient-writing">
                  <PenTool className="demo-service-icon" />
                  <span className="demo-service-name">Writing</span>
                </div>
              </Link>
              <Link href="/search?category=science">
                <div className="demo-service-card gradient-science">
                  <FlaskConical className="demo-service-icon" />
                  <span className="demo-service-name">Science</span>
                </div>
              </Link>
              <Link href="/search?category=languages">
                <div className="demo-service-card gradient-languages">
                  <BookOpen className="demo-service-icon" />
                  <span className="demo-service-name">Languages</span>
                </div>
              </Link>
              <Link href="/search?category=programming">
                <div className="demo-service-card gradient-business">
                  <Code className="demo-service-icon" />
                  <span className="demo-service-name">Programming</span>
                </div>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
