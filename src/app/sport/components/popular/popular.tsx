import React, { useEffect } from "react";
import styles from "./popular.module.scss";
import { popularList } from "@/constants/modul";
import { ballIcon, chevronSm, fireIcon } from "@/constants/SVG";
import versus from "@/assets/images/sport/versus.svg";

export interface PopularItemData {
  id: string;
  country: string;
  group: string;
  date: string;
  team1: string;
  team2: string;
  flag1: string;
  flag2: string;
  percentage1: number;
  percentage2: number;
  percentageDraw: number;
  amount1: string;
  amount2: string;
  amountDraw: string;
}

interface Props {
  itemData: PopularItemData;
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

const PopularItem: React.FC<Props> = ({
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
    <div className={styles["popularItem"]}>
      <div className={styles["popularItem__top"]}>
        <div className={styles["popularItem__info"]}>
          <div className={styles["popularItem__name"]}>
            <span>{ballIcon}</span>
            <h6>
              {itemData.country}
              {chevronSm}
              {itemData.group}
            </h6>
          </div>
          <p>{itemData.date}</p>
        </div>
        <div className={styles["popularItem__icon"]}>{fireIcon}</div>
      </div>

      <div className={styles["popularItem__col"]}>
        <div className={styles["popularItem__item"]}>
          <h6>
            <span>
              <img src={itemData.flag1} alt="flag" />
            </span>
            {itemData.team1}
          </h6>
          <p>{itemData.percentage1}%</p>
        </div>

        <div className={styles["popularItem__item"]}>
          <h6>
            <span>
              <img src={versus} alt="versus" />
            </span>
            Empate
          </h6>
          <p>{itemData.percentageDraw}%</p>
        </div>

        <div className={styles["popularItem__item"]}>
          <h6>
            <span>
              <img src={itemData.flag2} alt="flag" />
            </span>
            {itemData.team2}
          </h6>
          <p>{itemData.percentage2}%</p>
        </div>
      </div>

      <div className={styles["popularItem__row"]}>
        <div
          className={`${styles["popularItem__card"]} ${
            isActive(1) ? styles["active"] : ""
          }`}
          onClick={() => handleSelect(1)}
        >
          <h6>{itemData.team1}</h6>
          <p>{itemData.amount1}</p>
        </div>

        <div
          className={`${styles["popularItem__card"]} ${
            isActive(2) ? styles["active"] : ""
          }`}
          onClick={() => handleSelect(2)}
        >
          <h6>Empate</h6>
          <p>{itemData.amountDraw}</p>
        </div>

        <div
          className={`${styles["popularItem__card"]} ${
            isActive(3) ? styles["active"] : ""
          }`}
          onClick={() => handleSelect(3)}
        >
          <h6>{itemData.team2}</h6>
          <p>{itemData.amount2}</p>
        </div>
      </div>
    </div>
  );
};

const Popular = ({ setBet }: { setBet: (value: boolean) => void }) => {
  const [activeGlobal, setActiveGlobal] = React.useState<{
    itemId: string | null;
    cardId: number | null;
  }>({
    itemId: null,
    cardId: null,
  });
  useEffect(() => {
    if (activeGlobal) {
      setBet(true);
    }
  }, [activeGlobal]);

  return (
    <div className={styles["popular"]}>
      <div className={styles["popular__title"]}>
        <h5>Popular</h5>
      </div>
      <div className={styles["popular__row"]}>
        {popularList.map((item: PopularItemData) => (
          <PopularItem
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
export default Popular;
