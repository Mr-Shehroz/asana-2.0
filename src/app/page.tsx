// app/page.tsx
"use client";

import Link from "next/link";

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen pt-[10vh]">
      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 xl:px-10 max-w-[1460px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Work Smarter, <br />
              <span className="bg-gradient-to-r from-indigo-400 to-indigo-300 bg-clip-text text-transparent">
                Not Harder
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-xl">
              Asana 2.0 helps teams orchestrate their work, from daily tasks to strategic initiatives—so you can hit your goals faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/sign-up"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold text-center transition shadow-lg hover:shadow-indigo-500/20"
              >
                Get Started — Free
              </Link>
            </div>
          </div>

          {/* Hero Visual (Placeholder) */}
          <div
            className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl"
          >
            <div className="aspect-video bg-gradient-to-br from-indigo-900/30 to-gray-800 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 text-indigo-400 mx-auto mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                <p className="text-gray-400">Interactive dashboard preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 xl:px-10 max-w-[1460px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to succeed</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Powerful features designed to keep your team aligned, focused, and moving forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Task Management",
              desc: "Break down projects into actionable tasks with due dates, assignees, and priorities.",
            },
            {
              title: "Real-Time Collaboration",
              desc: "Comment, share files, and update status in real time—no more endless email threads.",
            },
            {
              title: "Automated Workflows",
              desc: "Eliminate busywork with rules that automate repetitive actions across your team.",
            },
            {
              title: "Custom Dashboards",
              desc: "Track progress with personalized views, charts, and KPIs that matter to you.",
            },
            {
              title: "Cross-Team Visibility",
              desc: "See how work connects across departments—marketing, engineering, sales, and more.",
            },
            {
              title: "Secure & Compliant",
              desc: "Enterprise-grade security with SSO, audit logs, and role-based permissions.",
            },
          ].map((feature, i) => (
            <div
              className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-indigo-600 transition"
            >
              <h3 className="font-semibold text-lg text-gray-100 mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 xl:px-10 max-w-[1460px] mx-auto">
        <div className="bg-gradient-to-r from-indigo-900/40 to-gray-800/60 rounded-2xl p-8 md:p-12 border border-gray-700 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to transform your workflow?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join thousands of teams who use Asana 2.0 to stay focused, aligned, and productive.
          </p>
          <Link
            href="/sign-up"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-lg font-semibold inline-block transition shadow-lg hover:shadow-indigo-500/30"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;