import * as dotenv from 'dotenv';
import * as dayjs from 'dayjs';

dotenv.config();

const mode = process.env.MODE || 'development';
type Color = 'red' | 'green' | 'blue' | 'yellow' | 'magenta' | 'cyan' | 'white';

const bgColorsValue = <Record<Color, string>>{
  red: '\x1b[41m%s\x1b[0m',
  green: '\x1b[42m%s\x1b[0m',
  yellow: '\x1b[43m%s\x1b[0m',
  blue: '\x1b[44m%s\x1b[0m',
  magenta: '\x1b[45m%s\x1b[0m',
  cyan: '\x1b[46m%s\x1b[0m',
  white: '\x1b[47m%s\x1b[0m',
};

const basicColorsValue = <Record<Color, string>>{
  red: '\x1b[31m%s\x1b[0m',
  green: '\x1b[32m%s\x1b[0m',
  yellow: '\x1b[33m%s\x1b[0m',
  blue: '\x1b[34m%s\x1b[0m',
  magenta: '\x1b[35m%s\x1b[0m',
  cyan: '\x1b[36m%s\x1b[0m',
  white: '\x1b[37m%s\x1b[0m',
};

export const bgLog = (text: string, color: Color = 'green') => {
  console.log(bgColorsValue[color], text);
};
export const basicLog = (text: string, color: Color = 'green') => {
  console.log(basicColorsValue[color], text);
};

const getTime = () => {
  const _day = dayjs();
  if (mode === 'production') {
    return _day.add(5, 'hour').format('YYYY-MM-DD HH:mm:ss');
  }
  return _day.format('YYYY-MM-DD HH:mm:ss');
};

export function errorLog(title: string, message: string) {
  console.log(
    `\x1b[31m[${title.toUpperCase()} ERROR | ${getTime()}]\x1b[0m ${message}`,
  ); // Red
}

export function apiInfo(message: string) {
  console.log(`\x1b[35m[API_TRACKING | ${getTime()}]\x1b[0m ${message}`);
}
