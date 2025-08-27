import { ReactElement } from 'react';
import { Divider } from '@mui/material';

import { Dialog, KnownDialogs, useDialog } from 'modules/dialogs';
import { useTranslation } from 'modules/i18n';

import { IotaWalletConnectButton } from '../IotaWalletConnectButton';
import { NightlyWalletConnectButton } from '../NightlyWalletConnectButton';
import { translation } from './translation';

export function WalletsDialog(): ReactElement {
  const { isOpened, onClose } = useDialog(KnownDialogs.connect);
  const { t, keys } = useTranslation(translation);

  return (
    <Dialog header={t(keys.connectWallet)} open={isOpened} onClose={onClose}>
      <div>
        <IotaWalletConnectButton />

        <Divider sx={{ visibility: 'hidden', marginBottom: 4 }} />

        <NightlyWalletConnectButton />
      </div>
    </Dialog>
  );
}
