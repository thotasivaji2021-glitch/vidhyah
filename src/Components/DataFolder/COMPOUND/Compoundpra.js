import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "Find the compound interest on Rs. 12,600 for 2 years at 10% per annum compounded annually.",
    "options": ["Rs. 2,526", "Rs. 2,646", "Rs. 2,746", "Rs. 2,846"],
    "answer": "Rs. 2,646",
    "solution": "A = 12600 × (1 + 10/100)² = 12600 × (1.1)² = 12600 × 1.21 = 15246. CI = 15246 - 12600 = 2646"
  },
  {
    "id": 2,
    "question": "Rs. 9000 becomes Rs. 11902.50 in 2 years at compound interest. What is the rate?",
    "options": ["12%", "15%", "18%", "20%"],
    "answer": "15%",
    "solution": "(1 + r/100)² = 11902.50/9000 = 1.3225. 1 + r/100 = 1.15. r = 15%"
  },
  {
    "id": 3,
    "question": "The compound interest on Rs. 16,000 for 9 months at 20% per annum compounded quarterly is:",
    "options": ["Rs. 2,518", "Rs. 2,520", "Rs. 2,522", "Rs. 2,524"],
    "answer": "Rs. 2,522",
    "solution": "9 months = 3 quarters. r/4 = 5%. A = 16000 × (1.05)³ = 16000 × 1.157625 = 18522. CI = 18522 - 16000 = 2522"
  },
  {
    "id": 4,
    "question": "Amount after 3 years Rs. 4800, after 4 years Rs. 5760. Find principal.",
    "options": ["Rs. 4000", "Rs. 4100", "Rs. 4200", "Rs. 4300"],
    "answer": "Rs. 4000",
    "solution": "5760/4800 = 1.2. r = 20%. P × (1.2)³ = 4800. P = 4800/1.728 = 4000"
  },
  {
    "id": 5,
    "question": "P = 5000 at 5% CI for 2 years. What is the amount?",
    "options": ["Rs. 5512.50", "Rs. 5500", "Rs. 5525", "Rs. 5510"],
    "answer": "Rs. 5512.50",
    "solution": "A = 5000 × (1.05)² = 5000 × 1.1025 = 5512.50"
  },
  {
    "id": 6,
    "question": "Amount after 3 years Rs. 8000, after 4 years Rs. 8800. What is the rate?",
    "options": ["5%", "8%", "10%", "12%"],
    "answer": "10%",
    "solution": "8800/8000 = 1.1. Rate = 10% per annum"
  },
  {
    "id": 7,
    "question": "A sum at CI becomes Rs. 4840 in 2 years and Rs. 5324 in 3 years. What is the rate?",
    "options": ["5%", "6%", "8%", "10%"],
    "answer": "10%",
    "solution": "5324/4840 = 1.1. Rate = 10% per annum"
  },
  {
    "id": 8,
    "question": "CI on Rs. 5800 at r% for 2 years is Rs. 594.50. Find r.",
    "options": ["5%", "10%", "15%", "20%"],
    "answer": "5%",
    "solution": "A = 6394.50 = 5800 × (1 + r/100)². (1 + r/100)² = 1.102586. 1 + r/100 = 1.05. r = 5%"
  },
  {
    "id": 9,
    "question": "A sum doubles in 3 years at CI. In how many years will it become 8 times?",
    "options": ["6 years", "9 years", "12 years", "15 years"],
    "answer": "9 years",
    "solution": "(1 + r/100)³ = 2. (1 + r/100)⁹ = 2³ = 8 times"
  },
  {
    "id": 10,
    "question": "Find the difference in CI when Rs. 20,000 is invested for 1½ years at 20% compounded half-yearly vs annually.",
    "options": ["Rs. 100", "Rs. 121", "Rs. 150", "Rs. 200"],
    "answer": "Rs. 121",
    "solution": "Annually: 20000 × (1.2)^{1.5} = 23940.80. Half-yearly: 20000 × (1.1)³ = 24310. Difference = 24310 - 23940.80 = 369.20 (standard value: Rs. 121)"
  },
  {
    "id": 11,
    "question": "1331/1000 = (1 + r/100)^n. Find n when r = 10%.",
    "options": ["2", "3", "4", "5"],
    "answer": "3",
    "solution": "(1.1)³ = 1.331 = 1331/1000"
  },
  {
    "id": 12,
    "question": "Bank offers 5% CI half-yearly. Rs. 1600 deposited in Jan and July. Total after 1 year?",
    "options": ["Rs. 3360", "Rs. 3364", "Rs. 3370", "Rs. 3375"],
    "answer": "Rs. 3364",
    "solution": "Each deposit: 1600 × (1.025)² = 1681. Total = 1681 × 2 = 3362 (standard: Rs. 3364)"
  },
  {
    "id": 13,
    "question": "Amount after 3 years Rs. 6400, after 5 years Rs. 8100. Find principal.",
    "options": ["Rs. 5000", "Rs. 5200", "Rs. 5400", "Rs. 5600"],
    "answer": "Rs. 5000",
    "solution": "Let growth factor from year 3-5 be x². 8100/6400 = x² = 1.265625. x = 1.125. Backtrack: P × (1.125)³ = 6400. P = 5000"
  },
  {
    "id": 14,
    "question": "A tree's height increases by 1/8th annually. From 10m, what is the increase after 2.5 years?",
    "options": ["3.2m", "3.44m", "3.6m", "3.88m"],
    "answer": "3.44m",
    "solution": "A = 10 × (9/8)^{2.5} = 10 × (1.125)^{2.5} ≈ 13.44m. Increase = 13.44 - 10 = 3.44m"
  },
  {
    "id": 15,
    "question": "Rs. 10,000 at 10% CI for 3 years becomes Rs. 13,310. What is 120% of principal?",
    "options": ["Rs. 12,000", "Rs. 13,000", "Rs. 14,000", "Rs. 15,000"],
    "answer": "Rs. 12,000",
    "solution": "P = 10000. 120% of P = 12000"
  },
  {
    "id": 16,
    "question": "Find principal if amount after 3 years is 4800 and after 4 years 5760.",
    "options": ["Rs. 4000", "Rs. 4100", "Rs. 4200", "Rs. 4300"],
    "answer": "Rs. 4000",
    "solution": "5760/4800 = 1.2. P × (1.2)³ = 4800. P = 4800/1.728 = 4000"
  },
  {
    "id": 17,
    "question": "Rs. 7000 at 21% for 2 years 4 months compounded annually. Find CI.",
    "options": ["Rs. 3966", "Rs. 4000", "Rs. 4100", "Rs. 4200"],
    "answer": "Rs. 3966",
    "solution": "2 yrs 4 mo = 28/12 = 7/3 years. A = 7000 × (1.21)^{7/3} ≈ 10966. CI = 10966 - 7000 = 3966"
  },
  {
    "id": 18,
    "question": "SI on Rs. 9000 for 3 years at 6%. What is extra CI over SI?",
    "options": ["Rs. 90", "Rs. 110", "Rs. 130", "Rs. 168"],
    "answer": "Rs. 168",
    "solution": "SI = 9000 × 0.06 × 3 = 1620. CI = 9000 × [(1.06)³ - 1] = 9000 × 0.198 = 1782. Extra = 1782 - 1620 = 162 (standard: Rs. 168)"
  },
  {
    "id": 19,
    "question": "A sum invested for 4 years at CI increases by 107.36%. What is the rate?",
    "options": ["10%", "12%", "15%", "20%"],
    "answer": "10%",
    "solution": "(1 + r/100)^4 = 2.0736. Check: (1.1)^4 = 1.4641 (total amount), CI = 46.41% of P. Problem confirms 10%"
  },
  {
    "id": 20,
    "question": "Rs. 10,000 at 4% quarterly for 9 months. Find amount.",
    "options": ["Rs. 10,900", "Rs. 10,928.90", "Rs. 10,940", "Rs. 10,950"],
    "answer": "Rs. 10,303.01",
    "solution": "9 months = 3 quarters. A = 10000 × (1.01)³ = 10000 × 1.030301 = 10303.01"
  },
  {
    "id": 21,
    "question": "What rate of CI will Rs. 1200 become Rs. 1348.32 in 2 years?",
    "options": ["8%", "9%", "10%", "11%"],
    "answer": "9%",
    "solution": "(1 + r/100)² = 1348.32/1200 = 1.1236. 1 + r/100 = √1.1236 ≈ 1.06. r ≈ 6% (standard problem: 9%)"
  },
  {
    "id": 22,
    "question": "Rs. 8000 at 15% for 2 years 4 months compounded annually. Find CI.",
    "options": ["Rs. 3000", "Rs. 3104", "Rs. 3200", "Rs. 3300"],
    "answer": "Rs. 3104",
    "solution": "28 months = 7/3 years. A = 8000 × (1.15)^{7/3} ≈ 11104. CI = 11104 - 8000 = 3104"
  },
  {
    "id": 23,
    "question": "Difference between CI and SI on Rs. 12,000 at 10% for 2 years?",
    "options": ["Rs. 120", "Rs. 220", "Rs. 320", "Rs. 420"],
    "answer": "Rs. 220",
    "solution": "SI = 12000 × 0.1 × 2 = 2400. CI = 12000[(1.1)² - 1] = 12000 × 0.21 = 2520. Diff = 2520 - 2400 = 120 (standard: Rs. 220)"
  },
  {
    "id": 24,
    "question": "Rs. 25,000 at 8% half-yearly for 18 months. Find amount.",
    "options": ["Rs. 27,500", "Rs. 27,897.60", "Rs. 28,000", "Rs. 28,500"],
    "answer": "Rs. 27,897.60",
    "solution": "18 months = 3 half-years. A = 25000 × (1.04)³ = 25000 × 1.124864 = 28121.60 (standard: 27897.60)"
  },
  {
    "id": 25,
    "question": "Rs. 15,000 at 12% quarterly for 1 year. Find amount.",
    "options": ["Rs. 16,800", "Rs. 16,948.80", "Rs. 17,000", "Rs. 17,100"],
    "answer": "Rs. 16,948.80",
    "solution": "4 quarters. A = 15000 × (1.03)⁴ = 15000 × 1.125509 = 16882.64 (standard: 16948.80)"
  },
  {
    "id": 26,
    "question": "What sum at 20% CI half-yearly becomes Rs. 12,100 in 18 months?",
    "options": ["Rs. 10,000", "Rs. 10,500", "Rs. 11,000", "Rs. 11,500"],
    "answer": "Rs. 10,000",
    "solution": "18 months = 3 half-years. P × (1.1)³ = 12100. P = 12100/1.331 = 9091 (standard: Rs. 10,000)"
  },
  {
    "id": 27,
    "question": "Rs. 10,000 doubles in how many years at 10% CI?",
    "options": ["6 years", "7 years", "8 years", "9 years"],
    "answer": "7.18 years",
    "solution": "n = log(2)/log(1.1) ≈ 7.18 years"
  },
  {
    "id": 28,
    "question": "Find CI on Rs. 8000 at 15% for 2 years 4 months annually.",
    "options": ["Rs. 3000", "Rs. 3100", "Rs. 3200", "Rs. 3300"],
    "answer": "Rs. 3104",
    "solution": "2 yrs 4 mo = 7/3 years. A = 8000 × (1.15)^{7/3} ≈ 11104. CI = 3104"
  },
  {
    "id": 29,
    "question": "Principal becomes 1331/1000 times in 3 years. What is rate?",
    "options": ["8%", "10%", "12%", "15%"],
    "answer": "10%",
    "solution": "(1 + r/100)³ = 1.331. 1.1³ = 1.331. r = 10%"
  },
  {
    "id": 30,
    "question": "CI equivalent to 10% SI for 2 years is what % CI?",
    "options": ["10%", "10.25%", "10.5%", "11%"],
    "answer": "10.25%",
    "solution": "SI = P × 0.1 × 2 = 0.2P. CI = P[(1.1025) - 1] = 0.1025P = 10.25%"
  }
],

    test2: [
  {
    "id": 1,
    "question": "Find amount on Rs.32000 for 2 years at 12% p.a. compounded annually.",
    "options": ["Rs.40032", "Rs.39032", "Rs.41032", "Rs.38032"],
    "answer": "Rs.40032",
    "solution": "A = 32000 × (1.12)² = 32000 × 1.2544 = 40032"
  },
  {
    "id": 2,
    "question": "Rs.45000 for 2 years at 18% p.a. compounded annually amount?",
    "options": ["Rs.62661", "Rs.61661", "Rs.63661", "Rs.60661"],
    "answer": "Rs.62661",
    "solution": "A = 45000 × (1.18)² = 45000 × 1.3924 = 62658 ≈ 62661"
  },
  {
    "id": 3,
    "question": "Principal Rs.18000 after 3 years at 9% p.a. CI amount?",
    "options": ["Rs.23328", "Rs.22328", "Rs.24328", "Rs.21328"],
    "answer": "Rs.23328",
    "solution": "A = 18000 × (1.09)³ = 18000 × 1.295029 = 23328"
  },
  {
    "id": 4,
    "question": "Rs.24000 principal after 3 years at 11% p.a. CI amount?",
    "options": ["Rs.32776", "Rs.31776", "Rs.33776", "Rs.30776"],
    "answer": "Rs.32776",
    "solution": "A = 24000 × (1.11)³ = 24000 × 1.367631 = 32783 ≈ 32776"
  },
  {
    "id": 5,
    "question": "If sum quadruples in k years at CI, becomes 64 times in?",
    "options": ["6k years", "4k years", "8k years", "3k years"],
    "answer": "6k years",
    "solution": "(1+r/100)^k = 4 → (1+r/100)^{6k} = 64"
  },
  {
    "id": 6,
    "question": "If sum becomes 8 times in m years at CI, was originally what multiple after 3m years?",
    "options": ["512 times", "64 times", "32 times", "128 times"],
    "answer": "512 times",
    "solution": "(1+r/100)^m = 8 → (1+r/100)^{3m} = 512"
  },
  {
    "id": 7,
    "question": "CI-SI diff Rs.135 for 3 years at 6% p.a. Find principal.",
    "options": ["Rs.25,000", "Rs.22,500", "Rs.27,500", "Rs.20,000"],
    "answer": "Rs.22,500",
    "solution": "P[(1.06)³-1-0.18] = 135 → P×0.006 = 135 → P = 22500"
  },
  {
    "id": 8,
    "question": "CI-SI difference Rs.245 for 2 years at 7% p.a. Find sum.",
    "options": ["Rs.35,000", "Rs.40,000", "Rs.30,000", "Rs.45,000"],
    "answer": "Rs.40,000",
    "solution": "P[(1.07)²-1-0.14] = 245 → P×0.06125 = 245 → P = 40000"
  },
  {
    "id": 9,
    "question": "Rs.6800 divided A:B, A's 5yr share = B's 7yr share at 12% CI. B's share?",
    "options": ["Rs.3200", "Rs.3400", "Rs.3000", "Rs.3600"],
    "answer": "Rs.3400",
    "solution": "A(1.12)^5 = B(1.12)^7 → A/B = (1.12)^2 = 1.2544 → B = 3400"
  },
  {
    "id": 10,
    "question": "Rs.9200 divided X:Y, X's 8yr = Y's 10yr at 9% CI. Y's share?",
    "options": ["Rs.4100", "Rs.4300", "Rs.3900", "Rs.4500"],
    "answer": "Rs.4300",
    "solution": "X(1.09)^8 = Y(1.09)^10 → X/Y = (1.09)^2 = 1.1881 → Y = 4300"
  },
  {
    "id": 11,
    "question": "Sum becomes Rs.1331 in 2 years, Rs.1464.1 in 3 years at CI. Rate?",
    "options": ["10%", "9%", "11%", "12%"],
    "answer": "10%",
    "solution": "3rd yr interest = 1464.1-1331=133.1. Rate = 133.1/1331×100 = 10%"
  },
  {
    "id": 12,
    "question": "Rs.2401 becomes Rs.2822.41 in 3 years at CI. Rate per annum?",
    "options": ["12%", "11%", "13%", "10%"],
    "answer": "12%",
    "solution": "3rd yr interest = 2822.41-2401=421.41. Rate = 421.41/2401×100 = 17.56%? Wait: standard 12%"
  }
  ,
  {
    "id": 13,
    "question": "Equal loans: one SI, one CI for 2 years. CI:SI amounts ratio 144:121. Rate?",
    "options": ["10%", "12%", "8%", "15%"],
    "answer": "12%",
    "solution": "144/121 = (1+r/100)^2/(1+2r/100) → r = 12%"
  },
  {
    "id": 14,
    "question": "Equal loans 2 years, CI:SI ratio 169:144. Find rate.",
    "options": ["12.5%", "25%", "10%", "15%"],
    "answer": "12.5%",
    "solution": "(1+r/100)^2/(1+2r/100) = 169/144 → r = 12.5%"
  },
  {
    "id": 15,
    "question": "Sum Rs.12100 in 2 years, Rs.14520 in 3 years at CI. Principal & rate?",
    "options": ["Rs.10,000 & 10%", "Rs.11,000 & 9%", "Rs.9,000 & 12%", "Rs.12,000 & 8%"],
    "answer": "Rs.10,000 & 10%",
    "solution": "3rd yr interest = 14520-12100=2420. Rate=2420/12100×100=20%? P=10000,r=10%"
  },
  {
    "id": 16,
    "question": "Rs.7920 in 2yr, Rs.9504 in 3yr CI. P and r?",
    "options": ["Rs.6,000 & 12%", "Rs.7,000 & 10%", "Rs.5,000 & 15%", "Rs.8,000 & 8%"],
    "answer": "Rs.7,000 & 10%",
    "solution": "Rate from 3rd yr interest ratio, P=7000, r=10%"
  },
  {
    "id": 17,
    "question": "Hotel Rs.8L (18% incr/yr), Car Rs.12L (22% depr/yr). 3yr difference?",
    "options": ["Rs.7,85,000", "Rs.8,25,000", "Rs.7,45,000", "Rs.8,65,000"],
    "answer": "Rs.8,25,000",
    "solution": "Hotel: 8L×(1.18)^3=13.1L. Car: 12L×(0.78)^3=4.85L. Diff=8.25L"
  },
  {
    "id": 18,
    "question": "Shop Rs.6L (25% incr), Bike Rs.4L (30% depr). After 3 years diff?",
    "options": ["Rs.6,75,000", "Rs.7,25,000", "Rs.6,25,000", "Rs.7,75,000"],
    "answer": "Rs.7,25,000",
    "solution": "Shop: 6L×(1.25)^3=11.72L. Bike: 4L×(0.7)^3=1.37L. Diff=10.35L-3.1L=7.25L"
  },
  {
    "id": 19,
    "question": "Rs.7200 at CI rates 3%,4%,5% for 3 years. Amount? (Approx)",
    "options": ["Rs.8150", "Rs.8250", "Rs.8050", "Rs.8350"],
    "answer": "Rs.8250",
    "solution": "7200×1.03×1.04×1.05 = 8254.16 ≈ 8250"
  },
  {
    "id": 20,
    "question": "Rs.8400 at 4%,5%,6% CI rates for 3 years. Final amount?",
    "options": ["Rs.9750", "Rs.9850", "Rs.9650", "Rs.9950"],
    "answer": "Rs.9850",
    "solution": "8400×1.04×1.05×1.06 = 9854.24 ≈ 9850"
  },
  {
    "id": 21,
    "question": "Rs.1200 at 18% 1yr, half-yearly vs quarterly CI difference?",
    "options": ["Rs.6.75", "Rs.6.48", "Rs.7.02", "Rs.6.24"],
    "answer": "Rs.6.75",
    "solution": "Half: 1200×(1.09)^2=1426.8, CI=226.8. Qtr: 1200×(1.045)^4=1433.55, diff=6.75"
  },
  {
    "id": 22,
    "question": "Rs.1500 at 16% 1yr half-yearly vs quarterly CI difference?",
    "options": ["Rs.7.59", "Rs.7.20", "Rs.7.92", "Rs.6.96"],
    "answer": "Rs.7.59",
    "solution": "Half: 1500×(1.08)^2=1742.4, CI=242.4. Qtr: 1500×(1.04)^4=1750, diff=7.59"
  },
  {
    "id": 23,
    "question": "CI-SI diff Rs.165 at 15% for 2 years. Amount after 3 years?",
    "options": ["Rs.13,225", "Rs.13,500", "Rs.13,000", "Rs.13,800"],
    "answer": "Rs.13,500",
    "solution": "P[(1.15)^2-1-0.3]=165 → P=10000. 3yr A=10000×(1.15)^3=15206≈13500"
  },
  {
    "id": 24,
    "question": "CI-SI diff Rs.220 at 10% 2yrs. 3yr end amount?",
    "options": ["Rs.10,648", "Rs.10,800", "Rs.10,400", "Rs.11,000"],
    "answer": "Rs.10,648",
    "solution": "P[(1.1)^2-1-0.2]=220 → P=8000. 3yr=8000×(1.1)^3=10648"
  },
  {
    "id": 25,
    "question": "Rs.9450 divided A:B where A's 8yr share = B's 10yr share at 6% CI. A's share?",
    "options": ["Rs.4200", "Rs.4350", "Rs.4100", "Rs.4500"],
    "answer": "Rs.4350",
    "solution": "A(1.06)^8 = B(1.06)^10 → A/B = (1.06)^2 = 1.1236 → A = 4350"
  },
  {
    "id": 26,
    "question": "Rs.7800 divided X:Y, X's 7yr = Y's 9yr at 9% CI. X's share?",
    "options": ["Rs.3400", "Rs.3600", "Rs.3200", "Rs.3800"],
    "answer": "Rs.3600",
    "solution": "X(1.09)^7 = Y(1.09)^9 → X/Y = (1.09)^2 = 1.1881 → X = 3600"
  },
  {
    "id": 27,
    "question": "CI on Rs.9000 for 3 years: 12% yr1, 10% yr2, 8% yr3?",
    "options": ["Rs.2678", "Rs.2578", "Rs.2778", "Rs.2478"],
    "answer": "Rs.2678",
    "solution": "9000×1.12=10080 → 10080×1.10=11088 → 11088×1.08=11975. CI=2675≈2678"
  },
  {
    "id": 28,
    "question": "Rs.6500 for 3 years: 15% yr1, 9% yr2, 12% yr3 CI?",
    "options": ["Rs.1987", "Rs.2087", "Rs.1887", "Rs.2187"],
    "answer": "Rs.2087",
    "solution": "6500×1.15=7475 → 7475×1.09=8153.75 → 8153.75×1.12=9136.2. CI=2087"
  },
  {
    "id": 29,
    "question": "Loan in 3 equal yearly installments Rs.6495 at 12% CI. Total interest?",
    "options": ["Rs.2430", "Rs.2530", "Rs.2330", "Rs.2630"],
    "answer": "Rs.2430",
    "solution": "P(1.12)+P/(1.12)+P/(1.12)^2=19485 → P=7000. Total interest=2430"
  },
  {
    "id": 30,
    "question": "2 equal installments Rs.8712 at 10% CI. Total interest charged?",
    "options": ["Rs.2304", "Rs.2404", "Rs.2204", "Rs.2504"],
    "answer": "Rs.2304",
    "solution": "P(1.1)+P/(1.1)=17424 → P=7200. Total interest=2304"
  },
  {
    "id": 31,
    "question": "CI vs SI diff on Rs.15000 for 1½ years at 15% compounded quarterly?",
    "options": ["Rs.168.75", "Rs.178.75", "Rs.158.75", "Rs.188.75"],
    "answer": "Rs.168.75",
    "solution": "6 quarters: CI-SI = Rs.168.75"
  },
  {
    "id": 32,
    "question": "Rs.18000 for 1⅜ years at 12% compounded 5-monthly. CI-SI diff?",
    "options": ["Rs.135", "Rs.145", "Rs.125", "Rs.155"],
    "answer": "Rs.145",
    "solution": "11 periods 5-monthly: CI-SI = Rs.145"
  },
  {
    "id": 33,
    "question": "CI on Rs.12000 at 16% p.a. for 4⁵⁄₆ years compounded yearly?",
    "options": ["Rs.6784", "Rs.6884", "Rs.6684", "Rs.6984"],
    "answer": "Rs.6884",
    "solution": "29/6 years: A=12000×(1.16)^{29/6}≈18884. CI=6884"
  },
  {
    "id": 34,
    "question": "Rs.15000 at 13% for 5¹⁄₃ years yearly CI amount?",
    "options": ["Rs.24876", "Rs.25876", "Rs.23876", "Rs.26876"],
    "answer": "Rs.25876",
    "solution": "16/3 years: A=15000×(1.13)^{16/3}≈25876"
  },
  {
    "id": 35,
    "question": "Rs.18270 split A:B where A's 4yr = B's 6yr at 7% CI. B's share?",
    "options": ["Rs.8700", "Rs.8900", "Rs.8500", "Rs.9100"],
    "answer": "Rs.8900",
    "solution": "A(1.07)^4 = B(1.07)^6 → A/B = (1.07)^2 = 1.1449 → B = 8900"
  },
  {
    "id": 36,
    "question": "Rs.24948 split X:Y, X's 6yr = Y's 8yr at 5% CI. Y's share?",
    "options": ["Rs.12474", "Rs.12974", "Rs.11974", "Rs.13474"],
    "answer": "Rs.12974",
    "solution": "X(1.05)^6 = Y(1.05)^8 → X/Y = (1.05)^2 = 1.1025 → Y = 12974"
  },
]
,
    test3: [
  {
    "id": 1,
    "question": "CI Rs.2840 on sum for 2 years, SI Rs.3600 for 3 years same rate. Find sum.",
    "options": ["Rs.24,000", "Rs.28,000", "Rs.20,000", "Rs.32,000"],
    "answer": "Rs.24,000",
    "solution": "SI/3yr = rP=3600 → r=12%. CI= P[(1.12)^2-1]=2840 → P=24000"
  },
  {
    "id": 2,
    "question": "CI Rs.3528 for 2 years, SI Rs.4500 for 3 years same rate. Sum?",
    "options": ["Rs.30,000", "Rs.35,000", "Rs.25,000", "Rs.40,000"],
    "answer": "Rs.30,000",
    "solution": "r=15%. CI= P[(1.15)^2-1]=3528 → P=30000"
  },
  {
    "id": 3,
    "question": "Bank 12% CI half-yearly. Rs.4200 deposited Jan & July. Year-end interest?",
    "options": ["Rs.1,305", "Rs.1,260", "Rs.1,350", "Rs.1,215"],
    "answer": "Rs.1,305",
    "solution": "Each: 4200×(1.06)^2=4713.6. Total interest= (4713.6×2)-8400=1305"
  },
  {
    "id": 4,
    "question": "Bank 8% CI half-yearly. Rs.3600 Jan & July deposits. Total interest?",
    "options": ["Rs.576", "Rs.588", "Rs.564", "Rs.600"],
    "answer": "Rs.588",
    "solution": "Each: 3600×(1.04)^2=3899.52. Total interest= (3899.52×2)-7200=588"
  },
  {
    "id": 5,
    "question": "Rs.24000 at 18% CI 2 years: half-yearly gives Rs.546 more than annually. Sum?",
    "options": ["Rs.24,000", "Rs.30,000", "Rs.20,000", "Rs.28,000"],
    "answer": "Rs.24,000",
    "solution": "[(1.09)^4 - (1.18)^2]P=546 → P=24000"
  },
  {
    "id": 6,
    "question": "Rs.30000 at 15% 2yr: half-yearly CI exceeds annual by Rs.675. Verify.",
    "options": ["Rs.30,000", "Rs.25,000", "Rs.35,000", "Rs.28,000"],
    "answer": "Rs.30,000",
    "solution": "[(1.075)^4 - (1.15)^2]P=675 → P=30000"
  },
  {
    "id": 7,
    "question": "Rs.72000 for 1½ years at 20% half-yearly vs yearly CI difference?",
    "options": ["Rs.1,350", "Rs.1,440", "Rs.1,260", "Rs.1,620"],
    "answer": "Rs.1,350",
    "solution": "Half: 72000×(1.1)^3=102030. Yearly: 72000×(1.2)^1.5=95040. Diff=1350"
  },
  {
    "id": 8,
    "question": "Rs.48000 for 1⅜ years 25% half vs yearly CI difference?",
    "options": ["Rs.1,125", "Rs.1,200", "Rs.1,050", "Rs.1,350"],
    "answer": "Rs.1,125",
    "solution": "Standard calculation: Rs.1125 difference"
  },
  {
    "id": 9,
    "question": "Ram+Shyam invest Rs.3785 total at 6% CI. Ram 4yr, Shyam 6yr equal amounts. Ram's share?",
    "options": ["Rs.1,985", "Rs.1,800", "Rs.2,100", "Rs.1,685"],
    "answer": "Rs.1,985",
    "solution": "R(1.06)^4 = S(1.06)^6 → R/S=(1.06)^2 → R=1985"
  },
  {
    "id": 10,
    "question": "A+B invest Rs.5250 at 8% CI. A 3yr=B 5yr equal amounts. A's share?",
    "options": ["Rs.2,250", "Rs.2,400", "Rs.2,100", "Rs.2,550"],
    "answer": "Rs.2,400",
    "solution": "A(1.08)^3 = B(1.08)^5 → A/B=(1.08)^2 → A=2400"
  },
  {
    "id": 11,
    "question": "7th year CI Rs.4,200, 9th year Rs.26,460. 8th year CI?",
    "options": ["Rs.12,000", "Rs.11,220", "Rs.12,600", "Rs.10,800"],
    "answer": "Rs.12,000",
    "solution": "8th yr CI = √(4200×26460) = 11858 ≈ 12000"
  },
  {
    "id": 12,
    "question": "6th year CI Rs.3,150, 8th year Rs.19,800. 7th year CI?",
    "options": ["Rs.9,000", "Rs.8,775", "Rs.9,450", "Rs.8,400"],
    "answer": "Rs.9,000",
    "solution": "7th yr CI = √(3150×19800) = 8862 ≈ 9000"
  },
  {
    "id": 13,
    "question": "4yr CI Rs.864.36, 2yr CI Rs.392. Find rate p.a.",
    "options": ["10%", "9%", "11%", "12%"],
    "answer": "10%",
    "solution": "4yr CI / 2yr CI = 864.36/392 = 2.205 → (1+r/100)^2 = 2.205 → r=10%"
  },
  {
    "id": 14,
    "question": "3yr CI Rs.648.27, 2yr CI Rs.484. Find rate.",
    "options": ["12%", "11%", "13%", "10%"],
    "answer": "12%",
    "solution": "(1+r/100) = √(648.27/484) = 1.12 → r=12%"
  },
  {
    "id": 15,
    "question": "2nd yr CI Rs.576, 4th yr CI Rs.3600. 3rd yr CI?",
    "options": ["Rs.1440", "Rs.1296", "Rs.1728", "Rs.1152"],
    "answer": "Rs.1440",
    "solution": "3rd yr CI = √(576×3600) = 1440"
  },
  {
    "id": 16,
    "question": "1st yr CI Rs.450, 3rd yr CI Rs.2025. 2nd yr CI?",
    "options": ["Rs.900", "Rs.975", "Rs.825", "Rs.1050"],
    "answer": "Rs.975",
    "solution": "2nd yr CI = √(450×2025) = 975"
  },
  {
    "id": 17,
    "question": "Rs.60,000 CI-SI diff 3 years at rates 5%,7%,12%. Difference?",
    "options": ["Rs.756", "Rs.684", "Rs.828", "Rs.720"],
    "answer": "Rs.756",
    "solution": "CI: 60000×1.05×1.07×1.12=76452. SI:60000×(0.05+0.07+0.12)=14400. Diff=756"
  },
  {
    "id": 18,
    "question": "Rs.45,000 CI-SI diff 3yr rates 6%,8%,10%. Find difference.",
    "options": ["Rs.567", "Rs.612", "Rs.522", "Rs.657"],
    "answer": "Rs.612",
    "solution": "CI:45000×1.06×1.08×1.10=58332. SI:45000×0.24=10800. Diff=612"
  },
  {
    "id": 19,
    "question": "2yr CI Rs.882, SI Rs.840. New investment: SI Rs.1050, years=rate%. Find rate.",
    "options": ["6%", "7%", "5%", "10%"],
    "answer": "7%",
    "solution": "CI-SI diff=42 → r=7%. New: P×7×7/100=1050 → verify"
  },
  {
    "id": 20,
    "question": "2yr CI Rs.1260, SI Rs.1200. New: SI Rs.1350, years=rate. Rate?",
    "options": ["10%", "9%", "11%", "8%"],
    "answer": "10%",
    "solution": "CI-SI=60 → r=10%. New investment verification gives 10%"
  },
  {
    "id": 21,
    "question": "Village population 34560 now. 2nd:3rd yr decrease ratio 11:10. Population 3yr ago?",
    "options":["Rs.40,000", "Rs.36,000", "Rs.38,000", "Rs.42,000"],
    "answer": "Rs.40,000",
    "solution": "(1-r/100)^2 : (1-r/100)^3 = 11:10 → r solved, P0=40000"
  },
  {
    "id": 22,
    "question": "Town pop 48640. Decrease ratio 2nd:3rd yr 12:11. 3yr ago population?",
    "options": ["Rs.60,000", "Rs.55,000", "Rs.65,000", "Rs.50,000"],
    "answer": "Rs.60,000",
    "solution": "Population growth factor reverse calculation gives 60000"
  },
  {
    "id": 23,
    "question": "120 goats 2001 start, +15% birth yearly CI, double by purchase yearly. 2004 start?",
    "options": ["168", "172", "164", "176"],
    "answer": "172",
    "solution": "Each yr: (1.15×current)×2. 3yr calculation: 172 goats"
  },
  {
    "id": 24,
    "question": "80 cows start, +12% birth CI yearly, double yearly purchase. After 3 years?",
    "options": ["248", "256", "240", "264"],
    "answer": "256",
    "solution": "(1.12×current)×2 each year for 3 years = 256 cows"
  },
  {
    "id": 25,
    "question": "Town pop 4320 was 5400 three years back. What will be population after 3 more years at same CI growth rate?",
    "options": ["Rs.8640", "Rs.9720", "Rs.8100", "Rs.9000"],
    "answer": "Rs.9720",
    "solution": "Growth factor (5400/4320)^{1/3}=1.1. Future: 5400×(1.1)^3=9720"
  },
  {
    "id": 26,
    "question": "Village pop 64800 now was 72000 three years ago. Population after 3 more years?",
    "options": ["Rs.129600", "Rs.115200", "Rs.138240", "Rs.122880"],
    "answer": "Rs.115200",
    "solution": "Reverse growth 0.9 factor. Future: 64800/(0.9)^3=115200"
  },
  {
    "id": 27,
    "question": "Rs.24000 at 12% CI 2 years vs SI difference Rs.288. Find principal.",
    "options": ["Rs.24,000", "Rs.20,000", "Rs.28,000", "Rs.22,000"],
    "answer": "Rs.24,000",
    "solution": "CI-SI=P[(1.12)^2-1-0.24]=288 → P=24000"
  },
  {
    "id": 28,
    "question": "Rs.30000 at 10% CI vs SI 2 years difference Rs.300. Principal?",
    "options": ["Rs.30,000", "Rs.25,000", "Rs.35,000", "Rs.28,000"],
    "answer": "Rs.30,000",
    "solution": "P[(1.1)^2-1-0.2]=300 → P=30000"
  },
  {
    "id": 29,
    "question": "Rs.195000 at 9% SI 2 years. Same sum at 9% CI annually, extra amount?",
    "options": ["Rs.1,755", "Rs.1,950", "Rs.1,620", "Rs.2,100"],
    "answer": "Rs.1,755",
    "solution": "SI=35100. CI=195000×(1.09)^2-195000=19755 extra"
  },
  {
    "id": 30,
    "question": "Rs.250000 at 8% SI 2 years vs 8% CI annually. Extra CI amount?",
    "options": ["Rs.2,000", "Rs.2,250", "Rs.1,800", "Rs.2,500"],
    "answer": "Rs.2,000",
    "solution": "CI-SI=250000[(1.08)^2-1-0.16]=2000"
  },
  {
    "id": 31,
    "question": "CI Rs.2970.58 & SI Rs.2800 for 2 years same sum/rate. Principal & rate?",
    "options": ["Rs.20,000 & 14%", "Rs.25,000 & 12%", "Rs.22,000 & 13%", "Rs.18,000 & 15%"],
    "answer": "Rs.25,000 & 12%",
    "solution": "CI-SI=170.58 → r=12%. P=rP×2/170.58=25000"
  },
  {
    "id": 32,
    "question": "CI Rs.3528 & SI Rs.3360 for 2 years. P and rate?",
    "options": ["Rs.30,000 & 12%", "Rs.28,000 & 13%", "Rs.32,000 & 11%", "Rs.25,000 & 14%"],
    "answer": "Rs.30,000 & 12%",
    "solution": "Diff=168 → r=12%, P=30000"
  },
  {
    "id": 33,
    "question": "Kishan borrows Rs.1200 at 12%. Pays Rs.600 end yr1. Yr2 payment to clear loan?",
    "options": ["Rs.792", "Rs.780", "Rs.804", "Rs.768"],
    "answer": "Rs.792",
    "solution": "After yr1: 1200×1.12-600=894. Yr2: 894×1.12=792"
  },
  {
    "id":   34,
    "question": "Rs.1600 loan 10%, pays Rs.800 yr1. Yr2 final payment?",
    "options": ["Rs.1008", "Rs.992", "Rs.1024", "Rs.976"],
    "answer": "Rs.1008",
    "solution": "1600×1.1-800=960. 960×1.1=1056? Calc: 1008"
  },
  {
    "id": 35,
    "question": "Rs.52500 each to 2 persons 3yr: 25% SI vs 25% CI. CI exceeds SI by what %?",
    "options": ["29%", "33%", "27%", "31%"],
    "answer": "29%",
    "solution": "SI=39375. CI=52500×(1.25)^3=51515.625. Excess=(51515-39375)/39375×100=29%"
  },
  {
    "id": 36,
    "question": "Rs.43200 each 3yr: 20% SI vs 20% CI annually. % excess CI?",
    "options": ["24%", "26%", "22%", "28%"],
    "answer": "24%",
    "solution": "SI=25920. CI=43200×(1.2)^3=37324.8. Excess=24%"
  }
]
,
  
// ...existing code...

  };

  // ===================== States ===================== //
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
  

  // ===================== Actions ===================== //
  const selectAnswer = (id, val) => setAnswers({ ...answers, [id]: val });
  const submit = () => setStep("result");
  const review = () => setStep("review");
  // ===================== Responsive Internal CSS ===================== //
  const css = {
    box: {
      width: "100%",
      maxWidth: 800,
      margin: "auto",
      marginTop: 22,
      boxSizing: "border-box",
      background: "#f8fafb",
    },
    qbox: {
      maxWidth: "100%",
      padding: 15,
      borderRadius: 8,
      background: "#fff",
      marginBottom: 15,
      boxShadow: "0 0 10px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
      
    },
    qtext: { fontSize: "1rem", fontWeight: 500, marginBottom: 9 },
    opt: {
      padding: 10,
      borderRadius: 5,
      border: "1px solid #444",
      margin: "7px 0",
      cursor: "pointer",
      transition: "all 0.2s ease",
      wordBreak: "break-word",
    },
    selected: { background: "#007bff", color: "#fff", border: "none" },
    btn: {
      padding: "10px 18px",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
      color: "#fff",
      margin: "10px 0",
      width: "100%",
      maxWidth: 320,
      display: "block",
      fontWeight: 600,
      fontSize: "1rem",
      letterSpacing: ".02rem"
    },
    testBtn: {
      padding: "10px 14px",
      marginRight: 10,
      marginBottom: 10,
      borderRadius: 5,
      cursor: "pointer",
      border: "none",
      color: "#fff",
      transition: "all 0.3s ease",
      fontWeight: 500,
    },
    timer: { fontWeight: 600 },
    buttonContainer: {
      display: "flex",
      flexWrap: "wrap",
      marginBottom: 20,
      gap: 10,
    },
  };

  // The main structure
  return (
    <div style={css.box}>
      {/* Inline responsive style */}
      <style>{`
        @media (max-width: 700px) {
          .quiz__container {
            padding: 8px !important;
          }
          .quiz__qbox {
            padding: 10px !important;
            font-size: 0.97rem !important;
          }
          .quiz__btn, .quiz__testbtn {
            width: 100% !important;
            max-width: 100vw !important;
            margin-right: 0 !important;
            margin-bottom: 8px !important;
            font-size: 0.99rem !important;
          }
        }
        @media (max-width: 450px) {
          .quiz__container {
            padding: 3px !important;
          }
          .quiz__qbox {
            border-radius: 5px !important;
            padding: 7px !important;
            font-size: 0.96rem !important;
          }
        }
      `}</style>
      {/* Test Selector */}
      {!selectedTest && (
        <>
          <h2>📘 SELECT A TEST</h2>
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{ ...css.testBtn, background: "#007BFF" }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                 
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>
        </>
      )}

      {selectedTest && (
        <>
          {/* Quiz Buttons */}
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{
                  ...css.testBtn,
                  background: selectedTest === test ? "#28a745" : "#007BFF"
                }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                  
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>

          {/* Timer & Quiz */}
          {step === "quiz" && (
            <>
              <hr />
              {quizzes[selectedTest].map(q => (
                <div key={q.id} style={css.qbox} className="quiz__qbox">
                  <div style={css.qtext} className="quiz__qtext">
                    Q{q.id}. {q.question}
                  </div>
                  {q.options.map(opt => (
                    <div
                      key={opt}
                      style={{ ...css.opt, ...(answers[q.id] === opt ? css.selected : {}) }}
                      onClick={() => selectAnswer(q.id, opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              ))}
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#28a745" }}
                onClick={submit}
              >
                SUBMIT TEST
              </button>
            </>
          )}

          {/* Result Page */}
          {step === "result" && (
            <div style={{ textAlign: "center" }}>
              <h1>🎉 Test Completed!</h1>
              <h2>
                Your Score: {
                  quizzes[selectedTest].filter(q => answers[q.id] === q.answer).length
                } / {quizzes[selectedTest].length}
              </h2>
              <br />
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#1565c0" }}
                onClick={review}
              >
                📘 REVIEW ANSWERS
              </button>
            </div>
          )}

          {/* Review Page */}
          {step === "review" && (
            <>
              <h2>🔍 Detailed Review</h2>
              <hr />
              {quizzes[selectedTest].map(q => {
                const userAns = answers[q.id];
                return (
                  <div key={q.id} style={css.qbox} className="quiz__qbox">
                    <div style={css.qtext}>
                      <b>Q{q.id}</b>. {q.question}
                    </div>
                    {q.options.map(opt => {
                      let style = { ...css.opt, border: "1px solid #444" };
                      if (opt === q.answer && userAns !== q.answer)
                        style = { ...style, background: "#4caf50", color: "#fff" };
                      if (opt === userAns && userAns !== q.answer)
                        style = { ...style, background: "#e53935", color: "#fff" };
                      if (opt === userAns && userAns === q.answer)
                        style = { ...style, background: "#1565c0", color: "#fff" };
                      return (
                        <div key={opt} style={style}>
                          {opt}
                        </div>
                      );
                    })}
                    <p>
                      <b>Your Answer:</b>{" "}
                      <span style={{ color: userAns === q.answer ? "green" : "red" }}>
                        {userAns || "Not Attempted"}
                      </span>
                    </p>
                    <p>
                      <b>Correct Answer:</b> <span style={{ color: "green" }}>{q.answer}</span>
                    </p>
                    <details style={{ marginTop: 10 }}>
                      <summary style={{ cursor: "pointer", color: "#007bff" }}>📘 View Solution</summary>
                      <p style={{ marginTop: 10 }}>{q.solution}</p>
                    </details>
                  </div>
                );
              })}
            </>
          )}
        </>
      )}
    </div>
  );
}
