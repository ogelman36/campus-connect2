"use client";
import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import { ROLE_KEYS, ROLE_LABELS, type RoleKey } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Briefcase, Check } from "lucide-react";

export default function ChooseRolePage() {
  const [role, setRole] = useState<RoleKey | null>(null);
  const [loading, setLoading] = useState(false);
  const sb = createClientComponentClient();
  const router = useRouter();

  async function save() {
    if (!role) return;

    setLoading(true);
    try {
      const {
        data: { user },
      } = await sb.auth.getUser();
      if (!user) {
        router.push("/auth/signin");
        return;
      }

      // Update the user's role
      const { error } = await sb
        .from("users")
        .update({
          role,
          is_provider: role === ROLE_KEYS.PROVIDER,
        })
        .eq("id", user.id);

      if (error) {
        console.error("Error updating role:", error);
        return;
      }

      // Redirect based on role
      if (role === ROLE_KEYS.PROVIDER) {
        router.replace("/onboarding"); // Continue with provider onboarding
      } else {
        router.replace("/"); // Go to home for regular users
      }
    } catch (error) {
      console.error("Error saving role:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-2xl mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">
            Choose Your Account Type
          </CardTitle>
          <CardDescription>
            Select how you'd like to use CampusConnect
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* User Option */}
            <button
              onClick={() => setRole(ROLE_KEYS.USER)}
              className={`relative rounded-xl border-2 p-6 text-left transition-all hover:shadow-md ${
                role === ROLE_KEYS.USER
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {role === ROLE_KEYS.USER && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {ROLE_LABELS[ROLE_KEYS.USER]}
                  </h3>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Find and book services from other students. Browse providers,
                schedule sessions, and leave reviews.
              </p>
              <div className="mt-4 space-y-2">
                <div className="text-xs text-gray-500">
                  ✓ Browse service providers
                </div>
                <div className="text-xs text-gray-500">✓ Book appointments</div>
                <div className="text-xs text-gray-500">✓ Leave reviews</div>
                <div className="text-xs text-gray-500">✓ Send messages</div>
              </div>
            </button>

            {/* Provider Option */}
            <button
              onClick={() => setRole(ROLE_KEYS.PROVIDER)}
              className={`relative rounded-xl border-2 p-6 text-left transition-all hover:shadow-md ${
                role === ROLE_KEYS.PROVIDER
                  ? "border-purple-500 bg-purple-50 ring-2 ring-purple-200"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {role === ROLE_KEYS.PROVIDER && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Briefcase className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {ROLE_LABELS[ROLE_KEYS.PROVIDER]}
                  </h3>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Offer your services to other students. Create listings, manage
                bookings, and earn money.
              </p>
              <div className="mt-4 space-y-2">
                <div className="text-xs text-gray-500">
                  ✓ Create service listings
                </div>
                <div className="text-xs text-gray-500">✓ Manage bookings</div>
                <div className="text-xs text-gray-500">✓ View earnings</div>
                <div className="text-xs text-gray-500">✓ Set availability</div>
              </div>
            </button>
          </div>

          <div className="text-center">
            <Button
              onClick={save}
              disabled={!role || loading}
              className="w-full max-w-xs"
            >
              {loading ? "Setting up..." : "Continue"}
            </Button>
          </div>

          <div className="text-center text-sm text-gray-500">
            You can change your account type later in your profile settings.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
