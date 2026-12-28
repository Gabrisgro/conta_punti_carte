import { readFileSync } from 'fs';
import { join } from 'path';

import { NAVIGATION_THEME } from '../navigationTheme';

const css = readFileSync(join(__dirname, '../../../global.css'), 'utf8');
const [lightCss, darkCss] = css.split('.dark:root');

function cssColor(block: string, name: string): string {
  const channels = block.match(new RegExp(`--${name}: (\\d+) (\\d+) (\\d+);`))!.slice(1);
  return `#${channels.map((value) => Number(value).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

it.each([
  ['light', lightCss],
  ['dark', darkCss],
] as const)('lo sfondo del navigatore è quello delle pagine (%s)', (scheme, block) => {
  const { background, text, border } = NAVIGATION_THEME[scheme].colors;
  expect({ background, text, border }).toEqual({
    background: cssColor(block, 'canvas'),
    text: cssColor(block, 'ink'),
    border: cssColor(block, 'line'),
  });
});
