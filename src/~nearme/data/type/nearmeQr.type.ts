export type NearmeQrFile = NearmeQrCategory[];

export type NearmeQrCategory = {
  id: string;
  topic: string;
  qa: NearmeQrArticle[];
};

export type NearmeQrArticle = {
  id: string;
  q: string;
  url?: string;
  m: {
    cover_pic: string;
    search_query: string;
    activity_type: string;
    category: string;
    brief: string;
    age_month: string;
  };
};
