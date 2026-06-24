import styles from "./connect.module.scss";
import {
  logoutIcon,
  padlockIcon,
  ticketIcon,
  withdrawIcon,
} from "@/constants/SVG";
import { AnimatePresence } from "framer-motion";
import SidebarConnect from "@/components/sidebar-connect/sidebar-connect";
export interface HelpItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  link: string;
}

const Connect = ({
  setConnect,
  connect,
}: {
  setConnect: (value: boolean) => void;
  connect: boolean;
}) => {
  return (
    <div className={styles["connect"]}>
      {!connect && (
        <AnimatePresence>
          <SidebarConnect setConnect={setConnect} />
        </AnimatePresence>
      )}

      <div className={styles["warn"]}>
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
        <h5>Precisa de ajuda?</h5>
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
    </div>
  );
};

export default Connect;
