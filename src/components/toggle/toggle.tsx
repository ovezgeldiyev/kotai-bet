import styles from "./toggle.module.scss";
import type { ChangeEventHandler } from "react";

type ToggleProps = {
  title?: string;
  text?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};

const Toggle = ({
  title,
  text,
  checked,
  defaultChecked,
  onChange,
}: ToggleProps) => {
  return (
    <label className={styles["toggle"]}>
      <div className={styles["toggle__content"]}>
        <h6>{title}</h6>
        <p>{text}</p>
      </div>
      <div className={styles["toggle__box"]}>
        <input
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={onChange}
        />
        <span></span>
      </div>
    </label>
  );
};

export { Toggle };
