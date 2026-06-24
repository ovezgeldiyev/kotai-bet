import { useRef, useState } from "react";
import styles from "./edit-category.module.scss";
import { initialCards, type Card } from "@/constants/modul";
const Card = ({ card }: { card: Card }) => {
  const [bg, setBg] = useState<string | null>(card.imgSrc);

  const [title] = useState(card.title);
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

  return (
    <div className={styles["card"]}>
      <div className={styles["card__banner"]} style={{ position: "relative" }}>
        {bg ? <img src={bg} alt={title} /> : ""}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />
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
      <div className={styles["layout__inner"]}>
        {cards.map((card, index) => (
          <Card card={card} key={index} />
        ))}
      </div>
    </div>
  );
};

export default EditCategory;
