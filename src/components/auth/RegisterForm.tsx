import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import { ApiError } from "../../api/client";
import { Button } from "../common/Button";
import { FieldLabel, Input } from "../common/Input";

export function RegisterForm() {
  const { register } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [issuedKey, setIssuedKey] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const key = await register({ username, email, password });
      setIssuedKey(key);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (issuedKey) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-signal-done">Account created. You're signed in.</p>
        <div className="console-panel px-4 py-3">
          <p className="text-xs text-muted mb-1.5">
            Your API key — save it now. It won't be shown again.
          </p>
          <code className="block break-all font-mono text-sm text-amber">{issuedKey}</code>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          minLength={3}
          maxLength={50}
          pattern="[a-zA-Z0-9_]+"
          title="Letters, numbers, and underscores only"
          required
          autoFocus
        />
      </div>
      <div>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          maxLength={128}
          required
        />
      </div>
      {error && <p className="text-sm text-signal-urgent">{error}</p>}
      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
