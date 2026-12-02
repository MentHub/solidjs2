import { array, object, z } from '@schema/zod';
import { ZUserResource } from '../user/user.resource';
import { ZMeetingMessageResource } from './meeting-message.resource';

export const ZConversationMessagesResource = object({
  messages: array(ZMeetingMessageResource),
  user: ZUserResource,
});
export type TConversationMessagesResource = z.infer<
  typeof ZConversationMessagesResource
>;
