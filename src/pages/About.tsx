import React from "react";
import LegalLayout from "../components/LegalLayout";

export default function About() {
  return (
    <LegalLayout title="About ImageForge Pro Converter">
      <section className="space-y-8">
        <p className="text-lg">
          <strong>ImageForge Pro Converter</strong> is a high-performance, free online image conversion tool designed for speed, security, and quality. 
          Whether you are a web developer looking to optimize your site with <strong>WebP</strong> or <strong>AVIF</strong>, a designer needing to 
          <strong>convert JPG to PNG</strong>, or a photographer managing large batches of images, our platform provides a professional-grade 
          solution without the need for expensive software or complex installations.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Best Free Online Image Converter</h2>
        <p>
          In today's fast-paced digital world, image optimization is critical for SEO and user experience. Large, unoptimized images can slow down 
          your website, leading to lower search engine rankings and higher bounce rates. ImageForge Pro helps you tackle this by offering 
          <strong>batch image conversion</strong> to modern, high-compression formats. Our tool is built to handle multiple files simultaneously, 
          allowing you to convert up to 20 images at once, saving you valuable time.
        </p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Use ImageForge Pro?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6">
            <h3 className="text-xl font-semibold text-neon-blue mb-2">High-Quality Conversion</h3>
            <p className="text-sm">We use advanced processing algorithms (Sharp and Pillow-based logic) to ensure that your images maintain their original clarity and detail, even when converting to highly compressed formats like WebP or AVIF.</p>
          </div>
          <div className="glass p-6">
            <h3 className="text-xl font-semibold text-neon-purple mb-2">Privacy & Security</h3>
            <p className="text-sm">Unlike other online converters that store your files on their servers, ImageForge Pro processes everything in temporary memory. Your images are never saved to a disk, and they are deleted immediately after the conversion is complete.</p>
          </div>
          <div className="glass p-6">
            <h3 className="text-xl font-semibold text-neon-blue mb-2">No Registration Required</h3>
            <p className="text-sm">Start converting immediately. We don't require accounts, emails, or any personal information. It's a completely anonymous and free tool for everyone.</p>
          </div>
          <div className="glass p-6">
            <h3 className="text-xl font-semibold text-neon-purple mb-2">Fast & Responsive</h3>
            <p className="text-sm">Our backend is optimized for speed. Whether you're on a desktop or a mobile device, our responsive interface and powerful server-side processing deliver results in seconds.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Supported Image Formats</h2>
        <p>
          Our <strong>online image tool</strong> supports a wide range of input and output formats to meet all your needs:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Input Formats:</strong> JPG, JPEG, PNG, WEBP, GIF, BMP, TIFF, HEIC, AVIF.</li>
          <li><strong>Output Formats:</strong> JPG (for maximum compatibility), PNG (for lossless quality), WEBP (for web optimization), AVIF (for next-gen compression), and GIF (for simple animations).</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">SEO Optimized for Web Performance</h2>
        <p>
          Using modern formats like <strong>WebP</strong> and <strong>AVIF</strong> can reduce image file sizes by up to 80% compared to traditional JPGs, 
          without a noticeable loss in quality. This is essential for achieving high <strong>Core Web Vitals</strong> scores and ranking #1 on Google. 
          ImageForge Pro makes this transition easy, providing you with the tools to stay ahead of the competition.
        </p>

        <p className="mt-12 text-center text-gray-400">
          Have questions or need support? Reach out to us at <a href="mailto:importantnotesforyou24@gmail.com" className="text-neon-blue hover:underline">importantnotesforyou24@gmail.com</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
