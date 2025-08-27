import { IotaWalletIcon, NightlyWalletIcon } from 'modules/icons';

import { WalletId } from '../const';

const walletToIcon = {
  [WalletId.iota]: IotaWalletIcon,
  [WalletId.nightly]: NightlyWalletIcon,
};

export function getWalletIconById(walletId: WalletId) {
  return walletToIcon[walletId];
}
