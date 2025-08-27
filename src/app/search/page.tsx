"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Filter, Star, MapPin, Search, Clock, ArrowLeft } from "lucide-react";
import { searchProviders, getProvidersByCategory } from "@/lib/data";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Link from "next/link";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const category = searchParams.get("category");
  const query = searchParams.get("q");

  useEffect(() => {
    setIsLoading(true);

    let results = [];
    if (category) {
      // Search by category
      results = getProvidersByCategory(category);
    } else if (query) {
      // Search by query
      results = searchProviders(query);
    }

    setSearchResults(results);
    setSearchQuery(query || category || "");
    setIsLoading(false);
  }, [category, query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const results = searchProviders(searchQuery);
      setSearchResults(results);
    }
  };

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
              <h1 className="demo-greeting">Search Results</h1>
              <p className="demo-subtitle">
                {category
                  ? `Showing ${category} services`
                  : `Searching for "${query}"`}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="demo-search-container">
            <Search className="demo-search-icon" />
            <input
              type="text"
              placeholder="Search for services..."
              className="demo-search-bar"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </header>

        <main className="demo-main-content px-4">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="demo-section-header">
              {isLoading
                ? "Searching..."
                : `${searchResults.length} providers found`}
            </h2>
            <div className="flex items-center space-x-2">
              <button className="demo-button-outline p-2">
                <Filter className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Search Results */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-4"></div>
                <p className="text-gray-400">Searching...</p>
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((provider) => (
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
                          {provider.services[0]?.name || "Service"}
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
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-xl font-semibold text-white mb-2">
                  No Results Found
                </h2>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search terms or browse categories
                </p>
                <Link href="/">
                  <button className="demo-button">Browse All Services</button>
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
