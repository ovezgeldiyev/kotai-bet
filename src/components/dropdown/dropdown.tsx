import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./dropdown.module.scss";

// Define prop types
interface DropdownProps {
  active: boolean;
  setActive: (active: boolean) => void;
  children: ReactNode;
  btnInner: ReactNode;
  size?: "comment" | "med";
}

const Dropdown = ({
  active,
  setActive,
  children,
  btnInner,
  size,
}: DropdownProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleWindowClick = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setActive(false);
      }
    };

    if (active) {
      window.addEventListener("click", handleWindowClick);
    }

    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, [active, setActive]);

  return (
    <div
      ref={wrapperRef}
      className={classNames(styles.dropdown, {
        [styles.active]: active,
      })}
    >
      <div
        className={classNames(styles.dropdown__btn, {
          [styles.comment]: size === "comment",
        })}
        onClick={() => setActive(!active)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActive(!active);
          }
        }}
      >
        {btnInner}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className={classNames(styles.dropdown__options, {
              [styles.med]: size === "med",
            })}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Dropdown };
