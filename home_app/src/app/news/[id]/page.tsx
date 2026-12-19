import Header from '../../components/header';
import Footer from '../../components/footer';
import styles from "./new.module.css"
import { getArticle } from "@/app/lib/news";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticle(id);

  return (
      <div>
        <Header pathName={"/news"}/>
        <div>
          <main id="page-content" className={`${styles.pageContent} ${styles.newsArticlePage}`}>
            <div className={`${styles.newsArticle}`}>
              <div className={`${styles.newsArticleHeader}`}>
                <div className={`${styles.content}`}>
                  <h1 className={`${styles.newsArticleTitle}`}>
                    {article?.title}
                  </h1>
                </div>
              </div>
              <div className={`${styles.newsArticleContent}`}>
                <div className={`${styles.content}`}>
                  <div className={`${styles.cCard} ${styles.oTypographer}`}>
                    {article?.text}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
        <Footer/>
      </div>
  );
}
