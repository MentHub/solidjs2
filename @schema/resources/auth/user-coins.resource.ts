export type TUserCoinsResource = {
  user_coins: number;
  tasks: {
    account_setup_coins: number;
    refer: { count: number; per_refer_coins: number };
    card: number;
  };
};
