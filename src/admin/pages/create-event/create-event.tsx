import { FormField } from "@/components/form-field";
import styles from "./create-event.module.scss";
import { CustomSelect } from "@/components/custom-select";
import { categoryList } from "@/constants/modul";
import { TextField } from "@/components/text-field";
import { useState } from "react";
import { attentIcon, closeIcon, plusIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
interface Item {
  id: string;
  value: string;
}
const CreateEvent = () => {
  const [items, setItems] = useState<Item[]>([
    { id: "1", value: "Sim" },
    { id: "2", value: "Não" },
    { id: "3", value: "Empate" },
  ]);

  const addItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      value: "",
    };
    setItems((prev) => [...prev, newItem]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, value: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, value } : i)));
  };
  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["layout__inner"]}>
          <div className={styles["layout__col"]}>
            <div className={styles["input"]}>
              <p>Nome do Evento</p>
              <FormField placeholder="Ex: Flamengo vs Palmeiras" />
            </div>
            <div className={styles["input"]}>
              <p>Nome do Evento</p>
              <CustomSelect list={categoryList} />
            </div>{" "}
            <div className={styles["input"]}>
              <p>Descrição</p>
              <TextField row={11} placeholder={"Todos os Status"} />
            </div>
          </div>
          <div className={styles["layout__col"]}>
            <div className={styles["input"]}>
              <p>Data de Encerramento</p>
              <FormField placeholder="mm/dd/aaaa" type="date" />
            </div>
            <div className={styles["input"]}>
              <p>Hora de Encerramento</p>
              <FormField placeholder="mm/dd/aaaa" type="date" />
            </div>
            <div className={styles["options"]}>
              {items.map((item, index) => (
                <div key={item.id} className={styles["option"]}>
                  {/* Radio button */}
                  <div className={styles["option__circle"]}></div>
                  <div className={styles["option__input"]}>
                    <FormField
                      placeholder="ex."
                      type="text"
                      value={item.value}
                      onChange={(e) => updateItem(item.id, e.target.value)}
                    />
                  </div>
                  {index !== 0 && (
                    <button onClick={() => removeItem(item.id)}>
                      {closeIcon}
                    </button>
                  )}
                </div>
              ))}

              <button onClick={addItem} className={styles["options__btn"]}>
                <span>{plusIcon}</span>
                Adicionar outro
              </button>
            </div>
            <div className={styles["input"]}>
              <FormField placeholder={"digite outra opção"} />
            </div>
          </div>
        </div>
        <div className={styles["attent"]}>
          <div className={styles["attent__icon"]}>{attentIcon}</div>
          <div className={styles["attent__content"]}>
            <h6>Atenção</h6>
            <p>
              Uma vez criado, o evento não poderá ter suas opções alteradas.
              Certifique-se de que todas as informações estão corretas antes de
              criar.
            </p>
          </div>
        </div>
        <div className={styles["layout__action"]}>
          <CustomButton title="Visualizar" styleType="secondary" />
          <CustomButton title="Criar Evento" styleType="primary" />
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
