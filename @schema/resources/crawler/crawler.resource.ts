import { z } from 'zod';
import { number, object, string } from '@schema/zod';

// ---------- Count maps ----------
// crawler_logs.count    -> { error, warning, ... }
// crawler_outputs.count -> { new, update, repeat, ... }
export const ZCrawlerCount = z.record(z.string(), z.number());
export type TCrawlerCount = z.infer<typeof ZCrawlerCount>;

// ---------- Crawler ----------
export const ZCrawler = object({
  crawler_id: string,
  software_id: string,
  version: number,
  config: string,
  name: string,
  instructions: string,
  status: string,
  schedule: string,
  created_at: number,
  updated_at: number,
  last_run_at: number.nullable(),
});
export type TCrawler = z.infer<typeof ZCrawler>;

// ---------- Crawler Target Software ----------
export const ZCrawlerTargetSoftware = object({
  software_id: string,
  version: string,
  name: string,
  config: string,
  created_at: number,
  updated_at: number,
});
export type TCrawlerTargetSoftware = z.infer<typeof ZCrawlerTargetSoftware>;

// ---------- Crawler Log ----------
export const ZCrawlerLog = object({
  crawler_id: string,
  created_at: number,
  log_id: string,
  file_url: string,
  count: ZCrawlerCount,
  message: string,
});
export type TCrawlerLog = z.infer<typeof ZCrawlerLog>;

// ---------- Crawler Output ----------
export const ZCrawlerOutput = object({
  crawler_id: string,
  created_at: number,
  output_id: string,
  file_url: string,
  size_bytes: number,
  count: ZCrawlerCount,
});
export type TCrawlerOutput = z.infer<typeof ZCrawlerOutput>;
