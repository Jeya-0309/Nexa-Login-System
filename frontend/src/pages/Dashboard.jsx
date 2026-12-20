
import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  return (
    <div className="min-h-screen bg-slate-100">

      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-extrabold text-violet-600">
          nexa.
        </h1>

        <button
          onClick={() => navigate("/")}
          className="rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Logout
        </button>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-16">

        <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">

          <p className="text-sm font-semibold text-violet-600">
            DASHBOARD
          </p>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Welcome to Nexa!
          </h2>

          <p className="mt-3 text-slate-500">
            You have successfully logged into your account.
          </p>

          <div className="mt-8 rounded-xl bg-violet-50 p-5">
            <p className="text-sm text-slate-500">
              Logged in as
            </p>

            <p className="mt-1 font-semibold text-slate-900">
              {email || "Guest"}
            </p>
          </div>

        </div>

      </main>
    </div>
  );
}

export default Dashboard;
