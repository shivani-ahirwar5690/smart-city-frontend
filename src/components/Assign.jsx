import { useEffect, useState } from "react";
import axios from "axios";

const Assign = () => {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState({});

  const token = sessionStorage.getItem("token");

  // 📥 Fetch data
  useEffect(() => {
    fetchComplaints();
    fetchWorkers();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/complaints",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // ❗ only unassigned complaints
      const unassigned = res.data.filter(c => !c.assignedTo);
      setComplaints(unassigned);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchWorkers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/worker/workers",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setWorkers(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // 🛠 Assign worker
  const assignWorker = async (complaintId) => {
    const workerId = selectedWorker[complaintId];

    if (!workerId) {
      alert("Select worker first ❗");
      return;
    }

    try {
      await axios.put(
        "http://localhost:3000/api/complaints/assign",
        { complaintId, workerId },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Assigned Successfully ✅");

      fetchComplaints(); // refresh

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4 text-blue-700">
        Assign Complaints
      </h1>

      {complaints.length === 0 ? (
        <p className="text-gray-500">No pending complaints</p>
      ) : (

        <div className="grid gap-4">

          {complaints.map((c) => (
            <div
              key={c._id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >
              {/* LEFT */}
              <div>
                <h2 className="font-semibold text-lg">{c.title}</h2>
                <p className="text-sm text-gray-500">{c.category}</p>
                <p className="text-xs text-gray-400">{c.location}</p>
              </div>

              {/* RIGHT */}
              <div className="flex gap-2 items-center">

                <select
                  onChange={(e) =>
                    setSelectedWorker({
                      ...selectedWorker,
                      [c._id]: e.target.value
                    })
                  }
                  className="border p-2 rounded"
                >
                  <option>Select Worker</option>

                  {workers.map((w) => (
                    <option key={w._id} value={w._id}>
                      {w.name} ({w.workerDetails?.department})
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => assignWorker(c._id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Assign
                </button>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Assign;