import { Link } from "react-router-dom";
import { RegisterForm } from "../components/auth/RegisterForm";

export function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="console-panel w-full max-w-sm p-6">
        <p className="font-display text-lg font-semibold mb-1">Console</p>
        <p className="text-sm text-muted mb-6">Create an account to start logging tasks.</p>
        <RegisterForm />
        <p className="text-xs text-muted mt-5">
          Already have a key?{" "}
          <Link to="/login" className="text-amber hover:underline">
            Connect
          </Link>
        </p>
      </div>
    </div>
  );
}
