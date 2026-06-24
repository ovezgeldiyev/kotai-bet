import React from "react";
import styles from "./side.module.scss";
import SidebarDropdown from "@/components/sidebar-dropdown/sidebar-dropdown";

type SideProps = {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
};

const Side = ({ activeTab, setActiveTab }: SideProps) => {
  return (
    <div className={styles["side"]}>
      <div className={styles["side__tabs"]}>
        <button
          type="button"
          className={activeTab === 0 ? styles["active"] : ""}
          onClick={() => setActiveTab(0)}
        >
          Popular
        </button>
        <button
          type="button"
          className={activeTab === 1 ? styles["active"] : ""}
          onClick={() => setActiveTab(1)}
        >
          Abertos
        </button>
        <button
          type="button"
          className={activeTab === 2 ? styles["active"] : ""}
          onClick={() => setActiveTab(2)}
        >
          Encerrando
        </button>
      </div>
      <SidebarDropdown title="Esportes">
        <div className={styles["sideItem__list"]}>
          <a href="#">Futebol</a>
          <a href="#">Tênis</a>
          <a href="#">Basquete</a>
          <a href="#">Vôlei</a>
          <a href="#">Esportes Virtuais (E-sports)</a>
        </div>
      </SidebarDropdown>
      <SidebarDropdown title="Campeonatos e Ligas">
        <div className={styles["sideItem__list"]}>
          <a href="#">Brasileirão Série A</a>
          <a href="#">Brasileirão Série B</a>
          <a href="#">Copa Sul Americana</a>
          <a href="#">Premier League (Inglês)</a>
          <a href="#">La Liga (Espanhol)</a>
          <a href="#">Serie A (Italiano)</a>
          <a href="#">Ligue 1 (França)</a>
          <a href="#">Bundesliga (Alemanha)</a>
          <a href="#">UEFA Champions League</a>
          <a href="#">NBA (EUA)</a>
          <a href="#">NFL (EUA)</a>
          <a href="#">Fórmula 1</a>
        </div>
      </SidebarDropdown>

      <div className={styles["side__list"]}>
        <a href="#">Tutorial de Crypto</a>
        <a href="#">Convidar um amigo</a>
        <a href="#">Política de Jogo Responsável</a>
        <a href="#">Ajuda e suporte</a>
        <a href="#">Notícias</a>
        <a href="#">Regras</a>
        <a href="#">Política de Privacidade</a>
        <a href="#">Termos e condições</a>
      </div>
    </div>
  );
};

export default Side;
