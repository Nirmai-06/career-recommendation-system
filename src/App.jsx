import { useState } from "react";
import GetStarted from "./pages/GetStarted";
import ProfileSetup from "./pages/ProfileSetup";
import Assessment from "./pages/Assessment";

function App() {
  const [page, setPage] = useState("getStarted");
  const [userProfile, setUserProfile] = useState(null);
  const [assessmentData, setAssessmentData] = useState(null);

  return (
    <>
      {page === "getStarted" && (
        <GetStarted onStart={() => setPage("profile")} />
      )}

      {page === "profile" && (
        <ProfileSetup
          onNext={(profileData) => {
            setUserProfile(profileData);
            setPage("assessment");
          }}
        />
      )}

      {page === "assessment" && (
        <Assessment
          onFinish={(data) => {
            setAssessmentData(data);
            setPage("results");
          }}
        />
      )}

      {page === "results" && (
        <div className="h-screen flex items-center justify-center text-2xl">
          Results Page (Next 🚀)
        </div>
      )}
    </>
  );
}

export default App;