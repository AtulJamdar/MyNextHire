import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Admin = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });
  const [users, setUsers] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setStats(data);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error("Users Error:", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
  }, []);

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name,
          email,
          address,
          owner_id: ownerId,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        alert("Store added successfully");
        setName("");
        setEmail("");
        setAddress("");
        setOwnerId("");
        fetchDashboard();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Add Store Error:", error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const sortedUsers = [...users].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }
    return b.name.localeCompare(a.name);
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Admin Dashboard</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded p-4">
          <p className="text-gray-600">Total Users</p>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded p-4">
          <p className="text-gray-600">Total Stores</p>
          <p className="text-2xl font-bold">{stats.totalStores}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded p-4">
          <p className="text-gray-600">Total Ratings</p>
          <p className="text-2xl font-bold">{stats.totalRatings}</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded p-4 mb-8">
        <h3 className="text-xl font-bold mb-4">Add Store</h3>
        <form onSubmit={handleAddStore} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Store Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded p-2"
            required
          />
          <input
            type="email"
            placeholder="Store Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded p-2"
            required
          />
          <input
            type="text"
            placeholder="Store Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="border border-gray-300 rounded p-2"
            required
          />
          <select
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            className="border border-gray-300 rounded p-2"
            required
          >
            <option value="">Select Owner</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.role})
              </option>
            ))}
          </select>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Add Store
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Users List</h3>
          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
          >
            Sort Name: {sortOrder === "asc" ? "A-Z" : "Z-A"}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Address</th>
                <th className="p-2">Role</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100">
                  <td className="p-2">{user.name}</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">{user.address}</td>
                  <td className="p-2">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
