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
- [글자수 세기 헷갈릴 때, 띄어쓰기 포함·제외와 한글 2바이트·3바이트 차이](https://avblog.kr/posts/character-counter-bytes?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [만 나이 계산기로 연 나이·청년 34세·국민연금 받는 나이 확인하기](https://avblog.kr/posts/age-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [미국 연봉 실수령액 계산기, 2026년 세금 떼고 월급 얼마인지 따져 보기](https://avblog.kr/posts/us-salary-take-home-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [의료비 세액공제 계산기, 3% 문턱 넘긴 병원비 환급액 구하는 법](https://avblog.kr/posts/medical-expense-tax-credit-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [아동수당·부모급여 계산기로 보는 2026 출산 지원금 총액, 내 아이는 얼마?](https://avblog.kr/posts/child-allowance-parent-benefit?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [호주 워킹홀리데이 세금 계산기로 보는 실수령액과 슈퍼 환급, 얼마나 남을까](https://avblog.kr/posts/australia-working-holiday-tax-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [3.3% 계산기로 세후 실수령액과 세전 청구액 구하는 법](https://avblog.kr/posts/freelance-3-3-tax-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [미국 배당 세금 계산기로 세후 월 배당과 필요한 투자금 구하는 법](https://avblog.kr/posts/us-dividend-tax-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [전기요금 계산기로 보는 누진제 구간별 금액, 내 고지서는 왜 이렇게 나올까](https://avblog.kr/posts/electricity-bill-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [미국 ETF 직투 vs 국내 상장 해외 ETF 세금 비교 계산기로 보는 갈림길과 ISA·연금](https://avblog.kr/posts/us-etf-tax-comparison-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [신생아 특례대출 계산기로 월 상환액 먼저 보세요, 소득별 금리와 한도 정리](https://avblog.kr/posts/newborn-special-loan-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
- [실업급여 조건 계산기로 180일과 퇴사 사유 인정 여부 확인하기](https://avblog.kr/posts/unemployment-eligibility-calculator?utm_source=github&utm_medium=readme&utm_campaign=calculators)
<!-- articles:end -->

## 참여

틀린 셈이나 빠진 계산이 있으면 [이슈](https://github.com/netfileyjs-arch/korean-life-calculators/issues)로 알려 주세요. 고칠 때는 `npm test`가 통과해야 합니다.

## 라이선스

[MIT](LICENSE)
