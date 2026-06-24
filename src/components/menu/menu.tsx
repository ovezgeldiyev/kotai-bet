import { NavLink } from "react-router-dom";
import styles from "./menu.module.scss";
import {
  menuIcon1,
  menuIcon2,
  menuIcon3,
  menuIcon4,
  menuIcon5,
} from "@/constants/SVG";

const Menu = () => {
  return (
    <div className={styles["menu"]}>
      <NavLink to="/" className={styles["menu__link"]}>
        {menuIcon1}
        <p>Início</p>
      </NavLink>
      <NavLink to="/politics" className={styles["menu__link"]}>
        {menuIcon2}
        <p>Política</p>
      </NavLink>
      <NavLink to="/carteira" className={styles["menu__link"]}>
        {menuIcon3}
        <p>Carteira</p>
      </NavLink>
      <NavLink to="/apostas" className={styles["menu__link"]}>
        {menuIcon4}
        <p>Apostas</p>
      </NavLink>
      <NavLink to="/earnings" className={styles["menu__link"]}>
        {menuIcon5}
        <p>Perfil</p>
      </NavLink>
    </div>
  );
};

export { Menu };
