import { eventList } from "@/constants/modul";
import styles from "../resolve-events.module.scss";
import { Event } from "@/components/event";
const Events = () => {
  return (
    <div className={styles["layout__row"]}>
      {eventList.map((item, index) => {
        return (
          <div className={styles["layout__item"]} key={index}>
            <Event itemData={item} />
          </div>
        );
      })}
    </div>
  );
};

export default Events;
