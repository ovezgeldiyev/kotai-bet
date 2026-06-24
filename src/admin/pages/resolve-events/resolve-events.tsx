import Info from "./components/info";
import styles from "./resolve-events.module.scss";
import Events from "./components/events";
const ResolveEvents = () => {
  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          <Info />
          <Events />
        </div>
      </div>
    </div>
  );
};

export default ResolveEvents;
