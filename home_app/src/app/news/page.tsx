import Header from '../components/header';
import Footer from '../components/footer';
import styles from "./news.module.css"
import Link from "next/link";
import { Suspense } from "react";
import { getNewsSummaries } from "@/app/lib/news";

export default function Home() {
  return (
      <div>
          <Header pathName={"/news"}/>
          <main id="page-content" className={`${styles.pageContent} ${styles.newsPage}`}>
              <div className={`${styles.news}`}>
                  <div className={`${styles.newsHeader}`}>
                      <div className={`${styles.content}`}>
                          <h1 className={`${styles.newsTitle}`}>
                              Новости компании ТСЖ "Ватутина, 18-2" и важные сообщения жильцам
                          </h1>
                      </div>
                  </div>
                  <div className={`${styles.newsContent}`}>
                      <div className={`${styles.content}`}>
                          <div className={`${styles.grid}`}>
                              <Suspense fallback={null}><NewsCards /></Suspense>
                          </div>
                      </div>
                  </div>
              </div>
          </main>
          <Footer/>
      </div>
  );
}

async function NewsCards() {
  const data = await getNewsSummaries();
  return data.map(item => (
    <div key={item.id} className={`${styles.box} ${styles.desktop4}`}>
        <div className={`${styles.cNewsCard}`}>
            <div className={`${styles.cNewsCardTitle}`}>
                {item.title}
                <div id="description" className={`${styles.cNewsCardText}`}>
                    <p>
                        {item.short_text}
                    </p>
                </div>
            </div>
            <Link href={`/news/${item.id}`} className={`${styles.cNewsCardLink}`}>
                Перейти
            </Link>
        </div>
    </div>
  ));
}
