/* eslint-disable no-template-curly-in-string */
import { Locale } from './locales';

export const globalTranslation = {
  [Locale.en]: {
    common: {
      space: ' ',
      colon: ':',
      to: 'to',
      of: 'of',
      from: 'from',
      ok: 'ok',
      connect: 'Connect',
      disconnect: 'Disconnect',
      connectWallet: 'Connect Wallet',
      switchNetwork: 'Switch Network',
      balance: 'Balance',
      getMore: 'Get more',
      max: 'MAX',
      none: '--',
    },
    unit: {
      $: '${value}',
      tokenValue: '{value} {token}',
      percent: '{value}%',
      compact: '{value, number, ::compact-short}',
    },
    tokens: {
      native: 'IOTA',
      staked: 'stIOTA',
    },
    validation: {
      required: 'This field is required',
      numberOnly: 'Must be a number',
      min: 'The minimum amount is {value} {unit}',
      max: 'Insufficient balance',
    },
    notification: {
      connectionRecovery: 'Connection recovery error',
    },
  },
};
