import React from "react";
import styles from "./detail.module.scss";
import banner from "@/assets/images/sport/banner.webp";
import brazil from "@/assets/images/detail/brazil.svg";
import { arrowLeft, calendarIcon, cashIcon, usersIcon } from "@/constants/SVG";
import { sportDetailList } from "@/constants/modul";
export interface DetailItemData {
  id: string;
  avatar: string;
  name: string;
  place?: string;
  rate: string;
  betters: string;
}
interface Props {
  itemData: DetailItemData;
}
const DetailItem: React.FC<Props> = ({ itemData }) => {
  return (
    <div className={styles["detailItem"]}>
      <div className={styles["detailItem__inner"]}>
        <div className={styles["detailItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["detailItem__content"]}>
          <div className={styles["detailItem__name"]}>
            <h4>{itemData.name}</h4>
            <p>{itemData.place}</p>
          </div>
          <div className={styles["detailItem__info"]}>
            <h3>{itemData.rate}</h3>
            <p>{itemData.betters} apostadores</p>
          </div>
        </div>
      </div>
    </div>
  );
};
const Detail = () => {
  return (
    <div className={styles["detail"]}>
      <div className={styles["detail__tabs"]}>
        <div className={styles["detail__back"]}>{arrowLeft}</div>
        <button type="button">Início</button>
        <button type="button">Futebol</button>
        <button type="button" className={styles["active"]}>
          Brasileirão Serie A
        </button>
      </div>
      <div className={styles["banner"]}>
        <div className={styles["banner__bg"]}>
          <img src={banner} alt="banner" />
        </div>
        <div className={styles["banner__inner"]}>
          <div className={styles["banner__tag"]}>Futebol</div>
          <div className={styles["banner__content"]}>
            <h2 className="big">Brasileirão Serie A</h2>
            <div className={styles["banner__info"]}>
              <p>
                <span>
                  <img src={brazil} alt="brazil" />
                </span>
                Brasil
              </p>
              <p>
                {calendarIcon}
                02/10/2026
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["detail__info"]}>
        <p>
          {usersIcon}
          15.420 apostadores
        </p>
        <p>
          {cashIcon}
          $2.847.000,00
        </p>
      </div>
      <div className={styles["detail__desc"]}>
        <p>
          Eleição presidencial brasileira para escolher o próximo presente da
          República
        </p>
      </div>
      <div className={styles["detail__row"]}>
        {sportDetailList.map((item) => (
          <DetailItem itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default Detail;
