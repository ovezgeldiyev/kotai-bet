import { betList } from "@/constants/modul";
import styles from "../home.module.scss";
import { Bet } from "@/components/bet";
const Bets = () => {
  return (
    <div className={styles["bets"]}>
      {betList.map((item, index) => {
        return (
          <div className={styles["bets__item"]} key={index}>
            <Bet itemData={item} />
          </div>
        );
      })}
    </div>
  );
};

export default Bets;
