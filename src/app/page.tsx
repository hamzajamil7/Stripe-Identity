"use client";
import { useState } from "react";

export default function VerifyIdentityButton({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false);

  const startVerification = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/identity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url; // redirect to Stripe ID upload page
      } else {
        alert("Could not create session");
      }
    } catch (err) {
      console.error(err);
      alert("Error starting verification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={startVerification}
      disabled={loading}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      {loading ? "Redirecting..." : "Verify Your ID"}
    </button>
  );
}






