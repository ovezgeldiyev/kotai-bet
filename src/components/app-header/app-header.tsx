import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import styles from "./app-header.module.scss";
import ball from "@/assets/images/icons/ball.svg";
import ballDark from "@/assets/images/icons/ball-dark.svg";
import chart from "@/assets/images/icons/chart.svg";
import chartDark from "@/assets/images/icons/chart-dark.svg";
import globe from "@/assets/images/icons/globe.svg";
import globeDark from "@/assets/images/icons/globe-dark.svg";

import classNames from "classnames";
import { burgerIcon, notifIcon } from "@/constants/SVG";
import Notifications from "../notifications/notifications";
import { AnimatePresence } from "framer-motion";

const AppHeader = ({
  connect,
  setConnect,
}: {
  connect: boolean;
  setConnect: (value: boolean) => void;
}) => {
  const [walletAddress] = useState("0x24....5246");

  const [isNotifOpen, setIsNotifOpen] = useState(false);

  useEffect(() => {
    if (isNotifOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isNotifOpen]);

  return (
    <>
      <div className={styles["header"]}>
        <div className="auto__container">
          <div className={styles["header__inner"]}>
            <div className={styles["header__logo"]}>KotaiBet</div>

            <div className={styles["nav"]}>
              <div className={styles["nav__inner"]}>
                <NavLink to="/" className={styles["nav__inner-link"]}>
                  <span>
                    <img src={ball} alt="ball" />
                    <img className="dark" src={ballDark} alt="ball" />
                  </span>
                  Esportes
                </NavLink>

                <NavLink to="/politics" className={styles["nav__inner-link"]}>
                  <span>
                    <img src={globe} alt="globe" />
                    <img className="dark" src={globeDark} alt="globe" />
                  </span>
                  Política
                </NavLink>

                <NavLink to="/earnings" className={styles["nav__inner-link"]}>
                  <span>
                    <img src={chart} alt="chart" />
                    <img className="dark" src={chartDark} alt="chart" />
                  </span>
                  Ganhos
                </NavLink>
              </div>
            </div>

            <div className={styles["header__side"]}>
              {!connect ? (
                <div
                  onClick={() => setConnect(true)}
                  className={classNames(styles["address"], styles["offline"])}
                >
                  <span className={styles["offline"]}></span>
                  <p>Não conectado</p>
                </div>
              ) : (
                <>
                  <div
                    className={classNames(styles["address"], styles["online"])}
                  >
                    <span></span>
                    <p>{walletAddress}</p>
                  </div>

                  <div
                    className={styles["notif"]}
                    onClick={() => setIsNotifOpen(true)}
                  >
                    {notifIcon}
                  </div>
                </>
              )}

              <div className={styles["burger"]}>{burgerIcon}</div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isNotifOpen && <Notifications close={() => setIsNotifOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export { AppHeader };
