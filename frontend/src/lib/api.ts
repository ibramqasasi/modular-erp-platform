const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "";

export async function getApiHealth() {
  const response = await fetch(
    `${API_BASE_URL}/api/health`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to connect to Laravel API");
  }

  return response.json();
}