import test from 'node:test';
import assert from 'node:assert/strict';
import { age, dday, percent, discount, countText, withholding33, vat, loan, deposit, weeklyHolidayPay, pyeong } from '../src/index.js';

test('만 나이는 생일 당일부터 한 살 는다', () => {
  assert.deepEqual(age('1990-12-23', '2026-12-22'), { international: 35, yearAge: 36, daysToBirthday: 1 });
  assert.deepEqual(age('1990-12-23', '2026-12-23'), { international: 36, yearAge: 36, daysToBirthday: 365 });
  assert.equal(age('2004-02-29', '2025-02-28').international, 20);
  assert.equal(age('2004-02-29', '2025-03-01').international, 21);
  assert.throws(() => age('2026-02-30', '2026-12-01'), RangeError);
  assert.throws(() => age('2027-01-01', '2026-12-01'), RangeError);
});

test('디데이와 기념일 셈은 하루 차이가 난다', () => {
  assert.deepEqual(dday('2026-01-01', '2026-04-10'), { between: 99, counted: 100 });
  assert.equal(dday('2026-12-25', '2026-12-23').between, -2);
  assert.equal(dday('2028-02-28', '2028-03-01').between, 2);
});

test('퍼센트', () => {
  assert.equal(percent.of(50000, 15), 7500);
  assert.equal(percent.ratio(30, 120), 25);
  assert.equal(percent.change(80, 100), 25);
  assert.equal(percent.change(100, 80), -20);
  assert.throws(() => percent.change(0, 1), RangeError);
});

test('겹친 할인은 더하지 않고 차례로 곱한다', () => {
  assert.deepEqual(discount(100000, 20, 10), { final: 72000, saved: 28000, rate: 28 });
  assert.throws(() => discount(1000, 120), RangeError);
});

test('글자 수와 바이트', () => {
  assert.deepEqual(countText('안녕하세요 반갑습니다'), { chars: 11, charsNoSpace: 10, bytes2: 21, bytes3: 31, words: 2 });
  assert.equal(countText('a\r\nb').chars, 3);
  assert.equal(countText('').words, 0);
});

test('3.3%는 단계마다 10원 미만을 버린다', () => {
  assert.deepEqual(withholding33(1000000), { gross: 1000000, incomeTax: 30000, localTax: 3000, net: 967000 });
  assert.deepEqual(withholding33(1234567), { gross: 1234567, incomeTax: 37030, localTax: 3700, net: 1193837 });
  assert.deepEqual(withholding33('1,000,000').net, 967000);
});

test('부가세는 앞뒤로 셈해도 합계가 맞는다', () => {
  assert.deepEqual(vat(100000), { supply: 100000, vat: 10000, total: 110000 });
  assert.deepEqual(vat(110000, 'total'), { supply: 100000, vat: 10000, total: 110000 });
  for (const t of [1, 9999, 123457]) { const x = vat(t, 'total'); assert.equal(x.supply + x.vat, t); }
});

test('대출은 마지막 달에 잔액이 0이 된다', () => {
  for (const type of ['annuity', 'principal', 'bullet']) {
    const x = loan(100000000, 4.5, 360, type);
    assert.equal(x.schedule.length, 360);
    assert.equal(x.schedule.at(-1).balance, 0);
    assert.equal(x.schedule.reduce((a, s) => a + s.principal, 0), 100000000);
    assert.equal(x.totalPayment, x.schedule.reduce((a, s) => a + s.payment, 0));
  }
  assert.equal(loan(100000000, 4.5, 360).firstPayment, 506685);
  assert.equal(loan(12000000, 0, 12).firstPayment, 1000000);
  assert.ok(loan(1e8, 4, 120, 'principal').totalInterest < loan(1e8, 4, 120).totalInterest);
  assert.throws(() => loan(1, 1, 0), RangeError);
});

test('예금 이자와 세금', () => {
  assert.deepEqual(deposit(10000000, 3, 12), { interest: 300000, tax: 46200, net: 253800, total: 10253800 });
  assert.ok(deposit(10000000, 3, 12, { compound: true }).interest > 300000);
  assert.equal(deposit(10000000, 3, 12, { taxRate: 0 }).tax, 0);
});

test('주휴수당은 15시간부터, 40시간까지 비례한다', () => {
  assert.deepEqual(weeklyHolidayPay(10000, 14.5), { eligible: false, hours: 0, pay: 0 });
  assert.deepEqual(weeklyHolidayPay(10000, 20), { eligible: true, hours: 4, pay: 40000 });
  assert.equal(weeklyHolidayPay(10000, 52).hours, 8);
});

test('평과 제곱미터', () => {
  assert.equal(pyeong.fromSquareMeters(84), 25.41);
  assert.equal(pyeong.toSquareMeters(10), 33.06);
});
