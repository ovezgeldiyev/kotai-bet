import styles from "./won.module.scss";
import { medalIcon, shareIcon, solana } from "@/constants/SVG";
import award from "@/assets/images/sport/win.webp";
import { CustomButton } from "@/components/custom-button";
import telegram from "@/assets/images/sport/telegram.svg";
import instagram from "@/assets/images/sport/instagram.svg";
import whatsapp from "@/assets/images/sport/whatsapp.svg";
import { motion } from "framer-motion";

const Won = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["won"]}
    >
      <div className={styles["wonTop"]}>
        <div className={styles["wonTop__icon"]}>
          <img src={award} alt="award" />
        </div>
        <p>Você ganhou!</p>
        <h4>$ 35,67</h4>
        <div className={styles["wonTop__profit"]}>Lucro: +$ 15,67</div>
      </div>
      <div className={styles["details"]}>
        <div className={styles["details__top"]}>
          {medalIcon}
          <h6>Detalhes da aposta Vencedora</h6>
        </div>
        <div className={styles["details__item"]}>
          <p>Evento</p>
          <h6>Flamengo x Palmeiras</h6>
        </div>
        <div className={styles["details__item"]}>
          <p>Resultado Final</p>
          <h6>Vitória Flamengo</h6>
        </div>
        <div className={styles["details__item"]}>
          <p>Valor Apostado</p>
          <h6>$10,00 (0.002036056 SOL)</h6>
        </div>
        <div className={styles["details__item"]}>
          <p>Resolvido em</p>
          <h6>29/11/2025 ás 22:15</h6>
        </div>
      </div>
      <div className={styles["payment"]}>
        <div className={styles["payment__inner"]}>
          <h6>Carteira para recebimento</h6>
          <div className={styles["paymentChain"]}>
            <span>{solana}</span>
            <div className={styles["paymentChain__content"]}>
              <h6>Solana</h6>
              <p>SOL</p>
            </div>
          </div>
          <div className={styles["payment__address"]}>
            <input type="text" readOnly value={"0x742d35Cc...4C4C4C4C"} />
            <button type="button">{shareIcon}</button>
          </div>
          <div className={styles["payment__button"]}>
            <CustomButton
              onClick={() => {}}
              styleType="secondary"
              title="Sacar agora ($255.09 USDT)"
            />
          </div>
        </div>
      </div>
      <div className={styles["won__buttons"]}>
        <CustomButton
          onClick={() => {}}
          styleType="secondary"
          title="Ver Histórico"
        />
        <CustomButton
          onClick={() => {}}
          styleType="primary"
          title="Fazer nova aposta"
        />
      </div>
      <div className={styles["congrats"]}>
        <div className={styles["congrats__title"]}>
          <h6>Parabéns pela vitória!</h6>
          <p>
            Você demonstrou excelente intuição esportiva. <br />
            Continue apostando e acumulando mais vitórias na KOTAIbet!
          </p>
        </div>
        <button type="button">+50 de Experiência</button>
        <button type="button">Sequência de Vitórias: 3</button>
      </div>
      <div className={styles["won__foot"]}>
        <h6>Compartilhe sua Vitória</h6>
        <p>Mostre para seus amigos como você domina as apostas na KOTAIbet!</p>
        <div className={styles["won__social"]}>
          <a href="#">
            <img src={telegram} alt="telegram" />
          </a>
          <a href="#">
            <img src={instagram} alt="instagram" />
          </a>
          <a href="#">
            <img src={whatsapp} alt="whatsapp" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Won;
