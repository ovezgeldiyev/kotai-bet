import { useRef, useState } from "react";
import styles from "./edit-category.module.scss";

import { FormField } from "@/components/form-field";
import { CustomSelect } from "@/components/custom-select";
import { Dropdown } from "@/components/dropdown/dropdown";
import { editIcon, plusIcon, trashIcon } from "@/constants/SVG";
import { catList, initialCards, orderList, type Card } from "@/constants/modul";
import { CustomButton } from "@/components/custom-button";
const Card = ({ card }: { card: Card }) => {
  const [bg, setBg] = useState<string | null>(card.imgSrc);

  const [active, setActive] = useState(false);
  const [title, setTitle] = useState(card.title);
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
    <div className={styles["card"]}>
      <div className={styles["card__actions"]}>
        <div className={styles["input"]}>
          <p>Título do Item</p>
          <FormField value={title} onChange={handleTitleChange} />
        </div>
        <div className={styles["input"]}>
          <p>Categoria</p>
          <CustomSelect list={catList} />
        </div>
        <div className={styles["input"]}>
          <p>Ordem</p>
          <CustomSelect  list={orderList} />
        </div>

        <p>Prévia</p>
      </div>
      <div className={styles["card__banner"]} style={{ position: "relative" }}>
        {bg ? <img src={bg} alt={title} /> : ""}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />
        <div className={styles["dropdown"]}>
          <Dropdown
            setActive={setActive}
            active={active}
            btnInner={<div className={styles["dropdownBtn"]}>{editIcon}</div>}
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
      <div className={styles["card__info"]}>
        <div className={styles["card__info-order"]}>{card.order}</div>
        <h4>
          {card.title}
          <small className={styles.banner__muted}>{card.views}</small>
        </h4>
      </div>
    </div>
  );
};
const EditCategory = () => {
  const [cards] = useState<Card[]>(initialCards);

  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          {cards.map((card, index) => (
            <Card card={card} key={index} />
          ))}
        </div>
        <div className={styles["layout__action"]}>
          <CustomButton title="Cancelar" styleType="secondary" />
          <CustomButton title="Salvar" styleType="primary" />
        </div>
      </div>
    </div>
  );
};

export default EditCategory;
