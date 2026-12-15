import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api.js";

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const MainContext = createContext({
  today: localToday(),
  max_advance_days: 90,
  timezone: "",
});

export const useMain = () => useContext(MainContext);

export function MainProvider({ children }) {
  const [meta, setMeta] = useState({
    today: localToday(),
    max_advance_days: 90,
    timezone: "",
  });

  useEffect(() => {
    api("/meta")
      .then(setMeta)
      .catch(() => {});
  }, []);

  return <MainContext.Provider value={meta}>{children}</MainContext.Provider>;
}
