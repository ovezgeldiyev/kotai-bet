import React from "react";
import styles from "./info.module.scss";
import { chevronSm } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { popularBetsList } from "@/constants/modul";

export interface InfoListItem {
  id: string;
  avatar: string;
  name: string;
  rate: string | number;
}

export interface InfoItemData {
  id: string;
  country: string;
  type: string;
  date: string;
  list: InfoListItem[];
}

interface InfoItemProps {
  itemData: InfoItemData;
  onOpenDetail: () => void;
}

const InfoItem: React.FC<InfoItemProps> = ({ itemData, onOpenDetail }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__top"]}>
        <div className={styles["infoItem__title"]}>
          <p>{itemData.country}</p>
          {chevronSm}
          <p>{itemData.type}</p>
        </div>
        <div className={styles["infoItem__date"]}>
          <p>{itemData.date}</p>
        </div>
      </div>

      <div className={styles["infoItem__col"]}>
        {itemData.list.map((item) => (
          <div className={styles["infoItem__row"]} key={item.id}>
            <span>
              <img src={item.avatar} alt="avatar" />
            </span>
            <h6>{item.name}</h6>
            <p>{item.rate}%</p>
          </div>
        ))}
      </div>

      <div className={styles["infoItem__foot"]}>
        <CustomButton
          onClick={onOpenDetail}
          styleType="primary"
          title="Ver mais detalhes e apostar"
        />
      </div>
    </div>
  );
};

interface InfoProps {
  onOpenDetail: () => void;
}

const Info: React.FC<InfoProps> = ({ onOpenDetail }) => {
  return (
    <div className={styles["info"]}>
      <h4>Popular</h4>

      <div className={styles["info__row"]}>
        {popularBetsList.map((item) => (
          <InfoItem
            key={item.id}
            itemData={item}
            onOpenDetail={onOpenDetail}
          />
        ))}
      </div>
    </div>
  );
};

export default Info;
