import { number, object, string } from '@schema/zod';
import { ZMeetingMessageResource } from './meeting-message.resource';

export const ZConversationResource = object({
  conversationId: string,
  time: number,
  last_message: ZMeetingMessageResource,
});
