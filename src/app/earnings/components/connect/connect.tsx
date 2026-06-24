import React from "react";
import styles from "./connect.module.scss";
import {
  coinsIcon,
  logoutIcon,
  padlockIcon,
  ticketIcon,
  withdrawIcon,
} from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { helpList, linkList } from "@/constants/modul";
import { motion } from "framer-motion";

export interface HelpItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  link: string;
}
const Connect: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["connect"]}
    >
      <div className={styles["card"]}>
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
          <CustomButton onClick={() => {}} styleType="light" title="Conectar" />
        </div>
      </div>
      <div className={styles["warn"]}>
        <div className={styles["warnCard"]}>
          <div className={styles["warnCard__top"]}>
            <div className={styles["warnCard__icon"]}>{padlockIcon}</div>
            <h6>Segurança em Primeiro Lugar</h6>
          </div>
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
      <div className={styles["help"]}>
        <h5>Precisa de Mais Ajuda?</h5>
        <div className={styles["help__col"]}>
          {helpList.map((item: HelpItem) => (
            <a href={item.link} className={styles["helpItem"]} key={item.id}>
              <div className={styles["helpItem__icon"]}>
                <img src={item.icon} alt="icon" />
              </div>

              <div className={styles["helpItem__content"]}>
                <h6>{item.title}</h6>
                <p>{item.text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className={styles["help"]}>
        <h5>Links úteis</h5>
        <div className={styles["help__col"]}>
          {linkList.map((item: HelpItem) => (
            <a href={item.link} className={styles["helpItem"]} key={item.id}>
              <div className={styles["helpItem__icon"]}>
                <img src={item.icon} alt="icon" />
              </div>

              <div className={styles["helpItem__content"]}>
                <h6>{item.title}</h6>
                <p>{item.text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className={styles["more"]}>
        <h6>Ainda tem dúvidas?</h6>
        <p>
          Nossa equipe de suporte está sempre pronta para ajudar. Entre em
          contato conosco através de qualquer um dos canais disponíveis.
        </p>
        <CustomButton
          onClick={() => {}}
          styleType="primary"
          title="Enviar e-mail"
        />
      </div>
    </motion.div>
  );
};

export default Connect;
