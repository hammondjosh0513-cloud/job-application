import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../services/supabase";

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
    } else {
      setJobs(data);
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "" || job.employment_type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-5">

        <h1 className="text-5xl font-bold text-center text-blue-700 mb-10">
          Available Jobs
        </h1>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">

          <input
            type="text"
            placeholder="Search by title, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-2/3 border border-gray-300 rounded-lg px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Jobs</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

        </div>

        {filteredJobs.length === 0 ? (
          <p className="text-center text-xl text-gray-500">
            No jobs found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6"
              >
                <h2 className="text-2xl font-bold text-blue-700 mb-3">
                  {job.title}
                </h2>

                <p className="mb-2">
                  <strong>Company:</strong> {job.company}
                </p>

                <p className="mb-2">
                  <strong>Location:</strong> {job.location}
                </p>

                <p className="mb-2">
                  <strong>Employment:</strong> {job.employment_type}
                </p>

                <p className="mb-4">
                  <strong>Salary:</strong> {job.salary_range}
                </p>

                <Link to={`/jobs/${job.id}`}>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                    View Details
                  </button>
                </Link>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default JobsPage;