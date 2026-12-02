import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Owner = () => {
  const [avgRating, setAvgRating] = useState(0);
  const [ratings, setRatings] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/owner/dashboard", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setAvgRating(data.avgRating);
        setRatings(data.ratings);
      }
    } catch (error) {
      console.error("Owner Dashboard Error:", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const sortedRatings = [...ratings].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }
    return b.name.localeCompare(a.name);
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Store Owner Dashboard</h2>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/update-password")}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Update Password
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded p-4 mb-8">
        <p className="text-gray-600">Average Store Rating</p>
        <p className="text-2xl font-bold">
          {Number(avgRating) > 0 ? Number(avgRating).toFixed(1) : "No ratings yet"}
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Users Who Rated</h3>
          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
          >
            Sort Name: {sortOrder === "asc" ? "A-Z" : "Z-A"}
          </button>
        </div>

        {sortedRatings.length === 0 ? (
          <p className="text-gray-600">No ratings submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Store</th>
                  <th className="p-2">Rating</th>
                </tr>
              </thead>
              <tbody>
                {sortedRatings.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="p-2">{item.name}</td>
                    <td className="p-2">{item.email}</td>
                    <td className="p-2">{item.store_name}</td>
                    <td className="p-2">{item.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
