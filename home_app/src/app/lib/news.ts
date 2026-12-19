import { unstable_cache } from "next/cache";
import { connection } from "next/server";
import { pool } from "./client";

type Article = { title: string; text: string };
type Summary = { id: number; title: string; short_text: string };

const readSummaries = unstable_cache(async () => {
    const { rows } = await pool.query<Summary>(
        "SELECT id, title, short_text FROM news ORDER BY date_posted DESC LIMIT 10"
    );
    return rows;
}, ["news-summaries", process.env.DB_NAME ?? ""], { revalidate: 60 });

const readArticle = unstable_cache(async (id: string) => {
    const { rows } = await pool.query<Article>(
        "SELECT title, text FROM news WHERE id = $1 LIMIT 1", [id]
    );
    return rows[0] ?? null;
}, ["news-article", process.env.DB_NAME ?? ""], { revalidate: 60 });

// Query at request time, never during the build. Keep failures outside the cache.
export async function getNewsSummaries() {
    await connection();
    try {
        return await readSummaries();
    } catch (error) {
        console.error("Could not load news summaries", error);
        return [];
    }
}

export async function getArticle(id: string) {
    await connection();
    try {
        return await readArticle(id);
    } catch (error) {
        console.error("Could not load news article", error);
        return null;
    }
}
