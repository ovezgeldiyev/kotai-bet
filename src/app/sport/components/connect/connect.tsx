import styles from "./connect.module.scss";
import {
  logoutIcon,
  padlockIcon,
  ticketIcon,
  withdrawIcon,
} from "@/constants/SVG";
import Won from "../won/won";
import Bet from "../bet/bet";
import { AnimatePresence } from "framer-motion";
import SidebarConnect from "@/components/sidebar-connect/sidebar-connect";

const Connect = ({
  bet,
  setWon,
  won,
  setBet,
  setConnect,
  connect,
}: {
  bet: boolean;
  setBet: (value: boolean) => void;
  setWon: (value: boolean) => void;
  won: boolean;
  setConnect: (value: boolean) => void;
  connect: boolean;
}) => {
  return (
    <div className={styles["connect"]}>
      <div className={styles["connect__inner"]}>
        {!connect && (
          <AnimatePresence>
            <SidebarConnect setConnect={setConnect} />
          </AnimatePresence>
        )}
        {!won && (
          <>
            {connect && bet && (
              <AnimatePresence>
                <Bet setBet={setBet} setWon={setWon} />
              </AnimatePresence>
            )}
          </>
        )}
        {won && (
          <AnimatePresence>
            <Won />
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
    </div>
  );
};

export default Connect;
