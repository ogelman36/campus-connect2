"use client";

import { useState } from "react";
import { testEmailJSConnection } from "@/lib/emailService";

export default function TestEmailPage() {
  const [isTesting, setIsTesting] = useState(false);
  const [result, setResult] = useState<string>("");

  const handleTest = async () => {
    setIsTesting(true);
    setResult("Testing...");

    try {
      const success = await testEmailJSConnection();
      setResult(
        success
          ? "✅ Test successful! Check console for details."
          : "❌ Test failed! Check console for error details."
      );
    } catch (error) {
      setResult(`❌ Test error: ${error.message}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">EmailJS Test</h1>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            Configuration
          </h2>
          <div className="space-y-2 text-gray-300">
            <div>
              Service ID:{" "}
              <code className="bg-gray-700 px-2 py-1 rounded">
                service_eaeozhn
              </code>
            </div>
            <div>
              Template ID:{" "}
              <code className="bg-gray-700 px-2 py-1 rounded">
                template_6u1kks8
              </code>
            </div>
            <div>
              Public Key:{" "}
              <code className="bg-gray-700 px-2 py-1 rounded">
                R1Qm4kL4zdkjEOUDl
              </code>
            </div>
          </div>
        </div>

        <button
          onClick={handleTest}
          disabled={isTesting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg mb-4"
        >
          {isTesting ? "Testing..." : "Test EmailJS Connection"}
        </button>

        {result && (
          <div
            className={`p-4 rounded-lg ${
              result.includes("✅")
                ? "bg-green-900 text-green-100"
                : "bg-red-900 text-red-100"
            }`}
          >
            {result}
          </div>
        )}

        <div className="mt-6 text-gray-400 text-sm">
          <p>Check the browser console for detailed logs.</p>
          <p>
            If the test fails, the error details will help us identify the
            issue.
          </p>
        </div>
      </div>
    </div>
  );
}
