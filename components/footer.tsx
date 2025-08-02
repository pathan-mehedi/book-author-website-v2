import Link from "next/link";
import { Mail, MapPin, Phone, Heart, Feather } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white font-serif">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">VA</span>
              </div>
              <span className="text-2xl font-bold">Victoria Ashworth</span>
            </div>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              Award-winning novelist crafting literary works that explore the
              depths of human experience and emotion.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://twitter.com"
                className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                aria-label="Follow on Twitter"
              >
                <span className="text-sm font-bold">T</span>
              </Link>
              <Link
                href="https://facebook.com"
                className="w-12 h-12 bg-blue-800 rounded-2xl flex items-center justify-center hover:bg-blue-900 transition-colors shadow-lg hover:shadow-xl"
                aria-label="Follow on Facebook"
              >
                <span className="text-sm font-bold">F</span>
              </Link>
              <Link
                href="https://instagram.com"
                className="w-12 h-12 bg-pink-600 rounded-2xl flex items-center justify-center hover:bg-pink-700 transition-colors shadow-lg hover:shadow-xl"
                aria-label="Follow on Instagram"
              >
                <span className="text-sm font-bold">I</span>
              </Link>
              <Link
                href="https://goodreads.com"
                className="w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl"
                aria-label="Follow on Goodreads"
              >
                <span className="text-sm font-bold">G</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Feather className="h-5 w-5 text-emerald-400" />
              Navigation
            </h3>
            <ul className="space-y-4 text-lg">
              <li>
                <Link
                  href="/books"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Literary Works
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  About Victoria
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Author Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Connect
                </Link>
              </li>
            </ul>
          </div>

          {/* Literary Genres */}
          <div>
            <h3 className="text-xl font-bold mb-6">Literary Genres</h3>
            <ul className="space-y-4 text-lg">
              <li>
                <span className="text-slate-400 font-medium">
                  Contemporary Fiction
                </span>
              </li>
              <li>
                <span className="text-slate-400 font-medium">
                  Historical Fiction
                </span>
              </li>
              <li>
                <span className="text-slate-400 font-medium">
                  Literary Fantasy
                </span>
              </li>
              <li>
                <span className="text-slate-400 font-medium">
                  Speculative Fiction
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Get in Touch</h3>
            <div className="space-y-4 text-lg">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-400" />
                <a
                  href="mailto:victoria@victoriaashworth.com"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  victoria@victoriaashworth.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-400" />
                <a
                  href="tel:+15551234567"
                  className="text-slate-400 hover:text-white transition-colors font-medium"
                >
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 font-medium">Boston, MA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Alexandra Sterling. All rights
            reserved.
          </p>
          <p className="mt-2 flex items-center justify-center gap-1">
            Design & Developed with <Heart className="h-4 w-4 text-red-500" />{" "}
            by{" "}
            <span className="text-purple-400 font-medium">Mehedi Pathan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
