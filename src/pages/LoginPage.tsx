import { Link } from "react-router-dom";
import { LoginForm } from "../components/auth/LoginForm";

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="console-panel w-full max-w-sm p-6">
        <p className="font-display text-lg font-semibold mb-1">Console</p>
        <p className="text-sm text-muted mb-6">Connect with your API key to reach the board.</p>
        <LoginForm />
        <p className="text-xs text-muted mt-5">
          New here?{" "}
          <Link to="/register" className="text-amber hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
