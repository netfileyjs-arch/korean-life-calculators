// README 의 '셈법 풀이 글' 목록을 avblog.kr 의 공개 목록으로 새로 쓴다. 바뀐 것이 없으면 파일을 건드리지 않는다.
import { readFile, writeFile } from 'node:fs/promises';

const START = '<!-- articles:start -->', END = '<!-- articles:end -->';
const res = await fetch('https://avblog.kr/ld/calculator.json', { headers: { 'user-agent': 'korean-life-calculators (github actions)' } });
if (!res.ok) throw new Error(`목록을 받지 못했습니다: HTTP ${res.status}`);
const { items } = await res.json();
const clean = (s) => String(s).replace(/[\u2060\u200b]/g, '').replace(/[[\]|<>]/g, ' ').trim();
const rows = items.filter((x) => /^[a-z0-9-]+$/.test(x[0])).slice(0, 12)
  .map((x) => `- [${clean(x[1])}](https://avblog.kr/posts/${x[0]}?utm_source=github&utm_medium=readme&utm_campaign=calculators)`);
if (rows.length < 5) throw new Error('목록이 너무 짧습니다');
const md = await readFile('README.md', 'utf8');
const a = md.indexOf(START), b = md.indexOf(END);
if (a < 0 || b < a) throw new Error('README 에 목록 자리가 없습니다');
const next = md.slice(0, a + START.length) + '\n' + rows.join('\n') + '\n' + md.slice(b);
if (next !== md) await writeFile('README.md', next);
console.log(next === md ? '바뀐 글 없음' : `글 ${rows.length}개로 갱신`);
