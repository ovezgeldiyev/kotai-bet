import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import classNames from "classnames";
import styles from "./sidebar-dropdown.module.scss";
import { chevronBottom } from "@/constants/SVG";
const SidebarDropdown = ({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) => {
  const [active, setActive] = useState(true);

  return (
    <div className={styles["dropdown"]}>
      <div
        className={classNames(
          styles["dropdown__head"],
          active ? styles["active"] : ""
        )}
        onClick={() => setActive(!active)}
      >
        <h5>{title}</h5>
        {chevronBottom}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={styles["dropdown__body"]}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SidebarDropdown;
