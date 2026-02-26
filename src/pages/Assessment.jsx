import { useState } from "react";
import Navbar from "../components/Navbar";

const TOTAL_STEPS = 9;

function Assessment({ onFinish }) {
  const [step, setStep] = useState(1);

  const [answers, setAnswers] = useState({
    scenario: "",
    interests: [],
    workSpeed: 50,
    environment: "",
    groupRole: "",
    problemType: "",
    idealJob: "",
    experimentScore: 5,
    independenceScore: 5,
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
    if (step < TOTAL_STEPS) setStep(step + 1);
    else onFinish(answers);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const optionClass = (selected) =>
    `text-left p-4 rounded-lg border transition ${
      selected
        ? "bg-indigo-600 text-white border-indigo-600"
        : "border-neutral-300 hover:border-indigo-400"
    }`;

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
                style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              />
            </div>
            <p className="text-sm text-neutral-500 mt-2">
              Step {step} of {TOTAL_STEPS}
            </p>
          </div>

          {/* STEP 1 — Scenario */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                You're given a complex problem.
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
                    onClick={() => setAnswers({ ...answers, scenario: option })}
                    className={optionClass(answers.scenario === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 2 — Interests */}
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

          {/* STEP 3 — Work speed slider */}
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

          {/* STEP 4 — Environment */}
          {step === 4 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                Which environment suits you best?
              </h2>
              <div className="grid gap-3">
                {[
                  "Laboratory or tech workspace",
                  "Studio or creative space",
                  "Hospital, NGO, or community center",
                  "Corporate office or startup",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => setAnswers({ ...answers, environment: option })}
                    className={optionClass(answers.environment === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 5 — Group role */}
          {step === 5 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                In a group project, you usually…
              </h2>
              <div className="grid gap-3">
                {[
                  "Analyze data and find solutions",
                  "Come up with creative ideas",
                  "Support and motivate teammates",
                  "Take charge and assign tasks",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => setAnswers({ ...answers, groupRole: option })}
                    className={optionClass(answers.groupRole === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 6 — Problem type */}
          {step === 6 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                What kind of problems do you enjoy solving most?
              </h2>
              <div className="grid gap-3">
                {[
                  "Technical / logical problems",
                  "People & communication challenges",
                  "Creative & design challenges",
                  "Strategic & big-picture problems",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => setAnswers({ ...answers, problemType: option })}
                    className={optionClass(answers.problemType === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 7 — Ideal job */}
          {step === 7 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                Your ideal job would involve…
              </h2>
              <div className="grid gap-3">
                {[
                  "Building or developing technology",
                  "Designing or creating content",
                  "Supporting or guiding others",
                  "Managing teams or running a business",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => setAnswers({ ...answers, idealJob: option })}
                    className={optionClass(answers.idealJob === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* STEP 8 — Experimentation slider */}
          {step === 8 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                "I enjoy experimenting and trying new approaches even if they might fail."
              </h2>
              <p className="text-sm text-neutral-500 mb-3">
                Strongly disagree (1) ←→ Strongly agree (10)
              </p>
              <input
                type="range"
                min="1"
                max="10"
                value={answers.experimentScore}
                onChange={(e) =>
                  setAnswers({ ...answers, experimentScore: Number(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />
              <p className="text-center text-indigo-600 font-semibold mt-3 text-lg">
                {answers.experimentScore} / 10
              </p>
            </>
          )}

          {/* STEP 9 — Independence slider */}
          {step === 9 && (
            <>
              <h2 className="text-2xl font-semibold mb-6">
                "I prefer working independently rather than depending on a team."
              </h2>
              <p className="text-sm text-neutral-500 mb-3">
                Strongly disagree (1) ←→ Strongly agree (10)
              </p>
              <input
                type="range"
                min="1"
                max="10"
                value={answers.independenceScore}
                onChange={(e) =>
                  setAnswers({ ...answers, independenceScore: Number(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />
              <p className="text-center text-indigo-600 font-semibold mt-3 text-lg">
                {answers.independenceScore} / 10
              </p>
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
              {step === TOTAL_STEPS ? "View Results" : "Next"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Assessment;