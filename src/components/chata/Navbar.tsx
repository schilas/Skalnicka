"use client"

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface NavbarProps {
  onOpenInquiry?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "O chate", href: "/" },
    { name: "Izby", href: "/izby" },
    { name: "Vybavenie", href: "/vybavenie" },
    { name: "Cenník", href: "/#cennik" },
    { name: "Galéria", href: "/galeria" },
    { name: "Okolie a výlety", href: "/okolie" },
    { name: "Blog", href: "/blog" },
    { name: "Kontakt", href: "/#kontakt" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-background/80 backdrop-blur-sm border-b border-border/40"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:bg-amber-700 transition-colors">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-foreground group-hover:text-amber-600 transition-colors">
                Chata Skalnička
              </span>
              <span className="text-[10px] tracking-wider text-muted-foreground uppercase -mt-1 font-semibold">
                Studená dolina, Orava
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href) && !link.href.includes("#"));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-amber-600 bg-amber-500/10 font-semibold"
                      : "text-foreground/80 hover:text-foreground hover:bg-accent/50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Phone (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            {onOpenInquiry ? (
              <Button
                onClick={onOpenInquiry}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Overiť termín
              </Button>
            ) : (
              <Link href="/#dopyt">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-md hover:shadow-lg transition-all">
                  <Calendar className="w-4 h-4 mr-2" />
                  Overiť termín
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {onOpenInquiry && (
              <Button
                size="sm"
                onClick={onOpenInquiry}
                className="bg-amber-600 hover:bg-amber-700 text-white font-medium text-xs sm:text-sm shadow"
              >
                <Calendar className="w-3.5 h-3.5 mr-1" />
                Dopyt
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Otvoriť alebo zatvoriť menu"
              className="text-foreground"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-background border-b border-border px-4 pt-2 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1.5 mt-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href) && !link.href.includes("#"));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "bg-amber-500/15 text-amber-600 font-bold"
                      : "text-foreground/90 hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-border flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Nižniansky Mlyn, 027 43 Nižná (Studená dolina)</span>
            </div>

            {onOpenInquiry ? (
              <Button
                onClick={() => {
                  setIsOpen(false);
                  onOpenInquiry();
                }}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 text-base shadow-md"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Overiť voľné termíny a dopyt
              </Button>
            ) : (
              <Link href="/#dopyt" onClick={() => setIsOpen(false)} className="w-full">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 text-base shadow-md">
                  <Calendar className="w-5 h-5 mr-2" />
                  Overiť voľné termíny a dopyt
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
