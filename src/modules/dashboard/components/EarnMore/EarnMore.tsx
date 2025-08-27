import React, { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { makeStyles } from 'tss-react/mui';

import { Card } from 'modules/common';
import { defiRoutesConfig } from 'modules/defi';
import {
  globalTranslation,
  mergeTranslations,
  useTranslation,
} from 'modules/i18n';
import { ExternalLinkIcon } from 'modules/icons';

import EarnIcon from './assets/earn.svg?react';
import { translation } from './translation';

const mergedTranslation = mergeTranslations(globalTranslation, translation);

export function EarnMore(): ReactElement {
  const { classes } = useStyles();
  const { t, keys } = useTranslation(mergedTranslation);

  return (
    <Card>
      <div className={classes.root}>
        <div className={classes.earn}>
          <EarnIcon />

          {t(keys.earnMore)}
        </div>

        <Link
          className={classes.explore}
          to={defiRoutesConfig.defi.generatePath()}
        >
          {t(keys.explore)}

          <ExternalLinkIcon className={classes.icon} />
        </Link>
      </div>
    </Card>
  );
}

const useStyles = makeStyles()(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    height: '100%',

    justifyContent: 'space-between',
  },
  earn: {
    fontSize: 20,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
  },
  explore: {
    display: 'flex',
    alignItems: 'center',
    color: theme.palette.primary.main,
    fontSize: 16,
    gap: theme.spacing(1),
  },
  icon: {
    width: 20,
  },
}));
