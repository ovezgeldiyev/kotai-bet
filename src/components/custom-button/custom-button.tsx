import classNames from "classnames";
import styles from "./custom-button.module.scss";
import type { MouseEventHandler, ReactNode } from "react";
const CustomButton = ({
  styleType,
  title,
  type,
  icon,
  onClick,
}: {
  styleType?: string;
  title?: string;
  icon?: ReactNode;
  type?: "button" | "submit" | "reset" | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.dark]: styleType === "dark",
        [styles.solid]: styleType === "solid",
        [styles.uniq]: styleType === "uniq",
        [styles.light]: styleType === "light",
        [styles.brown]: styleType === "brown",

      })}
      type={type}
    >
      <span>
        {title} {icon}{" "}
      </span>
    </button>
  );
};
export { CustomButton };
