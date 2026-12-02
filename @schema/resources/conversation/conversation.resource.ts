import { number, string, z } from '@schema/zod';

const ZAttachmentSchema = z.object({
  attachmentId: string,
  type: string,
  url: string,
  thumbnail: string.optional(),
  mime: string,
  width: number.optional(),
  height: number.optional(),
  duration: number.optional(),
  size: number,
});

export type TAttachmentSchema = z.infer<typeof ZAttachmentSchema>;

const ZConversationSchema = z.object({
  conversationId: string,
  type: z.enum(['direct', 'group', 'channel', 'ai', 'support']),
  name: string,
  description: string,
  avatar: string,
  updated: number,
  lastMessageId: string.nullable(),
  lastMessageAt: z.number(),
  memberCount: z.number(),
  status: string,
});

export type TConversationSchema = z.infer<typeof ZConversationSchema>;
