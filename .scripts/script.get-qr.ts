import fs from 'fs';
import path from 'path';

const QR_DIR = path.resolve('public/qr');

type MhLang = 'en' | 'zh' | 'es' | 'fr' | 'pt' | 'ru' | 'id' | 'ja' | 'de';
const lang: MhLang[] = [
  'en',
  'es',
  'fr' /*, 'zh',  'pt', 'ru', 'id', 'ja', 'de'*/,
];

const documents: Record<string, { p: string; c: string; a: string }> = {};
const faqs: Record<string, { p: string }> = {};
const article_groups: Record<string, { p: string }> = {
  nearme: { p: 'vbNR-hbU5UZ' },
};

const main = async () => {
  fs.mkdirSync(QR_DIR, { recursive: true });
  process.chdir(QR_DIR);

  const newsProject: Record<
    string,
    Record<
      string,
      {
        status: number;
        message: string;
        category: {
          slug: string;
          label: string;
          articles:
            | 'null'
            | {
                slug: string;
                title: string;
                status: 'publish' | 'draft';
                meta: any;
              }[];
        }[];
      }
    >
  > = {};
  const newsCategories: Record<
    string,
    Record<
      string,
      {
        id: string;
        topic: string;
        qa: {
          id: string;
          q: string;
          ln?: MhLang;
        }[];
      }[]
    >
  > = {};

  for (let i = 0; i < lang.length; i++) {
    const ln = lang[i];
    fs.mkdirSync(ln, { recursive: true });

    // fetch documents
    for (let file in documents) {
      const data = await qrFetch('/rest-api/v1.0/article', {
        project: documents[file].p,
        category: documents[file].c,
        article: documents[file].a,
        language: ln,
      });
      if (data.status !== 200) {
        console.log(`${ln}/${file}.html - ${data.message}, ${data.status}`);
      }
      fs.writeFileSync(
        `${ln}/${file}.html`,
        data.status === 200
          ? data.article.content
          : `No content, ${data.status}`,
        'utf8'
      );
    }

    // fetch faq
    for (let file in faqs) {
      const data = await qrFetch('/rest-api/v1.0/project', {
        project: faqs[file].p,
        language: ln,
      });
      if (data.status !== 200) {
        console.log(`${ln}/${file}.json - ${data.message}, ${data.status}`);
      } else {
        const categories: { id: string; topic: string; qa: any }[] = [];
        data.category.forEach((cat: any) => {
          if (!cat.articles || cat.articles === 'null') return;
          const articles = cat.articles
            .filter((art: any) => art.status === 'publish')
            .map((art: any) => ({
              id: art.slug,
              q: art.title,
              a: art.body,
              m: art.meta || undefined,
            }));
          if (articles.length) {
            categories.push({ id: cat.slug, topic: cat.label, qa: articles });
          }
        });
        fs.writeFileSync(
          `${ln}/${file}.json`,
          JSON.stringify(categories, null, 1),
          'utf8'
        );
      }
    }

    // fetch news
    for (let article_group in article_groups) {
      if (!newsProject[article_group]) newsProject[article_group] = {};
      if (!newsCategories[article_group]) newsCategories[article_group] = {};

      newsProject[article_group][ln] = await qrFetch('/rest-api/v1.0/project', {
        project: article_groups[article_group].p,
        language: ln,
      });
      if (ln === 'en') {
        if (newsProject[article_group][ln].status !== 200) {
          console.log(
            `${ln}/${article_group}.json - ${newsProject[article_group][ln].message}, ${newsProject[article_group][ln].status}`
          );
        } else {
          newsCategories[article_group][ln] = [];
          newsProject[article_group][ln].category.forEach((cat) => {
            if (!cat.articles || cat.articles === 'null') return;
            const articles = cat.articles
              .filter((art) => art.status === 'publish')
              .map((art) => {
                fetchNews({
                  label: article_group,
                  project: article_groups[article_group].p,
                  category: cat.slug,
                  article: art.slug,
                  language: ln,
                });
                return { id: art.slug, q: art.title, m: art.meta || undefined };
              });
            if (articles.length) {
              newsCategories[article_group][ln].push({
                id: cat.slug,
                topic: cat.label,
                qa: articles,
              });
            }
          });
          fs.writeFileSync(
            `${ln}/${article_group}.json`,
            JSON.stringify(newsCategories[article_group][ln], null, 1),
            'utf8'
          );
        }
      } else {
        // Create a lookup map from diff_array for quick replacement
        const diffMap =
          newsProject[article_group][ln].status === 200
            ? Object.fromEntries(
                newsProject[article_group][ln].category.map((cat) => [
                  cat.slug,
                  {
                    id: cat.slug,
                    topic: cat.label,
                    qa:
                      cat.articles !== 'null'
                        ? Object.fromEntries(
                            cat.articles
                              .filter((art) => art.status === 'publish')
                              .map((art) => [
                                art.slug,
                                { id: art.slug, q: art.title, ln },
                              ])
                          )
                        : {},
                  },
                ])
              )
            : {};
        newsCategories[article_group][ln] = newsCategories[article_group][
          'en'
        ].map((cat) => {
          if (diffMap[cat.id]) {
            const articles = cat.qa.map(
              (art) => diffMap[cat.id].qa[art.id] || art
            );
            return { ...diffMap[cat.id], qa: articles };
          }
          return cat;
        });

        newsCategories[article_group][ln].forEach((cat) => {
          const articles = cat.qa;
          articles.forEach((art) => {
            fetchNews({
              label: article_group,
              project: article_groups[article_group].p,
              category: cat.id,
              article: art.id,
              language: art.ln || 'en',
              folderLanguage: ln,
            });
          });
        });
        fs.writeFileSync(
          `${ln}/${article_group}.json`,
          JSON.stringify(newsCategories[article_group][ln], null, 1),
          'utf8'
        );
      }
    }

    console.log(`Complete processing ${ln}`);
  }
};

const fetchNews = async ({
  label,
  project,
  category,
  article,
  language,
  folderLanguage,
}: {
  label: string;
  project: string;
  category: string;
  article: string;
  language: string;
  folderLanguage?: string;
}) => {
  const data = await qrFetch('/rest-api/v1.0/article', {
    project,
    category,
    article,
    language,
  });
  if (data.status !== 200) {
    console.log(
      `${folderLanguage || language}/${label}-${article}.html - ${
        data.message
      }, ${data.status}`
    );
  }
  fs.writeFileSync(
    `${folderLanguage || language}/${label}-${article}.html`,
    data.status === 200 ? data.article.content : `No content, ${data.status}`,
    'utf8'
  );
};

const qrFetch = async (path: string, postParam: any) => {
  const response = await fetch('https://questionresponder.com' + path, {
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
    method: 'POST',
    body: JSON.stringify(postParam),
  });
  return response.json();
};

main();
