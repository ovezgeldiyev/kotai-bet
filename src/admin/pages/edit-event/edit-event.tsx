import React, { useRef, useState } from "react";
import styles from "./edit-event.module.scss";
import { FormField } from "@/components/form-field";
import { Dropdown } from "@/components/dropdown/dropdown";
import { editIcon, plusIcon, trashIcon } from "@/constants/SVG";
import banner from "@/assets/images/banner.png";
import { CustomButton } from "@/components/custom-button";
import classNames from "classnames";

const EditEvent = () => {
  const [bg, setBg] = useState<string | null>(banner);
  const [title, setTitle] = useState("Eleições Presidenciais Brasil 2026");
  const [active, setActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove background image
  const handleRemoveImage = () => {
    setBg(null);
    setActive(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Open file picker
  const handleEditClick = () => {
    fileInputRef.current?.click();
    setActive(false);
  };

  // Handle title change (max 30 chars)
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 30) {
      setTitle(value);
    }
  };

  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          {/* Title Input */}
          <div className={styles["input"]}>
            <p>Título da Capa</p>
            <FormField
              placeholder="Comece a Apostar em Esportes"
              value={title}
              onChange={handleTitleChange}
              maxLength={30}
            />
          </div>
          <h6>Banner Principal</h6>
          <div
            className={classNames(styles["banner"], {
              [styles.bg]: bg,
            })}
          >
            <div className={styles["banner__image"]}>
              {bg ? <img src={bg} alt="banner" /> : ""}
              <div className={styles["banner__image-title"]}>{title}</div>
              <div className={styles["dropdown"]}>
                <Dropdown
                  setActive={setActive}
                  active={active}
                  btnInner={
                    <div className={styles["dropdownBtn"]}>{editIcon}</div>
                  }
                >
                  {bg ? (
                    <>
                      <div
                        className={styles["dropdownItem"]}
                        onClick={handleEditClick}
                      >
                        {editIcon} Editar Foto
                      </div>
                      <div
                        className={styles["dropdownItem"]}
                        onClick={handleRemoveImage}
                      >
                        {trashIcon} Remover Foto
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={styles["dropdownItem"]}
                    >
                      {plusIcon} Adicionar Foto
                    </button>
                  )}
                </Dropdown>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </div>
          <div className={styles["layout__action"]}>
            <CustomButton title="Cancelar" styleType="secondary" />
            <CustomButton title="Salvar" styleType="primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditEvent;
