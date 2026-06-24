import type { ChangeEventHandler } from "react";
import styles from "./form-field.module.scss";
import classNames from "classnames";
import { dateIcon } from "@/constants/SVG";
const FormField = ({
  error,
  errorText,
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
  errorText?: string;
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
      {type === "date" && (
        <div className={styles["input__date"]}>{dateIcon}</div>
      )}
      {error && <p className={styles["error"]}>{errorText}</p>}
    </div>
  );
};
export { FormField };
