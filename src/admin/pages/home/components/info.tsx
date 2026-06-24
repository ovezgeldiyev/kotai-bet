import {
  clockIcon,
  moneyIcon,
  refreshIcon,
  tickIcon,
  trophyIcon,
  userIcon,
} from "@/constants/SVG";
import styles from "../home.module.scss";

const Info = () => {
  return (
    <div className={styles["info"]}>
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{trophyIcon}</div>
        <div className={styles["info__item-title"]}>47</div>
        <div className={styles["info__item-text"]}>Eventos Totais</div>
      </div>{" "}
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{tickIcon}</div>
        <div className={styles["info__item-title"]}>12</div>
        <div className={styles["info__item-text"]}>Eventos Ativos</div>
      </div>
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{refreshIcon}</div>
        <div className={styles["info__item-title"]}>5</div>
        <div className={styles["info__item-text"]}>Pendências</div>
      </div>
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{userIcon}</div>
        <div className={styles["info__item-title"]}>15.500</div>
        <div className={styles["info__item-text"]}>Apostadores</div>
      </div>
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{clockIcon}</div>
        <div className={styles["info__item-title"]}>2h</div>
        <div className={styles["info__item-text"]}>Tempo de Resposta</div>
      </div>
      <div className={styles["info__item"]}>
        <div className={styles["info__item-icon"]}>{moneyIcon}</div>
        <div className={styles["info__item-title"]}>$278.12</div>
        <div className={styles["info__item-text"]}>Total Ganho</div>
      </div>
    </div>
  );
};

export { Info };
``;
