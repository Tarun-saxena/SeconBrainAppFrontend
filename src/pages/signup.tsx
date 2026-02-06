import { Input } from "../components/input";
import { Button } from "../components/button";
import Background01 from "../assets/Background01.jpg"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "";

export default function Signup() {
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
      const res = await fetch(`${BACKEND_URL}/api/v1/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.message === " Signed up ") {
        // Success - navigate to home page
        navigate("/home");
      } else {
        // Error - show error message from backend
        setError(data.message || "An error occurred. Please try again.");
      }
    } catch (e) {
      // Network error or fetch failed
      setError("Network error. Please check your connection and try again.");
      console.error("Signup error:", e);
    } finally {
      setIsLoading(false);
    }
  }




  return (
    <div className="min-h-screen flex items-center justify-center px-4  bg-cover bg-center
" style={{ backgroundImage: `url(${Background01})` }}>
      <div className="w-full max-w-5xl rounded-3xl bg-white/80 border border-neutral-100 overflow-hidden">
        <div className="grid md:grid-cols-2">


          {/* Left Form */}
          <div className="px-8 py-10 md:px-10 md:py-14 flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">
                Second Brain
              </p>
              <h1 className="mt-3 text-2xl md:text-3xl font-semibold text-neutral-900">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-neutral-500">
                Start organizing your ideas, links, and content in one calm place.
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
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="pt-2 space-y-3">
                <Button
                  text={isLoading ? "Creating account..." : "Create account"}
                  type="submit"
                  fullWidth
                  size="md"
                  disabled={isLoading}
                />
                
                {/* Error message display */}
                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}
              </div>
            </form>


            <p className="mt-6 text-sm text-neutral-600">
              Already have an account?{" "}
              <a
                href="/signin"
                className="font-medium text-neutral-900 underline underline-offset-4 hover:text-black"
              >
                Sign in
              </a>
            </p>
          </div>

          {/* Right Image */}
          <div className="hidden md:block bg-neutral-950/95">
            <div className="h-full w-full flex items-center justify-center p-8">
              <div className="relative h-[420px] w-full max-w-md rounded-3xl bg-black from-neutral-800 via-neutral-900 to-black overflow-hidden">
               
                
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

