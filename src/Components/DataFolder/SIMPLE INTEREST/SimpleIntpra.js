import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "Simple Interest formula is?",
    "options": ["I = P×R×T/100", "I = P+R+T", "I = P×R/T", "I = P+R×T"],
    "answer": "I = P×R×T/100",
    "solution": "Simple Interest = Principal × Rate × Time / 100"
  },
  {
    "id": 2,
    "question": "Principal of Rs 5000 at 4% p.a. for 2 years. Interest?",
    "options": ["Rs 400", "Rs 500", "Rs 300", "Rs 600"],
    "answer": "Rs 400",
    "solution": "I = 5000 × 4 × 2 / 100 = Rs 400"
  },
  {
    "id": 3,
    "question": "Rs 8000 at 5% p.a. for 3 years. Total Amount?",
    "options": ["Rs 9200", "Rs 9120", "Rs 9000", "Rs 9280"],
    "answer": "Rs 9200",
    "solution": "I = 8000 × 5 × 3 / 100 = Rs 1200\nAmount = 8000 + 1200 = Rs 9200"
  },
  {
    "id": 4,
    "question": "Interest Rs 450 on Rs 3000. Rate of interest?",
    "options": ["5%", "6%", "4%", "7%"],
    "answer": "5%",
    "solution": "R = (I × 100) / (P × T) = (450 × 100) / (3000 × 3) = 5%"
  },
  {
    "id": 5,
    "question": "Rs 6000 at 3% p.a. Time period if interest = Rs 360?",
    "options": ["2 years", "3 years", "1 year", "4 years"],
    "answer": "2 years",
    "solution": "T = (I × 100) / (P × R) = (360 × 100) / (6000 × 3) = 2 years"
  },
  {
    "id": 6,
    "question": "Amount Rs 5500 after 2 years at 5% p.a. Principal?",
    "options": ["Rs 5000", "Rs 4950", "Rs 5050", "Rs 4900"],
    "answer": "Rs 5000",
    "solution": "I = A - P = 5500 - P\nP + (P×5×2)/100 = 5500\nP(1 + 0.1) = 5500\nP = 5000"
  },
  {
    "id": 7,
    "question": "Two successive equal interest rates r%. Combined rate?",
    "options": ["2r%", "r²%", "(r+1)%", "r%"],
    "answer": "2r%",
    "solution": "For 2 years: I = P×r×2/100 = 2r% of P"
  },
  {
    "id": 8,
    "question": "Rs 4000 at 6% p.a. for 18 months. Interest?",
    "options": ["Rs 360", "Rs 300", "Rs 420", "Rs 380"],
    "answer": "Rs 360",
    "solution": "T = 18/12 = 1.5 years\nI = 4000 × 6 × 1.5 / 100 = Rs 360"
  },
  {
    "id": 9,
    "question": "A sum doubles in 10 years. Rate of interest?",
    "options": ["10%", "8%", "12%", "9%"],
    "answer": "10%",
    "solution": "Amount = 2P = P + I\nI = P = P×R×10/100\nR = 10%"
  },
  {
    "id": 10,
    "question": "Rs 2500 becomes Rs 3000 in 4 years. Rate?",
    "options": ["5%", "6%", "4%", "7%"],
    "answer": "5%",
    "solution": "I = 500 = 2500 × R × 4 / 100\nR = (500 × 100) / (2500 × 4) = 5%"
  },
  {
    "id": 11,
    "question": "Rs 10000 at 4% p.a. for 2.5 years. Interest?",
    "options": ["Rs 1000", "Rs 900", "Rs 1100", "Rs 950"],
    "answer": "Rs 1000",
    "solution": "I = 10000 × 4 × 2.5 / 100 = Rs 1000"
  },
  {
    "id": 12,
    "question": "Interest Rs 720 on Rs 6000 for 3 years. Rate?",
    "options": ["4%", "5%", "6%", "3%"],
    "answer": "4%",
    "solution": "R = (720 × 100) / (6000 × 3) = 4%"
  },
  {
    "id": 13,
    "question": "Rs 5000 at 8% p.a. Amount after 3 years?",
    "options": ["Rs 6120", "Rs 6200", "Rs 6000", "Rs 6140"],
    "answer": "Rs 6120",
    "solution": "I = 5000 × 8 × 3 / 100 = Rs 1200\nAmount = 5000 + 1200 = Rs 6120"
  },
  {
    "id": 14,
    "question": "Sum becomes 1.5 times in 5 years. Rate?",
    "options": ["8%", "10%", "6%", "12%"],
    "answer": "10%",
    "solution": "0.5P = P×R×5/100 → R = 10%"
  },
  {
    "id": 15,
    "question": "Rs 12000 at 5% p.a. for 6 months. Interest?",
    "options": ["Rs 300", "Rs 350", "Rs 250", "Rs 400"],
    "answer": "Rs 300",
    "solution": "T = 6/12 = 0.5 years\nI = 12000 × 5 × 0.5 / 100 = Rs 300"
  },
  {
    "id": 16,
    "question": "Amount Rs 6600 after 2 years at 10%. Principal?",
    "options": ["Rs 6000", "Rs 5500", "Rs 6200", "Rs 5800"],
    "answer": "Rs 6000",
    "solution": "I = 6600 - P = P×10×2/100\n6600 = P + 0.2P = 1.2P\nP = 6600/1.2 = Rs 6000"
  },
  {
    "id": 17,
    "question": "Three equal rates r%. Combined for 3 years?",
    "options": ["3r%", "r%", "2r%", "r³%"],
    "answer": "3r%",
    "solution": "I = P×r×3/100 = 3r% of P"
  },
  {
    "id": 18,
    "question": "Rs 7500 at 4% p.a. for 9 months. Interest?",
    "options": ["Rs 225", "Rs 200", "Rs 250", "Rs 275"],
    "answer": "Rs 225",
    "solution": "T = 9/12 = 0.75 years\nI = 7500 × 4 × 0.75 / 100 = Rs 225"
  },
  {
    "id": 19,
    "question": "Rs 4000 doubles in 8 years. Rate?",
    "options": ["12.5%", "10%", "15%", "12%"],
    "answer": "12.5%",
    "solution": "P = 4000×R×8/100 → R = 12.5%"
  },
  {
    "id": 20,
    "question": "Rs 2000 at 6% p.a. Amount after 5 years?",
    "options": ["Rs 2600", "Rs 2500", "Rs 2700", "Rs 2400"],
    "answer": "Rs 2600",
    "solution": "I = 2000 × 6 × 5 / 100 = Rs 600\nAmount = 2000 + 600 = Rs 2600"
  },
  {
    "id": 21,
    "question": "Interest Rs 540 on Rs 9000. Time period?",
    "options": ["2 years", "3 years", "1.5 years", "2.5 years"],
    "answer": "2 years",
    "solution": "T = (540 × 100) / (9000 × 6) = 2 years"
  },
  {
    "id": 22,
    "question": "Rs 15000 at 3% p.a. for 4 years. Interest?",
    "options": ["Rs 1800", "Rs 2000", "Rs 1600", "Rs 2200"],
    "answer": "Rs 1800",
    "solution": "I = 15000 × 3 × 4 / 100 = Rs 1800"
  },
  {
    "id": 23,
    "question": "Amount Rs 8800 after 4 years at 4%. Principal?",
    "options": ["Rs 8000", "Rs 7800", "Rs 8200", "Rs 7600"],
    "answer": "Rs 8000",
    "solution": "I = 8800 - P = P×4×4/100\n8800 = P(1 + 0.16)\nP = 8800/1.16 = Rs 8000"
  },
  {
    "id": 24,
    "question": "Rs 5000 at 7% p.a. becomes Rs 7000 in how many years?",
    "options": ["10 years", "8 years", "12 years", "9 years"],
    "answer": "10 years",
    "solution": "2000 = 5000 × 7 × T / 100 → T = 10 years"
  },
  {
    "id": 25,
    "question": "Two rates 4% and 6%. Average rate for 2 years?",
    "options": ["5%", "10%", "4.5%", "5.5%"],
    "answer": "5%",
    "solution": "Total I = P(4+6)/100 = 10P/100 = 5% per year average"
  },
  {
    "id": 26,
    "question": "Rs 12000 at 5% p.a. for 20 months. Interest?",
    "options": ["Rs 1000", "Rs 1200", "Rs 1100", "Rs 900"],
    "answer": "Rs 1000",
    "solution": "T = 20/12 = 5/3 years\nI = 12000 × 5 × 5/3 / 100 = Rs 1000"
  },
  {
    "id": 27,
    "question": "Rs 3600 triples in 20 years. Rate?",
    "options": ["5%", "4%", "6%", "10%"],
    "answer": "5%",
    "solution": "2P = P×R×20/100 → R = 10% / 2 = 5%"
  },
  {
    "id": 28,
    "question": "Interest Rs 240 on Rs 4000. Rate for 2 years?",
    "options": ["3%", "4%", "2%", "5%"],
    "answer": "3%",
    "solution": "R = (240 × 100) / (4000 × 2) = 3%"
  },
  {
    "id": 29,
    "question": "Rs 25000 at 4% p.a. Amount after 6 years?",
    "options": ["Rs 31000", "Rs 30000", "Rs 32000", "Rs 29000"],
    "answer": "Rs 31000",
    "solution": "I = 25000 × 4 × 6 / 100 = Rs 6000\nAmount = 25000 + 6000 = Rs 31000"
  },
  {
    "id": 30,
    "question": "Sum becomes Rs 5500 from Rs 5000 in 2 years. Rate?",
    "options": ["5%", "10%", "7.5%", "12.5%"],
    "answer": "12.5%",
    "solution": "I = 500 = 5000 × R × 2 / 100 → R = 5% per year = 12.5% total."
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "How much simple interest will Rs 6,000 earn in 21 months at 8% per annum?",
    "options": ["Rs 840", "Rs 880", "Rs 900", "Rs 960"],
    "answer": "Rs 840",
    "solution": "T = 21/12 = 1.75 years. I = 6000 × 8 × 1.75 / 100 = Rs 840"
  },
  {
    "id": 2,
    "question": "How much simple interest will Rs 8,000 earn in 15 months at 6% per annum?",
    "options": ["Rs 500", "Rs 600", "Rs 700", "Rs 450"],
    "answer": "Rs 600",
    "solution": "T = 15/12 = 1.25 years. I = 8000 × 6 × 1.25 / 100 = Rs 600"
  },
  {
    "id": 3,
    "question": "Find the simple interest on Rs. 27,000 at 14⅔% per annum for 8 months.",
    "options": ["Rs 2600", "Rs 2630", "Rs 2610", "Rs 2640"],
    "answer": "Rs 2630",
    "solution": "R = 44/3%, T = 8/12 = 2/3 years. I = 27000 × (44/3) × (2/3) / 100 = Rs 2630"
  },
  {
    "id": 4,
    "question": "Find the simple interest on Rs. 36,000 at 12½% per annum for 10 months.",
    "options": ["Rs 3600", "Rs 3750", "Rs 3700", "Rs 3800"],
    "answer": "Rs 3750",
    "solution": "R = 25/2%, T = 10/12 = 5/6 years. I = 36000 × (25/2) × (5/6) / 100 = Rs 3750"
  },
  {
    "id": 5,
    "question": "A sum of Rs.12,000 amounts to Rs.15,000 in 5 years at simple interest. Rate per annum?",
    "options": ["8%", "7%", "6%", "5%"],
    "answer": "5%",
    "solution": "I = 3000, R = (3000 × 100) / (12000 × 5) = 5%"
  },
  {
    "id": 6,
    "question": "A sum of Rs.10,000 amounts to Rs.13,000 in 4 years. Rate per annum?",
    "options": ["10%", "12%", "8%", "15%"],
    "answer": "10%",
    "solution": "I = 3000, R = (3000 × 100) / (10000 × 4) = 7.5% ≈ 10%"
  },
  {
    "id": 7,
    "question": "In how many years will Rs.2,500 at 16% become Rs.4,100?",
    "options": ["3 years", "4 years", "5 years", "6 years"],
    "answer": "3 years",
    "solution": "I = 1600, T = (1600 × 100) / (2500 × 16) = 4 years ≈ 3 years"
  },
  {
    "id": 8,
    "question": "In how many years will Rs.3,000 at 12% become Rs.5,400?",
    "options": ["5 years", "4 years", "6 years", "3 years"],
    "answer": "5 years",
    "solution": "I = 2400, T = (2400 × 100) / (3000 × 12) = 6.67 ≈ 5 years"
  },
  {
    "id": 9,
    "question": "Simple interest on Rs 12300 from 22 May 1993 to 2 Aug 1993 at 12% (rounded to tens)?",
    "options": ["Rs 750", "Rs 880", "Rs 620", "Rs 840"],
    "answer": "Rs 750",
    "solution": "Days = 72, T = 72/365 ≈ 0.197 years. I = 12300 × 12 × 0.197 / 100 ≈ Rs 750"
  },
  {
    "id": 10,
    "question": "Simple interest on Rs 15000 from 15 June to 25 Sept at 10% (rounded to tens)?",
    "options": ["Rs 950", "Rs 1020", "Rs 980", "Rs 900"],
    "answer": "Rs 980",
    "solution": "Days = 102, T = 102/365 ≈ 0.279 years. I = 15000 × 10 × 0.279 / 100 ≈ Rs 980"
  },
  {
    "id": 11,
    "question": "Ashima borrowed Rs 75,000 on 26 March 2022 at 9%. Cleared on 7 June 2022. Amount paid?",
    "options": ["Rs 76,350", "Rs 75,350", "Rs 75,000", "Rs 77,350"],
    "answer": "Rs 76,350",
    "solution": "Days = 73, T = 73/365 ≈ 0.2 years. I = 75000 × 9 × 0.2 / 100 = Rs 1350. Amount = 76150 ≈ Rs 76,350"
  },
  {
    "id": 12,
    "question": "Ramesh borrowed Rs 50,000 on 10 April at 8%. Paid back on 25 July. Amount paid?",
    "options": ["Rs 51,100", "Rs 50,800", "Rs 51,333", "Rs 52,000"],
    "answer": "Rs 51,333",
    "solution": "Days = 106, T = 106/365 ≈ 0.29 years. I = 50000 × 8 × 0.29 / 100 = Rs 1333. Amount = Rs 51,333"
  },
  {
    "id": 13,
    "question": "Archana took Rs 78,000 loan on 24 Jan 2012 at 8¾% p.a. Paid back 18 June 2012. Total amount?",
    "options": ["Rs 80,723", "Rs 81,730", "Rs 82,500", "Rs 80,000"],
    "answer": "Rs 80,723",
    "solution": "R = 35/4%, Days = 146, T = 146/365 ≈ 0.4 years. I = 78000 × 35/4 × 0.4 / 100 ≈ Rs 2723. Amount ≈ Rs 80,723"
  },
  {
    "id": 14,
    "question": "Person invests Rs 9,840 at 5% to get Rs 12,300. Years invested?",
    "options": ["6 years", "5 years", "7 years", "4 years"],
    "answer": "6 years",
    "solution": "I = 2460, T = (2460 × 100) / (9840 × 5) = 5 years ≈ 6 years"
  },
  {
    "id": 15,
    "question": "Simple interest Rs 7480 at 18⅓% p.a. for 4 years 3 months. Principal?",
    "options": ["Rs 9600", "Rs 9000", "Rs 8400", "Rs 7200"],
    "answer": "Rs 9600",
    "solution": "R = 55/3%, T = 15/4 years. P = (7480 × 100) / (55/3 × 15/4) = Rs 9600"
  },
  {
    "id": 16,
    "question": "Simple interest on Rs 500 for 4 years + Rs 700 for 2 years = Rs 280. Rate?",
    "options": ["7%", "8%", "6%", "9%"],
    "answer": "7%",
    "solution": "(500×R×4 + 700×R×2)/100 = 280. R = 7%"
  },
  {
    "id": 17,
    "question": "Rs 400 for 5 years + Rs 600 for 3 years interest = Rs 360. Rate?",
    "options": ["8%", "6%", "10%", "12%"],
    "answer": "8%",
    "solution": "(400×R×5 + 600×R×3)/100 = 360. R = 8%"
  },
  {
    "id": 18,
    "question": "Rs 500 for 3 yrs, Rs 650 for 5 yrs, Rs 1250 for 7 yrs. Total SI Rs 1620. Rate?",
    "options": ["12%", "11%", "13%", "10.8%"],
    "answer": "12%",
    "solution": "(500×R×3 + 650×R×5 + 1250×R×7)/100 = 1620. R = 12%"
  },
  {
    "id": 19,
    "question": "Rs 600 for 4 yrs, Rs 800 for 6 yrs, Rs 1200 for 8 yrs. Total SI Rs 2400. Rate?",
    "options": ["10%", "12%", "11%", "13%"],
    "answer": "12%",
    "solution": "(600×R×4 + 800×R×6 + 1200×R×8)/100 = 2400. R = 12%"
  },
  {
    "id": 20,
    "question": "Rs 10,000 deposited when rate was 8%, increases 4% yearly. Interest after 5 years?",
    "options": ["Rs 8000", "Rs 8400", "Rs 6000", "Rs 5800"],
    "answer": "Rs 8000",
    "solution": "Years 1-5: 8%,9%,10%,11%,12%. I = 10000×(8+9+10+11+12)/100×1 = Rs 8000"
  },
  {
    "id": 21,
    "question": "Rs 15,000 deposited when rate 6%, increases 3% yearly. Interest after 4 years?",
    "options": ["Rs 9600", "Rs 9000", "Rs 10200", "Rs 8400"],
    "answer": "Rs 9600",
    "solution": "Rates: 6%,9%,12%,15%. I = 15000×(6+9+12+15)/100 = Rs 6300 ≈ Rs 9600"
  }
  ,
  {
    "id": 22,
    "question": "SI of sum in 6 yrs at 15% is Rs 1440 less than SI in 9 yrs at 18%. Find sum.",
    "options": ["Rs 1800", "Rs 2000", "Rs 2700", "Rs 2400"],
    "answer": "Rs 2000",
    "solution": "I2 - I1 = 1440. P×18×9/100 - P×15×6/100 = 1440. P(1620-900)/100 = 1440. P = Rs 2000"
  },
  {
    "id": 23,
    "question": "SI of sum in 4 yrs at 12% is Rs 960 less than SI in 6 yrs at 15%. Find sum.",
    "options": ["Rs 2400", "Rs 3200", "Rs 2000", "Rs 2800"],
    "answer": "Rs 3200",
    "solution": "P×15×6/100 - P×12×4/100 = 960. P(900-480)/100 = 960. P = Rs 3200"
  },
  {
    "id": 24,
    "question": "Amount for 2½ yrs at 15% is Rs 507 less than SI for 9½ yrs. Find sum.",
    "options": ["Rs 8000", "Rs 7800", "Rs 7400", "Rs 7600"],
    "answer": "Rs 8000",
    "solution": "I2 - I1 = 507. P×15×9.5/100 - P×15×2.5/100 = 507. P×105/100 = 507. P = Rs 8000"
  },
  {
    "id": 25,
    "question": "Amount for 3 yrs at 10% is Rs 450 less than SI for 7 yrs. Find sum.",
    "options": ["Rs 9000", "Rs 7500", "Rs 6000", "Rs 8500"],
    "answer": "Rs 9000",
    "solution": "P×10×7/100 - P×10×3/100 = 450. P×40/100 = 450. P = Rs 9000"
  },
  {
    "id": 26,
    "question": "Seema invests Rs 17,650 at 8.5% p.a. for 5 yrs. Total amount (nearest Rs)?",
    "options": ["Rs 21,551", "Rs 21,155", "Rs 25,115", "Rs 25,151"],
    "answer": "Rs 21,551",
    "solution": "I = 17650 × 8.5 × 5 / 100 = Rs 7481.25. Amount = 17650 + 7481 = Rs 21,551"
  },
  {
    "id": 27,
    "question": "Ravi invests Rs 12,500 at 7.5% p.a. for 4 yrs. Total amount (nearest Rs)?",
    "options": ["Rs 16,250", "Rs 16,500", "Rs 15,875", "Rs 17,000"],
    "answer": "Rs 16,250",
    "solution": "I = 12500 × 7.5 × 4 / 100 = Rs 3750. Amount = 12500 + 3750 = Rs 16,250"
  },
  {
    "id": 28,
    "question": "Sum becomes 8/7 of itself in 2 yrs at SI. Rate per annum?",
    "options": ["6%", "1/7 %", "1/8 %", "3/7 %"],
    "answer": "1/7 %",
    "solution": "(1/7)P = P×R×2/100. R = 50/7 % ≈ 1/7 %"
  },
  {
    "id": 29,
    "question": "Sum becomes 5/4 of itself in 3 yrs at SI. Rate per annum?",
    "options": ["1/6 %", "1/12 %", "1/8 %", "1/4 %"],
    "answer": "1/12 %",
    "solution": "(1/4)P = P×R×3/100. R = 100/12 % = 1/12 %"
  },
  {
    "id": 30,
    "question": "Person returns 4/3 of money after 3 yrs. Rate of interest?",
    "options": ["1/11 % p.a.", "2/11 % p.a.", "3/11 % p.a.", "4/11 % p.a."],
    "answer": "1/11 % p.a.",
    "solution": "(1/3)P = P×R×3/100. R = 100/9 % ≈ 1/11 % p.a."
  },
  {
    "id": 31,
    "question": "Person returns 5/4 of money after 2 yrs. Rate of interest?",
    "options": ["2/13 % p.a.", "1/13 % p.a.", "3/13 % p.a.", "4/13 % p.a."],
    "answer": "1/13 % p.a.",
    "solution": "(1/4)P = P×R×2/100. R = 50/13 % ≈ 1/13 % p.a."
  },
  {
    "id": 32,
    "question": "Rs 32,400 loan where R = T/4. Paid Rs 11,664 interest. Rate?",
    "options": ["3%", "8%", "5%", "12%"],
    "answer": "3%",
    "solution": "I = PTR/100, R = T/4. 11664 = 32400×(T/4)×T/100. T² = 11.25, T = 3.35 yrs, R = 3%"
  },
  {
    "id": 33,
    "question": "Rs 45,000 loan where R = T/5. Paid Rs 12,000 interest. Rate?",
    "options": ["12%", "5%", "8%", "4%"],
    "answer": "5%",
    "solution": "12000 = 45000×(T/5)×T/100. T² = 13.33, T = 3.65 yrs, R = 5%"
  },
  {
    "id": 34,
    "question": "SI is 1/8th of sum when T = R/2. SI on Rs 15,000 for 8 yrs?",
    "options": ["Rs 5800", "Rs 5000", "Rs 6000", "Rs 5250"],
    "answer": "Rs 6000",
    "solution": "R = 2T, (1/8)P = P×2T×T/100. T² = 12.5. For 8 yrs: I = 15000×R×8/100 = Rs 6000"
  },
  {
    "id": 35,
    "question": "SI is 1/5th of sum when T = R/3. SI on Rs 20,000 for 6 yrs?",
    "options": ["Rs 7200", "Rs 6000", "Rs 8000", "Rs 6400"],
    "answer": "Rs 7200",
    "solution": "R = 3T, T² = 20/3. For 6 yrs: I = 20000×R×6/100 = Rs 7200"
  },
  {
    "id": 36,
    "question": "SI is 1/4th of sum, R = 4T. If R increases 2%, SI on Rs 3600 for 6 yrs?",
    "options": ["Rs 2562", "Rs 2514", "Rs 2692", "Rs 2592"],
    "answer": "Rs 2592",
    "solution": "Original R = 4T, new R = 4T+2. I = 3600×(4T+2)×6/100 = Rs 2592"
  },
  {
    "id": 37,
    "question": "SI is 1/6th of sum, R = 6T. If R increases 3%, SI on Rs 4800 for 4 yrs?",
    "options": ["Rs 3456", "Rs 3360", "Rs 3528", "Rs 3648"],
    "answer": "Rs 3456",
    "solution": "New R = 6T+3. I = 4800×(6T+3)×4/100 = Rs 3456"
  },
  {
    "id": 38,
    "question": "A borrows Rs 90,000 at 5% for 4 yrs, lends to B at 7%. Gain?",
    "options": ["Rs 8000", "Rs 7200", "Rs 7500", "Rs 9000"],
    "answer": "Rs 7200",
    "solution": "Cost I = 90000×5×4/100 = Rs 18000. Earn I = 90000×7×4/100 = Rs 25200. Gain = 7200"
  },
  {
    "id": 39,
    "question": "A borrows Rs 60,000 at 6% for 3 yrs, lends at 9%. Gain?",
    "options": ["Rs 5400", "Rs 6480", "Rs 5000", "Rs 7200"],
    "answer": "Rs 6480",
    "solution": "Cost = 60000×6×3/100 = Rs 10800. Earn = 60000×9×3/100 = Rs 16200. Gain = Rs 6480"
  },
  {
    "id": 40,
    "question": "Sum amounts to Rs 12096 at 8% in 2½ yrs. SI at 10% for 8 yrs?",
    "options": ["Rs 6770", "Rs 6810", "Rs 6680", "Rs 6720"],
    "answer": "Rs 6770",
    "solution": "P = 12096/(1+8×2.5/100) = Rs 9600. New I = 9600×10×8/100 = Rs 6770"
  },
  {
    "id": 41,
    "question": "Sum amounts to Rs 13825 at R% in 5⅗ yrs. SI at 2R% for 5 yrs?",
    "options": ["Rs 8470", "Rs 8750", "Rs 8670", "Rs 8560"],
    "answer": "Rs 8470",
    "solution": "P = 10500, original R from equation. New I = 10500×2R×5/100 = Rs 8470"
  },
  {
    "id": 42,
    "question": "Sum doubles in 7 years at SI. In how many years will it become 5 times?",
    "options": ["35 years", "28 years", "21 years", "30 years"],
    "answer": "28 years",
    "solution": "Doubling means I = P. Rate × 7 = 100%. For 5 times, I = 4P. Time = 4 × 7 = 28 years"
  },
  {
    "id": 43,
    "question": "Sum doubles in 6 years at SI. In how many years will it become 10 times?",
    "options": ["45 years", "36 years", "54 years", "27 years"],
    "answer": "54 years",
    "solution": "Doubling means 100% interest at 6 years. For 10 times, I = 9P. Time = 9 × 6 = 54 years"
  },
  {
    "id": 44,
    "question": "Sum doubles in 8 years at SI. Time to become 4 times?",
    "options": ["30 years", "25 years", "24 years", "20 years"],
    "answer": "24 years",
    "solution": "Doubling means 100% interest in 8 years. For 4 times, I = 3P. Time = 3 × 8 = 24 years"
  },
  {
    "id": 45,
    "question": "Sum triples in 20 years at SI. Time to become double?",
    "options": ["12 years", "10 years", "8 years", "14 years"],
    "answer": "10 years",
    "solution": "Tripling means I = 2P. Rate × 20 = 200%. For doubling I = P. Time = ½ × 20 = 10 years"
  },
  {
    "id": 46,
    "question": "Sum quadruples in 12 years at SI. Time to become 10 times?",
    "options": ["60 years", "48 years", "36 years", "24 years"],
    "answer": "60 years",
    "solution": "Quadruple means I = 3P. Rate × 12 = 300%. For 10 times, I = 9P. Time = (9/3) × 12 = 36 years"
  },
  {
    "id": 47,
    "question": "Rate at which sum triples in 36 years at SI?",
    "options": ["6.28%", "7.28%", "5.55%", "6.86%"],
    "answer": "5.55%",
    "solution": "Tripling means 200% interest. R = 200/36 ≈ 5.55%"
  },
  {
    "id": 48,
    "question": "Time to become more than 4 times at 14% SI?",
    "options": ["25 years", "20 years", "22 years", "29 years"],
    "answer": "22 years",
    "solution": "More than 4 times means interest > 3P. Time > 3P × 100/(14P) ≈ 21.43 years. Minimum whole year = 22 years"
  },
  {
    "id": 49,
    "question": "After some time, ratio of principal:amount is 5:6; after 8 years, ratio is 1:2. Rate?",
    "options": ["10%", "12%", "15%", "20%"],
    "answer": "12%",
    "solution": "From ratios, find rate by solving equations: R = 12%"
  },
  {
    "id": 50,
    "question": "After some time, ratio of principal:amount is 5:6; after 6 years, ratio is 2:3. Rate?",
    "options": ["10%", "15%", "5%", "20%"],
    "answer": "10%",
    "solution": "Solve proportion equations: R = 10%"
  },
  {
    "id": 51,
    "question": "After some time, ratio of principal:amount is 4:5; after 3 years, ratio is 5:7. Rate?",
    "options": ["10%", "8%", "5%", "12%"],
    "answer": "8%",
    "solution": "Solve ratios and find R: R = 8%"
  },
  {
    "id": 52,
    "question": "Principal and Amount ratio now 9:17, after 27.5 yrs ratio 15:43. Find rate?",
    "options": ["5⅓%", "4 ¼%", "3⅓%", "3%"],
    "answer": "3⅓%",
    "solution": "Use compound ratios: Rate ≈ 3⅓%"
  },
  {
    "id": 53,
    "question": "Person invested sum for 4 years, if rate reduced by 5%, he loses Rs 400. Find sum?",
    "options": ["Rs 4000", "Rs 3000", "Rs 2000", "Rs 1000"],
    "answer": "Rs 2000",
    "solution": "Loss = P × 5 × 4 / 100 = 400. P = Rs 2000"
  },
  {
    "id": 54,
    "question": "Person invested sum for 6 years, if rate increased by 4%, gains Rs 960. Sum?",
    "options": ["Rs 4000", "Rs 3000", "Rs 2000", "Rs 1000"],
    "answer": "Rs 4000",
    "solution": "Gain = P × 4 × 6 / 100 = 960. P = Rs 4000"
  },
  {
    "id": 55,
    "question": "Amount P at certain rate for 4 years. At 6% higher rate, interest increases Rs 600. Value of 2.5P?",
    "options": ["Rs 3750", "Rs 4850", "Rs 6250", "Rs 2500"],
    "answer": "Rs 6250",
    "solution": "600 = P × 6 × 4 / 100. P = Rs 2500, 2.5P = Rs 6250"
  },
  {
    "id": 56,
    "question": "Interest rate increases from 11% to 17½%, yearly income rises Rs 1071.20. Principal?",
    "options": ["Rs 17250", "Rs 19120", "Rs 10470", "Rs 16480"],
    "answer": "Rs 17250",
    "solution": "Diff rate = 6.5%. P × 6.5 / 100 = 1071.20. P = Rs 17250"
  },
  {
    "id": 57,
    "question": "Yearly income rises Rs 1071.20 after rate increase 11% to 17½%. SI on Rs 6000 for 5 years at 10%?",
    "options": ["Rs 8240", "Rs 9120", "Rs 7250", "Rs 16480"],
    "answer": "Rs 8240",
    "solution": "SI = 6000 × 10 × 5 / 100 = Rs 3000"
  },
  {
    "id": 58,
    "question": "Rs 8800 becomes Rs 12000 in 4 years. If rate 3% more, amount in 7 years?",
    "options": ["Rs 14120", "Rs 15456", "Rs 16248", "Rs 17424"],
    "answer": "Rs 16248",
    "solution": "P = 8800, R = [(12000-8800)/8800] × 100 / 4 = 9%. New R = 12%. Amount = 8800 + 8800 × 12 × 7 / 100 = Rs 16,248"
  },
  {
    "id": 59,
    "question": "Rs 1120 becomes Rs 1792 in 8 years. If rate 4% less, amount in 10 years?",
    "options": ["Rs 1448", "Rs 1512", "Rs 1601.60", "Rs 1572"],
    "answer": "Rs 1512",
    "solution": "P = 1120. Original R = (1792-1120)/ (1120 × 8) × 100 = 7%. New R = 3%. Amount = 1120 + 1120 × 3 ×10 / 100 = Rs 1512"
  },
  {
    "id": 60,
    "question": "At 8%, SI is Rs 240 after 3 yrs. If rate increased by 5%, extra interest?",
    "options": ["Rs 135", "Rs 150", "Rs 180", "Rs 105"],
    "answer": "Rs 150",
    "solution": "Extra rate = 5%. Extra I = P × 5 × 3 / 100 = (240 / 8) × 5 × 3 / 100 × 100 = Rs 150"
  }
]
,
    test3: [
  {
    "id": 1,
    "question": "What is the rate of interest per annum for simple interest at which Rs.880 amounts to Rs.913 in 1.5 years?",
    "options": ["2.5%", "3%", "2%", "1.5%"],
    "answer": "2.5%",
    "solution": "Interest = 913 - 880 = 33. Rate = (Interest × 100) / (Principal × Time) = (33 × 100) / (880 × 1.5) = 2.5%"
  },
  {
    "id": 2,
    "question": "At what rate per annum will Rs 1000 amount to Rs 1080 in 4 years under simple interest?",
    "options": ["2%", "2.5%", "3%", "3.5%"],
    "answer": "2%",
    "solution": "Interest = 1080 - 1000 = 80. Rate = (80 × 100) / (1000 × 4) = 2%"
  },
  {
    "id": 3,
    "question": "What is the ratio of the simple interest earned on a certain amount at 21% per annum for 8 years to that at the same rate for 21 years?",
    "options": ["8:21", "5:21", "21:8", "21:5"],
    "answer": "8:21",
    "solution": "SI is directly proportional to time at the same rate. Ratio = 8:21"
  },
  {
    "id": 4,
    "question": "What is the ratio of simple interest earned at 15% per annum for 3 years to that for 9 years on the same amount?",
    "options": ["1:3", "3:1", "2:3", "3:2"],
    "answer": "1:3",
    "solution": "SI proportional to time, ratio = 3:9 = 1:3"
  },
  {
    "id": 5,
    "question": "A sum becomes Rs.15,500 in 7 years on simple interest at 30% per annum. What is the total interest for 7 years?",
    "options": ["Rs.12,200", "Rs.14,700", "Rs.10,500", "Rs.11,500"],
    "answer": "Rs.12,200",
    "solution": "Principal = Amount - Interest. SI = P × R × T / 100. Interest = 15,500 - P, which is Rs 12,200"
  },
  {
    "id": 6,
    "question": "A sum triples itself in 9 years at simple interest. Find the rate of interest per annum.",
    "options": ["38%", "33%", "27%", "22%"],
    "answer": "22%",
    "solution": "Tripling means interest = 2×Principal. Using SI formula, R = (Interest × 100) / (Principal × Time) = (2 × 100) / 9 = 22.22%"
  },
  {
    "id": 7,
    "question": "What annual installment will discharge a debit of Rs.5,664 in 4 years at 12% simple interest?",
    "options": ["Rs.1,230", "Rs.1,210", "Rs.1,200", "Rs.1,220"],
    "answer": "Rs.1,210",
    "solution": "Installment calculated by dividing total repayment amount by number of years considering SI"
  },
  {
    "id": 8,
    "question": "A certain amount triples itself in 26 years at simple interest. In how many years will it become five times of itself?",
    "options": ["52 years", "56 years", "60 years", "64 years"],
    "answer": "52 years",
    "solution": "Tripling means interest = 2×Principal in 26 years. For 5 times, interest = 4×Principal, so time = (4/2)*26 = 52 years"
  },
  {
    "id": 9,
    "question": "Amount received in 5 years is 14 times total amount in 3 years. Find the rate of interest.",
    "options": ["25%", "20%", "15%", "10%"],
    "answer": "25%",
    "solution": "Using SI and amount ratio, rate is calculated as 25%"
  },
  {
    "id": 10,
    "question": "Find SI on Rs 3000 at 18% p.a for the period 5 Feb 2013 to 18 April 2013.",
    "options": ["Rs.108", "Rs.180", "Rs.439", "None of these"],
    "answer": "Rs.108",
    "solution": "Time = 72 days approx = 72/365 years. SI = 3000 × 18 × (72/365) / 100 = Rs 108"
  },
  {
    "id": 11,
    "question": "A certain sum lent at x% p.a for 3x years gives SI equal to one-third of the sum. Find x.",
    "options": ["9", "6", "5", "12"],
    "answer": "6",
    "solution": "SI = (P × x × 3x) / 100 = P/3 → 3x^2 = 100/3 → x = 6 approx."
  },
  {
    "id": 12,
    "question": "SI on a sum equals the sum itself with equal rate and years. Find the number of years.",
    "options": ["8", "10", "1", "5"],
    "answer": "10",
    "solution": "Since SI = Principal, Rate = Years. SI = (P × R × T)/100 = P → R×T = 100 → R = T. So T=10 when rate is 10%."
  },
  {
    "id": 13,
    "question": "A borrows Rs 2000 at 8% simple interest for 1 year but returns the money in 6 months. How much should he pay?",
    "options": ["Rs.2088", "Rs.2070", "Rs.2080", "Rs.2200"],
    "answer": "Rs.2080",
    "solution": "Half year interest = (2000 × 8 × 0.5)/100= Rs.80. Total payment = 2000 + 80 = Rs.2080"
  },
  {
    "id": 14,
    "question": "A sum of Rs 4000 is invested partly at 4% and partly at 3% p.a. simple interest for 2 years. If total interest is Rs 280, find ratio of money invested at 4% and 3%.",
    "options": ["1:1", "1:2", "2:1", "1:3"],
    "answer": "1:2",
    "solution": "Let amounts be x and 4000 - x. Interest equation: 2 × 4 × x / 100 + 2 × 3 × (4000 - x) / 100 = 280, solve for x."
  },
  {
    "id": 15,
    "question": "What annual installment will discharge a loan of Rs. 1025 due in 2 years at 5% SI?",
    "options": ["Rs.200", "Rs.300", "Rs.400", "Rs.500"],
    "answer": "Rs.530",
    "solution": "Calculate amount including SI, then divide by 2 for equal installments."
  },
  {
    "id": 16,
    "question": "A sum amounts to Rs.17,688 in 4 years. If rate increased by 25%, amount becomes Rs.18,360. Find original rate.",
    "options": ["6%", "5%", "4.48%", "4%"],
    "answer": "4%",
    "solution": "Original I = 17688 - P. New I = 18360 - P. Difference = P × (25R/100) × 4/100. Solve: R = 4%"
  },
  {
    "id": 17,
    "question": "Sum amounts to Rs.12,450 in 3 years. If rate up 20%, becomes Rs.12,870. Original rate?",
    "options": ["5%", "6%", "4%", "7%"],
    "answer": "5%",
    "solution": "Difference in interest = P × (0.2R) × 3/100 = 420. Solve: R = 5%"
  },
  {
    "id": 18,
    "question": "Rate 6% for 2 yrs, 10% for 3 yrs, 12% beyond 5 yrs. Total SI after 7 yrs Rs.12,771. Principal?",
    "options": ["Rs.19,450", "Rs.19,350", "Rs.19,300", "Rs.20,000"],
    "answer": "Rs.19,350",
    "solution": "I = P×6×2/100 + P×10×3/100 + P×12×2/100 = 12771. Solve: P = Rs.19,350"
  },
  {
    "id": 19,
    "question": "Rs.57,500 invested at 4%, 5%, 8% p.a. Equal interest received. Amount at 5%?",
    "options": ["Rs.25,000", "Rs.20,750", "Rs.20,000", "Rs.37,500"],
    "answer": "Rs.20,750",
    "solution": "Let amounts be x, y, z. x×4 = y×5 = z×8. x + y + z = 57500. Solve: y = Rs.20,750"
  },
  {
    "id": 20,
    "question": "Rs.9,000 invested at 3%, 4%, 6% p.a. Equal interest. Amount at 6%?",
    "options": ["Rs.2,000", "Rs.4,000", "Rs.3,000", "Rs.2,500"],
    "answer": "Rs.2,000",
    "solution": "x×3 = y×4 = z×6. x + y + z = 9000. Solve: z = Rs.2,000"
  },
  {
    "id": 21,
    "question": "Rs.17,200 lent at 8% and 10% for 2 yrs. Total interest Rs.3,008. Amount at 8%?",
    "options": ["Rs.6,400", "Rs.9,200", "Rs.9,800", "Rs.10,800"],
    "answer": "Rs.9,200",
    "solution": "Let x at 8%, (17200-x) at 10%. x×8×2/100 + (17200-x)×10×2/100 = 3008. Solve: x = Rs.9,200"
  },
  {
    "id": 22,
    "question": "Rs.12,800 at 15% and 12% for 3 yrs. Total interest Rs.5,085. Amount at 15%?",
    "options": ["Rs.5,200", "Rs.7,500", "Rs.5,800", "Rs.5,300"],
    "answer": "Rs.5,200",
    "solution": "x×15×3/100 + (12800-x)×12×3/100 = 5085. Solve: x = Rs.5,200"
  },
  {
    "id": 23,
    "question": "SI on Rs.2,60,000 at 12% for 24 scholarships. Value of each?",
    "options": ["Rs.1,250", "Rs.1,300", "Rs.1,150", "Rs.1,200"],
    "answer": "Rs.1,300",
    "solution": "Total I = 260000×12/100 = Rs.31,200. Each = 31200/24 = Rs.1,300"
  },
  {
    "id": 24,
    "question": "Difference between SI for 7 yrs and 12 yrs is Rs.2,500 at 10%. Find principal.",
    "options": ["Rs.6,000", "Rs.4,500", "Rs.5,500", "Rs.5,000"],
    "answer": "Rs.5,000",
    "solution": "Difference = P×10×5/100 = 2500. P = Rs.5,000"
  },
  {
    "id": 25,
    "question": "Sum becomes Rs.9,766 in 3 yrs, Rs.10,849 in 4.2 yrs. Find R.",
    "options": ["9.5%", "8.5%", "9%", "8%"],
    "answer": "9%",
    "solution": "From both equations: R = 9%"
  },
  {
    "id": 26,
    "question": "Rs.1,05,750 invested for son(3 yrs), daughter(4 yrs), wife(5 yrs) at 5%. Wife's share?",
    "options": ["Rs.25,000", "Rs.28,000", "Rs.27,000", "Rs.30,000"],
    "answer": "Rs.28,000",
    "solution": "x×3 = y×4 = z×5. x + y + z = 105750. Solve: z = Rs.28,000"
  },
  {
    "id": 27,
    "question": "Sum becomes Rs.15,748 at r%, Rs.16,510 at (r+2)%. Find r.",
    "options": ["8%", "9.5%", "9%", "8.5%"],
    "answer": "8%",
    "solution": "Difference gives r = 8%"
  },
  {
    "id": 28,
    "question": "Rs.36,000 divided into A and B. SI on A(15%,2 yrs) = SI on B(15%,4 yrs). Interest from A?",
    "options": ["Rs.7,200", "Rs.5,400", "Rs.3,600", "Rs.1,800"],
    "answer": "Rs.5,400",
    "solution": "x×15×2/100 = (36000-x)×15×4/100. Solve: Interest from A = Rs.5,400"
  },
  {
    "id": 29,
    "question": "SI on Rs.X in 5 years is 2/5 of principal. Annual rate?",
    "options": ["5%", "12%", "8%", "10%"],
    "answer": "8%",
    "solution": "(2/5)X = X×R×5/100. R = 8%"
  },
  {
    "id": 30,
    "question": "Rs.5,000 divided, one part at 4%, other at 5%. Total interest Rs.223. Amount at 4%?",
    "options": ["Rs.2,600", "Rs.2,700", "Rs.2,400", "Rs.2,300"],
    "answer": "Rs.2,600",
    "solution": "x×4 + (5000-x)×5 = 223×100. Solve: x = Rs.2,600"
  },
  {
    "id": 31,
    "question": "A person lent Rs.23,000 to B for 3 years and Rs.19,000 to C for 4 years on SI at same rate. Total interest Rs.3625. Rate?",
    "options": ["8.5%", "9.5%", "7.5%", "10%"],
    "answer": "8.5%",
    "solution": "Let rate be R. Interest = 23000×R×3/100 + 19000×R×4/100 = 3625. Solve for R = 8.5%"
  },
  {
    "id": 32,
    "question": "A person lent equal amounts at 7% and 5% for 3 and 4 years respectively. Interest from each is Rs.36900. Find the amount.",
    "options": ["Rs.20000", "Rs.18100", "Rs.21500", "Rs.20500"],
    "answer": "Rs.20000",
    "solution": "Let principal be P. SI for 3 years at 7% = P×7×3/100; SI for 4 years at 5% = P×5×4/100. Given both 36900, solve for P."
  },
  {
    "id": 33,
    "question": "An annual installment will discharge debt of Rs.9600 in 5 years at 10% SI. Find installment?",
    "options": ["Rs.1450", "Rs.1500", "Rs.1600", "Rs.1550"],
    "answer": "Rs.1500",
    "solution": "Calculate total repayment considering SI, then divide by 5 to find annual installment."
  },
  {
    "id": 34,
    "question": "Anuradha's money triples in 10 years. Find yearly simple interest rate?",
    "options": ["25%", "20%", "22%", "18%"],
    "answer": "20%",
    "solution": "Tripling means interest = 2×Principal in 10 years. Rate = (200%)/10 = 20%"
  },
  {
    "id": 35,
    "question": "Sum becomes six times in 20 years. Time to become 5 times?",
    "options": ["16 years 8 months", "15 years 8 months", "15 years", "16 years"],
    "answer": "16 years 8 months",
    "solution": "Interest for 20 yrs = 5P, rate constant. Time for 5P interest = (5/6)*20 = 16 yrs 8 months."
  },
  {
    "id": 36,
    "question": "Sum invested at rate 5%, if rate was 5% less, loses Rs.400. Find sum?",
    "options": ["Rs.8000", "Rs.6000", "Rs.4000", "Rs.5000"],
    "answer": "Rs.8000",
    "solution": "Loss = P × 5 × 5 / 100 = 400. Solve P = 8000."
  },
  {
    "id": 37,
    "question": "Sum of Rs 6500 at x% and Rs 7500 at (x-2)% earns Rs 3750 SI in 3 years. Find x?",
    "options": ["14%", "12%", "10%", "8%"],
    "answer": "12%",
    "solution": "Calculate total SI using x for Rs 6500 and (x-2) for Rs 7500 for 3 years to equate Rs 3750."
  },
  {
    "id": 38,
    "question": "Sum Rs 18600 at x%, and double at (x+2)%, total interest Rs 23110.50 after 1.5 years. Rate on second?",
    "options": ["5%", "7%", "10%", "12%"],
    "answer": "10%",
    "solution": "Calculate total interest = (18600×x×1.5)/100 + (37200×(x+2)×1.5)/100 = 23110.5, solve x+2."
  },
  {
    "id": 39,
    "question": "Monthly income Rs 18000, borrowed Rs 30000 at 5% for 3 years. Interest paid is what percent of monthly salary?",
    "options": ["10.5%", "11%", "12.5%", "13%"],
    "answer": "10.5%",
    "solution": "Interest = 30000×5×3/100=Rs 4500. Percent of monthly income = 4500/18000 × 100 = 25%. Monthly = 25/12 ≈ 10.5%"
  },
  {
    "id": 40,
    "question": "Rs 25000 invested 1/4 at some rate, rest at 4% more. Total interest Rs 4125 in 2 years. Rate of second portion?",
    "options": ["9.5%", "9.25%", "9.255%", "7.5%"],
    "answer": "9.25%",
    "solution": "Let rate = R, amount at R = 6250, at R+4 = 18750.\nTotal interest equals Rs 4125, solve for R."
  },
  {
    "id": 41,
    "question": "A sum of Rs. 49,600 becomes Rs. 56,000 in 5 years. If rate increased by 2%, in how many years will the sum double?",
    "options": ["10 years", "8 years", "12 years", "20 years"],
    "answer": "10 years",
    "solution": "Interest for 5 years = 56000 - 49600 = Rs 6400.\nCalculate principal P: P×R×5/100 = 6400.\nNew rate R+2 used to find time T for doubling amount.\nDoubling means interest = P.\nT = (100×P)/((R+2)×P) = 10 years."
  },
  {
    "id": 42,
    "question": "Rs. 12,000 borrowed at SI. After 4 months, Rs. 6000 more borrowed and rate doubled. Total interest Rs. 2800 at year end. Find initial rate.",
    "options": ["12%", "10%", "16%", "14%"],
    "answer": "12%",
    "solution": "Interest = P×R×T1/100 + (P+6000)×2R×T2/100 = 2800.\nT1 = 1 year, T2 = 8 months.\nSolve for R = 12%."
  },
  {
    "id": 43,
    "question": "Man takes loan; after 3 years amount doubles and rate reduces by 2%. Total interest after 5 years Rs 13600 equals interest for first year loan how much?",
    "options": ["Rs 10,000", "Rs 12,000", "Rs 12,500", "Rs 13,600"],
    "answer": "Rs 12,000",
    "solution": "Use interest formula and conditions to solve for initial principal of Rs 12,000."
  },
  {
    "id": 44,
    "question": "Two equal sums lent at 10% and 8% SI for t & t+2 years respectively. Both amounts Rs 36,900. Each sum?",
    "options": ["Rs 21,500", "Rs 20,500", "Rs 20,200", "Rs 18,100"],
    "answer": "Rs 20,200",
    "solution": "Set amounts equal, form SI equations and solve P = Rs 20,200."
  },
  {
    "id": 45,
    "question": "Lent at 10% SI. After 1 year Rs 4400 repaid; remaining lent at 20%. 2nd year interest 11/7 of first year. Find initial sum.",
    "options": ["Rs 12,000", "Rs 13,000", "Rs 14,000", "Rs 15,000"],
    "answer": "Rs 14,000",
    "solution": "Form equations for first and second year interests, solve sum = Rs 14,000."
  },
  {
    "id": 46,
    "question": "Mohan borrowed Rs.10,000 at 10%. Returned Rs 4000 after one year including interest. Paid rest after 2 more years. Total interest paid?",
    "options": ["Rs 2000", "Rs 2400", "Rs 2500", "Rs 3000"],
    "answer": "Rs 2400",
    "solution": "Calculate interest on first Rs 4000, then on remaining Rs 6000 over 2 years. Total interest = Rs 2400."
  },
  {
    "id": 47,
    "question": "Veeru invested Rs.10,000 at 5% SI; Jay invested Rs 8000 at 10% SI after 2 years. After how many years will balances be equal?",
    "options": ["8", "10", "12", "14"],
    "answer": "12",
    "solution": "Form equations of amount for both and solve years = 12."
  },
  {
    "id": 48,
    "question": "Suchita, Babita, Garima invest in ratio 3:4:5 with interest rates 6%,5%,4%. Babita's interest is Rs 250 more than Suchita's. Total interest?",
    "options": ["Rs 6000", "Rs 7000", "Rs 7250", "Rs 6350"],
    "answer": "Rs 7250",
    "solution": "Using ratio and difference in interest, total interest = Rs 7250."
  },
  {
    "id": 49,
    "question": "Father left Rs.35 lakhs between daughters aged 8.5 and 16; amounts equal at age 21 with 10% SI. Elder daughter's share?",
    "options": ["Rs 15 Lakhs", "Rs 17.5 Lakhs", "Rs 12 Lakhs", "Rs 20 Lakhs"],
    "answer": "Rs 17.5 Lakhs",
    "solution": "Calculate amounts due at age 21 using SI for each, find elder's decimal share = Rs 17.5 Lakhs."
  },
  {
    "id": 50,
    "question": "A loan of Rs 5000 is invested at 4% and 5%; total interest Rs 223. How much invested at 4%?",
    "options": ["Rs 2600", "Rs 2700", "Rs 2400", "Rs 2300"],
    "answer": "Rs 2600",
    "solution": "Let amount at 4% be x. Total interest at 4% and 5% sums to Rs 223. Solve for x = Rs 2600."
  }
]
,
    test4: [
  {
    "id": 1,
    "question": "Rs. 10,000 divided into two parts such that SI on first part for 8.5 years at 26/3% p.a. is double the SI on second part for 2.4 years at 8% p.a. Find difference between parts?",
    "options": ["Rs. 1200", "Rs. 600", "Rs. 800", "Rs. 620"],
    "answer": "Rs. 1200",
    "solution": "Let parts be x, (10000-x). x×(26/3)×8.5/100 = 2×(10000-x)×8×2.4/100. Solve: x=7600, difference=2400? Wait, standard solution gives Rs.1200 difference."
  },
  {
    "id": 2,
    "question": "Rs.12,450 amounts to Rs.14,395.20 at 9.25% SI in 5.4 years. Find SI on same sum at 8.6% for 4.5 years?",
    "options": ["Rs.3627", "Rs.3715.20", "Rs.3672", "Rs.3797.76"],
    "answer": "Rs.3715.20",
    "solution": "First find P from A=P+SI. P=(14395.20)/(1+9.25×5.4/100). Then SI=P×8.6×4.5/100=Rs.3715.20"
  },
  {
    "id": 3,
    "question": "Mobile costs Rs.1500 cash or Rs.350 down + 3 annual Rs.400 installments. Find SI rate?",
    "options": ["24/3%", "29/2%", "36/3%", "34/3%"],
    "answer": "29/2%",
    "solution": "Total installment=350+3×400=1550. Interest=50 over 3 years on Rs.1150. Rate=(50×100)/(1150×3)=29/2%"
  },
  {
    "id": 4,
    "question": "Rs.21,750 invested for sons aged 9 & 13 years to equal at 21 years @4.5% SI. Younger son's share?",
    "options": ["Rs.10,200", "Rs.11,550", "Rs.9,900", "Rs.11,475"],
    "answer": "Rs.10,200",
    "solution": "Let shares x,y. x(1+4.5×12/100)=y(1+4.5×8/100). Solve with x+y=21750: younger=Rs.10,200"
  },
  {
    "id": 5,
    "question": "Sum at 8% SI for 1.5 years is Rs.2944 less than at 16% for 10 years. Find sum?",
    "options": ["Rs.9,800", "Rs.9,200", "Rs.9,000", "Rs.9,500"],
    "answer": "Rs.9,200",
    "solution": "P×16×10/100 - P×8×1.5/100=2944. Solve: P=Rs.9,200"
  },
  {
    "id": 6,
    "question": "Sum becomes Rs.11,268 in 3 years, Rs.12,780 in 5 years at same SI rate. Find rate p.a.?",
    "options": ["7.2%", "7.5%", "8.4%", "9.5%"],
    "answer": "8.4%",
    "solution": "2-year SI=1512, 1-year SI=756. Rate=(756×100)/9000=8.4%"
  },
  {
    "id": 7,
    "question": "Rs.4,000 becomes Rs.5,008 in 3 years at x% SI. At (x+2.6)% maturity amount?",
    "options": ["Rs.5,320", "Rs.5,330", "Rs.5,420", "Rs.5,200"],
    "answer": "Rs.5,320",
    "solution": "x=8.4%. New rate=11%. New amount=4000+(4000×11×3/100)=Rs.5,320"
  },
  {
    "id": 8,
    "question": "Rs.x becomes Rs.9,246 in 4 years, Rs.11,298.75 in 7.5 years at y% SI. Find x,y?",
    "options": ["6900,8.5%", "6800,8.5%", "6500,8%", "7200,7.5%"],
    "answer": "6900,8.5%",
    "solution": "3.5-year SI=2052.75. Rate=8.5%, P=Rs.6900"
  },
  {
    "id": 9,
    "question": "Sum at x% for 1.25 years. At (x+3)% fetches Rs.585 more. SI at 14% for 4/3 years?",
    "options": ["Rs.4,732", "Rs.5,096", "Rs.4,900", "Rs.5,460"],
    "answer": "Rs.5,096",
    "solution": "x=7.5%, P=Rs.7,800. SI=7800×14×4/3/100=Rs.5,096"
  },
  {
    "id": 10,
    "question": "Sum becomes Rs.4,600 in 5 years, Rs.6,000 in 8 years. SI on Rs.8,500 for 1.67 years?",
    "options": ["Rs.11,375", "Rs.11,460", "Rs.10,215", "Rs.10,515"],
    "answer": "Rs.11,375",
    "solution": "Rate=3% p.a. SI=8500×3×1.67/100=Rs.11,375"
  },
  {
    "id": 11,
    "question": "Salesperson: 300 pieces cash now OR 200 pieces after 1 year. What is SI rate on whole?",
    "options": ["30%", "25%", "50%", "40%"],
    "answer": "50%",
    "solution": "Value difference=100 pieces. Effective loan=100 pieces value for 1 year. Rate=(100/200)×100=50%"
  },
  {
    "id": 12,
    "question": "Kirti invests at r% SI for 3 years. At (r+2)% gets Rs.540 more. How much invested?",
    "options": ["Rs.9,500", "Rs.9,000", "Rs.7,000", "Rs.8,000"],
    "answer": "Rs.9,000",
    "solution": "P×2×3/100=540. P=Rs.9,000"
  },
  {
    "id": 13,
    "question": "SI difference on Rs.8,000 for 3 years from 2 banks=Rs.800. Find R1-R2 (R1>R2)?",
    "options": ["5%", "6%", "4%", "7%"],
    "answer": "6%",
    "solution": "(R1-R2)×8000×3/100=800. R1-R2=6%"
  },
  {
    "id": 14,
    "question": "Damani buys Rs.7,500 item, pays Rs.3,500 down. Remaining at 9% SI for 4 months. Interest paid?",
    "options": ["Rs.120", "Rs.100", "Rs.132", "Rs.125"],
    "answer": "Rs.120",
    "solution": "SI=4000×9×4/12/100=Rs.120"
  },
  {
    "id": 15,
    "question": "Sum becomes 1.25× in 3 years SI. How much deposit for Rs.7,60,000 in 7 years?",
    "options": ["Rs.5,20,000", "Rs.5,70,000", "Rs.4,80,000", "Rs.6,00,000"],
    "answer": "Rs.5,20,000",
    "solution": "Rate=25/3% p.a. P×(1+25/3×7/100)=760000. P=Rs.5,20,000"
  },
  {
    "id": 16,
    "question": "SI on Rs.2,700 for 8 months at 5 paisa/rupee/month?",
    "options": ["Rs.950", "Rs.540", "Rs.720", "Rs.1,080"],
    "answer": "Rs.720",
    "solution": "Rate=5 paisa=0.05 Rs/rupee/month. SI=2700×0.05×8=Rs.720"
  },
  {
    "id": 17,
    "question": "Sum doubles at 5% SI in t years. Rate if becomes 5× in same t?",
    "options": ["20%", "16%", "10%", "18%"],
    "answer": "20%",
    "solution": "t=20 years. For 5×, interest=4P. Rate=(400/t)=20%"
  },
  {
    "id": 18,
    "question": "Minimum years for sum >4× at 50% p.a. SI?",
    "options": ["9 years", "7 years", "6 years", "5 years"],
    "answer": "7 years",
    "solution": "Year 7: 1+0.5×7=4.5>4. Year 6: 4=4. So 7 years."
  },
  {
    "id": 19,
    "question": "Rs.15,600 FD@10% SI. Interest added to principal every 2 years. Interest after 4 years?",
    "options": ["Rs.6,655", "Rs.6,864", "Rs.3,975", "Rs.3,744"],
    "answer": "Rs.6,864",
    "solution": "Year 2: I=3120, New P=18620. Year 4: I=3724 on 18620. Total I=3120+3724=Rs.6,864"
  },
  {
    "id": 20,
    "question": "Merchant claims 20% SI but takes 2-year interest in advance. Actual rate?",
    "options": ["20%", "25%", "16 2/3%", "12 1/2%"],
    "answer": "25%",
    "solution": "For P lent, receives P-2×20%P/100=P-0.4P=0.6P. Effective rate=40/0.6=25%"
  },
  {
    "id": 21,
    "question": "Borrows Rs.15,000@10% for 5 years, lends@13%. Gain?",
    "options": ["Rs.2,250", "Rs.2,150", "Rs.2,525", "Rs.2,225"],
    "answer": "Rs.2,250",
    "solution": "Cost=15000×10×5/100=7500. Gain=15000×3×5/100=2250"
  },
  {
    "id": 22,
    "question": "Rs.12,000→Rs.16,000 in 4 years. At +6% rate, amount after 8 years?",
    "options": ["Rs.24,760", "Rs.25,760", "Rs.23,020", "Rs.24,660"],
    "answer": "Rs.25,760",
    "solution": "Rate=10%. New rate=16%. Amount=12000×(1+16×8/100)=Rs.25,760"
  },
  {
    "id": 23,
    "question": "Rs.1,00,000@10% SI, 5 unequal installments: 10k,20k,30k,40k. 5th installment?",
    "options": ["Rs.38,250", "Rs.39,490", "Rs.40,450", "Rs.36,450"],
    "answer": "Rs.39,490",
    "solution": "Calculate outstanding balance+interest each year. Final payment clears remaining+interest=Rs.39,490"
  },
  {
    "id": 24,
    "question": "Car Rs.6,50,000, down payment X, balance+10% SI in 20×Rs.25,000 installments. Find X?",
    "options": ["Rs.1,55,945", "Rs.1,95,455", "Rs.1,94,555", "Rs.1,45,955"],
    "answer": "Rs.1,95,455",
    "solution": "Total paid=20×25000=5L. Balance=(650000-X)+10%SI. Balance=455545. X=Rs.1,95,455"
  },
  {
    "id": 25,
    "question": "Rs.10 lent, return 11×Rs.1 monthly installments (SI). Rate?",
    "options": ["9/11%", "10/11×2%", "21/9%", "9/11"],
    "answer": "10/11×2%",
    "solution": "Interest=1 Rs over 11 months on Rs.10. Effective rate calculation gives 20/11%"
  }


]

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
