import { number, object, string, z } from '@schema/zod';

const ZRoomParticipant = z.discriminatedUnion('type', [
  object({
    type: z.literal('profile'),
    name: string,
    profileId: string,
    picture: string,
  }),
  object({
    type: z.literal('card'),
    name: string,
    profileId: string,
    cardId: string,
    picture: string,
    designation: string,
    company: string,
  }),
]);

const ZChatsListRoomMembers = z.discriminatedUnion('type', [
  object({
    type: z.literal('profile'),
    name: string,
    pic: string,
    profileId: string,
  }),
  object({
    type: z.literal('card'),
    name: string,
    pic: string,
    cardId: string,
  }),
]);

const ZLastChatMessage = object({
  text: string,
  by: string,
  at: number,
});

export const ZMyChats = z.object({
  room_id: string,
  card_id: string,
  last_message: ZLastChatMessage,
  participant: ZChatsListRoomMembers,
  message_index_read: number,
});

export type TMyChats = z.infer<typeof ZMyChats>;

export const ZChatRoom = object({
  room_id: string,
  room_messages_counter: number,
  participant: ZRoomParticipant,
});

export type TChatRoom = z.infer<typeof ZChatRoom>;

export const ZChatNewMessage = {
  req: object({
    content: string,
    messageId: string,
  }),
};

export type TChatNewMessage = z.infer<typeof ZChatNewMessage>;

export const ZChatRoomMessage = object({
  message_index: number,
  message_id: string,
  content: string,
  by: string,
  at: number,
});

export type TChatRoomMessage = z.infer<typeof ZChatRoomMessage>;
