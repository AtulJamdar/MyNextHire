import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Stores = () => {

    const [stores, setStores] = useState([]);
    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.clear();
      navigate("/login");
    };

    const fetchStores = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/stores", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setStores(data.stores);
      }
    } catch (error) {
      console.error("Error fetching stores:", error);
    }
  };

    useEffect(() => {
    fetchStores();
  }, []);


  const handleRating = async (storeId, rating) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/stores/${storeId}/rate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ rating }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Rating submitted successfully");
        fetchStores(); 
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Rating Error:", error);
    }
  };


  return (
    <>
        <div className="max-w-5xl mx-auto p-6">
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-3xl font-bold">Stores</h2>
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Logout
    </button>
  </div>

  <div className="grid gap-6">
    {stores.map((store) => (
      <div
        key={store.id}
        className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition"
      >
        <h3 className="text-xl font-semibold text-gray-800">
          {store.name}
        </h3>

        <p className="text-gray-600 mt-2">
          {store.address}
        </p>

        <p className="mt-3 text-gray-700">
          <span className="font-semibold">
            Average Rating:
          </span>{" "}
          <span className="text-yellow-600">
            {Number(store.avg_rating).toFixed(1) || "No ratings yet"}
          </span>
        </p>

        <div className="mt-4">
          <p className="font-medium text-gray-700 mb-2">
            Rate this store:
          </p>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => handleRating(store.id, rating)}
                className="w-10 h-10 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 active:scale-95 transition"
              >
                {rating}
              </button>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
    </>
  )
}
