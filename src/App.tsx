import "./i18n";
import { Route, Routes } from "react-router-dom";
import "@/assets/css/main.scss";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import Admin from "./admin/admin";
import AppInner from "./app/app-inner";

function App() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLang");
    if (savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);
  const [connect, setConnect] = useState<boolean>(false);

  return (
    <>
      <Routes>
        <Route index path="/admin/*" element={<Admin />} />
        <Route
          index
          path="/*"
          element={<AppInner setConnect={setConnect} connect={connect} />}
        />
      </Routes>
    </>
  );
}

export default App;
