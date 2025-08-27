import React, { ReactElement } from 'react';
import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import {
  Card,
  Copy,
  cropString,
  currentEnv,
  EXPLORER_LINK,
} from 'modules/common';
import {
  globalTranslation,
  mergeTranslations,
  useTranslation,
} from 'modules/i18n';
import { ExternalLinkIcon, StIotaTokenIcon } from 'modules/icons';
import { getConfig } from 'modules/stake';

import { translation } from './translation';

const mergedTranslation = mergeTranslations(globalTranslation, translation);

export function Info(): ReactElement {
  const { classes } = useStyles();
  const { t, keys } = useTranslation(mergedTranslation);

  const config = getConfig(currentEnv);

  const stakedTokenExplorerLink = `${EXPLORER_LINK}/object/${config.stake.certMetadata}?network=${config.network}`;

  return (
    <Card>
      <div className={classes.title}>
        <StIotaTokenIcon className={classes.token} />

        {t(keys.title, { token: t(keys.tokens.staked) })}
      </div>

      <div className={classes.description}>
        {t(keys.description, {
          token: t(keys.tokens.native),
          stakedToken: t(keys.tokens.staked),
        })}
      </div>

      <div className={classes.action}>
        <a
          className={classes.link}
          href={stakedTokenExplorerLink}
          rel="noreferrer"
          target="_blank"
        >
          {cropString(config.stake.certMetadata, 11)}
        </a>

        <Copy text={config.stake.certMetadata} />

        <a
          className={classes.link}
          href={stakedTokenExplorerLink}
          rel="noreferrer"
          target="_blank"
        >
          <ExternalLinkIcon className={classes.icon} />
        </a>
      </div>
    </Card>
  );
}

const useStyles = makeStyles()(theme => ({
  title: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    color: theme.palette.secondary.contrastText,
    fontSize: 16,
    fontWeight: 500,
  },
  token: {
    width: 20,
    height: 20,
  },
  description: {
    fontSize: 14,
    lineHeight: 1.35,
    color: alpha(theme.palette.secondary.contrastText, 0.5),
    marginTop: theme.spacing(4),
  },
  action: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginTop: theme.spacing(7),
    fontSize: 16,
  },
  icon: {
    width: 20,
    color: alpha(theme.palette.secondary.contrastText, 0.5),
    cursor: 'pointer',

    '&:hover': {
      color: theme.palette.primary.main,
    },
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    color: theme.palette.primary.main,
  },
}));
