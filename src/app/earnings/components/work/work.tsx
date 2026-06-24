import React, { useState } from "react";
import styles from "./work.module.scss";
import questionIcon from "@/assets/images/earnings/question-icon.webp";
import { arrowLeft, searchIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { faqList as rawFaqList } from "@/constants/modul";
import { motion } from "framer-motion";

interface FAQSubItem {
  id: string;
  question: string;
  text: string;
}

interface FAQItem {
  id: string;
  icon?: React.ReactNode;
  name: string;
  questions?: string;
  title?: string;
  text?: string;
  list?: FAQSubItem[];
}

const faqList = rawFaqList as FAQItem[];

const Work: React.FC = () => {
  const [openMain, setOpenMain] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<Record<string, string | null>>({});

  const toggleMain = (id: string) => {
    setOpenMain((prev) => (prev === id ? null : id));
  };

  const toggleSub = (parentId: string, subId: string) => {
    setOpenSub((prev) => ({
      ...prev,
      [parentId]: prev[parentId] === subId ? null : subId,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={styles["work"]}
    >
      <div className={styles["work__tabs"]}>
        <div className={styles["work__back"]}>{arrowLeft}</div>
        <button type="button">Início</button>
        <button type="button">Central do Usuário</button>
        <button type="button" className={styles["active"]}>
          Como Funciona
        </button>
      </div>

      <div className={styles["workContent"]}>
        <div className={styles["workContent__icon"]}>
          <img src={questionIcon} alt="icon" />
        </div>
        <h4>Como Funciona</h4>
        <p>
          Tudo que você precisa saber sobre apostas descentralizadas na
          KOTAIbet.
        </p>
      </div>

      <div className={styles["work__search"]}>
        <div className={styles["search"]}>
          <input type="search" placeholder="Buscar tópicos " />
          <button type="button">{searchIcon}</button>
        </div>
      </div>

      <div className={styles["work__col"]}>
        {faqList.map((main) => {
          const mainOpen = openMain === main.id;

          return (
            <div className={styles["workItem"]} key={main.id}>
              <div
                className={`${styles["workItem__head"]} ${
                  mainOpen ? styles["active"] : ""
                }`}
                onClick={() => toggleMain(main.id)}
              >
                <div className={styles["workItem__icon"]}>{main.icon}</div>
                <div className={styles["workItem__title"]}>
                  <h6>{main.name}</h6>
                  <p>{main.questions}</p>
                </div>
                <span></span>
              </div>

              {mainOpen && (
                <div className={styles["workItem__body"]}>
                  <div className={styles["workItem__content"]}>
                    <h6>{main.title}</h6>
                    <p>{main.text}</p>
                  </div>

                  {Array.isArray(main.list) &&
                    main.list.map((sub) => {
                      const subOpen = openSub[main.id] === sub.id;

                      return (
                        <div className={styles["workInfo"]} key={sub.id}>
                          <div
                            className={`${styles["workInfo__head"]} ${
                              subOpen ? styles["active"] : ""
                            }`}
                            onClick={() => toggleSub(main.id, sub.id)}
                          >
                            <h6>{sub.question}</h6>
                            <span></span>
                          </div>
                          {subOpen && (
                            <div className={styles["workInfo__body"]}>
                              <p>{sub.text}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles["work__foot"]}>
        <CustomButton onClick={() => {}} styleType="uniq" title="Salvar" />
      </div>
    </motion.div>
  );
};

export default Work;
