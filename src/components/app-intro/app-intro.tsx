import styles from "./app-intro.module.scss";
import { SearchField } from "../search-field";

const AppIntro = ({
  banner,
  title,
  views,
}: {
  banner: string;
  title: string;
  views: string;
}) => {
  return (
    <div className={styles["intro"]}>
      <div className="auto__container">
        <div className={styles["intro__inner"]}>
          <div className={styles["banner"]}>
            <div className={styles["banner__image"]}>
              <img src={banner} alt="banner" />
              <div className={styles["banner__image-title"]}>{title}</div>
              <div className={styles["banner__image-view"]}>{views}</div>
            </div>
          </div>
          <div className={styles["intro__inner-search"]}>
            <SearchField placeholder="Procurar" />
          </div>
        </div>
      </div>
    </div>
  );
};

export { AppIntro };
