import {SITE_NAME} from "../lib/format.js";
import {Link} from "react-router-dom";

export default function Logo() {
    return (
        <Link
            to="/"
            className="flex items-center gap-2 text-lg font-bold text-stone-900"
        >
      <span
          className="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-white"
          aria-hidden="true"
      >
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
          <path d="M5 12l5 5 9-10" />
        </svg>
      </span>
            {SITE_NAME}
        </Link>
    );
}