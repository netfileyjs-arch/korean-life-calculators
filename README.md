# korean-life-calculators

[![test](https://github.com/netfileyjs-arch/korean-life-calculators/actions/workflows/test.yml/badge.svg)](https://github.com/netfileyjs-arch/korean-life-calculators/actions/workflows/test.yml)

한국에서 자주 쓰는 생활 계산 11가지를 의존성 없는 JavaScript 모듈 하나로 묶었습니다. 브라우저와 Node 18 이상에서 똑같이 돕니다.

Everyday Korean math (international age, 3.3% freelance withholding, loan repayment, deposit interest, weekly holiday pay, pyeong, character/byte counting) in one zero-dependency ES module.

**[바로 써 보기](https://netfileyjs-arch.github.io/korean-life-calculators/)**

## 쓰는 법

`src/index.js` 하나만 내려받아 쓰거나 GitHub에서 바로 설치합니다.

```sh
npm install github:netfileyjs-arch/korean-life-calculators
```

```js
import { withholding33, age, loan } from 'korean-life-calculators';

withholding33(1234567);
// { gross: 1234567, incomeTax: 37030, localTax: 3700, net: 1193837 }

age('1990-12-23', '2026-12-22');
// { international: 35, yearAge: 36, daysToBirthday: 1 }

loan(100000000, 4.5, 360).firstPayment;
// 506685
```

## 들어 있는 계산

| 함수 | 하는 일 | 알아 둘 점 |
| --- | --- | --- |
| `age(birth, on)` | 만 나이, 연 나이, 다음 생일까지 | 2월 29일생은 평년에 3월 1일부터 한 살을 더합니다 |
| `dday(from, to)` | 두 날짜 사이 | `counted`는 첫날을 1일로 세는 기념일 셈입니다 |
| `percent.of / ratio / change` | 비율과 증감률 | |
| `discount(price, ...rates)` | 겹치는 할인 | 20%와 10%를 겹치면 30%가 아니라 28%입니다 |
| `countText(text)` | 글자 수, 바이트, 낱말 | 한글을 2바이트로 센 값과 3바이트로 센 값을 함께 줍니다 |
| `withholding33(gross)` | 프리랜서 3.3% 원천징수 | 소득세와 지방소득세를 나눠 단계마다 10원 미만을 버립니다 |
| `vat(amount, from)` | 부가세 | `'total'`이면 합계에서 거꾸로 셈합니다 |
| `loan(principal, rate, months, type)` | 대출 상환표 | 원리금균등, 원금균등, 만기일시 |
| `deposit(principal, rate, months, options)` | 예금 이자와 세금 | 기본은 단리에 15.4% 과세입니다 |
| `weeklyHolidayPay(wage, hours)` | 주휴수당 | 한 주 15시간부터, 40시간까지 비례합니다 |
| `pyeong.toSquareMeters / fromSquareMeters` | 평과 제곱미터 | 1평은 400/121㎡입니다 |

금액은 원 단위 정수로 돌려주고, 잘못된 값이 들어오면 `RangeError`를 냅니다. 결과는 참고용입니다. 은행은 날짜 단위로 이자를 세기 때문에 실제 상환액과 조금 다를 수 있습니다.

## 셈법 풀이 글

각 계산이 왜 그렇게 되는지는 만든 이가 운영하는 [avblog.kr](https://avblog.kr/category/calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)에 예시와 함께 정리하고 있습니다.

<!-- articles:start -->
- [직원 인건비 계산기 2026, 월급 300만 원 직원에게 실제로 드는 돈은?](https://avblog.kr/posts/employer-labor-cost-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [연장·야간·휴일수당 계산기로 야근 수당이 맞는지 직접 확인하는 법](https://avblog.kr/posts/overtime-pay-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [연말정산 환급액 계산기로 13월의 월급 미리 가늠하는 법](https://avblog.kr/posts/year-end-tax-refund-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [육아휴직 급여 계산기, 2026년 내 통상임금이면 월 얼마 받을까](https://avblog.kr/posts/parental-leave-pay-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [월세 세액공제 계산기로 내 환급액 확인하기, 월세 60만 원이면 얼마일까](https://avblog.kr/posts/rent-tax-credit-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [연금저축·IRP 세액공제 계산기로 구하는 올해 환급액과 남은 한도](https://avblog.kr/posts/pension-tax-credit-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [퇴직연금 DB·DC 비교 계산기로 보는 손익분기 수익률과 전환 시점](https://avblog.kr/posts/retirement-pension-db-dc-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [자동차세 계산기로 확인하는 2026년 세액, 배기량·차령·연납 공제까지](https://avblog.kr/posts/car-tax-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [청약 가점 계산기로 84점 만점 내 점수와 1년 뒤 점수 확인하기](https://avblog.kr/posts/subscription-score-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [종합소득세 계산기로 3.3% 프리랜서 환급과 추가 납부 미리 가늠하기](https://avblog.kr/posts/income-tax-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [건강보험 피부양자 자격 계산기로 연금·이자·재산 기준 한 번에 확인하기](https://avblog.kr/posts/dependent-eligibility-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [연말정산 신용카드 소득공제 계산기, 내 공제액과 줄어드는 세금 한 번에 확인](https://avblog.kr/posts/card-deduction-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
<!-- articles:end -->

## 참여

틀린 셈이나 빠진 계산이 있으면 [이슈](https://github.com/netfileyjs-arch/korean-life-calculators/issues)로 알려 주세요. 고칠 때는 `npm test`가 통과해야 합니다.

## 라이선스

[MIT](LICENSE)
