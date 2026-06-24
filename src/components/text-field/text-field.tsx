import { useState, type ChangeEventHandler } from "react";
import styles from "./text-field.module.scss";
import classNames from "classnames";
const TextField = ({
  value,
  row,
  placeholder,
  onChange,
  reResize,
  disabled,
}: {
  value?: string;
  disabled?: boolean;
  row?: number;
  placeholder?: string;
  reResize?: boolean;
  onChange?: ChangeEventHandler<HTMLTextAreaElement> | undefined;
}) => {
  const [more, setMore] = useState(false);
  return (
    <div className={styles["input"]}>
      <textarea
        name=""
        id=""
        rows={row ? row : more ? 10 : 5}
        placeholder={placeholder ? placeholder : ""}
        value={value}
        onChange={onChange}
        disabled={disabled}
      ></textarea>
      {!reResize && (
        <div
          onClick={() => setMore(!more)}
          className={classNames(styles["more"], {
            [styles.active]: more,
          })}
        >
        </div>
      )}
    </div>
  );
};
export { TextField };
