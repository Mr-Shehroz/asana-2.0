"use client";
import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useSignIn, useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { isLoaded, signIn, setActive } = useSignIn();
  const { sessionId } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    if (!isLoaded) {
      toast.error("Authentication system not ready yet.");
      return;
    }

    // Check if there is already an active session
    if (sessionId) {
      toast.error("You are already signed in.");
      router.push("/");
      return;
    }

    setIsLoading(true);
    try {
      // Start the sign-in flow
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        toast.success(`Welcome back, ${email}!`);
        router.push("/"); // Redirect to home or dashboard
      } else {
        toast.error("Sign-in could not be completed. Please try again.");
      }
    } catch (error: any) {
      console.error("Sign-in error:", error);
      // Clerk will return "session already exists" as a string; show user-friendly message.
      const errMsg = error.errors?.[0]?.message || error.message || "";
      if (
        errMsg.toLowerCase().includes("session already exists") ||
        errMsg.toLowerCase().includes("signed in already")
      ) {
        toast.error(
          "You are already signed in! Redirecting..."
        );
        router.push("/");
      } else {
        toast.error(
          errMsg ||
            "Invalid email or password. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
          Welcome back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 text-gray-800 placeholder-gray-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 text-gray-800 placeholder-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Log In"}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <Link href="/sign-up" className="text-blue-600 hover:underline font-medium">
            Sign up here
          </Link>
        </p>
      </div>
      <style jsx>{`
        @media (max-width: 640px) {
          div.max-w-md {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SignIn;