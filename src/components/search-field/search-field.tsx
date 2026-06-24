import type { ChangeEventHandler } from "react";
import styles from "./search-field.module.scss";
import classNames from "classnames";
import { searchIcon } from "@/constants/SVG";
const SearchField = ({
  error,
  value,
  defaultValue,
  type,
  placeholder,
  onChange,
  disabled,
  required,
  maxLength,
}: {
  error?: boolean;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  type?: "text" | "email" | "number" | "name" | "date";
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  disabled?: boolean;
  label?: string;
  required?: boolean;
  maxLength?: number;
}) => {
  return (
    <div
      className={classNames(styles["input"], {
        [styles.error]: error,
      })}
    >
      <input
        maxLength={maxLength}
        disabled={disabled}
        type={type ? type : "text"}
        placeholder={placeholder ? placeholder : ""}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required}
      />
      <button type="button" className={styles["input__icon"]}>
        {searchIcon}
      </button>
    </div>
  );
};
export { SearchField };
