import { CustomButton } from "@/components/custom-button";
import styles from "./home.module.scss";
import { Info } from "./components/info";
import Bets from "./components/bets";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          <div className={styles["layout__head"]}>
            <h5>Gestão Administrativa</h5>
            <div className={styles["layout__head-btns"]}>
              <CustomButton
                styleType="primary"
                title="Criar Evento"
                onClick={() => navigate("/admin/create-event")}
              />
              <CustomButton
                onClick={() => navigate("/admin/resolve-events")}
                styleType="secondary"
                title="Resolver Eventos"
              />
            </div>
          </div>
          <Info />
          <Bets />
        </div>
      </div>
    </div>
  );
};

export default Home;
