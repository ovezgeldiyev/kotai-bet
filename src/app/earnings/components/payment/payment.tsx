import styles from "./payment.module.scss";
import {
  logoutIcon,
  padlockIcon,
  shareIcon,
  solana,
  ticketIcon,
  warningIcon,
  withdrawIcon,
} from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { motion } from "framer-motion";

const Payment = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["payment"]}
    >
      <div className={styles["payment__top"]}>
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
            styleType="primary"
            title="Sacar ($255.09 USDT)"
          />
        </div>
        <div className={styles["payment__button"]}>
          <CustomButton
            onClick={() => {}}
            styleType="solid"
            title="Editar Valor"
          />
        </div>
      </div>
      <div className={styles["warn"]}>
        <div className={styles["warnCard"]}>
          <div className={styles["warnCard__icon"]}>{warningIcon}</div>
          <h6>Endereço de Saque</h6>
          <p>
            Como você apostou usando EVM, seus saques serão enviados para o
            endereço Solana configurado acima. Certifique-se de que você tem
            acesso a esta carteira atualmente, para evitar quaisquer problemas.
          </p>
        </div>
        <div className={styles["warnCard"]}>
          <div className={styles["warnCard__icon"]}>{padlockIcon}</div>
          <h6>Segurança em Primeiro Lugar</h6>
          <p>
            Nunca compartilhe sua frase de recuperação. A KOTAIbet nunca
            solicitará suas chaves privadas. Sempre verifique se você está no
            site oficial antes de conectar sua carteira.
          </p>
        </div>
      </div>
      <div className={styles["support"]}>
        <h5>Precisa de Suporte?</h5>
        <a href="#" className={styles["supportItem"]}>
          <span>{ticketIcon}</span>
          <p>Como conectar minha carteira?</p>
        </a>
        <a href="#" className={styles["supportItem"]}>
          <span>{withdrawIcon}</span>
          <p>Carteiras suportadas</p>
        </a>
        <a href="#" className={styles["supportItem"]}>
          <span>{logoutIcon}</span>
          <p>Suporte técnico</p>
        </a>
      </div>
    </motion.div>
  );
};

export default Payment;
