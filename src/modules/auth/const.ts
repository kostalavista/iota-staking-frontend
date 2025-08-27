export const CONNECTION_CACHE_KEY = '__connection';

export const WalletId = {
  iota: 'IOTA Wallet',
  nightly: 'Nightly',
};

export type WalletId = (typeof WalletId)[keyof typeof WalletId];
