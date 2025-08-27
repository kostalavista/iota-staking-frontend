import { Env } from 'modules/common';

interface IConfig {
  stake: {
    target: `0x${string}::native_pool::stake`;
    nativePoolId: `0x${string}`;
    certMetadata: `0x${string}`;
    iotaSystemState: '0x5';
    token: string;
  };
  unstake: {
    target: `0x${string}::native_pool::unstake`;
    token: `0x${string}::cert::CERT`;
  };
  network: string;
  api: string;
}

const stageConfig: IConfig = {
  stake: {
    target:
      '0x1461ef74f97e83eb024a448ab851f980f4e577a97877069c72b44b5fe9929ee3::native_pool::stake',
    nativePoolId:
      '0xe9d03191a150269de0740c9194f0de45a560432dbc972bcb2460813ce843dcaa',
    certMetadata:
      '0xf77ffe15ad2dfd2f24553f8e94b0e7dc85450326e60e62546adb80998f56de46',
    iotaSystemState: '0x5',
    token: '0x2::iota::IOTA',
  },
  unstake: {
    target:
      '0x1461ef74f97e83eb024a448ab851f980f4e577a97877069c72b44b5fe9929ee3::native_pool::unstake',
    token:
      '0x1461ef74f97e83eb024a448ab851f980f4e577a97877069c72b44b5fe9929ee3::cert::CERT',
  },
  network: 'testnet',
  api: 'https://api.testnet.swirlstake.com',
} as const;

const prodConfig: IConfig = {
  stake: {
    target: '0xDEFINE_ME::native_pool::stake',
    nativePoolId: '0xDEFINE_ME',
    certMetadata: '0xDEFINE_ME',
    iotaSystemState: '0x5',
    token: '0x2::iota::IOTA',
  },
  unstake: {
    target: '0xDEFINE_ME::native_pool::unstake',
    token: '0xDEFINE_ME::cert::CERT',
  },
  network: 'mainnet',
  api: 'https://api.testnet.swirlstake.com',
} as const;

export function getConfig(env: Env): typeof prodConfig {
  switch (env) {
    case Env.dev:
      return stageConfig;
    case Env.stage:
      return stageConfig;
    case Env.prod:
      return prodConfig;
    default:
      throw new Error('Configuration not found');
  }
}
