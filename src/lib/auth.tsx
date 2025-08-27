"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

// Add user profile type
interface UserProfile {
  id: string;
  email: string;
  name: string;
  university: string;
  major?: string;
  year?: number;
  avatar_url?: string;
  is_provider: boolean;
  role?: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  userProfile: UserProfile | null;
  signUp: (email: string, password: string, userData: any) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: any) => Promise<void>;
  createUserProfile: (userData: any) => Promise<void>;
  fetchUserProfile: (userId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Function to fetch user profile from database
  const fetchUserProfile = async (userId: string) => {
    console.log("fetchUserProfile: Fetching profile for user:", userId);
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      console.log("fetchUserProfile: Result:", { data, error });

      if (!error && data) {
        console.log("fetchUserProfile: Setting user profile:", data);
        setUserProfile(data);
      } else {
        console.log("fetchUserProfile: No user profile found for:", userId);
        setUserProfile(null);

        // Try to create the profile if user exists but profile doesn't
        if (user && user.user_metadata) {
          console.log("fetchUserProfile: Attempting to create missing profile");
          await createMissingProfile(user, user.user_metadata);
        }
      }
    } catch (error) {
      console.error("fetchUserProfile: Error fetching user profile:", error);
      setUserProfile(null);
    }
  };

  // Function to create missing profile
  const createMissingProfile = async (user: User, metadata: any) => {
    try {
      console.log("createMissingProfile: Creating profile for user:", user.id);
      console.log("createMissingProfile: User metadata:", metadata);

      // Create a basic profile with available data
      const profileData = {
        id: user.id,
        email: user.email!,
        name: metadata.name || user.email?.split("@")[0] || "User",
        university: metadata.university || "Unknown University",
        is_provider: metadata.is_provider || false,
      };

      console.log("createMissingProfile: Profile data to insert:", profileData);

      const { data, error: profileError } = await supabase
        .from("users")
        .insert(profileData)
        .select()
        .single();

      if (profileError) {
        console.error(
          "createMissingProfile: Error creating profile:",
          profileError
        );
        // Try to get more details about the error
        if (profileError.code) {
          console.error("createMissingProfile: Error code:", profileError.code);
        }
        if (profileError.message) {
          console.error(
            "createMissingProfile: Error message:",
            profileError.message
          );
        }
      } else {
        console.log(
          "createMissingProfile: Profile created successfully:",
          data
        );
        // Set the profile immediately
        setUserProfile(data);
      }
    } catch (error) {
      console.error("createMissingProfile: Error:", error);
    }
  };

  useEffect(() => {
    console.log("AuthProvider: Initializing...");

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log("AuthProvider: Initial session:", session);
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        console.log(
          "AuthProvider: User found, fetching profile for:",
          session.user.id
        );
        fetchUserProfile(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("AuthProvider: Auth state change:", event, session);
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        console.log(
          "AuthProvider: User authenticated, fetching profile for:",
          session.user.id
        );
        fetchUserProfile(session.user.id);
      } else {
        console.log("AuthProvider: No user, clearing profile");
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, userData: any) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });
    if (error) throw error;

    // Create user profile in our public.users table
    if (data.user) {
      try {
        // Wait a moment for the user to be fully created
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const { error: profileError } = await supabase.from("users").insert({
          id: data.user.id,
          email: data.user.email!,
          name: userData.name,
          university: userData.university,
          is_provider: userData.is_provider || false,
        });

        if (profileError) {
          console.error("Error creating user profile:", profileError);
          // Don't throw here as the auth user was created successfully
          // We'll try to create the profile later when the user signs in
        } else {
          console.log("User profile created successfully");
        }
      } catch (profileError) {
        console.error("Error creating user profile:", profileError);
      }
    }
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;

    // If user profile doesn't exist, try to create it from user metadata
    if (data.user && data.user.user_metadata) {
      try {
        console.log(
          "signIn: Checking if profile exists for user:",
          data.user.id
        );
        const { data: existingProfile, error: checkError } = await supabase
          .from("users")
          .select("id")
          .eq("id", data.user.id)
          .single();

        if (checkError && checkError.code === "PGRST116") {
          // Profile doesn't exist, create it from metadata
          console.log("signIn: Profile doesn't exist, creating from metadata");
          const { error: profileError } = await supabase.from("users").insert({
            id: data.user.id,
            email: data.user.email!,
            name:
              data.user.user_metadata.name ||
              data.user.email?.split("@")[0] ||
              "User",
            university:
              data.user.user_metadata.university || "Unknown University",
            is_provider: data.user.user_metadata.is_provider || false,
          });

          if (profileError) {
            console.error(
              "signIn: Error creating profile during sign in:",
              profileError
            );
          } else {
            console.log("signIn: Profile created during sign in");
          }
        } else if (existingProfile) {
          console.log("signIn: Profile already exists");
        }
      } catch (error) {
        console.error(
          "signIn: Error checking/creating profile during sign in:",
          error
        );
      }
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.log(
          "Supabase signOut error (this is normal if session is already cleared):",
          error
        );
        // Don't throw error, just continue with clearing local state
      }
    } catch (error) {
      console.log(
        "Error during Supabase signOut (this is normal if session is already cleared):",
        error
      );
      // Don't throw error, just continue with clearing local state
    }

    // Always clear local state regardless of Supabase signOut result
    setUser(null);
    setSession(null);
    setUserProfile(null);
  };

  const updateProfile = async (updates: any) => {
    if (!user) throw new Error("No user logged in");

    const { error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", user.id);

    if (error) throw error;

    // Refresh user profile after update
    if (user) {
      fetchUserProfile(user.id);
    }
  };

  const createUserProfile = async (userData: any) => {
    if (!user) throw new Error("No user logged in");

    const { error } = await supabase.from("users").insert({
      id: user.id,
      email: user.email!,
      name: userData.name,
      university: userData.university,
      is_provider: userData.is_provider || false,
    });

    if (error) throw error;

    // Refresh user profile after creation
    fetchUserProfile(user.id);
  };

  const value = {
    user,
    session,
    loading,
    userProfile,
    signUp,
    signIn,
    signOut,
    updateProfile,
    createUserProfile,
    fetchUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
