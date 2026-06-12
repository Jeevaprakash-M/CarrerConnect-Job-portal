import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function EmployerVerification() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    gstNumber: "",
    companyWebsite: "",
    document: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      document: e.target.files[0],
    });
  };

  const handleSubmit = async () => {
    if (
      !formData.companyName ||
      !formData.companyEmail ||
      !formData.gstNumber
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/api/employers",
        {
          companyName: formData.companyName,
          companyEmail: formData.companyEmail,
          gstNumber: formData.gstNumber,
          companyWebsite: formData.companyWebsite,
          status: "Pending",
        }
      );

      alert("Verification Submitted Successfully");

      navigate("/employer");
    } catch (error) {
      console.error(error);
      alert("Failed to Submit Verification");
    }
  };

  return (
    <div className="min-h-screen bg-[#020817] flex justify-center items-center px-6 py-20">
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-3xl p-10 w-full max-w-3xl">

        <h1 className="text-4xl font-bold text-white text-center">
          Employer Verification
        </h1>

        <p className="text-gray-400 text-center mt-4">
          Upload company verification details
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="email"
            name="companyEmail"
            placeholder="Company Email"
            value={formData.companyEmail}
            onChange={handleChange}
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="gstNumber"
            placeholder="GST Number"
            value={formData.gstNumber}
            onChange={handleChange}
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

          <input
            type="text"
            name="companyWebsite"
            placeholder="Company Website"
            value={formData.companyWebsite}
            onChange={handleChange}
            className="bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-white outline-none"
          />

        </div>

        <div className="mt-8">

          <label className="text-gray-300 block mb-3">
            Upload Company Document
          </label>

          <input
            type="file"
            onChange={handleFileChange}
            className="w-full bg-[#020817] border border-[#1e293b] rounded-2xl px-5 py-4 text-gray-400"
          />

        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl text-white font-semibold mt-10"
        >
          Submit Verification
        </button>

      </div>
    </div>
  );
}

export default EmployerVerification;