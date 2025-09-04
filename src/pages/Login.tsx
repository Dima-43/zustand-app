import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../stores/auth";
import { Card, CardHeader, CardBody, Button, Input } from "@heroui/react";

export default function Login() {
  const navigate = useNavigate();
  const login = useAuth((s) => s.login);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const ok = login(name, password);
    if (ok) navigate("/profile", { replace: true });
    else setError("Invalid username or password.");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-xl font-bold">Sign In</CardHeader>
        <CardBody as="form" onSubmit={onSubmit} className="space-y-4">
          <Input label="Username" value={name} onValueChange={setName} autoFocus />
          <Input label="Password" type="password" value={password} onValueChange={setPassword} />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <Button color="primary" type="submit" fullWidth>
            Sign In
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
