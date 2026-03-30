import React from "react";
import LegalLayout from "../components/LegalLayout";
import { Mail, MessageSquare, Clock } from "lucide-react";

export default function Contact() {
  return (
    <LegalLayout title="Contact Us">
      <p className="mb-12">
        Have questions, feedback, or need assistance? We're here to help. Reach out to the ImageForge Pro team through any of the channels below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 flex flex-col gap-4">
          <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center border border-neon-blue/20">
            <Mail className="w-6 h-6 text-neon-blue" />
          </div>
          <h3 className="text-xl font-bold">Email Support</h3>
          <p className="text-gray-400">For general inquiries and technical support:</p>
          <a href="mailto:importantnotesforyou24@gmail.com" className="text-neon-blue font-semibold hover:underline">
            importantnotesforyou24@gmail.com
          </a>
        </div>

        <div className="glass p-8 flex flex-col gap-4">
          <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center border border-neon-purple/20">
            <Clock className="w-6 h-6 text-neon-purple" />
          </div>
          <h3 className="text-xl font-bold">Response Time</h3>
          <p className="text-gray-400">We typically respond to all inquiries within 24-48 business hours.</p>
        </div>
      </div>

      <div className="mt-12 glass p-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-neon-blue" />
          Feedback
        </h3>
        <p className="text-gray-400">
          Your feedback helps us improve ImageForge Pro. If you have a feature request or found a bug, please let us know! 
          We are constantly working to make this the best image conversion tool on the web.
        </p>
      </div>
    </LegalLayout>
  );
}
