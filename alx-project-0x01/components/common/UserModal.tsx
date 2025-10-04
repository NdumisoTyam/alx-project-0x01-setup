import React, { useState } from "react";
import { UserData, UserModalProps } from "@/interfaces";

const UserModal: React.FC<UserModalProps> = ({ onClose, onSubmit }) => {
  const [user, setUser] = useState<UserData>({
    name: "",
    username: "",
    email: "",
    address: {
      street: "",
      suite: "",
      city: "",
      zipcode: "",
      geo: {
        lat: "",
        lng: ""
      }
    },
    phone: "",
    website: "",
    company: {
      name: "",
      catchPhrase: "",
      bs: ""
    }
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const field = name.split(".")[1]!;
      setUser(prev => ({
        ...prev,
        address: { ...prev.address, [field]: value }
      }));
    } else if (name.startsWith("geo.")) {
      const field = name.split(".")[1]!;
      setUser(prev => ({
        ...prev,
        address: {
          ...prev.address,
          geo: { ...prev.address.geo, [field]: value }
        }
      }));
    } else if (name.startsWith("company.")) {
      const field = name.split(".")[1]!;
      setUser(prev => ({
        ...prev,
        company: { ...prev.company, [field]: value }
      }));
    } else {
      setUser(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 overflow-auto">
        <h2 className="text-2xl font-bold mb-4">Add New User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Top-level fields */}
          <div>
            <label htmlFor="name" className="block font-medium mb-1">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="username" className="block font-medium mb-1">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={user.username}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium mb-1">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Address fields */}
          <fieldset className="border rounded p-3">
            <legend className="font-medium">Address</legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1">Street</label>
                <input
                  type="text"
                  name="address.street"
                  value={user.address.street}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">Suite</label>
                <input
                  type="text"
                  name="address.suite"
                  value={user.address.suite}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">City</label>
                <input
                  type="text"
                  name="address.city"
                  value={user.address.city}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">Zipcode</label>
                <input
                  type="text"
                  name="address.zipcode"
                  value={user.address.zipcode}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
            </div>

            <legend className="font-medium mt-3">Geo</legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1">Latitude</label>
                <input
                  type="text"
                  name="geo.lat"
                  value={user.address.geo.lat}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">Longitude</label>
                <input
                  type="text"
                  name="geo.lng"
                  value={user.address.geo.lng}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
            </div>
          </fieldset>

          {/* Company fields */}
          <fieldset className="border rounded p-3">
            <legend className="font-medium">Company</legend>
            <div className="space-y-2">
              <div>
                <label className="block mb-1">Name</label>
                <input
                  type="text"
                  name="company.name"
                  value={user.company.name}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">Catch Phrase</label>
                <input
                  type="text"
                  name="company.catchPhrase"
                  value={user.company.catchPhrase}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div>
                <label className="block mb-1">BS</label>
                <input
                  type="text"
                  name="company.bs"
                  value={user.company.bs}
                  onChange={handleChange}
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
            </div>
          </fieldset>

          {/* Bottom: phone, website */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block font-medium mb-1">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="website" className="block font-medium mb-1">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                value={user.website}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;