import { array, boolean, number, object, string, z } from '@schema/zod';

const ZPostContentSimpleSchema = object({
  type: z.literal('simple'),
  text: string,
});

const ZPostContentSchema = z.discriminatedUnion('type', [
  ZPostContentSimpleSchema,
]);
export type TPostContentSchema = z.infer<typeof ZPostContentSchema>;

export const ZPostsPostCoreResource = object({
  post_id: string,
  content: ZPostContentSchema,
  attachments: array(object({ type: string, path: string })),
  state: z.enum(['draft', 'active', 'deleted']),
  created_at: number,
});
export type TPostsPostCoreResource = z.infer<typeof ZPostsPostCoreResource>;

export const ZPostsPostExtraResource = object({
  // mentions: array(string),
  // hashtags: array(string),
  // stats: object({}),
});
export type TPostsPostExtraResource = z.infer<typeof ZPostsPostExtraResource>;

export const ZPostsPostAuthorResource = object({
  self: boolean,
  id: string,
  name: string,
  brief: string,
  pic: string,
  type: z.enum(['card', 'profile']),
});
export type TPostsPostAuthorResource = z.infer<typeof ZPostsPostAuthorResource>;

export const ZPostsPostViewResource = ZPostsPostCoreResource.extend(
  ZPostsPostExtraResource.shape
).extend({
  author: ZPostsPostAuthorResource,
});

export type TPostsPostViewResource = z.infer<typeof ZPostsPostViewResource>;

export const ZPostsNewPostResource = ZPostsPostCoreResource.extend({
  user_id: number,
  card_ids: array(string),
});
export type TPostsNewPostResource = z.infer<typeof ZPostsNewPostResource>;
