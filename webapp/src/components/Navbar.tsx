"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isLoggedIn, removeToken, getUserRole } from "@/lib/auth";
import {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  Trophy,
  BarChart3,
  Sparkles,
  LogOut,
  Menu,
  X,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/interview", label: "Interview", icon: MessageSquare },
  { href: "/domains", label: "Domains", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Zap },
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [logged, setLogged] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setLogged(isLoggedIn());
    setRole(getUserRole());
    setMobileOpen(false);
  }, [pathname]);

  const logout = () => {
    removeToken();
    router.push("/login");
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="sticky top-0 z-50 border-b border-border glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link
          href={logged ? "/dashboard" : "/"}
          className="flex items-center gap-2.5 font-bold text-lg group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span>
            <span className="text-primary">Interview</span>
            <span className="text-foreground">IQ</span>
          </span>
        </Link>

        {logged ? (
          <>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(href)
                      ? "bg-primary-ghost text-primary"
                      : "text-muted hover:text-foreground hover:bg-surface"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
              {role === "admin" && (
                <Link
                  href="/admin"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive("/admin")
                      ? "bg-primary-ghost text-primary"
                      : "text-muted hover:text-foreground hover:bg-surface"
                  }`}
                >
                  Admin
                </Link>
              )}
            </div>

            {/* Desktop right side */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/premium" className="btn-sm btn-outline text-xs py-1.5 px-3">
                <Sparkles className="w-3 h-3" />
                Upgrade
              </Link>
            </div>

            {/* Hamburger toggle */}
            <button
              className="btn-ghost p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Dropdown menu */}
            {mobileOpen && (
              <div className="absolute top-16 right-4 sm:right-6 w-56 bg-card border border-border rounded-xl shadow-lg">
                <div className="p-2 space-y-0.5">
                  <div className="md:hidden">
                    {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive(href)
                            ? "bg-primary-ghost text-primary"
                            : "text-muted hover:text-foreground hover:bg-surface"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {label}
                      </Link>
                    ))}
                    <div className="divider" />
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-danger hover:bg-danger-light transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm">
              Log in
            </Link>
            <Link href="/register" className="btn-primary btn-sm">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
