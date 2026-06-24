import styles from "./bet.module.scss";
import { ballIcon, chevronSm, closeCircle } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { motion } from "framer-motion";

const Bet = ({
  setWon,
  setBet,
}: {
  setWon: (value: boolean) => void;
  setBet: (value: boolean) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["bet"]}
    >
      <div className={styles["bet__top"]}>
        <div className={styles["bet__top-info"]}>
          <span>{ballIcon}</span>
          <h6>
            Brasil
            {chevronSm}
            Brasileirão Serie A
          </h6>
        </div>
        <div className={styles["bet__live"]}>
          <span></span> AO VIVO 51:52
        </div>
      </div>
      <div className={styles["bet__col"]}>
        <div className={styles["betItem"]}>
          <div className={styles["betItem__name"]}>
            <h6>São Paulo</h6>
            <span>3</span>
          </div>
          <p>55.5%</p>
        </div>
        <div className={styles["betItem"]}>
          <div className={styles["betItem__name"]}>
            <h6>Empate</h6>
          </div>
          <p>30.2%</p>
        </div>
        <div className={styles["betItem"]}>
          <div className={styles["betItem__name"]}>
            <h6>Palmeiras </h6>
            <span>0</span>
          </div>
          <p>14.3%</p>
        </div>
      </div>
      <div className={styles["amount"]}>
        <p>Valor apostado</p>
        <div className={styles["input"]}>
          <p>R$</p>
          <input type="number" defaultValue={"10"} min="0" />
          <button type="button">{closeCircle}</button>
        </div>
        <div className={styles["amount__row"]}>
          <button type="button">+ R$ 10</button>
          <button type="button">+ R$ 20</button>
          <button type="button">+ R$ 50</button>
        </div>
      </div>

      <div className={styles["bet__foot"]}>
        <button
          type="button"
          className={styles["bet__submit"]}
          onClick={() => {
            setWon(true);
          }}
        >
          <h6>Palmeiras</h6>
          <p>
            Fazer aposta <b> R$ 10,00</b>
          </p>
        </button>
        <CustomButton
          onClick={() => setBet(false)}
          styleType="solid"
          title="Cancelar"
        />
      </div>
    </motion.div>
  );
};

export default Bet;
