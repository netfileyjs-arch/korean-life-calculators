// 한국 생활 계산기. 의존성 없음. 금액은 모두 원 단위 정수로 돌려준다.
// Everyday Korean math with zero dependencies. All amounts are whole won.

const DAY = 86400000;

function num(v, name) {
  const n = typeof v === 'string' ? Number(v.replace(/,/g, '')) : v;
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) throw new RangeError(`${name}: 0 이상의 숫자가 필요합니다`);
  return n;
}

/** 'YYYY-MM-DD' 를 시간대와 상관없는 날짜로 바꾼다. 없는 날짜(2월 30일)는 거른다. */
function ymd(s, name = '날짜') {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  const t = m && Date.UTC(+m[1], +m[2] - 1, +m[3]);
  if (!m || new Date(t).toISOString().slice(0, 10) !== s) throw new RangeError(`${name}: YYYY-MM-DD 모양의 올바른 날짜가 필요합니다`);
  return { y: +m[1], m: +m[2], d: +m[3], t };
}

/** 원 단위 아래 자릿수를 버린다. 세금은 10원 미만을 버린다. */
const cut10 = (n) => Math.floor(n / 10) * 10;

/**
 * 만 나이, 연 나이, 다음 생일까지 남은 날.
 * 2월 29일생은 평년에 3월 1일부터 한 살을 더한다.
 */
export function age(birth, on) {
  const b = ymd(birth, '생년월일');
  const n = ymd(on, '기준일');
  if (n.t < b.t) throw new RangeError('기준일이 생년월일보다 앞섭니다');
  const passed = n.m > b.m || (n.m === b.m && n.d >= b.d);
  const next = Date.UTC(passed ? n.y + 1 : n.y, b.m - 1, b.d);
  return { international: n.y - b.y - (passed ? 0 : 1), yearAge: n.y - b.y, daysToBirthday: Math.round((next - n.t) / DAY) };
}

/** 두 날짜 사이. between 은 D-day 셈, counted 는 첫날을 1일로 세는 기념일 셈(100일 등). */
export function dday(from, to) {
  const days = Math.round((ymd(to, '끝 날').t - ymd(from, '첫날').t) / DAY);
  return { between: days, counted: days >= 0 ? days + 1 : days };
}

/** 퍼센트 세 가지: 전체의 몇 %, 몇 %인지, 얼마나 늘었는지. */
export const percent = {
  of: (total, rate) => num(total, '전체') * num(rate, '비율') / 100,
  ratio: (part, total) => {
    if (!num(total, '전체')) throw new RangeError('전체가 0이면 비율을 셀 수 없습니다');
    return num(part, '부분') / total * 100;
  },
  change: (before, after) => {
    if (!num(before, '처음 값')) throw new RangeError('처음 값이 0이면 증감률을 셀 수 없습니다');
    return (num(after, '나중 값') - before) / before * 100;
  },
};

/** 겹치는 할인을 차례로 적용한다. 20%에 10%를 더해도 30%가 아니라 28%다. */
export function discount(price, ...rates) {
  const p = num(price, '정가');
  const left = rates.reduce((a, r) => {
    if (num(r, '할인율') > 100) throw new RangeError('할인율은 100 이하여야 합니다');
    return a * (100 - r) / 100;
  }, p);
  const final = Math.round(left);
  return { final, saved: p - final, rate: p ? Math.round((p - left) / p * 10000) / 100 : 0 };
}

/** 글자 수와 바이트. bytes2 는 한글을 2바이트(EUC-KR), bytes3 은 UTF-8 로 센다. 줄바꿈은 한 글자, 1바이트다. */
export function countText(text) {
  const s = String(text).replace(/\r\n?/g, '\n');
  const chars = [...s];
  return {
    chars: chars.length,
    charsNoSpace: chars.filter((c) => !/\s/.test(c)).length,
    bytes2: chars.reduce((a, c) => a + (c.codePointAt(0) < 128 ? 1 : 2), 0),
    bytes3: new TextEncoder().encode(s).length,
    words: (s.match(/\S+/g) || []).length,
  };
}

/**
 * 프리랜서 3.3% 원천징수. 소득세 3%와 지방소득세(소득세의 10%)를 따로 셈하고 단계마다 10원 미만을 버린다.
 * 한 번에 3.3%를 곱하면 몇십 원씩 어긋난다.
 */
export function withholding33(gross) {
  const g = Math.floor(num(gross, '지급액'));
  const incomeTax = cut10(g * 3 / 100);
  const localTax = cut10(incomeTax / 10);
  return { gross: g, incomeTax, localTax, net: g - incomeTax - localTax };
}

/** 부가세 10%. from: 'supply' 는 공급가액에서, 'total' 은 합계에서 거꾸로 셈한다. */
export function vat(amount, from = 'supply') {
  const a = Math.floor(num(amount, '금액'));
  if (from === 'supply') return { supply: a, vat: Math.floor(a / 10), total: a + Math.floor(a / 10) };
  if (from !== 'total') throw new RangeError("from 은 'supply' 또는 'total' 입니다");
  const supply = Math.round(a * 10 / 11);
  return { supply, vat: a - supply, total: a };
}

/**
 * 대출 상환. type: 'annuity' 원리금균등, 'principal' 원금균등, 'bullet' 만기일시.
 * 매달 이자는 남은 원금에 연이율의 12분의 1을 곱하고 원 미만을 버린다. 은행의 날짜 셈법과는 조금 다를 수 있다.
 */
export function loan(principal, annualRate, months, type = 'annuity') {
  const p = Math.floor(num(principal, '원금'));
  const r = num(annualRate, '연이율') / 1200;
  if (!Number.isInteger(months) || months < 1 || months > 600) throw new RangeError('기간은 1~600개월입니다');
  if (!['annuity', 'principal', 'bullet'].includes(type)) throw new RangeError("type 은 'annuity', 'principal', 'bullet' 가운데 하나입니다");
  const pay = r ? Math.floor(p * r / (1 - (1 + r) ** -months)) : Math.floor(p / months);
  const schedule = [];
  let left = p;
  for (let i = 1; i <= months; i++) {
    const interest = Math.floor(left * r);
    let part = type === 'annuity' ? pay - interest : type === 'principal' ? Math.floor(p / months) : 0;
    if (i === months) part = left; // 끝수는 마지막 달에 맞춘다
    left -= part;
    schedule.push({ month: i, principal: part, interest, payment: part + interest, balance: left });
  }
  const totalInterest = schedule.reduce((a, x) => a + x.interest, 0);
  return { firstPayment: schedule[0].payment, totalInterest, totalPayment: p + totalInterest, schedule };
}

/** 정기예금 이자. 세금은 일반과세 15.4%(소득세 14%, 지방소득세는 소득세의 10%). compound 는 월복리. */
export function deposit(principal, annualRate, months, { compound = false, taxRate = 14 } = {}) {
  const p = Math.floor(num(principal, '원금'));
  const r = num(annualRate, '연이율') / 100;
  const m = num(months, '개월');
  const interest = Math.floor((compound ? p * ((1 + r / 12) ** m - 1) : p * r * m / 12) + 1e-6);
  const incomeTax = cut10(interest * num(taxRate, '세율') / 100);
  const tax = incomeTax + cut10(incomeTax / 10);
  return { interest, tax, net: interest - tax, total: p + interest - tax };
}

/** 주휴수당. 한 주 15시간 이상 일하기로 정하고 그 주를 모두 나온 때. 40시간까지 비례하고 하루 8시간이 한도다. */
export function weeklyHolidayPay(hourlyWage, weeklyHours) {
  const w = num(hourlyWage, '시급');
  const h = num(weeklyHours, '한 주 근무시간');
  const hours = h < 15 ? 0 : Math.min(h, 40) / 40 * 8;
  return { eligible: h >= 15, hours, pay: Math.round(hours * w) };
}

/** 평과 제곱미터. 1평은 400/121 ㎡(약 3.3058)다. */
export const pyeong = {
  toSquareMeters: (p) => Math.round(num(p, '평') * 400 / 121 * 100) / 100,
  fromSquareMeters: (m) => Math.round(num(m, '제곱미터') * 121 / 400 * 100) / 100,
};
