import { useState } from "react";
import styles from "./earnings.module.scss";
import Side from "./components/side/side";
import Intro from "./components/intro/intro";
import Payment from "./components/payment/payment";
import Work from "./components/work/work";
import Connect from "./components/connect/connect";
import Events from "./components/events/events";
import { chevronLeft } from "@/constants/SVG";
import { AnimatePresence } from "framer-motion";

const Earnings = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className={styles["back"]}>
        <span>{chevronLeft}</span>
        <h6>Meu Perfil </h6>
      </div>
      <div className={styles["layout"]}>
        <Side activeTab={activeTab} setActiveTab={setActiveTab} />
        <AnimatePresence>
          {activeTab === 3 ? (
            <>
              <Work />
              <Connect />
            </>
          ) : (
            <>
              <Intro />
              <Payment />
            </>
          )}
        </AnimatePresence>
      </div>
      {activeTab === 3 ? <Events /> : ""}
    </>
  );
};

export default Earnings;
