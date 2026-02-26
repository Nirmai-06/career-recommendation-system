import { useState } from "react";
import Navbar from "../components/Navbar";

function ProfileSetup({ onNext }) {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    education: "",
    field: "",
  });

  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setProfile({ ...profile, [key]: value });
    setError("");
  };

  const handleContinue = () => {
    if (!profile.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!profile.email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profile.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!profile.age) {
      setError("Please enter your age.");
      return;
    }
    if (profile.age < 10 || profile.age > 100) {
      setError("Please enter a valid age.");
      return;
    }
    if (!profile.education) {
      setError("Please select your education level.");
      return;
    }
    if (!profile.field.trim()) {
      setError("Please enter your field of study or interest.");
      return;
    }
    onNext(profile);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl w-full bg-white p-10 rounded-2xl shadow-sm border border-neutral-200">

          <h2 className="text-3xl font-semibold text-neutral-900 mb-2">
            Tell us about you
          </h2>

          <p className="text-neutral-500 mb-8">
            This helps Pathwise personalize your career recommendations.
          </p>

          {/* Full Name */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter your email address"
            />
          </div>

          {/* Age */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Age <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.age}
              onChange={(e) => handleChange("age", e.target.value)}
              placeholder="Enter your age"
              min="10"
              max="100"
            />
          </div>

          {/* Education */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Education Level <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.education}
              onChange={(e) => handleChange("education", e.target.value)}
            >
              <option value="">Select</option>
              <option>High School</option>
              <option>Bachelor's Degree</option>
              <option>Master's Degree</option>
              <option>Other</option>
            </select>
          </div>

          {/* Field */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Field of Study / Interest <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.field}
              onChange={(e) => handleChange("field", e.target.value)}
              placeholder="e.g. Computer Science, Arts, Business"
            />
          </div>

          {/* Error message */}
          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <button
            onClick={handleContinue}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Continue to Assessment →
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProfileSetup;