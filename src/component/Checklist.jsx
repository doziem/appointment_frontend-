import { useEffect, useState } from "react";
import { Alert } from "./UIComponent";
import { api } from "../lib/api";
import { Link } from "react-router-dom";

const Checklist = () => {
  const [s, setS] = useState(null);
  useEffect(() => {
    Promise.all([api("/provider/services"), api("/provider/availability")])
      .then(([a, b]) =>
        setS({
          services: a.data.some((x) => x.is_active),
          hours: b.data.length > 0,
        }),
      )
      .catch(() => {});
  }, []);
  if (!s || (s.services && s.hours)) return null;
  return (
    <Alert kind="info" className="mb-6">
      <p className="font-semibold">
        Finish setting up so customers can book you
      </p>
      <ul className="mt-1 list-inside list-disc">
        {!s.services && (
          <li>
            <Link className="font-semibold underline" to="/dashboard/services">
              Add at least one service
            </Link>{" "}
            with a price and duration.
          </li>
        )}
        {!s.hours && (
          <li>
            <Link
              className="font-semibold underline"
              to="/dashboard/availability"
            >
              Set your weekly hours
            </Link>
            .
          </li>
        )}
      </ul>
    </Alert>
  );
};

export default Checklist;
