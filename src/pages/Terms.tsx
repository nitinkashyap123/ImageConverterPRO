import React from "react";
import LegalLayout from "../components/LegalLayout";

export default function Terms() {
  return (
    <LegalLayout title="Terms of Service">
      <p className="text-sm text-gray-500 italic">Last Updated: March 30, 2026</p>
      <p>
        By accessing and using ImageForge Pro, you agree to comply with and be bound by the following terms and conditions.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Use of Service</h2>
      <p>
        ImageForge Pro provides image conversion services for personal and professional use. You agree not to use the service for any illegal purposes or to upload malicious content.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Limitations of Liability</h2>
      <p>
        The service is provided "as is" without any warranties. ImageForge Pro is not responsible for any data loss, quality issues, or damages resulting from the use of our tools.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Prohibited Actions</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Attempting to bypass service limits (e.g., file size or batch count).</li>
        <li>Using automated scripts to scrape or overwhelm the service.</li>
        <li>Uploading content that violates copyright or local laws.</li>
      </ul>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Changes to Terms</h2>
      <p>
        We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of the updated terms.
      </p>

      <p className="mt-8">
        Questions? Contact us at <a href="mailto:importantnotesforyou24@gmail.com" className="text-neon-blue hover:underline">importantnotesforyou24@gmail.com</a>.
      </p>
    </LegalLayout>
  );
}
