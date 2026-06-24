import { Link, NavLink } from "react-router-dom";
import styles from "./sidebar.module.scss";
import { adminIcon, homeIcon, logOut, plusIcon } from "@/constants/SVG";
import type { MouseEvent } from "react";
import classNames from "classnames";

const Sidebar = ({
  setMenu,
  menu,
}: {
  setMenu: (value: boolean) => void;
  menu: boolean;
}) => {
  const closeFunc = (e: MouseEvent<HTMLDivElement>) => {
    if (e.currentTarget === e.target) setMenu(false);
  };
  return (
    <div
      className={classNames(styles["sidebar"], {
        [styles.active]: menu,
      })}
      onClick={closeFunc}
    >
      <div className={styles["sidebar__inner"]}>
        <div className={styles["sidebar__inner-group"]}>
          <div className={styles["sidebar__inner-logo"]}>KotaiBet</div>
          <nav className={styles["nav"]}>
            <div className={styles["nav__inner"]}>
              <NavLink to="/admin/home" className={styles["nav__inner-link"]}>
                {homeIcon} <span>Início</span>
              </NavLink>
              <NavLink
                to="/admin/create-event"
                className={styles["nav__inner-link"]}
              >
                {plusIcon} <span>Criar Evento</span>
              </NavLink>
              <NavLink
                to="/admin/administrative"
                className={styles["nav__inner-link"]}
              >
                {adminIcon} <span>Administrativo</span>
              </NavLink>
            </div>
          </nav>
        </div>
        <div className={styles["sidebar__inner-group"]}>
          <Link to="" className={styles["nav__inner-link"]}>
            {logOut} <span>Sair</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export { Sidebar };
