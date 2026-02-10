import { Input } from "../components/input";
import { Button } from "../components/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VITE_API_URL = import.meta.env.VITE_API_URL;

export default function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await fetch(`${VITE_API_URL}/api/v1/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.message === "user signin") {
        localStorage.setItem("token", data.token);
        navigate("/home");
      } else {
        setError(data.message || "An error occurred. Please try again.");
      }
    } catch (e) {
      setError("Network error. Please check your connection and try again.");
      console.error("Signin error:", e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-neutral-200 rounded-2xl bg-white px-6 py-8 shadow-sm">
        <div className="mb-6">
          <p className="text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">
            Second Brain
          </p>
          <h1 className="mt-3 text-2xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Sign in to see your saved content.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            label="Username"
            type="text"
            placeholder="Enter username (3-8 characters)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
            maxLength={8}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="pt-2 space-y-3">
            <Button
              text={isLoading ? "Signing in..." : "Sign in"}
              type="submit"
              fullWidth
              size="md"
              disabled={isLoading}
            />

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
          </div>
        </form>

        <p className="mt-6 text-sm text-neutral-600">
          Don&apos;t have an account?{" "}
          <a
            href="/signup"
            className="font-medium text-neutral-900 underline underline-offset-4 hover:text-black"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
