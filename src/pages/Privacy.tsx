import React from "react";
import LegalLayout from "../components/LegalLayout";

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p className="text-sm text-gray-500 italic">Last Updated: March 30, 2026</p>
      <p>
        At ImageForge Pro, we take your privacy seriously. This Privacy Policy explains how we handle your data when you use our image conversion services.
      </p>
      
      <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Data Collection</h2>
      <p>
        We do <strong>not</strong> collect or store any personal information from our users. We do not require account registration, and we do not use tracking cookies to identify you personally.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Image Processing</h2>
      <p>
        When you upload images for conversion:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Images are processed in temporary server memory.</li>
        <li>Converted images are returned to you as a download stream.</li>
        <li><strong>No images are saved to permanent storage.</strong></li>
        <li>All temporary data is cleared immediately after the conversion process is complete.</li>
      </ul>

      <h2 className="text-2| font-bold text-white mt-8 mb-4">3. Third-Party Services</h2>
      <p>
        Our application is hosted on secure cloud infrastructure. While we do not share your data with third parties, the hosting provider may collect standard server logs (such as IP addresses and browser types) for security and maintenance purposes.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Information</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us at: <br />
        <a href="mailto:importantnotesforyou24@gmail.com" className="text-neon-blue hover:underline">importantnotesforyou24@gmail.com</a>
      </p>
    </LegalLayout>
  );
}
