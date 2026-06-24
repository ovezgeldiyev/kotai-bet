import React from "react";
import styles from "./ending-events.module.scss";
import { ballIcon, chevronSm, timerIcon } from "@/constants/SVG";
import { endingEvents } from "@/constants/modul";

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
  endDate: string;
  endTime: string; 
}
interface Props {
  itemData: EventsItemData;
}

const EventsItem: React.FC<Props> = ({ itemData }) => {
  const [timeLeft, setTimeLeft] = React.useState("");

  React.useEffect(() => {
    const end = new Date(
      `${itemData.endDate}T${itemData.endTime}:00`
    ).getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        clearInterval(interval);
        return;
      }

      const h = Math.floor(diff / 1000 / 3600);
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft(
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(
          s
        ).padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [itemData.endDate, itemData.endTime]);
  const isLow =
    timeLeft && timeLeft !== "00:00:00"
      ? (() => {
          const [h, m] = timeLeft.split(":").map(Number);
          return h === 0 && m < 15;
        })()
      : false;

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

        <div className={styles["eventsItem__col"]}>
          <div className={styles["eventsItem__timer"]}>
            <span>{timerIcon}</span>
            <div className={styles["eventsItem__timer-content"]}>
              <p>Encerra em</p>

              <h6 className={isLow ? styles["low"] : ""}>
                {timeLeft || "00:00:00"}
              </h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EndingEvents = () => {
  return (
    <div className={styles["events"]}>
      <div className={styles["events__title"]}>
        <h5>Eventos encerrando em breve</h5>
      </div>
      <div className={styles["events__row"]}>
        {endingEvents.map((item) => (
          <EventsItem itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default EndingEvents;
