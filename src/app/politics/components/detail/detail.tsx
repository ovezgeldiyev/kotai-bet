import React from "react";
import styles from "./detail.module.scss";
import banner from "@/assets/images/detail/banner.webp";
import { motion } from "framer-motion";
import brazil from "@/assets/images/detail/brazil.svg";
import {
  booksIcon,
  calendarIcon,
  cashIcon,
  flagIcon,
  handIcon,
  pinIcon,
  stackIcon,
  usersIcon,
} from "@/constants/SVG";
import { detailList } from "@/constants/modul";
import { CustomButton } from "@/components/custom-button";
export interface DetailItemData {
  id: string;
  bg: string;
  avatar: string;
  name: string;
  party?: string;
  rate: string;
  betters: string;
}
interface Props {
  itemData: DetailItemData;
}
const DetailItem: React.FC<Props> = ({ itemData }) => {
  return (
    <div className={styles["detailItem"]}>
      <div className={styles["detailItem__bg"]}>
        <img src={itemData.bg} alt="bg" />
      </div>
      <div className={styles["detailItem__inner"]}>
        <div className={styles["detailItem__avatar"]}>
          <img src={itemData.avatar} alt="avatar" />
        </div>
        <div className={styles["detailItem__content"]}>
          <div className={styles["detailItem__name"]}>
            <h4>{itemData.name}</h4>
            <p>{itemData.party}</p>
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["detail"]}
    >
      <div className={styles["tabs"]}>
        <button type="button" className={styles["active"]}>
          {stackIcon}
          Todos
        </button>
        <button type="button">
          {flagIcon}
          Eleições
        </button>
        <button type="button">
          {handIcon}
          Protestos
        </button>
        <button type="button">
          {pinIcon}
          Referências
        </button>
        <button type="button">
          {booksIcon}
          Legislação
        </button>
      </div>
      <div className={styles["banner"]}>
        <div className={styles["banner__bg"]}>
          <img src={banner} alt="banner" />
        </div>
        <div className={styles["banner__inner"]}>
          <div className={styles["banner__tag"]}>Eleições</div>
          <div className={styles["banner__content"]}>
            <h2 className="big">Eleições Presidenciais Brasil 2026</h2>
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
        <p>
          {calendarIcon}
          14 Meses
        </p>
      </div>
      <div className={styles["detail__desc"]}>
        <p>
          Eleição presidencial brasileira para escolher o próximo presente da
          República
        </p>
      </div>
      <div className={styles["detail__row"]}>
        {detailList.map((item) => (
          <DetailItem itemData={item} key={item.id} />
        ))}
      </div>
      <div className={styles["detail__button"]}>
        <CustomButton
          onClick={() => {}}
          styleType="primary"
          title="Ver detalhes & apostar"
        />
      </div>
    </motion.div>
  );
};

export default Detail;
