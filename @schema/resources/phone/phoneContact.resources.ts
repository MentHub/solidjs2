type Tphone = string;
type Tdevice = string;
type Tepochms = number;

export type PhoneContactsIndex = {
  meta: PhoneContactsMeta;
  contacts: Record<Tphone, PhoneContact>;
};

type PhoneContactsMeta = {
  devices: Record<Tdevice, Tepochms>;
};

type PhoneContact = {
  devices: Tdevice[];
  t: Tepochms;
  cardFound?: boolean;
};
