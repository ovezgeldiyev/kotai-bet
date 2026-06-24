import { burgerIcon, chevronLeft } from "@/constants/SVG";
import styles from "./header.module.scss";
import { Account } from "../account";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
const Header = ({
  setMenu,
  menu,
}: {
  setMenu: (value: boolean) => void;
  menu: boolean;
}) => {
  const location = useLocation();
  const [title, setTitle] = useState<string | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const pathname = location.pathname;

    // Check route segments using .includes()
    if (pathname.includes("/create-event")) {
      setTitle("create-event");
    } else if (pathname.includes("/resolve-events")) {
      setTitle("resolve-events");
    } else if (pathname.includes("/edit-sport")) {
      setTitle("edit-sport");
    } else if (pathname.includes("/edit-politica")) {
      setTitle("edit-politica");
    } else if (pathname.includes("/edit-category")) {
      setTitle("edit-category");
    } else if (pathname.includes("/edit-event")) {
      setTitle("edit-event");
    } else {
      setTitle(null); // Show logo
    }
  }, [location.pathname]);
  return (
    <div className={styles["header"]}>
      {title === "create-event" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Criar Evento
        </div>
      ) : title === "resolve-events" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Resolver Eventos
        </div>
      ) : title === "edit-sport" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Editar capa Bet
        </div>
      ) : title === "edit-politica" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Editar capa Política
        </div>
      ) : title === "edit-category" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Editar categorias <span>em destaque</span>
        </div>
      ) : title === "edit-event" ? (
        <div className={styles["header__back"]} onClick={() => navigate(-1)}>
          <i>{chevronLeft}</i> Editar capa evento
        </div>
      ) : (
        <div className={styles["header__logo"]}>KotaiBet</div>
      )}

      <div className={styles["header__buttons"]}>
        <div className={styles["address"]}>
          <span></span>
          <p>0xx25...2462</p>
        </div>
        <div className={styles["account"]}>
          <Account />
        </div>
        <div
          className={styles["burger"]}
          onClick={() => {
            if (menu) {
              setMenu(false);
            } else {
              setMenu(true);
            }
          }}
        >
          {burgerIcon}
        </div>
      </div>
    </div>
  );
};

export { Header };
