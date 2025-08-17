"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListMusic, Bot, Library, Music, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "./theme-switcher";
import { Button } from "./ui/button";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/ai-playlist", label: "AI Playlists", icon: Sparkles },
  { href: "/recommendations", label: "Recommendations", icon: Bot },
  { href: "/library", label: "Library", icon: Library },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-card p-4 border-r space-y-4">
      <Link href="/" className="flex items-center gap-2 px-2">
        <Music className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-primary font-headline">Harmonia</h1>
      </Link>
      
      <nav className="flex-1 space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-primary/10",
              pathname === link.href && "bg-primary/10 text-primary"
            )}
          >
            <link.icon className="h-5 w-5" />
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto">
        <ThemeSwitcher />
      </div>
    </aside>
  );
}
