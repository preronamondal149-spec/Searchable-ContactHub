import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import "../styles/AdminLogin.css";

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

function AdminLogin({ onLogin, onBack }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: loginError } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    const { data: admin, error: adminError } =
      await supabase
        .from("admins")
        .select("user_id")
        .maybeSingle();

    if (adminError || !admin) {
      await supabase.auth.signOut();
      setError("You do not have admin access.");
      setLoading(false);
      return;
    }

    setLoading(false);
    onLogin();
  }

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">

        <div className="login-icon">
          <ShieldCheck size={32} />
        </div>

        <h2>Admin Login</h2>

        <p className="login-subtitle">
          Sign in to manage your ContactHub directory.
        </p>

        <form onSubmit={handleLogin}>

          <label htmlFor="admin-email">Email Address</label>

          <div className="login-input">
            <Mail size={20} />

            <input
              id="admin-email"
              type="email"
              placeholder="Enter admin email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>

          <div className="login-input">
            <Lock size={20} />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <button
          type="button"
          className="login-back"
          onClick={onBack}
          disabled={loading}
        >
          <ArrowLeft size={18} />
          Back to Directory
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;