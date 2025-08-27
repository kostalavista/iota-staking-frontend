import { generateStatic } from './generateStatic.mjs';
import pkg from '../package.json' with { type: 'json' };

const routes = ['staking', 'unstaking', 'defi'];

generateStatic(`./${pkg.buildFolderName}`, routes);
