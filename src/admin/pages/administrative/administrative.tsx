import { CustomButton } from "@/components/custom-button";
import styles from "./administrative.module.scss";
import {
  categoryIcon,
  eventIcon,
  politicIcon,
  sportIcon,
} from "@/constants/SVG";
import { useNavigate } from "react-router-dom";
const Administrative = () => {
  const navigate = useNavigate();

  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          <div className={styles["layout__head"]}>
            <h5>Painel Administrativo</h5>
            <div className={styles["layout__head-btns"]}>
              <CustomButton
                onClick={() => navigate("/admin/create-event")}
                styleType="primary"
                title="Criar Evento"
              />
              <CustomButton
                onClick={() => navigate("/admin/resolve-events")}
                styleType="secondary"
                title="Resolver Eventos"
              />
            </div>
          </div>
          <div className={styles["layout__row"]}>
            <div className={styles["layout__item"]}>
              <div className={styles["layout__item-inner"]}>
                <div className={styles["layout__item-icon"]}>{sportIcon}</div>
                <div className={styles["layout__item-content"]}>
                  <h6>Capa Esporte</h6>
                  <p className="sm">
                    Edite a capa principal que é a página inicial do site
                  </p>
                </div>
              </div>
              <div className={styles["layout__item-action"]}>
                <CustomButton
                  onClick={() => navigate("/admin/edit-sport")}
                  title="Gerenciar Capas"
                  styleType="dark"
                />
              </div>
            </div>
            <div className={styles["layout__item"]}>
              <div className={styles["layout__item-inner"]}>
                <div className={styles["layout__item-icon"]}>{politicIcon}</div>
                <div className={styles["layout__item-content"]}>
                  <h6>Capa Política</h6>
                  <p className="sm">
                    Edite a capa de política que é exibida ao alterar a aba na
                    página inicial
                  </p>
                </div>
              </div>
              <div className={styles["layout__item-action"]}>
                <CustomButton
                  onClick={() => navigate("/admin/edit-politica")}
                  title="Gerenciar Capas"
                  styleType="dark"
                />
              </div>
            </div>
            <div className={styles["layout__item"]}>
              <div className={styles["layout__item-inner"]}>
                <div className={styles["layout__item-icon"]}>
                  {categoryIcon}
                </div>
                <div className={styles["layout__item-content"]}>
                  <h6>Categorias em Destaque</h6>
                  <p className="sm">
                    Selecione e ordene as categorias que aparecem na fela
                    inicial.
                  </p>
                </div>
              </div>
              <div className={styles["layout__item-action"]}>
                <CustomButton
                  onClick={() => navigate("/admin/edit-category")}
                  title="Editar Categorias"
                  styleType="dark"
                />
              </div>
            </div>
            <div className={styles["layout__item"]}>
              <div className={styles["layout__item-inner"]}>
                <div className={styles["layout__item-icon"]}>{eventIcon}</div>
                <div className={styles["layout__item-content"]}>
                  <h6>Eventos Especiais</h6>
                  <p className="sm">
                    Atualize banners e Informações de eventos ativos, como as
                    eleições presidenciais.
                  </p>
                </div>
              </div>
              <div className={styles["layout__item-action"]}>
                <CustomButton
                  onClick={() => navigate("/admin/edit-event")}
                  title="Gerenciar Eventos"
                  styleType="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Administrative;
