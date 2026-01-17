"use client"
import { useUser, useClerk } from "@clerk/nextjs";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

const Header = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setShowProfileMenu(false);
      }
    }
    if (showProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileMenu]);

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 shadow-md z-50">
      <div className="max-w-[1460px] mx-auto flex items-center justify-between px-4 xl:px-10 py-3">
        {/* Logo section */}
        <Link href="/" className="flex items-center gap-2">
          <span className="bg-gradient-to-tr from-indigo-700 to-indigo-400 rounded-md p-2 flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="inline-block"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12l2 2 4-4" />
            </svg>
          </span>
          <span className="font-bold text-lg text-gray-100 tracking-tight">
            Asana <span className="text-indigo-300">2.0</span>
          </span>
        </Link>

        {/* Right-side actions */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <a
                href="/sign-in"
                className="text-gray-300 hover:text-white transition px-3 py-1 font-medium rounded hidden md:block"
              >
                Login
              </a>
              <a
                href="/sign-up"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition shadow"
              >
                Get Started
              </a>
            </>
          ) : (
            <>
              <div className="relative" ref={profileMenuRef}>
                <button
                  className="flex items-center gap-2 outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-800 text-gray-100 px-3 py-1 rounded transition shadow group"
                  onClick={() => setShowProfileMenu((prev: boolean) => !prev)}
                  id="profile-menu-trigger"
                  aria-haspopup="true"
                  aria-expanded={showProfileMenu}
                  tabIndex={0}
                >
                  <span className="inline-block w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center font-bold uppercase text-lg shadow-inner border-2 border-indigo-200 transition group-hover:scale-105">
                    {user?.firstName?.[0] ||
                      user?.emailAddresses?.[0]?.emailAddress?.[0] ||
                      "U"}
                  </span>
                  <svg className={`w-4 h-4 ml-1 transition-transform duration-200 ${showProfileMenu ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg border border-gray-200 z-20 animate-dropdown ring-1 ring-indigo-100 focus:outline-none select-none overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <span className="inline-block w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-400 flex items-center justify-center font-bold uppercase text-xl shadow-inner border-2 border-indigo-200">
                          {user?.firstName?.[0] ||
                            user?.emailAddresses?.[0]?.emailAddress?.[0] ||
                            "U"}
                        </span>
                        <div className="truncate">
                          <div className="font-semibold text-gray-900 truncate">
                            {user?.firstName ? (
                              <>
                                {user.firstName} {user.lastName || ""}
                              </>
                            ) : (
                              user?.emailAddresses?.[0]?.emailAddress || ""
                            )}
                          </div>
                          <div className="text-gray-500 text-sm truncate">
                            {user?.emailAddresses?.[0]?.emailAddress}
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* You could add more menu items here! */}
                    <button
                      className="flex w-full items-center gap-2 px-5 py-3 text-left text-red-600 font-medium hover:bg-red-50 transition cursor-pointer duration-150 focus:outline-none"
                      onClick={async () => {
                        setShowProfileMenu(false);
                        await signOut();
                      }}
                    >
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2" viewBox="0 0 24 24">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <style jsx global>{`
        @keyframes dropdown {
          0% {
            opacity: 0;
            transform: translateY(-14px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.18s cubic-bezier(.4,0,.2,1);
        }
      `}</style>
    </header>
  );
};

export default Header;
