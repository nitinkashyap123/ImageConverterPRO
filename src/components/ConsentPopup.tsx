import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function ConsentPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem("imageforge_consent");
    if (!hasAccepted) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("imageforge_consent", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-[400px] z-50"
        >
          <div className="glass p-6 shadow-2xl shadow-neon-blue/20 border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple" />
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-neon-blue/10 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-neon-blue" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">Cookies & Privacy</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  We use cookies to enhance your experience. By continuing to use ImageForge Pro, you agree to our 
                  <Link to="/terms" className="text-neon-blue hover:underline mx-1">Terms of Service</Link> 
                  and 
                  <Link to="/privacy" className="text-neon-blue hover:underline mx-1">Privacy Policy</Link>.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleAccept}
                    className="flex-1 px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="px-4 py-2 bg-white/5 text-gray-400 text-sm font-medium rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
