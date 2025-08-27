import React, { ReactElement } from 'react';
import { alpha, Tooltip } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import { Card } from 'modules/common';
import {
  globalTranslation,
  mergeTranslations,
  useTranslation,
} from 'modules/i18n';
import { ExternalLinkIcon } from 'modules/icons';

import { translation } from './translation';

const mergedTranslation = mergeTranslations(globalTranslation, translation);

interface IPoolProps {
  assetIconFirst: ReactElement;
  assetIconSecond?: ReactElement;
  assetNameFirst: string;
  assetNameSecond?: string;
  exploreLink?: string;
  networkIcon: ReactElement;
  networkName: string;
  protocolIcon: ReactElement;
  protocolName: string;
  secondaryColor?: boolean;
}

export function Pool({
  assetIconFirst,
  assetIconSecond,
  assetNameFirst,
  assetNameSecond,
  exploreLink,
  networkIcon,
  networkName,
  protocolIcon,
  protocolName,
  secondaryColor,
}: IPoolProps): ReactElement {
  const { classes, cx } = useStyles();
  const { t, keys } = useTranslation(mergedTranslation);

  return (
    <Card small secondaryColor={secondaryColor}>
      <div className={classes.pool}>
        <div className={cx(classes.assets, classes.cell1)}>
          <div className={classes.images}>
            <Tooltip title={assetNameFirst}>
              <span className={classes.image}>{assetIconFirst}</span>
            </Tooltip>

            {assetIconSecond && (
              <Tooltip title={assetNameSecond}>
                <span className={cx(classes.image, classes.secondImage)}>
                  {assetIconSecond}
                </span>
              </Tooltip>
            )}
          </div>

          {assetNameFirst}

          {assetNameSecond
            ? t(keys.pool, {
                assetNameSecond,
              })
            : ''}
        </div>

        <div className={classes.divider} />

        <div className={cx(classes.protocol, classes.cell2)}>
          <div className={classes.description}>{t(keys.protocol)}</div>

          <div className={classes.item}>
            <Tooltip title={protocolName}>
              <span className={classes.image}>{protocolIcon}</span>
            </Tooltip>

            {protocolName}
          </div>
        </div>

        <div className={classes.cell3}>
          <div className={classes.description}>{t(keys.network)}</div>

          <div className={classes.item}>
            <Tooltip title={networkName}>
              <span className={classes.image}>{networkIcon}</span>
            </Tooltip>

            <span className={classes.networkText}>{networkName}</span>
          </div>
        </div>

        {exploreLink ? (
          <a
            className={cx(classes.explore, classes.cell4)}
            href={exploreLink}
            rel="noreferrer"
            target="_blank"
          >
            <span className={classes.exploreText}>{t(keys.explore)}</span>

            <ExternalLinkIcon className={classes.icon} />
          </a>
        ) : (
          <div className={cx(classes.explore, classes.cell4)}>
            {t(keys.comingSoon)}
          </div>
        )}
      </div>
    </Card>
  );
}

export const useStyles = makeStyles()(theme => ({
  pool: {
    display: 'flex',
    alignItems: 'center',

    [theme.breakpoints.down('sm')]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      position: 'relative',
    },
  },
  images: {
    display: 'flex',
    alignItems: 'center',
  },
  image: {
    '> *': {
      width: 24,
      height: 24,
    },

    ':hover': {
      transform: 'translateY(-2px)',
    },
  },
  icon: {
    width: 24,
    height: 24,
  },
  secondImage: {
    marginLeft: theme.spacing(-2),
  },
  protocol: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),

    [theme.breakpoints.down('sm')]: {
      gap: theme.spacing(1.5),
    },
  },
  explore: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: theme.spacing(1),

    [theme.breakpoints.down('sm')]: {
      position: 'absolute',
      top: 0,
      right: 0,
    },
  },
  exploreText: {
    [theme.breakpoints.down('sm')]: {
      display: 'none',
    },
  },
  assets: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
  },
  cell1: {
    width: '40%',

    [theme.breakpoints.down('sm')]: {
      width: '100%',
    },
  },
  cell2: {
    width: '30%',

    [theme.breakpoints.down('sm')]: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
  },
  cell3: {
    width: '15%',

    [theme.breakpoints.down('sm')]: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      marginTop: theme.spacing(3),
    },
  },
  cell4: {
    width: '15%',

    [theme.breakpoints.down('sm')]: {
      width: 'auto',
    },
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: theme.palette.background.default,
    margin: theme.spacing(4, 0),

    [theme.breakpoints.up('sm')]: {
      display: 'none',
    },
  },
  description: {
    color: alpha(theme.palette.secondary.contrastText, 0.5),
    fontSize: 12,

    [theme.breakpoints.up('sm')]: {
      display: 'none',
    },
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
  },
  networkText: {
    [theme.breakpoints.up('sm')]: {
      display: 'none',
    },
  },
}));
