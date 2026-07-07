import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function ApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState({
    full_name: "",
    email: "",
    phone: "",
    experience: "",
    portfolio_url: "",
    cover_letter: "",
  });

  function handleChange(e) {
    setApplication({
      ...application,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Generate Reference Code
    const reference =
      "APP-2026-" + Math.floor(10000 + Math.random() * 90000);

    const { data, error } = await supabase
      .from("applications")
      .insert([
        {
          job_id: id,
          full_name: application.full_name,
          email: application.email,
          phone: application.phone,
          experience: application.experience,
          portfolio_url: application.portfolio_url,
          cover_letter: application.cover_letter,
          reference_code: reference,
          status: "Submitted",
        },
      ])
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    navigate(`/applications/${data.id}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-blue-700 text-center">
          Apply For This Job
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-8">
          Complete the application form below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>
            <label className="font-semibold block mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="full_name"
              value={application.full_name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={application.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={application.phone}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Years of Experience
            </label>

            <input
              type="number"
              name="experience"
              value={application.experience}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Portfolio URL
            </label>

            <input
              type="url"
              name="portfolio_url"
              value={application.portfolio_url}
              onChange={handleChange}
              placeholder="https://"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Cover Letter
            </label>

            <textarea
              rows="6"
              name="cover_letter"
              value={application.cover_letter}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition"
          >
            Submit Application
          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyPage;