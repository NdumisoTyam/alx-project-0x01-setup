import React from "react";
import { UserProps } from "@/interfaces";

interface UserCardProps {
  user: UserProps;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold">{user.name}</h2>
      <p className="text-sm text-gray-600">@{user.username}</p>
      <p className="text-sm">{user.email}</p>
      <p className="text-sm text-gray-600">
        {user.address.street}, {user.address.suite}
      </p>
      <p className="text-sm text-gray-600">
        {user.address.city} – {user.address.zipcode}
      </p>
      <div className="mt-2 space-y-1">
        <p className="text-sm">📞 {user.phone}</p>
        <p className="text-sm">
          🌐{" "}
          <a
            href={`https://${user.website}`}
            className="text-blue-600 hover:underline"
          >
            {user.website}
          </a>
        </p>
      </div>
      <p className="mt-2 text-sm italic text-gray-500">
        {user.company.name}
      </p>
    </div>
  );
};

export default UserCard;
