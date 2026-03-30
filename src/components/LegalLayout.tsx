import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Layers } from "lucide-react";
import { Link } from "react-router-dom";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 md:py-24">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-neon-blue/10 blur-[120px] -z-10" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 blur-[120px] -z-10" />

      <header className="w-full max-w-4xl flex justify-between items-center mb-16">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center shadow-lg shadow-neon-blue/20 group-hover:scale-110 transition-transform">
            <Layers className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            ImageForge Pro
          </span>
        </Link>
        <Link to="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Converter
        </Link>
      </header>

      <main className="w-full max-w-4xl glass p-8 md:p-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            {title}
          </h1>
          <div className="prose prose-invert max-w-none text-gray-300 space-y-6 leading-relaxed">
            {children}
          </div>
        </motion.div>
      </main>

      <footer className="w-full max-w-4xl mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2026 ImageForge Pro. All rights reserved.</p>
      </footer>
    </div>
  );
}
