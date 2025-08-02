"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, BookOpen, User, Mail, FileText, Home, Bell, ExternalLink, Sparkles, ChevronRight } from "lucide-react"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Books", href: "/books", icon: BookOpen },
  { name: "About", href: "/about", icon: User },
  { name: "Journal", href: "/blog", icon: FileText },
  { name: "Connect", href: "/contact", icon: Mail },
]

const hotNews = [
  {
    id: 1,
    text: "✨ New Novel: 'Whispers of the Ancient Forest' - Now Available in Hardcover & Digital",
    link: "/books",
    isNew: true,
  },
  {
    id: 2,
    text: "📖 Literary Festival Appearance - Boston Book Fair, April 15th, 2024",
    link: "/blog",
    isNew: false,
  },
  {
    id: 3,
    text: "🏆 'The Lighthouse Keeper's Daughter' wins Historical Fiction Award 2024!",
    link: "/about",
    isNew: true,
  },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  // Auto-rotate news items
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % hotNews.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const currentNews = hotNews[currentNewsIndex]

  return (
    <div className="fixed top-0 left-0 right-0 z-50 font-serif">
      {/* Hot News Bar */}
      <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-pulse" />
        </div>

        <div className="container mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="relative">
                  <Sparkles className="h-6 w-6 text-amber-300 animate-pulse" />
                  <div className="absolute inset-0 bg-amber-300/20 rounded-full blur-lg animate-ping" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-100">Literary News</span>
                  {currentNews.isNew && (
                    <div className="relative">
                      <span className="bg-gradient-to-r from-amber-400 to-orange-400 text-emerald-900 text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wide shadow-lg">
                        Fresh
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full blur opacity-50 animate-pulse" />
                    </div>
                  )}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={currentNews.link}
                  className="text-base hover:text-emerald-200 transition-all duration-300 truncate block font-medium tracking-wide group"
                >
                  <span className="group-hover:underline decoration-2 underline-offset-4">{currentNews.text}</span>
                </Link>
              </div>
            </div>

            {/* Enhanced News Navigation */}
            <div className="flex items-center gap-4 ml-6">
              <div className="flex items-center gap-2">
                {hotNews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentNewsIndex(index)}
                    className={`relative w-3 h-3 rounded-full transition-all duration-500 ${
                      index === currentNewsIndex
                        ? "bg-white scale-125 shadow-lg"
                        : "bg-white/50 hover:bg-white/75 hover:scale-110"
                    }`}
                    aria-label={`Go to news item ${index + 1}`}
                  >
                    {index === currentNewsIndex && (
                      <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-75" />
                    )}
                  </button>
                ))}
              </div>
              <Link
                href={currentNews.link}
                className="group p-2 hover:bg-white/15 rounded-xl transition-all duration-300 backdrop-blur-sm"
                aria-label="Read full news article"
              >
                <ExternalLink className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`relative bg-white/95 backdrop-blur-2xl border-b transition-all duration-500 ${
          isScrolled ? "shadow-2xl border-slate-200/60 bg-white/98" : "border-transparent shadow-lg"
        }`}
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/30 via-transparent to-teal-50/30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex justify-between items-center h-20">
            {/* Enhanced Logo */}
            <Link href="/" className="flex items-center space-x-5 group">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 rounded-3xl flex items-center justify-center shadow-2xl group-hover:shadow-emerald-500/25 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <span className="text-white font-bold text-xl tracking-tight">VA</span>
                </div>
                <div className="absolute -inset-2 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500" />
                <div className="absolute top-0 right-0 w-4 h-4 bg-amber-400 rounded-full shadow-lg animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <div className="space-y-1">
                  <span className="text-2xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors duration-300 tracking-tight">
                    Victoria Ashworth
                  </span>
                  <div className="text-sm text-slate-500 font-medium tracking-wide group-hover:text-slate-600 transition-colors duration-300">
                    Award-Winning Novelist
                  </div>
                </div>
              </div>
            </Link>

            {/* Enhanced Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative group flex items-center space-x-3 px-6 py-4 rounded-2xl text-base font-semibold transition-all duration-300 ${
                      isActive
                        ? "text-emerald-600 bg-gradient-to-r from-emerald-50 to-teal-50 shadow-lg border border-emerald-100"
                        : "text-slate-700 hover:text-emerald-600 hover:bg-gradient-to-r hover:from-slate-50 hover:to-emerald-50"
                    }`}
                  >
                    <item.icon
                      className={`h-5 w-5 transition-all duration-300 ${
                        isActive ? "text-emerald-600" : "text-slate-500 group-hover:text-emerald-600"
                      }`}
                    />
                    <span className="tracking-wide">{item.name}</span>
                    {isActive && (
                      <>
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-emerald-600 rounded-full shadow-lg" />
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 to-teal-600/5 rounded-2xl" />
                      </>
                    )}
                    <ChevronRight
                      className={`h-4 w-4 opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                        isActive ? "text-emerald-600" : "text-slate-400"
                      }`}
                    />
                  </Link>
                )
              })}
            </div>

            {/* Enhanced CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Enhanced Newsletter CTA */}
              <Button
                size="sm"
                className="hidden md:flex relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-xl hover:shadow-2xl transition-all duration-500 px-8 py-4 text-base font-semibold rounded-2xl group overflow-hidden"
                asChild
              >
                <Link href="#newsletter">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Bell className="mr-3 h-5 w-5 group-hover:animate-pulse" />
                  <span className="tracking-wide">Literary Circle</span>
                  <div className="absolute top-0 right-0 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                </Link>
              </Button>

              {/* Enhanced Mobile menu button */}
              <div className="lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(!isOpen)}
                  className="relative p-4 hover:bg-slate-100 rounded-2xl transition-all duration-300 group"
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                  <div className="relative w-7 h-7">
                    {isOpen ? (
                      <X className="h-7 w-7 text-slate-700 group-hover:text-emerald-600 transition-colors duration-300" />
                    ) : (
                      <Menu className="h-7 w-7 text-slate-700 group-hover:text-emerald-600 transition-colors duration-300" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </div>
            </div>
          </div>

          {/* Enhanced Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden border-t bg-white/98 backdrop-blur-2xl rounded-b-3xl shadow-2xl">
              <div className="px-4 pt-6 pb-8 space-y-3">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center justify-between px-6 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 group ${
                        isActive
                          ? "text-emerald-600 bg-gradient-to-r from-emerald-50 to-teal-50 shadow-lg border border-emerald-100"
                          : "text-slate-700 hover:text-emerald-600 hover:bg-gradient-to-r hover:from-slate-50 hover:to-emerald-50"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-center space-x-4">
                        <item.icon
                          className={`h-6 w-6 transition-colors duration-300 ${
                            isActive ? "text-emerald-600" : "text-slate-500 group-hover:text-emerald-600"
                          }`}
                        />
                        <span className="tracking-wide">{item.name}</span>
                      </div>
                      {isActive ? (
                        <div className="w-3 h-3 bg-emerald-600 rounded-full shadow-lg" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-emerald-600 transition-colors duration-300" />
                      )}
                    </Link>
                  )
                })}

                {/* Enhanced Mobile Newsletter CTA */}
                <div className="px-6 py-6 mt-6 border-t border-slate-100">
                  <Button
                    className="w-full relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-5 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden"
                    asChild
                  >
                    <Link href="#newsletter" onClick={() => setIsOpen(false)}>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <Bell className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                      <span className="tracking-wide">Join Literary Circle</span>
                      <div className="absolute top-2 right-2 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  )
}
