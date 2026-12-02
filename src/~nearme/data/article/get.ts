import { getQrFile } from '@config/i18n';
import type {
  NearmeQrArticle,
  NearmeQrFile,
} from '~nearme/data/type/nearmeQr.type';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[-\s]+/g, '-');

export type NearmeArticle = {
  topic: string;
  article: NearmeQrArticle & { url: string };
  bodyHtml: string;
};

/** Resolves `undefined` when the article or its body is missing. */
export const getNearmeArticle = async (
  ln: TLanguageISO,
  articleId: string,
  cityName: string
): Promise<NearmeArticle | undefined> => {
  // ids come from the URL: only allow the CMS id shape in file names
  if (!/^[\w-]+$/.test(articleId)) return;

  const [categories, body] = await Promise.all([
    getQrFile<NearmeQrFile>('nearme.json', ln, true),
    getQrFile(`nearme-${articleId}.html`, ln),
  ]);
  if (!categories || body === undefined) return;

  for (const category of categories) {
    const article = category.qa.find((item) => item.id === articleId);
    if (!article) continue;
    const q = article.q.replaceAll('{{city}}', cityName);
    return {
      topic: category.topic,
      article: {
        ...article,
        q,
        url: slugify(q),
        m: {
          ...article.m,
          brief: article.m.brief.replaceAll('{{city}}', cityName),
        },
      },
      bodyHtml: body.replaceAll('{{city}}', cityName),
    };
  }
};
