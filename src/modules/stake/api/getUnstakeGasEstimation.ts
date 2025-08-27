import { IotaClient } from '@iota/iota-sdk/client';
import type { WalletAccount } from '@wallet-standard/core';
import BigNumber from 'bignumber.js';

import { Env, IOTA_DEFAULT_DIVIDER } from 'modules/common';

import { createUnstakeTransaction } from './createUnstakeTransaction';

interface IUnstakeParams {
  walletAccount: WalletAccount;
  client: IotaClient;
  amount: BigNumber;
  env: Env;
}

export async function getUnstakeGasEstimation({
  walletAccount,
  client,
  amount,
  env,
}: IUnstakeParams): Promise<{ estimatedGas: BigNumber }> {
  const { transaction } = await createUnstakeTransaction(
    env,
    walletAccount,
    amount,
    client,
  );

  transaction.setSender(walletAccount.address);

  await transaction.build({ client });

  const { budget } = transaction.getData().gasData;

  if (!budget) {
    throw new Error('Budget not defined.');
  }

  const estimatedGas = new BigNumber(budget).div(IOTA_DEFAULT_DIVIDER);

  return { estimatedGas };
}
