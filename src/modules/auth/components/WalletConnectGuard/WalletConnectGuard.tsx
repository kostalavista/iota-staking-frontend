import React, { ReactNode } from 'react';
import { Button } from '@mui/material';

import { KnownDialogs, useDialog } from 'modules/dialogs';
import { globalTranslation, useTranslation } from 'modules/i18n';

import { useConnection } from '../../hooks/useConnection';

interface IWalletConnectGuardProps {
  children: ReactNode;
}

export function WalletConnectGuard({ children }: IWalletConnectGuardProps) {
  const { t, keys } = useTranslation(globalTranslation);
  const { onOpen } = useDialog(KnownDialogs.connect);

  const { isConnected, isLoading } = useConnection();

  if (!isConnected) {
    return (
      <Button
        fullWidth
        color="primary"
        disabled={isLoading}
        size="large"
        onClick={onOpen}
      >
        {t(keys.common.connectWallet)}
      </Button>
    );
  }

  return children;
}
