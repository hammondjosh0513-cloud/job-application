import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-6xl font-bold">
            Find Your Dream Job
          </h1>

          <p className="mt-6 text-xl text-blue-100">
            Browse hundreds of job opportunities from top companies.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link to="/jobs">
              <button className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
                Browse Jobs
              </button>
            </Link>

            <Link to="/jobs/create">
              <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
                Post a Job
              </button>
            </Link>
          </div>

        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-5xl mx-auto -mt-10 px-6">

        <div className="bg-white shadow-lg rounded-xl p-6">

          <input
            type="text"
            placeholder="Search jobs..."
            className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      </section>

      {/* Statistics */}
      <section className="max-w-6xl mx-auto py-16 px-6">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-4xl font-bold text-blue-700">500+</h2>
            <p className="mt-2 text-gray-600">Open Positions</p>
          </div>

          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-4xl font-bold text-blue-700">120+</h2>
            <p className="mt-2 text-gray-600">Companies</p>
          </div>

          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-4xl font-bold text-blue-700">5,000+</h2>
            <p className="mt-2 text-gray-600">Applications Submitted</p>
          </div>

        </div>

      </section>

      {/* Featured Jobs */}
      <section className="max-w-6xl mx-auto pb-20 px-6">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Featured Jobs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold">Frontend Developer</h3>
            <p className="text-gray-600 mt-2">Google</p>
            <p className="mt-4">📍 Lagos</p>
            <p>💰 ₦800,000/month</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold">UI/UX Designer</h3>
            <p className="text-gray-600 mt-2">Flutterwave</p>
            <p className="mt-4">📍 Abuja</p>
            <p>💰 ₦650,000/month</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold">Backend Engineer</h3>
            <p className="text-gray-600 mt-2">Paystack</p>
            <p className="mt-4">📍 Remote</p>
            <p>💰 ₦1,000,000/month</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default LandingPage;