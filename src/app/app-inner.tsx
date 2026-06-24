import { Route, Routes } from "react-router-dom";
import Politics from "./politics/politics";
import Earnings from "./earnings/earnings";
import Sport from "./sport/sport";
import { AppHeader } from "@/components/app-header";
import { useEffect, useState } from "react";
import { Footer } from "@/components/footer";
import { Menu } from "@/components/menu";
import ErrorPopup from "@/components/error-pop/error-popup";
import { errorList1 } from "@/constants/modul";

const AppInner = ({
  connect,
  setConnect,
}: {
  connect: boolean;
  setConnect: (value: boolean) => void;
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    if (window.innerWidth < 540) {
      setMobile(true);
    } else {
      setMobile(false);
    }
    window.addEventListener("resize", () => {
      if (window.innerWidth < 540) {
        setMobile(true);
      } else {
        setMobile(false);
      }
    });
  }, []);
  return (
    <>
      <AppHeader connect={connect} setConnect={setConnect} />
      <Routes>
        <Route
          index
          path="/"
          element={<Sport setConnect={setConnect} connect={connect} />}
        />
        <Route
          index
          path="/politics"
          element={<Politics setConnect={setConnect} connect={connect} />}
        />
        <Route index path="/earnings" element={<Earnings />} />

        <Route index path="/earnings" element={<Earnings />} />
      </Routes>
      {showPopup && (
        <ErrorPopup list={errorList1} onClose={() => setShowPopup(false)} />
      )}
      <Footer />
      {mobile && <Menu />}
    </>
  );
};

export default AppInner;
