"use client";

import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function DebugAuthPage() {
  const { user, session, loading, userProfile, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      // Clear all local storage and session storage
      localStorage.clear();
      sessionStorage.clear();
      // Force redirect to sign in
      window.location.href = "/auth/signin";
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleForceClear = () => {
    // Clear all storage
    localStorage.clear();
    sessionStorage.clear();
    // Force page reload
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Auth Debug Info</h1>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">Loading State</h2>
            <p className="text-gray-600">{loading ? "Loading..." : "Loaded"}</p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">User</h2>
            <pre className="text-sm text-gray-600 overflow-auto">
              {user ? JSON.stringify(user, null, 2) : "No user"}
            </pre>
          </div>

          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">Session</h2>
            <pre className="text-sm text-gray-600 overflow-auto">
              {session ? JSON.stringify(session, null, 2) : "No session"}
            </pre>
          </div>

          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-2">User Profile</h2>
            <pre className="text-sm text-gray-600 overflow-auto">
              {userProfile
                ? JSON.stringify(userProfile, null, 2)
                : "No profile"}
            </pre>
          </div>

          <h2 className="font-semibold mb-2">Actions</h2>
          <div className="space-y-2">
            <button
              onClick={handleSignOut}
              className="block w-full bg-red-500 text-white px-4 py-2 rounded text-center"
            >
              Sign Out (Normal)
            </button>
            <button
              onClick={handleForceClear}
              className="block w-full bg-orange-500 text-white px-4 py-2 rounded text-center"
            >
              Force Clear All Data
            </button>
            <a
              href="/auth/signin"
              className="block bg-blue-500 text-white px-4 py-2 rounded text-center"
            >
              Go to Sign In
            </a>
            <a
              href="/auth/signup"
              className="block bg-green-500 text-white px-4 py-2 rounded text-center"
            >
              Go to Sign Up
            </a>
            <a
              href="/"
              className="block bg-gray-500 text-white px-4 py-2 rounded text-center"
            >
              Go to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
