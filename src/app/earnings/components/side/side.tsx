import React from "react";
import styles from "./side.module.scss";
import { Toggle } from "@/components/toggle";
import { CustomSelect } from "@/components/custom-select";
import { currencyList, languageList } from "@/constants/modul";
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
          Meu Perfil
        </button>

        <button
          type="button"
          className={activeTab === 1 ? styles["active"] : ""}
          onClick={() => setActiveTab(1)}
        >
          Minhas apostas
        </button>

        <button
          type="button"
          className={activeTab === 2 ? styles["active"] : ""}
          onClick={() => setActiveTab(2)}
        >
          Sacar
        </button>

        <button
          type="button"
          className={activeTab === 3 ? styles["active"] : ""}
          onClick={() => setActiveTab(3)}
        >
          Como funciona
        </button>

        <button
          type="button"
          className={activeTab === 4 ? styles["active"] : ""}
          onClick={() => setActiveTab(4)}
        >
          Desconectar
        </button>
      </div>
      <SidebarDropdown title="Preferências">
        <div className={styles["sideItem__col"]}>
          <h5>Notificações</h5>
          <div className={styles["sideItem__toggle"]}>
            <Toggle
              title="Alertas de Resultados"
              text="Sempre que uma aposta sua for concluída, você será avisado"
              defaultChecked={true}
            />
          </div>
          <div className={styles["side__toggle"]}>
            <Toggle
              title="Alertas de Novidades"
              text="Receba notícias e dicas sobre novos jogos ou apostas"
              defaultChecked={false}
            />
          </div>
        </div>

        <div className={styles["sideItem__col"]}>
          <h5>Privacidade e Perfil</h5>
          <div className={styles["sideItem__toggle"]}>
            <Toggle
              title="Histórico de Apostas"
              text="Deixe seu histórico de apostas visível para todos"
              defaultChecked={true}
            />
          </div>
          <div className={styles["side__toggle"]}>
            <Toggle
              title="Meus Ganhos"
              text="Mostre o total de seus ganhos para outros usuários"
              defaultChecked={false}
            />
          </div>
        </div>
      </SidebarDropdown>

      <div className={styles["side__selects"]}>
        <div className={styles["side__select"]}>
          <p>Idioma</p>
          <CustomSelect list={languageList} styleType="dark" />
        </div>
        <div className={styles["side__select"]}>
          <p>Moeda</p>
          <CustomSelect list={currencyList} styleType="dark" />
        </div>
      </div>
    </div>
  );
};

export default Side;
