import { useEffect, useState } from "react";
import { Card, CardHeader, CardBody, Button, Input } from "@heroui/react";
import { useAuth } from "../stores/auth";

export default function Profile() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const updateUser = useAuth((s) => s.updateUser); // <-- must exist in the store

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");

  useEffect(() => {
    setName(user?.name || "");
  }, [user]);

  if (!user) return null;

  const onSave = () => {
    const next = name.trim();
    if (!next) return;
    updateUser({ name: next });  // <-- persists via store
    setIsEditing(false);
  };

  const onCancel = () => {
    setName(user.name);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="flex flex-col items-center gap-2">
          {!isEditing ? (
            <h2 className="text-xl font-bold">{user.name}</h2>
          ) : (
            <Input
              label="Name"
              value={name}
              onValueChange={setName}   // Hero UI controlled input
              autoFocus
            />
          )}
        </CardHeader>

        <CardBody className="space-y-4">
          {!isEditing ? (
            <div className="flex gap-3">
              <Button color="primary" fullWidth onPress={() => setIsEditing(true)}>
                Edit Profile
              </Button>
              <Button color="danger" fullWidth onPress={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Button variant="flat" fullWidth onPress={onCancel}>
                Cancel
              </Button>
              <Button color="primary" fullWidth onPress={onSave}>
                Save
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
