import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../services/supabase";

function EditJobPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    employment_type: "",
    salary_range: "",
    description: "",
    requirements: "",
    deadline: "",
  });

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

  function handleChange(e) {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("jobs")
      .update(job)
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Job updated successfully!");

    navigate(`/jobs/${id}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10">

        <h1 className="text-5xl font-bold text-center text-blue-700">
          Edit Job
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-10">
          Update the job information below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              name="title"
              value={job.title}
              onChange={handleChange}
              placeholder="Job Title"
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="company"
              value={job.company}
              onChange={handleChange}
              placeholder="Company"
              className="border rounded-lg p-3"
              required
            />

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              name="location"
              value={job.location}
              onChange={handleChange}
              placeholder="Location"
              className="border rounded-lg p-3"
            />

            <select
              name="employment_type"
              value={job.employment_type}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option value="">Select Type</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Remote</option>
              <option>Hybrid</option>
              <option>Internship</option>
              <option>Contract</option>
            </select>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              name="salary_range"
              value={job.salary_range}
              onChange={handleChange}
              placeholder="Salary Range"
              className="border rounded-lg p-3"
            />

            <input
              type="date"
              name="deadline"
              value={job.deadline}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

          </div>

          <textarea
            rows="6"
            name="description"
            value={job.description}
            onChange={handleChange}
            placeholder="Job Description"
            className="w-full border rounded-lg p-3"
          />

          <textarea
            rows="6"
            name="requirements"
            value={job.requirements}
            onChange={handleChange}
            placeholder="Requirements"
            className="w-full border rounded-lg p-3"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold transition"
          >
            Update Job
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditJobPage;