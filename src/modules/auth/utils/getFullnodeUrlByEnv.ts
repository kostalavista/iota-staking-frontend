import { getFullnodeUrl } from '@iota/iota-sdk/client';

import { Env } from 'modules/common';

const iotaNetworks = {
  dev: 'testnet',
  stage: 'testnet',
  prod: 'mainnet',
};

export function getFullnodeUrlByEnv(env: Env) {
  return getFullnodeUrl(iotaNetworks[env]);
}
