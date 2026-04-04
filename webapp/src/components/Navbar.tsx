"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isLoggedIn, removeToken, getUserRole } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [logged, setLogged] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setLogged(isLoggedIn());
    setRole(getUserRole());
  }, [pathname]);

  const logout = () => {
    removeToken();
    router.push("/login");
  };

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors hover:text-primary ${
        pathname === href ? "text-primary" : "text-muted"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href={logged ? "/dashboard" : "/"} className="flex items-center gap-2 font-bold text-lg">
          <span className="text-primary">Interview</span>
          <span>IQ</span>
        </Link>

        {logged ? (
          <div className="flex items-center gap-5">
            {link("/dashboard", "Dashboard")}
            {link("/interview", "Interview")}
            {link("/domains", "Domains")}
            {link("/practice", "Practice")}
            {link("/progress", "Progress")}
            {link("/leaderboard", "Leaderboard")}
            {link("/premium", "Premium")}
            {role === "admin" && link("/admin", "Admin")}
            <button onClick={logout} className="text-sm font-medium text-danger hover:underline">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login" className="btn-outline text-sm py-2 px-4">
              Login
            </Link>
            <Link href="/register" className="btn-primary text-sm py-2 px-4">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
