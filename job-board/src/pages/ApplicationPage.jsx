import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../services/supabase";

function ApplicationPage() {
  const { id } = useParams();

  const [application, setApplication] = useState(null);

  useEffect(() => {
    fetchApplication();
  }, []);

  async function fetchApplication() {
    const { data, error } = await supabase
      .from("applications")
      .select(`
        *,
        jobs(title)
      `)
      .eq("id", id)
      .single();

    if (!error) {
      setApplication(data);
    }
  }

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-12 px-4">

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-green-600 text-center">
          🎉 Application Submitted!
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-10">
          Your application has been successfully submitted.
        </p>

        <div className="space-y-6">

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-gray-600">
              Application Reference
            </h3>

            <p className="text-2xl font-bold text-blue-700">
              {application.reference_code}
            </p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-gray-600">
              Applicant
            </h3>

            <p>{application.full_name}</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-gray-600">
              Job Applied For
            </h3>

            <p>{application.jobs?.title}</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-gray-600">
              Date Submitted
            </h3>

            <p>
              {new Date(application.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-gray-600">
              Status
            </h3>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
              {application.status}
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ApplicationPage;