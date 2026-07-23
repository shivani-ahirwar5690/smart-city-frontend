import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const ReportComplaints = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "garbage",
    priority: "medium",
    location: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ SAME API LOGIC (no change)
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const data = new FormData();
  //   Object.keys(formData).forEach((key) => {
  //     data.append(key, formData[key]);
  //   });

  //   try {
  //     const token = localStorage.getItem("token");

  //     await axios.post("http://localhost:3000/api/complaints", data, {
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     alert("Complaint submitted!");
  //     navigate("/user");
  //   } catch (err) {
  //     console.error(err.response?.data || err.message);
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();

  data.append("title", formData.title);
  data.append("description", formData.description);
  data.append("category", formData.category);
  data.append("priority", formData.priority);
  data.append("location", formData.location);

  if (formData.image) {
    data.append("image", formData.image);
  }

  try {

    const token = sessionStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:3000/api/complaints",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(res.data);

    alert("Complaint submitted!");
    navigate("/user");

  } catch (err) {

    console.log(err.response?.data || err.message);

  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-2xl">
        
        <h2 className="text-xl font-semibold mb-1">
          Submit a New Complaint
        </h2>
        <p className="text-gray-500 mb-4 text-sm">
          Fill in the details to report an issue
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter issue title"
                className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2"
              >
                <option value="garbage">Garbage</option>
                <option value="electricity">Electricity</option>
                <option value="water-leakage">Water Leakage</option>
                <option value="broken-road">Broken Road</option>
                <option value="drainage">Drainage</option>
                <option value="broken-street-light">Street Light</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue in detail..."
              className="w-full mt-1 border rounded-lg p-2 h-24"
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Priority *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full mt-1 border rounded-lg p-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
                className="w-full mt-1 border rounded-lg p-2"
              />
            </div>
          </div>

          {/* Upload */}
          <div>
            <label className="text-sm font-medium">Upload Image</label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 mt-1 cursor-pointer hover:bg-gray-50">
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
              
              />
              <p className="text-gray-500 text-sm">
                Drag & drop an image here
              </p>
              <span className="text-blue-600 text-sm mt-1">
                Browse File (JPG, PNG up to 5MB)
              </span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex justify-between pt-2">
            <button
              type="reset"
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              onClick={() =>
                setFormData({
                  title: "",
                  description: "",
                  category: "garbage",
                  priority: "medium",
                  location: "",
                  image: null,
                })
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Submit Complaint
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ReportComplaints;