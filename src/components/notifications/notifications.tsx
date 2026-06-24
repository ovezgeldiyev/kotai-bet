import React, { type ReactNode } from "react";
import styles from "./notifications.module.scss";
import { closeSm } from "@/constants/SVG";
import { CustomButton } from "../custom-button";
import { notificationsList } from "@/constants/modul";
import { motion } from "framer-motion";

export interface NotifItemData {
  id: string;
  icon: ReactNode;
  title: string;
  time: string;
  text: string;
  link: string;
  button: string;
}

interface Props {
  itemData: NotifItemData;
}

const EventsItem: React.FC<Props> = ({ itemData }) => {
  return (
    <div className={styles["notifItem"]}>
      <div className={styles["notifItem__top"]}>
        <h6>
          {itemData.icon}
          {itemData.title}
        </h6>
        <p>{itemData.time} atrás</p>
      </div>
      <div className={styles["notifItem__content"]}>
        <p>{itemData.text}</p>
        <a href={itemData.link}>{itemData.button}</a>
      </div>
    </div>
  );
};

interface NotificationsProps {
  close: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ close }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles["notif"]}
      onClick={close}
    >
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className={styles["notif__inner"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["notif__inner-top"]}>
          <h5>Notificações</h5>
          <div className={styles["notif__inner-close"]} onClick={close}>
            {closeSm}
          </div>
        </div>

        <div className={styles["notif__inner-col"]}>
          {notificationsList.map((item) => (
            <EventsItem itemData={item} key={item.id} />
          ))}
        </div>

        <div className={styles["notif__inner-foot"]}>
          <CustomButton
            onClick={() => {}}
            styleType="primary"
            title="Ver mais"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Notifications;
