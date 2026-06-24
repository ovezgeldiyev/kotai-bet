import React from "react";
import styles from "./events.module.scss";
import { ballIcon, chevronSm } from "@/constants/SVG";
import classNames from "classnames";
import {  completedEventsNew, pendingEventsNew } from "@/constants/modul";

export interface EventsItemData {
  id: string;
  country: string;
  group: string;
  bets: number;
  score1: number;
  score2: number;
  team1: string;
  team2: string;
  teamLogo1?: string;
  teamLogo2?: string;
  winner: string;
  status: string;
}
interface Props {
  itemData: EventsItemData;
}

const EventsItem: React.FC<Props> = ({ itemData }) => {
  return (
    <div className={styles["eventsItem"]}>
      <div className={styles["eventsItem__top"]}>
        <div className={styles["eventsItem__name"]}>
          <span>{ballIcon}</span>
          <h6>
            {itemData.country}
            {chevronSm}
            {itemData.group}
          </h6>
        </div>
        <p>+{itemData.bets} apostas</p>
      </div>
      <div className={styles["eventsItem__row"]}>
        <div className={styles["eventsItem__info"]}>
          <h5>
            <span>{itemData.score1}</span>
            <img src={itemData.teamLogo1} alt="Logo" />
            {itemData.team1}
          </h5>
          <h5>
            <span>{itemData.score2}</span>
            <img src={itemData.teamLogo2} alt="Logo" />
            {itemData.team2}
          </h5>
        </div>
        <div className={styles["eventsItem__main"]}>
          <div className={styles["eventsItem__winner"]}>
            <p>Vencedor</p>
            <h5>{itemData.winner}</h5>
          </div>
          {itemData.status === "confirmed" && (
            <div
              className={classNames(
                styles["eventsItem__status"],
                styles["confirmed"]
              )}
            >
              <span>Confirmado</span>
            </div>
          )}
          {itemData.status === "pending" && (
            <div
              className={classNames(
                styles["eventsItem__status"],
                styles["pending"]
              )}
            >
              <span>Pendente</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
const Events = () => {
  return (
    <div className={styles["events"]}>
      <div className={styles["events__col"]}>
        <h4>Eventos Concluídos</h4>
        <div className={styles["events__row"]}>
          {completedEventsNew.map((item) => (
            <EventsItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
      <div className={styles["events__col"]}>
        <h4>Eventos Pendentes</h4>
        <div className={styles["events__row"]}>
          {pendingEventsNew.map((item) => (
            <EventsItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
