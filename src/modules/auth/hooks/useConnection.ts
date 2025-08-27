import { useCallback } from 'react';

import { useConnectMutation } from '../actions/connect';
import { useDisconnectMutation } from '../actions/disconnect';
import { CONNECTION_CACHE_KEY } from '../const';

export function useConnection() {
  const [connect, { data, isLoading: isConnectLoading }] = useConnectMutation({
    fixedCacheKey: CONNECTION_CACHE_KEY,
  });

  const [dispatchDisconnect, { isLoading: isDisconnectLoading }] =
    useDisconnectMutation({
      fixedCacheKey: CONNECTION_CACHE_KEY,
    });

  const handleDisconnect = useCallback(async () => {
    if (data?.walletId) {
      await dispatchDisconnect({ walletId: data.walletId });
    }
  }, [data, dispatchDisconnect]);

  return {
    isLoading: isConnectLoading || isDisconnectLoading,
    data,
    connect,
    disconnect: handleDisconnect,
    isConnected: data?.address,
  };
}
