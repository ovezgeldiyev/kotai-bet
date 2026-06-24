import React from "react";
import styles from "./error-popup.module.scss";
import {
  chevronBottom,
  closeCircle,
  closeIcon,
  copyIcon,
  logoutIcon,
  shareIcon,
  ticketIcon,
  withdrawIcon,
} from "@/constants/SVG";
import { CustomButton } from "../custom-button";

type Bet = {
  event: string;
  value: string;
  option: string;
  network: string;
  status: string;
};
type Balance = {
  necessary: string;
  available: string;
  tax: string;
};
type Cause = {
  reasons: string[];
  solutions: string[];
};
type TechnicalDetails = {
  timestamp: string;
  nonce: string;
  gasLimit: string;
};
type AddressInfo = {
  label: string;
  value: string;
  copy?: boolean;
  share?: boolean;
  readonly?: boolean;
};
type ErrorItem = {
  id: string;
  title: string;
  text?: string;
  bet: Bet[];
  balance: Balance[];
  cause: Cause;
  technical: TechnicalDetails;
  addresses: AddressInfo[];
};

interface ErrorPopupProps {
  list: ErrorItem[];
  onClose?: () => void;
}

const ErrorPopup: React.FC<ErrorPopupProps> = ({ list, onClose }) => {
  const [openFaq, setOpenFaq] = React.useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };
  return (
    <div className={styles["popup"]}>
      <div className={styles["popup__inner"]}>
        <div className={styles["popup__inner-close"]} onClick={onClose}>
          {closeIcon}
        </div>

        {list.map((item) => (
          <div key={item.id}>
            <div className={styles["popup__title"]}>
              <span>{closeCircle}</span>
              <h4>{item.title}</h4>
              {item.text && <p>{item.text}</p>}
            </div>
            {item.bet.map((b, index) => (
              <div key={index} className={styles["bet"]}>
                <div className={styles["bet__top"]}>
                  <h6>Detalhes da aposta Vencedora</h6>
                  <div className={styles["bet__status"]}>
                    <span>{b.status}</span>
                  </div>
                </div>
                <div className={styles["bet__row"]}>
                  <div className={styles["bet__item"]}>
                    <p>Evento</p>
                    <h6>{b.event}</h6>
                  </div>
                  <div className={styles["bet__item"]}>
                    <p>Valor</p>
                    <h6>{b.value}</h6>
                  </div>
                  <div className={styles["bet__item"]}>
                    <p>Opção</p>
                    <h6>{b.option}</h6>
                  </div>
                  <div className={styles["bet__item"]}>
                    <p>Rede</p>
                    <h6>{b.network}</h6>
                  </div>
                </div>
              </div>
            ))}
            {item.balance.map((b, index) => (
              <div key={index} className={styles["balance"]}>
                <div className={styles["balance__title"]}>
                  <h6>Informação de Saldo</h6>
                </div>
                <div className={styles["balance__row"]}>
                  <h6>Necessário</h6>
                  <p>{b.necessary}</p>
                </div>
                <div className={styles["balance__row"]}>
                  <h6>Disponível</h6>
                  <p>{b.available}</p>
                </div>
                <div className={styles["balance__row"]}>
                  <h6>Taxa de Gas</h6>
                  <p>{b.tax}</p>
                </div>
              </div>
            ))}
            <div className={styles["faq"]}>
              <div
                className={`${styles["faq__head"]} ${
                  openFaq === item.id ? styles["active"] : ""
                }`}
                onClick={() => toggleFAQ(item.id)}
              >
                <h6>Detalhes técnicos</h6>
                <span>{chevronBottom}</span>
              </div>

              {openFaq === item.id && (
                <div className={styles["faq__body"]}>
                  <div className={styles["details"]}>
                    <div className={styles["details__title"]}>
                      <p>Mensagem de Erro Completa</p>
                    </div>

                    <div className={styles["details__item"]}>
                      <p>Timestamp</p>
                      <h6>{item.technical.timestamp}</h6>
                    </div>

                    <div className={styles["details__item"]}>
                      <p>Nonce</p>
                      <h6>{item.technical.nonce}</h6>
                    </div>

                    <div className={styles["details__item"]}>
                      <p>Gas Limit</p>
                      <h6>{item.technical.gasLimit}</h6>
                    </div>
                  </div>

                  <div className={styles["address"]}>
                    {item.addresses.map((addr, idx) => (
                      <div key={idx} className={styles["address__item"]}>
                        <p>{addr.label}</p>

                        <div className={styles["address__input"]}>
                          <input
                            type="text"
                            defaultValue={addr.value}
                            readOnly={addr.readonly}
                          />
                          <div className={styles["address__buttons"]}>
                            {addr.copy && (
                              <button type="button">{copyIcon}</button>
                            )}
                            {addr.share && (
                              <button type="button">{shareIcon}</button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className={styles["cause"]}>
              <div className={styles["cause__col"]}>
                <h6>Possíveis Causas</h6>
                <ul>
                  {item.cause.reasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
              </div>

              <div className={styles["cause__col"]}>
                <h6>Como Resolver</h6>
                <ul>
                  {item.cause.solutions.map((solution, idx) => (
                    <li key={idx}>{solution}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles["support"]}>
              <h5>Precisa de Suporte?</h5>
              <a href="#" className={styles["supportItem"]}>
                <span>{ticketIcon}</span>
                <p>Como conectar minha carteira?</p>
              </a>
              <a href="#" className={styles["supportItem"]}>
                <span>{withdrawIcon}</span>
                <p>Carteiras suportadas</p>
              </a>
              <a href="#" className={styles["supportItem"]}>
                <span>{logoutIcon}</span>
                <p>Suporte técnico</p>
              </a>
            </div>
            <div className={styles["popup__foot"]}>
              <CustomButton
                onClick={() => {}}
                styleType="brown"
                title="Voltar"
              />
              <CustomButton
                onClick={() => {}}
                styleType="primary"
                title="Tentar novamente"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ErrorPopup;
