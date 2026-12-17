import { useState } from "react";
import Checklist from "../../component/Checklist";
import { useAuth } from "../../context/AuthContext";
import { Alert } from "../../component/UIComponent";

const Appointments = () => {
  const { user } = useAuth();
  const [when, setWhen] = useState("upcoming");
  const [error, setError] = useState("");

  return (
    <div>
      {user.role === "provider" && <Checklist />}
      <div
        className="mb-4 inline-flex rounded-xl bg-sand-100 p-1"
        role="tablist"
      >
        {[
          ["upcoming", "Upcoming"],
          ["history", "History"],
        ].map(([k, l]) => (
          <button
            key={k}
            role="tab"
            aria-selected={when === k}
            onClick={() => setWhen(k)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${when === k ? "bg-white text-brand-700 shadow-sm" : "text-stone-600"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <Alert className="mb-4">{error}</Alert>
    </div>
  );
};

export default Appointments;
