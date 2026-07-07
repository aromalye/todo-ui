import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../common/Button";
import { FieldLabel, Input } from "../common/Input";
import { useNavigate } from "react-router-dom";

export function LoginForm() {
  const { loginWithApiKey } = useAuth();
  const navigate = useNavigate();
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await loginWithApiKey(key.trim());
      navigate("/")
    } catch {
      setError("That API key wasn't recognized. Double check it, or register a new account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <FieldLabel htmlFor="api-key">API key</FieldLabel>
        <Input
          id="api-key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Paste the key you saved at registration"
          className="font-mono"
          autoFocus
        />
      </div>
      {error && <p className="text-sm text-signal-urgent">{error}</p>}
      <Button type="submit" variant="primary" disabled={isSubmitting || !key.trim()}>
        {isSubmitting ? "Connecting…" : "Connect"}
      </Button>
    </form>
  );
}
