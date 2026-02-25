import { useState } from "react";
import Navbar from "../components/Navbar";

function ProfileSetup({ onNext }) {
  const [profile, setProfile] = useState({
    name: "",
    education: "",
    field: "",
    workStyle: "",
    priority: "",
  });

  const handleChange = (key, value) => {
    setProfile({ ...profile, [key]: value });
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

          {/* Name */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          {/* Education */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Education Level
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
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Field of Study / Interest
            </label>
            <input
              type="text"
              className="w-full border border-neutral-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={profile.field}
              onChange={(e) => handleChange("field", e.target.value)}
            />
          </div>

          {/* Work Preference */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-neutral-700 mb-3">
              Preferred Work Style
            </label>

            <div className="flex gap-4">
              {["Remote", "Hybrid", "Office"].map((style) => (
                <button
                  key={style}
                  onClick={() => handleChange("workStyle", style)}
                  className={`px-4 py-2 rounded-full border ${
                    profile.workStyle === style
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-neutral-300 text-neutral-700"
                  } transition`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-neutral-700 mb-3">
              What matters most to you?
            </label>

            <div className="flex flex-wrap gap-3">
              {["High Salary", "Creativity", "Stability", "Leadership", "Impact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => handleChange("priority", item)}
                    className={`px-4 py-2 rounded-full border ${
                      profile.priority === item
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-neutral-300 text-neutral-700"
                    } transition`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            onClick={() => onNext(profile)}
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