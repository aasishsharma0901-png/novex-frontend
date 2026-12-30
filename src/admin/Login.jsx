import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { ApiError } from "../lib/api";
import { useAuth } from "./auth-context";
import { btnPrimary, inputClass } from "./constants";
import { Spinner } from "./ui";

export default function Login() {
  const { isAuthenticated, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname ?? "/admin";

  if (isAuthenticated) return <Navigate to={from} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await signIn(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-svh place-items-center bg-ink px-6 py-16 text-paper">
      <div className="w-full max-w-md">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          NOVEX<span className="text-lime">.</span>
        </Link>

        <h1 className="mt-10 font-display text-4xl font-bold uppercase leading-none">
          Admin <span className="text-lime">sign in</span>
        </h1>
        <p className="mt-3 text-mute">Authorised staff only.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
          <div>
            <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-widest text-mute">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-xs uppercase tracking-widest text-mute">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-mute hover:text-lime"
              >
                {show ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-sm text-[#ff9b9b]">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy} className={`${btnPrimary} w-full`}>
            {busy && <Spinner />}
            {busy ? "Signing in" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}