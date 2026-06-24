import { warnIcon } from "@/constants/SVG";
import styles from "../resolve-events.module.scss";
import classNames from "classnames";

const Info = () => {
  return (
    <div className={styles["info"]}>
      <div className={styles["info__item"]}>
        <div className={classNames(styles["info__item-icon"], styles["warn"])}>
          {warnIcon}
        </div>
        <h6>1</h6>
        <p>Eventos Pendentes</p>
      </div>
      <div className={styles["info__item"]}>
        <div
          className={classNames(styles["info__item-icon"], styles["attent"])}
        >
          {warnIcon}
        </div>
        <h6>12</h6>
        <p>Alta Prioridade</p>
      </div>
      <div className={styles["info__item"]}>
        <div className={classNames(styles["info__item-icon"], styles["done"])}>
          {warnIcon}
        </div>
        <h6>3</h6>
        <p>Consenso Atingido</p>
      </div>
    </div>
  );
};

export default Info;
