import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import DeleteModal from "../components/DeleteModal";

function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchJob();
  }, []);

  async function fetchJob() {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) {
      setJob(data);
    }
  }

  async function deleteJob() {
    const { error } = await supabase
      .from("jobs")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      setShowModal(false);
      alert("Job deleted successfully!");
      navigate("/jobs");
    }
  }

  if (!job) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </div>
    );
  }

  return (
    <>
      <DeleteModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={deleteJob}
      />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-10 px-4">

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10">

          <h1 className="text-5xl font-bold text-blue-700">
            {job.title}
          </h1>

          <p className="text-2xl text-gray-600 mt-2">
            {job.company}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div className="bg-gray-100 rounded-xl p-5">
              <h3 className="font-bold text-lg">📍 Location</h3>
              <p>{job.location}</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-5">
              <h3 className="font-bold text-lg">💼 Employment Type</h3>
              <p>{job.employment_type}</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-5">
              <h3 className="font-bold text-lg">💰 Salary</h3>
              <p>{job.salary_range}</p>
            </div>

            <div className="bg-gray-100 rounded-xl p-5">
              <h3 className="font-bold text-lg">📅 Deadline</h3>
              <p>{job.deadline}</p>
            </div>

          </div>

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Job Description
            </h2>

            <div className="bg-gray-50 border rounded-xl p-5">
              {job.description}
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Requirements
            </h2>

            <div className="bg-gray-50 border rounded-xl p-5 whitespace-pre-line">
              {job.requirements}
            </div>

          </div>

          <div className="flex flex-wrap gap-4 mt-10">

            <Link to={`/jobs/${job.id}/apply`}>
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                Apply Now
              </button>
            </Link>

            <Link to={`/jobs/${job.id}/edit`}>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                Edit Job
              </button>
            </Link>

            <button
              onClick={() => setShowModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Delete Job
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default JobDetailsPage;