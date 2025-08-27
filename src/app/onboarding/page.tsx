"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form data
  const [major, setMajor] = useState("");
  const [year, setYear] = useState("");
  const [isProvider, setIsProvider] = useState(false);
  const [providerData, setProviderData] = useState({
    hourlyRate: "",
    location: "",
    description: "",
    services: [] as string[],
  });

  const { user, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/auth/signin");
    }
  }, [user, router]);

  const handleNext = () => {
    setStep(step + 1);
    setError("");
  };

  const handleBack = () => {
    setStep(step - 1);
    setError("");
  };

  const handleSubmit = async () => {
    if (!user) return;

    setLoading(true);
    setError("");

    try {
      // Update user profile
      const { error: userError } = await supabase.from("users").upsert({
        id: user.id,
        email: user.email!,
        name: userProfile?.name || "",
        university: userProfile?.university || "",
        major: major || null,
        year: year ? parseInt(year) : null,
        is_provider: isProvider,
      });

      if (userError) throw userError;

      // If user wants to be a provider, create provider profile
      if (isProvider) {
        const { error: providerError } = await supabase
          .from("providers")
          .insert({
            user_id: user.id,
            hourly_rate: parseFloat(providerData.hourlyRate),
            location: providerData.location,
            description: providerData.description,
            services: providerData.services,
            tags: [],
          });

        if (providerError) throw providerError;
      }

      router.push("/");
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const addService = () => {
    setProviderData((prev) => ({
      ...prev,
      services: [...prev.services, ""],
    }));
  };

  const updateService = (index: number, value: string) => {
    setProviderData((prev) => ({
      ...prev,
      services: prev.services.map((service, i) =>
        i === index ? value : service
      ),
    }));
  };

  const removeService = (index: number) => {
    setProviderData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            Complete Your Profile
          </CardTitle>
          <CardDescription>
            Step {step} of {isProvider ? 3 : 2} - Let's get to know you better
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Major (Optional)
                </label>
                <Input
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder="Computer Science"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year (Optional)
                </label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Freshman</SelectItem>
                    <SelectItem value="2">Sophomore</SelectItem>
                    <SelectItem value="3">Junior</SelectItem>
                    <SelectItem value="4">Senior</SelectItem>
                    <SelectItem value="5">Graduate Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4">
                <Button onClick={handleNext} className="w-full">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-4">
                  Would you like to offer services?
                </h3>
                <p className="text-gray-600 mb-6">
                  As a service provider, you can offer tutoring, photography,
                  design work, and more to other students.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  variant={isProvider ? "default" : "outline"}
                  onClick={() => setIsProvider(true)}
                  className="flex-1"
                >
                  Yes, I want to offer services
                </Button>
                <Button
                  variant={!isProvider ? "default" : "outline"}
                  onClick={() => setIsProvider(false)}
                  className="flex-1"
                >
                  No, I just want to book services
                </Button>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 3 && isProvider && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Hourly Rate ($)
                </label>
                <Input
                  type="number"
                  value={providerData.hourlyRate}
                  onChange={(e) =>
                    setProviderData((prev) => ({
                      ...prev,
                      hourlyRate: e.target.value,
                    }))
                  }
                  placeholder="25"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <Input
                  value={providerData.location}
                  onChange={(e) =>
                    setProviderData((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  placeholder="Campus Library, Student Center, etc."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={providerData.description}
                  onChange={(e) =>
                    setProviderData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Tell students about your services and experience..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services You Offer
                </label>
                {providerData.services.map((service, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input
                      value={service}
                      onChange={(e) => updateService(index, e.target.value)}
                      placeholder="e.g., Math Tutoring, Photography"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => removeService(index)}
                      className="px-3"
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addService}
                  className="w-full"
                >
                  Add Service
                </Button>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? "Creating Profile..." : "Complete Setup"}
                </Button>
              </div>
            </div>
          )}

          {step === 2 && !isProvider && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-4">Perfect!</h3>
                <p className="text-gray-600 mb-6">
                  You're all set to start booking services from other students.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? "Creating Profile..." : "Complete Setup"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
