import { Link } from "react-router-dom";
import { useAuth } from "../stores/auth";
import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";

export default function Navbar() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-blue-600">Home</Link>

        {user && (
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar src={user.avatarUrl} isBordered className="cursor-pointer" />
            </DropdownTrigger>
            <DropdownMenu aria-label="User Menu">
              <DropdownItem key="profile">
                <Link to="/profile">Profile</Link>
              </DropdownItem>
              <DropdownItem key="logout" color="danger" onPress={logout}>
                Logout
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>
    </header>
  );
}
