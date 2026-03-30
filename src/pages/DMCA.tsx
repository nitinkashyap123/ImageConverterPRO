import React from "react";
import LegalLayout from "../components/LegalLayout";

export default function DMCA() {
  return (
    <LegalLayout title="DMCA Policy">
      <p>
        ImageForge Pro respects the intellectual property rights of others. In accordance with the Digital Millennium Copyright Act (DMCA), 
        we will respond promptly to claims of copyright infringement.
      </p>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">Reporting Infringement</h2>
      <p>
        If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement and is accessible via our service, 
        please notify our copyright agent with the following information:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>A physical or electronic signature of the copyright owner or authorized person.</li>
        <li>Identification of the copyrighted work claimed to have been infringed.</li>
        <li>Identification of the material that is claimed to be infringing.</li>
        <li>Contact information, including your address, telephone number, and email.</li>
        <li>A statement that you have a good faith belief that use of the material is not authorized.</li>
        <li>A statement that the information in the notification is accurate, under penalty of perjury.</li>
      </ul>

      <h2 className="text-2xl font-bold text-white mt-8 mb-4">Contact for DMCA Notices</h2>
      <p>
        Please send all DMCA notices to: <br />
        <a href="mailto:importantnotesforyou24@gmail.com" className="text-neon-blue hover:underline">importantnotesforyou24@gmail.com</a>
      </p>

      <p className="mt-8 text-sm text-gray-500">
        Note: ImageForge Pro does not host user content permanently. We process images temporarily and return them to the user. 
        As such, we typically do not have infringing material stored on our servers to remove.
      </p>
    </LegalLayout>
  );
}
