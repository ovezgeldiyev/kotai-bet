import banner from "@/assets/images/edit-politica.png";
import { AppIntro } from "@/components/app-intro";
import styles from "./politics.module.scss";
import { useState } from "react";
import Side from "./components/side/side";
import Connect from "./components/connect/connect";
import Info from "./components/info/info";
import Detail from "./components/detail/detail";

const Politics = ({
  connect,
  setConnect,
}: {
  connect: boolean;
  setConnect: (value: boolean) => void;
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  return (
    <>
      <AppIntro
        banner={banner}
        title="Comece a Apostar em Política"
        views="324 Apostas ativas"
      />
      <div className={styles["layout"]}>
        <Side activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className={styles["layout__main"]}>
          {showDetail && <Detail />}
          <Info onOpenDetail={() => setShowDetail(true)} />
        </div>
        <Connect setConnect={setConnect} connect={connect} />
      </div>
    </>
  );
};

export default Politics;
