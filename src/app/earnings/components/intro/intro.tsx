import React, { type ReactNode } from "react";
import styles from "./intro.module.scss";
import { infoList, introList, introList2 } from "@/constants/modul";
import { calendarIcon, moneyIcon } from "@/constants/SVG";
import classNames from "classnames";
import { motion } from "framer-motion";

export interface IntroItemData {
  id: string;
  name1: string;
  name2: string;
  logo1: string;
  logo2: string;
  status: string;
  date: string;
  chainIcon: ReactNode;
  chain: string;
  bet: string;
  result: string;
  rate: number;
  disabled?: boolean;
}

interface Props {
  itemData: IntroItemData;
}

const IntroItem: React.FC<Props> = ({ itemData }) => {
  const isWithdrawDisabled = itemData.disabled || itemData.status !== "win";

  return (
    <div className={styles["introItem"]}>
      <div className={styles["introItem__top"]}>
        <div className={styles["introItem__top-name"]}>
          <h5>
            <span>
              <img src={itemData.logo1} alt="logo" />
            </span>
            {itemData.name1}
          </h5>
          <b>x</b>
          <h5>
            <span>
              <img src={itemData.logo2} alt="logo" />
            </span>
            {itemData.name2}
          </h5>
        </div>
        <div
          className={classNames(
            styles["introItem__status"],
            itemData.status === "win"
              ? styles["win"]
              : itemData.status === "lost"
              ? styles["lost"]
              : styles["pending"]
          )}
        >
          {itemData.status === "win"
            ? "Ganhou"
            : itemData.status === "lost"
            ? "Perdeu"
            : "Pendente"}
        </div>
      </div>
      <div className={styles["introItem__info"]}>
        <div className={styles["introItem__info-item"]}>
          {calendarIcon}
          <p>{itemData.date}</p>
        </div>
        <div className={styles["introItem__info-item"]}>
          {itemData.chainIcon}
          <p>{itemData.chain}</p>
        </div>
      </div>
      <div className={styles["introItem__content"]}>
        <h6>Minha aposta</h6>
        <p>{itemData.bet}</p>
      </div>
      <div className={styles["introItem__content"]}>
        <h6>Resultado Final</h6>
        <div className={styles["introItem__content-row"]}>
          <p>{itemData.result}</p>
          <span>{itemData.rate}</span>
        </div>
      </div>
      <div className={styles["introItem__foot"]}>
        <button type="button" disabled={isWithdrawDisabled}>
          Sacar
        </button>
      </div>
    </div>
  );
};

const Intro = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["intro"]}
    >
      <div className={styles["intro__tabs"]}>
        <button type="button" className={styles["active"]}>
          Todas
        </button>
        <button type="button">Vitórias</button>
        <button type="button">Derrotas</button>
        <button type="button">Pendentes</button>
      </div>
      <div className={styles["info"]}>
        {infoList.map((item) => (
          <div className={styles["infoItem"]} key={item.id}>
            <span>{item.icon}</span>
            <h4>{item.number}</h4>
            <p>{item.text}</p>
          </div>
        ))}
        <div className={styles["infoItem"]}>
          <span>{moneyIcon}</span>
          <h4>$278.12</h4>
          <p>Total Ganho</p>
        </div>
      </div>
      <div className={styles["intro__col"]}>
        <div className={styles["intro__row"]}>
          {introList.map((item) => (
            <IntroItem itemData={item} key={item.id} />
          ))}
        </div>
        <div className={styles["intro__row"]}>
          {introList2.map((item) => (
            <IntroItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Intro;
