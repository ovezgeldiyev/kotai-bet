import styles from "./account.module.scss";
import avatar from "@/assets/images/avatar.webp";
const Account = () => {
  return (
    <div className={styles["account"]}>
      <div className={styles["account__btn"]}>
        <img src={avatar} alt="Avatar" />
      </div>
    </div>
  );
};

export { Account };
