import React, { useState, useCallback, useRef } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, 
  X, 
  Loader2, 
  ChevronRight,
  Zap,
  ShieldCheck,
  Smartphone,
  Layers,
  MessageSquare
} from "lucide-react";
import { cn } from "./lib/utils";

// Import Pages
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import DMCA from "./pages/DMCA";
import Contact from "./pages/Contact";
import ConsentPopup from "./components/ConsentPopup";

type ConversionFormat = "webp" | "png" | "jpg" | "avif" | "gif";

interface FileWithPreview extends File {
  preview: string;
  id: string;
}

function Converter() {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [targetFormat, setTargetFormat] = useState<ConversionFormat>("webp");
  const [isConverting, setIsConverting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files) as File[];
    handleFiles(droppedFiles);
  }, [files]);

  const handleFiles = (newFiles: File[]) => {
    const validFiles = newFiles
      .filter(file => file.type.startsWith("image/"))
      .slice(0, 20 - files.length)
      .map(file => Object.assign(file, {
        preview: URL.createObjectURL(file),
        id: Math.random().toString(36).substring(7)
      }));
    
    setFiles(prev => [...prev, ...validFiles as FileWithPreview[]]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const filtered = prev.filter(f => f.id !== id);
      const removed = prev.find(f => f.id === id);
      if (removed) URL.revokeObjectURL(removed.preview);
      return filtered;
    });
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setIsConverting(true);

    const formData = new FormData();
    files.forEach(file => formData.append("images", file));
    formData.append("format", targetFormat);

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = files.length === 1 ? `converted.${targetFormat}` : "converted_images.zip";
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error("Conversion failed:", error);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 md:py-24">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-neon-blue/10 blur-[120px] -z-10 animate-pulse" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 blur-[120px] -z-10 animate-pulse" />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl flex justify-between items-center mb-16"
      >
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center shadow-lg shadow-neon-blue/20 group-hover:scale-110 transition-transform">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            ImageForge Pro
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all">
            Get Started
          </button>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <main className="w-full max-w-5xl flex flex-col items-center text-center mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Convert Images with <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue bg-[length:200%_auto] animate-gradient">
              Precision & Speed
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            The ultimate batch image converter. Support for JPG, PNG, WEBP, AVIF, and more. 
            Fast, secure, and completely free.
          </p>
        </motion.div>

        {/* Converter Area */}
        <div className="w-full glass p-6 md:p-12 relative overflow-hidden">
          {/* Dropzone */}
          <motion.div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "relative group cursor-pointer border-2 border-dashed rounded-2xl p-12 transition-all duration-300",
              isDragging ? "border-neon-blue bg-neon-blue/5" : "border-white/10 hover:border-white/20 hover:bg-white/5",
              files.length > 0 ? "py-8" : "py-24"
            )}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              multiple 
              accept="image/*"
              onChange={(e) => handleFiles(Array.from(e.target.files || []))}
            />
            
            <div className="flex flex-col items-center gap-4">
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500",
                isDragging ? "bg-neon-blue text-black scale-110" : "bg-white/5 text-gray-400 group-hover:scale-110 group-hover:text-white"
              )}>
                <Upload className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xl font-semibold mb-1">
                  {isDragging ? "Drop them here!" : "Drag & drop images"}
                </p>
                <p className="text-gray-500">or click to browse from your device</p>
              </div>
              <p className="text-xs text-gray-600 mt-2">Supports JPG, PNG, WEBP, AVIF, GIF (Max 20 files, 5MB each)</p>
            </div>
          </motion.div>

          {/* Preview Grid */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Selected Images ({files.length}/20)</h3>
                  <button 
                    onClick={() => setFiles([])}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                  {files.map((file) => (
                    <motion.div
                      key={file.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="relative aspect-square rounded-xl overflow-hidden group border border-white/10"
                    >
                      <img 
                        src={file.preview} 
                        alt="preview" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                          className="p-2 bg-red-500/80 rounded-full hover:bg-red-500 transition-colors"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Controls */}
                <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-400">Convert to:</span>
                    <div className="flex gap-2">
                      {(["webp", "png", "jpg", "avif", "gif"] as ConversionFormat[]).map((format) => (
                        <button
                          key={format}
                          onClick={() => setTargetFormat(format)}
                          className={cn(
                            "px-4 py-2 rounded-lg text-sm font-bold uppercase transition-all",
                            targetFormat === format 
                              ? "bg-white text-black shadow-lg shadow-white/10" 
                              : "bg-white/5 text-gray-400 hover:bg-white/10"
                          )}
                        >
                          {format}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleConvert}
                    disabled={isConverting}
                    className={cn(
                      "w-full md:w-auto px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all",
                      isConverting 
                        ? "bg-gray-800 cursor-not-allowed" 
                        : "bg-gradient-to-r from-neon-blue to-neon-purple hover:scale-105 active:scale-95 shadow-xl shadow-neon-blue/20"
                    )}
                  >
                    {isConverting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5" />
                        Convert Now
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-neon-blue" />}
          title="Lightning Fast"
          description="Optimized algorithms ensure your images are converted in milliseconds."
        />
        <FeatureCard 
          icon={<ShieldCheck className="w-6 h-6 text-neon-purple" />}
          title="Secure & Private"
          description="Your files are processed in memory and never stored on our servers."
        />
        <FeatureCard 
          icon={<Smartphone className="w-6 h-6 text-neon-blue" />}
          title="Mobile Ready"
          description="Fully responsive design works perfectly on your phone or tablet."
        />
      </section>

      {/* FAQ Section */}
      <section id="faq" className="w-full max-w-3xl mb-32">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <FAQItem 
            question="What image formats are supported?"
            answer="We support all major formats including JPG, PNG, WEBP, GIF, BMP, TIFF, and AVIF."
          />
          <FAQItem 
            question="Is this image converter free?"
            answer="Yes, ImageForge Pro is 100% free with no hidden charges or subscriptions."
          />
          <FAQItem 
            question="Can I convert multiple images at once?"
            answer="Absolutely! You can upload and convert up to 20 images in a single batch."
          />
          <FAQItem 
            question="What is the maximum file size?"
            answer="Each individual image can be up to 5MB in size."
          />
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="w-full max-w-5xl mb-32 text-center">
        <h2 className="text-3xl font-bold mb-8">The Ultimate Free Online Image Converter</h2>
        <div className="prose prose-invert max-w-4xl mx-auto text-gray-400 leading-relaxed">
          <p>
            ImageForge Pro is a professional-grade <strong>online image tool</strong> designed for high-speed <strong>batch image conversion</strong>. 
            Whether you need to <strong>convert JPG to PNG</strong>, optimize your website with <strong>WebP</strong>, or use next-gen 
            <strong>AVIF compression</strong>, our tool provides a secure and efficient solution. We prioritize your privacy by processing all 
            images in-memory, ensuring your data never touches our disks.
          </p>
          <p className="mt-4">
            Our <strong>free image converter</strong> supports a wide range of formats including <strong>JPEG, PNG, WEBP, AVIF, and GIF</strong>. 
            Perfect for photographers, web developers, and designers who need <strong>high-quality image conversion</strong> without the 
            hassle of software installation. Experience the fastest <strong>online image converter</strong> today.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-5xl pt-12 border-t border-white/10 flex flex-col items-center gap-12 pb-12">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-sm font-medium text-gray-400">
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/dmca" className="hover:text-white transition-colors">DMCA</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
        </div>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5" />
            <span className="font-bold text-white">ImageForge Pro</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 ImageForge Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Converter />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/dmca" element={<DMCA />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <ConsentPopup />
    </BrowserRouter>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass p-8 flex flex-col gap-4"
    >
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-semibold">{question}</span>
        <ChevronRight className={cn("w-5 h-5 transition-transform", isOpen && "rotate-90")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="p-6 pt-0 text-gray-400 border-t border-white/5">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
