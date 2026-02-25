import Navbar from "../components/Navbar";

function GetStarted({ onStart }) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">

      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6">

        <div className="max-w-4xl w-full">

          <div className="h-1 w-16 bg-indigo-600 rounded-full mb-10"></div>

          <h1 className="text-5xl md:text-6xl font-semibold text-neutral-900 leading-tight mb-6">
            Discover a career that aligns
            <br />
            with how you think and work.
          </h1>

          <p className="text-lg text-neutral-600 max-w-2xl mb-12">
            Pathwise helps you understand your strengths, decision-making
            style, and work preferences — then matches you with career paths
            designed for you.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-14">

            <div className="p-6 bg-white rounded-2xl shadow-sm border border-neutral-100">
              <h3 className="text-sm font-semibold text-indigo-600 mb-2">
                Self Insight
              </h3>
              <p className="text-sm text-neutral-600">
                Learn how you think, solve problems, and collaborate.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border border-neutral-100">
              <h3 className="text-sm font-semibold text-indigo-600 mb-2">
                Intelligent Matching
              </h3>
              <p className="text-sm text-neutral-600">
                Your responses are analyzed to find aligned career paths.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border border-neutral-100">
              <h3 className="text-sm font-semibold text-indigo-600 mb-2">
                Clear Direction
              </h3>
              <p className="text-sm text-neutral-600">
                Walk away with focused, actionable career recommendations.
              </p>
            </div>

          </div>

          <button
            onClick={onStart}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-all duration-300 shadow-sm"
          >
            Start Assessment
          </button>

        </div>

      </div>

    </div>
  );
}

export default GetStarted;