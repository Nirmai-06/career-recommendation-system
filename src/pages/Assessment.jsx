import { useState } from "react";
import Navbar from "../components/Navbar";

function Assessment({ onFinish }) {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] = useState({
    scenario: "",
    interests: [],
    workSpeed: 50,
  });

  const toggleInterest = (interest) => {
    setAnswers((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else onFinish(answers);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-2xl w-full bg-white p-10 rounded-2xl shadow-sm border border-neutral-200">

          {/* Progress */}
          <div className="mb-8">
            <div className="h-1 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
            <p className="text-sm text-neutral-500 mt-2">
              Step {step} of 3
            </p>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                You’re given a complex problem.
                <br /> What feels natural?
              </h2>

              <div className="grid gap-3">
                {[
                  "Break it into logical steps and analyze",
                  "Sketch or visualize solutions",
                  "Discuss with others first",
                  "Experiment hands-on immediately",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() =>
                      setAnswers({ ...answers, scenario: option })
                    }
                    className={`text-left p-4 rounded-lg border transition ${
                      answers.scenario === option
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-neutral-300 hover:border-indigo-400"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                Select areas that genuinely interest you
              </h2>

              <div className="flex flex-wrap gap-3">
                {[
                  "Technology",
                  "Design",
                  "Business",
                  "Research",
                  "Psychology",
                  "Leadership",
                  "Data & Analytics",
                  "Creativity",
                ].map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full border transition ${
                      answers.interests.includes(interest)
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-neutral-300 text-neutral-700"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                What environment suits you more?
              </h2>

              <p className="text-sm text-neutral-500 mb-3">
                Deep focus ←→ Fast-paced & dynamic
              </p>

              <input
                type="range"
                min="0"
                max="100"
                value={answers.workSpeed}
                onChange={(e) =>
                  setAnswers({ ...answers, workSpeed: e.target.value })
                }
                className="w-full accent-indigo-600"
              />
            </>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10">
            <button
              onClick={prevStep}
              className="text-neutral-500 hover:text-neutral-900 transition"
            >
              Back
            </button>

            <button
              onClick={nextStep}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              {step === 3 ? "View Results" : "Next"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Assessment;