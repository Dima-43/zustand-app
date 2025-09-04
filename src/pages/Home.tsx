import { Card, CardBody, Button } from "@heroui/react";
import { Link } from "react-router-dom";
import { useAuth } from "../stores/auth";

export default function Home() {
  const user = useAuth((s) => s.user);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card>
        <CardBody className="space-y-3">
          <h1 className="text-2xl font-bold">Welcome{user ? `, ${user.name}` : ""}</h1>
          {!user ? (
            <Button as={Link} to="/login" color="primary">Go to Login</Button>
          ) : (
            <Button as={Link} to="/profile" color="primary">Go to Profile</Button>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
