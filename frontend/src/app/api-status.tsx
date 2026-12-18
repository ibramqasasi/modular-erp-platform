"use client";

import { useEffect, useState } from "react";
import { getApiHealth } from "@/lib/api";

type ApiHealth = {
  success: boolean;
  message: string;
  data: {
    status: string;
  };
};

export default function ApiStatus() {
  const [health, setHealth] = useState<ApiHealth | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getApiHealth()
      .then(setHealth)
      .catch(() => setError("Tidak dapat terhubung ke Laravel API."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Memeriksa koneksi backend...</p>;

  if (error) return <p>Backend: {error}</p>;

  return (
    <div>
      <p>Backend: {health?.data.status}</p>
      <p>{health?.message}</p>
    </div>
  );
}