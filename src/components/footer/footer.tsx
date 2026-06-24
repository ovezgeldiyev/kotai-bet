import { Link } from "react-router-dom";
import styles from "./footer.module.scss";
import {
  chevronBottom,
  electionsIcon,
  esportesIcon,
  eSportIcon,
} from "@/constants/SVG";
const Footer = () => {
  return (
    <div className={styles["footer"]}>
      <div className="auto__container uniq">
        <div className={styles["footer__content"]}>
          <div className={styles["footer__content-logo"]}>KOTAIBET</div>
          <p>
            Na KotaiBet, o princípio norteador da nossa empresa é estabelecer
            relacionamentos positivos e duradouros com nossos clientes e com a
            comunidade de jogos online.
          </p>
        </div>
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-links"]}>
            <Link to="" className={styles["footer__inner-item"]}>
              <span>
                {esportesIcon}
                Esportes
              </span>
              {chevronBottom}
            </Link>
            <Link to="" className={styles["footer__inner-item"]}>
              <span>
                {electionsIcon}
                Eleições
              </span>
              {chevronBottom}
            </Link>
            <Link to="" className={styles["footer__inner-item"]}>
              <span>
                {eSportIcon}
                E-sports
              </span>
              {chevronBottom}
            </Link>
          </div>
          <div className={styles["footer__inner-links"]}>
            <h6>Links rápidos</h6>
            <Link className={styles["footer__inner-link"]} to={""}>
              Ajuda e suporte
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Esportes
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Brasileirão
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Ao Vivo
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Notícias
            </Link>
          </div>
          <div className={styles["footer__inner-links"]}>
            <h6>Sobre a Kotai Bet</h6>
            <Link className={styles["footer__inner-link"]} to={""}>
              Política de Jogo Responsável
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Regras
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Política de Privacidade
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Termos e condições
            </Link>
            <Link className={styles["footer__inner-link"]} to={""}>
              Convidar um amigo
            </Link>{" "}
            <Link className={styles["footer__inner-link"]} to={""}>
              Tutorial de Crypto
            </Link>
          </div>
        </div>
        <div className={styles["footer__copy"]}>
          <div className={styles["footer__copy-date"]}>
            15/11/2025, 09:29:39
          </div>
          <p>Copyright ©2025 KotaiBet.com All rights reserved</p>
        </div>
      </div>
    </div>
  );
};

export { Footer };
