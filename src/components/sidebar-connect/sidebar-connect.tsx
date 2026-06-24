import { coinsIcon } from "@/constants/SVG";
import { CustomButton } from "../custom-button";
import { motion } from "framer-motion";
import styles from "./sidebar-connect.module.scss";

const SidebarConnect = ({
  setConnect,
}: {
  setConnect: (value: boolean) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["card"]}
    >
      <div className={styles["card__top"]}>
        <div className={styles["card__icon"]}>{coinsIcon}</div>
        <div className={styles["card__title"]}>
          <h5>Conectar-se</h5>
          <p>Conecte-se usando a sua carteira</p>
        </div>
      </div>
      <div className={styles["card__network"]}>
        <p>Redes suportadas</p>
        <div className={styles["card__network-row"]}>
          <span>Ethereum</span>
          <span>Polygon</span>
          <span>BNB</span>
        </div>
      </div>
      <div className={styles["card__button"]}>
        <CustomButton
          onClick={() => {
            setConnect(true);
          }}
          styleType="light"
          title="Conectar"
        />
      </div>
    </motion.div>
  );
};

export default SidebarConnect;
