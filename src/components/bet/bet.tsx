import type { IBetItem } from "@/constants/interface";
import styles from "./bet.module.scss";
import classNames from "classnames";
import { CustomButton } from "../custom-button";
import { currencyFormat } from "@/constants/currency-format";

const Bet = ({ itemData }: { itemData: IBetItem }) => {
  return (
    <div className={styles["bet"]}>
      <div className={styles["bet__head"]}>
        <div className={styles["bet__head-teams"]}>
          <div className={styles["bet__head-teams-item"]}>
            <img src={itemData.team_1_flag} alt="flag" />
            {itemData.team_1}
          </div>
          <span>x</span>
          <div className={styles["bet__head-teams-item"]}>
            <img src={itemData.team_2_flag} alt="flag" />
            {itemData.team_2}
          </div>
        </div>
        <div
          className={classNames(styles["bet__head-teams-status"], {
            [styles.open]: itemData.status === "open",
            [styles.closed]: itemData.status === "closed",
          })}
        >
          {itemData.status === "open" ? (
            <span>Apostas Abertas</span>
          ) : (
            <span>Apostas Encerradas</span>
          )}
        </div>
      </div>
      <div className={styles["bet__info"]}>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Categoria</div>
          <div className={styles["bet__info-item-text"]}>
            {itemData.category}
          </div>
        </div>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Total Apostado</div>
          <div className={styles["bet__info-item-text"]}>
            ${currencyFormat(itemData.total_bet)}
          </div>
        </div>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Apostadores</div>
          <div className={styles["bet__info-item-text"]}>
            {currencyFormat(itemData.bettors)}
          </div>
        </div>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Criado em</div>
          <div className={styles["bet__info-item-text"]}>
            {itemData.created_at}
          </div>
        </div>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Encerra em</div>
          <div className={styles["bet__info-item-text"]}>
            {itemData.closed_at}
          </div>
        </div>
        <div className={styles["bet__info-item"]}>
          <div className={styles["bet__info-item-title"]}>Resolvido em</div>
          <div className={styles["bet__info-item-text"]}>
            {itemData.resolved_in}
          </div>
        </div>
      </div>
      <div className={styles["bet__action"]}>
        <CustomButton title="Visualizar" styleType="dark" />
        <CustomButton title="Editar" styleType="dark" />
        <CustomButton title="Apagar" styleType="dark" />
      </div>
    </div>
  );
};

export { Bet };
