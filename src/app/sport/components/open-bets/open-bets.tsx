import React from "react";
import { openBets } from "@/constants/modul";
import { chevronSm } from "@/constants/SVG";
import styles from "./open-bets.module.scss";

export interface OpenItemData {
  id: string;
  country: string;
  group: string;
  date: string;
  time: string;
  team1: string;
  team2: string;
  flag1: string;
  flag2: string;
  percentage1: number;
  percentage2: number;
  amount1: string;
  amount2: string;
  amountDraw: string;
  amountTotal: string;
  bets: number;
}

interface Props {
  itemData: OpenItemData;
  activeGlobal: {
    itemId: string | null;
    cardId: number | null;
  };
  setActiveGlobal: React.Dispatch<
    React.SetStateAction<{
      itemId: string | null;
      cardId: number | null;
    }>
  >;
}

const OpenItem: React.FC<Props> = ({
  itemData,
  activeGlobal,
  setActiveGlobal,
}) => {
  const handleSelect = (cardId: number) => {
    setActiveGlobal({ itemId: itemData.id, cardId });
  };

  const isActive = (cardId: number) =>
    activeGlobal.itemId === itemData.id && activeGlobal.cardId === cardId;

  return (
    <div className={styles["openItem"]}>
      <div className={styles["openItem__name"]}>
        <h6>
          {itemData.country}
          {chevronSm}
          {itemData.group}
        </h6>
        <span>|</span>
        <h6>
          {itemData.date}
          <b>•</b>
          {itemData.time}
        </h6>
      </div>
      <div className={styles["openItem__row"]}>
        <div className={styles["openItem__col"]}>
          <div className={styles["openItem__item"]}>
            <span>
              <img src={itemData.flag1} alt="flag" />
            </span>
            <h6>
              {itemData.team1} - {itemData.percentage1}%
            </h6>
          </div>
          <div className={styles["openItem__item"]}>
            <span>
              <img src={itemData.flag2} alt="flag" />
            </span>
            <h6>
              {itemData.team2} - {itemData.percentage2}%
            </h6>
          </div>
        </div>
        <div className={styles["openItem__info"]}>
          <div className={styles["openItem__cards"]}>
            <div
              className={`${styles["openItem__card"]} ${
                isActive(1) ? styles["active"] : ""
              }`}
              onClick={() => handleSelect(1)}
            >
              <h6>{itemData.team1}</h6>
              <p>{itemData.amount1}</p>
            </div>

            <div
              className={`${styles["openItem__card"]} ${
                isActive(2) ? styles["active"] : ""
              }`}
              onClick={() => handleSelect(2)}
            >
              <h6>Empate</h6>
              <p>{itemData.amountDraw}</p>
            </div>

            <div
              className={`${styles["openItem__card"]} ${
                isActive(3) ? styles["active"] : ""
              }`}
              onClick={() => handleSelect(3)}
            >
              <h6>{itemData.team2}</h6>
              <p>{itemData.amount2}</p>
            </div>
          </div>
          <div className={styles["openItem__total"]}>
            <h6>{itemData.amountTotal}</h6>
            <p>Apostas totais ({itemData.bets})</p>
          </div>
        </div>
      </div>
    </div>
  );
};
const OpenBets = () => {
  const [activeGlobal, setActiveGlobal] = React.useState<{
    itemId: string | null;
    cardId: number | null;
  }>({
    itemId: null,
    cardId: null,
  });
  return (
    <div className={styles["open"]}>
      <div className={styles["open__title"]}>
        <h5>Apostas Abertas</h5>
      </div>
      <div className={styles["open__col"]}>
        {openBets.map((item: OpenItemData) => (
          <OpenItem
            key={item.id}
            itemData={item}
            activeGlobal={activeGlobal}
            setActiveGlobal={setActiveGlobal}
          />
        ))}
      </div>
    </div>
  );
};

export default OpenBets;
