import Link from "next/link";
import React, {JSX} from 'react';
import styles from "./footer.module.css"

const Footer: React.FC = (): JSX.Element => {
  return <>
  <footer className={styles.footer}>
    <div className={styles.content}>
      <div className={styles.footerMenus}>
        <img src="/img/logo.png" alt="logo" className={styles.footerLogo}/>
        <div className={styles.grid}>
          <div className={`${styles.box} ${styles.laptop3}`}>
            <h4 className={styles.footerTitle}>О компании</h4>
            <ul className={styles.footerMenu}>
              <li>
                <Link href="/about" className={styles.footerMenuItem}>
                  Контактная информация
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.footerMenuItem}>
                  Уставные документы
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.footerMenuItem}>
                  Реквизиты
                </Link>
              </li>
              <li>
                <Link href="/vacancies" className={styles.footerMenuItem}>
                  Вакансии
                </Link>
              </li>
            </ul>
          </div>
          <div className={`${styles.box} ${styles.laptop3}`}>
            <h4 className={styles.footerTitle}>Для жильцов</h4>
            <ul className={styles.footerMenu}>
              <li>
                <Link href="/news" className={styles.footerMenuItem}>
                  Новости
                </Link>
              </li>
              <li>
                <a href="https://lk.tsj-vatytina.stack-divo.ru" className={styles.footerMenuItem}>
                  Отправить показания
                </a>
              </li>
              <li>
                <Link href="/elevator-service-company" className={styles.footerMenuItem}>
                  Информация о компании обслуживающей лифты
                </Link>
              </li>
            </ul>
          </div>
          <div className={`${styles.box} ${styles.laptop3}`}>
            <h4 className={styles.footerTitle}>Документы</h4>
            <ul className={styles.footerMenu}>
              <li>
                <Link href="/privacy" className={styles.footerMenuItem}>
                  Политика конфиденциальности
                </Link>
              </li>
              <li>
                <Link href="/user-agreement" className={styles.footerMenuItem}>
                  Пользовательское соглашение
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className={styles.footerContacts}>
        <div className={styles.grid}>
          <div className={`${styles.box} ${styles.desktop3} ${styles.laptop4}`}>
            <span className={`${styles.footerContact} ${styles.footerContactEmail}`}>
              <div className={styles.footerContactInner}>
                <div className={styles.footerContactTitle}>эл.почта</div>
                <div className={styles.footerContactText} data-modal="#emailModal">tsgVatutina18-2@mail.ru</div>
              </div>
            </span>
          </div>
          <div className={`${styles.box} ${styles.desktop9} ${styles.laptop8}`}>
            <div className={`${styles.right}`}>
              <a href="tel: 8 495 788 45 17" className={`${styles.footerContact} ${styles.footerContactPhone}`}>
                <div className={styles.footerContactInner}>
                  <div className={styles.footerContactTitle}>по всем вопросам</div>
                  <div className={styles.footerContactText}>8 495 788 45 17</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
  </>;
};

export default Footer;