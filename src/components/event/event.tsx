import type { IEventItem } from "@/constants/interface";
import styles from "./event.module.scss";
import classNames from "classnames";
import { currencyFormat } from "@/constants/currency-format";
import { clockIcon, dateIcon, sandClock } from "@/constants/SVG";
import { CustomButton } from "../custom-button";

const Event = ({ itemData }: { itemData: IEventItem }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__head"]}>
        <h6>{itemData.title}</h6>
        <div
          className={classNames(styles["item__head-tag"], {
            [styles.politic]: itemData.type === "politics",
          })}
        >
          <span>{itemData.type === "politics" ? "Política" : ""}</span>
        </div>
      </div>
      <div className={styles["item__inner"]}>
        <div className={styles["item__price"]}>
          ${currencyFormat(itemData.price)}
        </div>{" "}
        <div className={styles["item__betters"]}>
          {currencyFormat(itemData.betters)} apostadores
        </div>
        <div className={styles["item__info"]}>
          <div className={styles["item__info-item"]}>
            {dateIcon} Encerrado: {itemData.date}
          </div>
          <div className={styles["item__info-item"]}>
            {clockIcon} Encerrado: {itemData.duration}
          </div>
        </div>
        <div className={styles["item__progress"]}>
          <div className={styles["item__progress-head"]}>
            <p>{sandClock} Progresso da Votação</p>
            <p>{sandClock} 4/5 votos</p>
          </div>
          <div className={styles["item__progress-inner"]}>
            <div className={styles["progress"]}>
              <span style={{ width: "60%" }}></span>
            </div>
          </div>
          <div className={styles["item__progress-foot"]}>
            Aguardando consenso
          </div>
        </div>
        <div className={styles["part"]}>
          <div className={styles["part__inner"]}>
            <div className={styles["part__info"]}>
              <div className={styles["part__info-avatar"]}>
                <img src={itemData.winner.avatar} alt="avatar" />
              </div>
              <div className={styles["part__info-content"]}>
                <h6>
                  {itemData.winner.name} <span>Possível ganhador</span>
                </h6>
              </div>
            </div>
          </div>
        </div>
        {itemData.participants.map((item, index) => {
          return (
            <div className={styles["part"]} key={index}>
              <div className={styles["part__inner"]}>
                <div className={styles["part__info"]}>
                  <div className={styles["part__info-avatar"]}>
                    <img src={item.avatar} alt="avatar" />
                  </div>
                  <div className={styles["part__info-content"]}>
                    <h6>
                      {item.name}
                      <span>
                        {item.price && currencyFormat(item.price)}
                        {item.votes && (100 / itemData.vote_total) * item.votes}
                      </span>
                    </h6>
                  </div>
                </div>
                <p>{item.votes} votos</p>
              </div>
              <div className={styles["part__action"]}>
                <CustomButton title="Votar" styleType="primary" />
              </div>
            </div>
          );``
        })}
      </div>
      <div className={styles["item__foot"]}></div>
    </div>
  );
};

export { Event };
