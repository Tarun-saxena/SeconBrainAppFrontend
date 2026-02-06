import { Input } from "../components/input";
import { Button } from "../components/button";
import Background01 from "../assets/Background01.jpg"

export default function Signin() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4  bg-cover bg-center
" style={{ backgroundImage: `url(${Background01})` }}>
    <div className="w-full max-w-2xl rounded-3xl bg-white/80 border border-neutral-100 overflow-hidden">
        <div>
          <div className="px-8 py-10 md:px-10 md:py-14 flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">
                Second Brain
              </p>
              <h1 className="mt-3 text-2xl md:text-3xl font-semibold text-neutral-900">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-neutral-500">
                Sign in to continue where you left off.
              </p>
            </div>

            <form className="space-y-5">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
              />

              <div className="pt-2">
                <Button
                  text="Sign in"
                  type="submit"
                  fullWidth
                  size="md"
                />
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
      </div>
    </div>
  );
}

