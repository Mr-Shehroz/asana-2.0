"use client";
import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useSignUp } from "@clerk/nextjs";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"form" | "verify">("form");

  const { isLoaded, signUp, setActive } = useSignUp();

  // Removed Google sign up logic as requested

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!isLoaded) {
      toast.error("Auth not loaded yet.");
      return;
    }
    setPending(true);
    try {
      // Create account
      await signUp.create({ emailAddress: email, password });
      // Send the email OTP code (triggers email to user)
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setStep("verify");
      toast.success("We sent you a verification code.");
    } catch (error: any) {
      toast.error(error.errors?.[0]?.message || "Could not sign up.");
    } finally {
      setPending(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) {
      toast.error("Auth not loaded yet.");
      return;
    }
    setPending(true);
    try {
      const attemptResult = await signUp.attemptEmailAddressVerification({
        code,
      });

      // Check if the sign-up is complete
      if (attemptResult.status === "complete") {
        // ✅ Critical: Ensure we have a session ID
        if (attemptResult.createdSessionId) {
          // Set the session as active → this logs the user in
          await setActive({ session: attemptResult.createdSessionId });
          toast.success("Account verified! Redirecting...");
          window.location.href = "/"; // or use router.push("/")
        } else {
          // Fallback: sometimes Clerk auto-signs in; refresh to sync
          toast.success("Verification complete. Refreshing...");
          window.location.reload();
        }
      } else if (attemptResult.status === "missing_requirements") {
        // Handle incomplete sign-up (e.g., missing username)
        toast.error("Sign-up incomplete. Please contact support.");
      } else {
        toast.error("Verification failed. Please try again.");
      }
    } catch (error: any) {
      console.error("Verification error:", error);
      toast.error(error.errors?.[0]?.message || "Invalid or expired code.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
          Create your account
        </h2>
        {step === "form" && (
          <>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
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
                  disabled={pending}
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 text-gray-800 placeholder-gray-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={pending}
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                disabled={pending}
              >
                {pending ? "Submitting..." : "Sign Up"}
              </button>
            </form>
          </>
        )}

        {step === "verify" && (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label
                htmlFor="code"
                className="block text-sm font-medium text-gray-700"
              >
                Email Verification Code
              </label>
              <input
                id="code"
                type="text"
                required
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-200 text-gray-800 placeholder-gray-400"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={pending}
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
              disabled={pending}
            >
              {pending ? "Verifying..." : "Verify Email"}
            </button>
          </form>
        )}
        <p className="text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="text-blue-600 hover:underline font-medium"
          >
            Log in here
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

export default SignUp;
