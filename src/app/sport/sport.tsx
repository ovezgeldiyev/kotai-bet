import { AppIntro } from "@/components/app-intro";
import { useState } from "react";
import banner from "@/assets/images/edit-sport.png";
import Events from "./components/events/events";
import styles from "./sport.module.scss";
import Side from "./components/side/side";
import Connect from "./components/connect/connect";
import Popular from "./components/popular/popular";
import OpenBets from "./components/open-bets/open-bets";
import EndingEvents from "./components/ending-events/ending-events";
import classNames from "classnames";

const Sport = ({
  connect,
  setConnect,
}: {
  connect: boolean;
  setConnect: (value: boolean) => void;
}) => {
  const [bet, setBet] = useState<boolean>(false);
  const [won, setWon] = useState(false);
  const [order, setOrder] = useState<string | null>("popular");
  return (
    <>
      <AppIntro
        banner={banner}
        title="Comece a Apostar em Esportes"
        views="324 Apostas ativas"
      />
      <div className={styles["layout"]}>
        <Side setOrder={setOrder} order={order} />
        <div className={styles["layout__main"]}>
          {/* <EditCategory />
          <Detail /> */}
          <div
            className={classNames(styles["order"], {
              [styles.first]: order === "popular",
            })}
          >
            <Popular setBet={setBet} />
          </div>
          <div
            className={classNames(styles["order"], {
              [styles.first]: order === "open-bets",
            })}
          >
            <OpenBets />
          </div>
          <div
            className={classNames(styles["order"], {
              [styles.first]: order === "end-event",
            })}
          >
            <EndingEvents />
          </div>
        </div>
        <Connect
          setConnect={setConnect}
          connect={connect}
          setBet={setBet}
          won={won}
          setWon={setWon}
          bet={bet}
        />
      </div>
      <Events />
    </>
  );
};

export default Sport;
