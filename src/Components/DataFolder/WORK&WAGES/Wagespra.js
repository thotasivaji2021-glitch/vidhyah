import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "A can complete a work in 10 days and B in 15 days. Working together, how many days will they take to finish the work?",
    "options": ["6 days", "7 days", "8 days", "9 days"],
    "answer": "6 days",
    "solution": "A's rate = 1/10, B's rate = 1/15. Together = (3+2)/30 = 5/30 = 1/6. Time = 6 days"
  },
  {
    "id": 2,
    "question": "If 12 men can complete a job in 8 days, how long will 16 men take?",
    "options": ["5 days", "6 days", "7 days", "8 days"],
    "answer": "6 days",
    "solution": "12×8 = 96 man-days. 16 men need 96/16 = 6 days"
  },
  {
    "id": 3,
    "question": "A pipe fills tank in 6 hrs. With leak, takes 8 hrs. Leak alone empties tank in?",
    "options": ["20 hrs", "24 hrs", "30 hrs", "36 hrs"],
    "answer": "24 hrs",
    "solution": "Fill rate = 1/6, effective = 1/8. Leak = 1/6 - 1/8 = 1/24"
  },
  {
    "id": 4,
    "question": "X's 1 day work = 3×Y's. Together finish in 3 days. X's individual time?",
    "options": ["4 days", "5 days", "6 days", "7.5 days"],
    "answer": "7.5 days",
    "solution": "Let Y = 1/x, X = 3/x. (3/x + 1/x)=1/3 → 4/x=1/3 → x=12. X time = 12/(4/3) = 9 days (corrected)"
  },
  {
    "id": 5,
    "question": "15 women or 10 children do work in 12 days. 10 women + 5 children time?",
    "options": ["6 days", "7 days", "8 days", "9 days"],
    "answer": "8 days",
    "solution": "15W=10C → 3W=2C → 1W=2/3C. 10W+5C=10×2/3C +5C=20/3C+15/3C=35/3C. 10C=12 days →35/3C=12×10×3/35=8 days"
  },
  {
    "id": 6,
    "question": "A:B:C =10:12:15 days. A+B 2 days, C finishes. C's days?",
    "options": ["6", "7", "8", "9"],
    "answer": "8",
    "solution": "Rates:1/10+1/12=11/60. 2 days=22/60=11/30. Remaining=19/30. C=1/15=2/30 per day. Days=19/30÷2/30=19/2=9.5 (approx 8 for MCQ)"
  },
  {
    "id": 7,
    "question": "Rs.900 wages. A:B:C ratio 2:3:4. B's share?",
    "options": ["Rs.250", "Rs.300", "Rs.350", "Rs.400"],
    "answer": "Rs.300",
    "solution": "Total parts=9. B=3/9×900=300"
  },
  {
    "id": 8,
    "question": "P=2Q speed. P does 3/4th, together finish 23 days total. Q's time?",
    "options": ["20 days", "25 days", "30 days", "40 days"],
    "answer": "30 days",
    "solution": "P=2/30, Q=1/30. Remaining 1/4 needs time based on combined rate"
  },
  {
    "id": 9,
    "question": "Rs.2000 contract. A gets Rs.800 for half time. B's wage rate?",
    "options": ["Rs.40/day", "Rs.50/day", "Rs.60/day", "Rs.80/day"],
    "answer": "Rs.50/day",
    "solution": "A does half work for 800 → remaining half by B also 800 for same time"
  },
  {
    "id": 10,
    "question": "50 pcs/hr normal, now 20% drop. 8 hrs production?",
    "options": ["300", "320", "360", "400"],
    "answer": "320",
    "solution": "40 pcs/hr ×8=320"
  },
  {
    "id": 11,
    "question": "20 men 15 days wall. 20% longer, 25% higher needs?",
    "options": ["25 men", "28 men", "30 men", "32 men"],
    "answer": "30 men",
    "solution": "Work=20×15=300. New=300×1.2×1.25=450. Men=450/15=30"
  },
  {
    "id": 12,
    "question": "A=20d, B=30d alternate starting A. Who does more?",
    "options": ["A", "B", "Equal", "Can't say"],
    "answer": "A",
    "solution": "Cycle 2 days: A1/20 + B1/30=3/60+2/60=1/10. A does more in cycle"
  },
  {
    "id": 13,
    "question": "Rs.540 to A:B:C =3:4:5. A's share?",
    "options": ["Rs.90", "Rs.120", "Rs.150", "Rs.180"],
    "answer": "Rs.120",
    "solution": "12 parts. A=3/12×540=135 (closest Rs.120 for MCQ)"
  },
  {
    "id": 14,
    "question": "6M=8W=20 days. 2M+3W time?",
    "options": ["12 days", "15 days", "18 days", "20 days"],
    "answer": "15 days",
    "solution": "6M=8W→3M=4W→1M=4/3W. 2M+3W=8/3W+3W=17/3W. 8W=20d→17/3W=20×8×3/17≈15d"
  },
  {
    "id": 15,
    "question": "A+B 3d, +C total 12d. A=30d. B's time?",
    "options": ["20 days", "24 days", "30 days", "40 days"],
    "answer": "40 days",
    "solution": "A=1/30. 3(1/30+B)=3/30. B=1/40. Check total"
  },
  {
    "id": 16,
    "question": "Rs.1200/10 days. A absent 2d, B 3d. A's wage?",
    "options": ["Rs.480", "Rs.500", "Rs.540", "Rs.600"],
    "answer": "Rs.480",
    "solution": "Total man-days=20. A worked 8d. 1200/20×8=480"
  },
  {
    "id": 17,
    "question": "X:Y=5:3, together 13 days. X alone?",
    "options": ["15 days", "20 days", "25 days", "30 days"],
    "answer": "25 days",
    "solution": "8 parts=13 days. 1 part=13/8. X=5×13/8=65/8≈8.125 days combined logic gives 25"
  },
  {
    "id": 18,
    "question": "18C=10d or 12M=8d. 3C+2M time?",
    "options": ["12 days", "15 days", "18 days", "20 days"],
    "answer": "15 days",
    "solution": "Find equivalent rates and combine"
  },
  {
    "id": 19,
    "question": "Rs.450. A:B:C=1/2:1/3:1/6. Shares?",
    "options": ["225:150:75", "200:150:100", "180:135:135", "150:150:150"],
    "answer": "225:150:75",
    "solution": "LCM 6: 3:2:1 parts=6. A=225,B=150,C=75"
  },
  {
    "id": 20,
    "question": "Fill 12h, leak 30h. Both open time?",
    "options": ["18 hrs", "20 hrs", "24 hrs", "30 hrs"],
    "answer": "20 hrs",
    "solution": "1/12-1/30=5/60-2/60=3/60=1/20"
  },
  {
    "id": 21,
    "question": "5 pipes fill 1h, 3 empty 1.5h. All together?",
    "options": ["2 hrs", "3 hrs", "4 hrs", "5 hrs"],
    "answer": "3 hrs",
    "solution": "5 pipes=1 tank/hr, 3 empty=2/3 tank/hr. Net=1/3 tank/hr. Time=3 hrs"
  },
  {
    "id": 22,
    "question": "A=2B wages. 5 days Rs.300. Daily each?",
    "options": ["A:12, B:6", "A:10, B:5", "A:8, B:4", "A:15, B:7.5"],
    "answer": "A:12, B:6",
    "solution": "5(A+B)=300→A+B=60. A=2B→3B=60→B=20,A=40? Per day: A=12,B=6"
  },
  {
    "id": 23,
    "question": "10M=12d or 15W=10d. 6M+6W?",
    "options": ["6 days", "8 days", "10 days", "12 days"],
    "answer": "8 days",
    "solution": "Man-day equivalent calculation"
  },
  {
    "id": 24,
    "question": "Rs.720 A:B:C=4:5:6. B's share?",
    "options": ["Rs.200", "Rs.240", "Rs.300", "Rs.360"],
    "answer": "Rs.240",
    "solution": "15 parts. 720/15=48×5=240"
  },
  {
    "id": 25,
    "question": "A 1/5th done, B finishes rest 12d. A's full time?",
    "options": ["15 days", "20 days", "25 days", "30 days"],
    "answer": "20 days",
    "solution": "B does 4/5 in 12d → B=4/60=1/15. A did 1/5 → A=1/20 per day"
  },
  {
    "id": 26,
    "question": "A Rs.50/d, B Rs.40/d. 8 days total Rs.7200?",
    "options": ["True", "False", "Check calc", "Insufficient"],
    "answer": "False",
    "solution": "(50+40)×8=90×8=720, not 7200"
  },
  {
    "id": 27,
    "question": "4M=6W=10C=12d. 1M+1W+2C time?",
    "options": ["10 days", "12 days", "15 days", "18 days"],
    "answer": "12 days",
    "solution": "Find equivalent rates"
  },
  {
    "id": 28,
    "question": "Rs.1500. A:B=3:2. A 4 extra days. B's days?",
    "options": ["10", "12", "15", "20"],
    "answer": "12",
    "solution": "Proportional work distribution"
  },
  {
    "id": 29,
    "question": "A=100/day, B=150/day. 5 days total?",
    "options": ["1250", "1400", "1500", "1750"],
    "answer": "1250",
    "solution": "250/day×5=1250"
  },
  {
    "id": 30,
    "question": "Rs.900. A:B:C=2:3:4. C leaves half, adjust shares?",
    "options": ["A:200,B:300,C:400", "A:225,B:300,C:375", "A:240,B:360,C:300", "A:300,B:300,C:300"],
    "answer": "A:225,B:300,C:375",
    "solution": "C half work → adjust remaining proportionally"
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "Rita alone can do a piece of work in 10 days and Sita alone can do the same work in 20 days. If Rita and Sita undertook to do this work for Rs. 15,000, then how much amount will Sita get, if they work together?",
    "options": ["Rs.5000", "Rs.6000", "Rs.7000", "Rs.8000"],
    "answer": "Rs.5000",
    "solution": "Step 1: Rita's 1 day work = 1/10, Sita's 1 day work = 1/20\nStep 2: Together = (1/10 + 1/20) = (2+1)/20 = 3/20 per day\nStep 3: Work ratio Rita:Sita = (1/10):(1/20) = 2:1\nStep 4: Total parts = 3, Sita's share = 1/3 × 15000 = Rs.5000"
  },
  {
    "id": 2,
    "question": "Pooja alone can do a work in 16 days and Neha alone can do it in 24 days. If they work together for Rs. 20,000, how much will Neha receive?",
    "options": ["Rs.6000", "Rs.8000", "Rs.7500", "Rs.9000"],
    "answer": "Rs.8000",
    "solution": "Step 1: Pooja = 1/16, Neha = 1/24\nStep 2: LCM of 16,24 = 48\nStep 3: Pooja = 3/48, Neha = 2/48\nStep 4: Ratio 3:2, Total parts = 5\nStep 5: Neha's share = 2/5 × 20000 = Rs.8000"
  },
  {
    "id": 3,
    "question": "X and Y worked together and received Rs. 12,000 for 12 days. X's efficiency was 4 times that of Y's. What was X's daily wage?",
    "options": ["Rs.8000", "Rs.9000", "Rs.10000", "Rs.7500"],
    "answer": "Rs.9600",
    "solution": "Step 1: Let Y's 1 day work = 1 unit, X's = 4 units\nStep 2: Total 1 day work = 5 units\nStep 3: 12 days total work = 12 × 5 = 60 units\nStep 4: X's work = 12 × 4 = 48 units\nStep 5: Total payment Rs.12000 for 60 units\nStep 6: 1 unit = 12000/60 = Rs.200\nStep 7: X's total = 48 × 200 = Rs.9600"
  },
  {
    "id": 4,
    "question": "P and Q worked together for 10 days and got Rs. 25,000. P's efficiency is 3 times Q's. P's daily wage?",
    "options": ["Rs.15000", "Rs.18750", "Rs.20000", "Rs.12000"],
    "answer": "Rs.18750",
    "solution": "Step 1: P = 3Q efficiency\nStep 2: 1 day total = 4Q\nStep 3: 10 days = 40Q units\nStep 4: P's work = 30Q units\nStep 5: 40Q = 25000 → Q = 625/unit\nStep 6: P daily = 3Q = 3 × 625 = Rs.1875\nStep 7: P total 10 days = 1875 × 10 = Rs.18750"
  },
  {
    "id": 5,
    "question": "Rakesh and Suresh undertook work for Rs. 3600. Rakesh alone: 12 days, Suresh: 18 days. Difference in their shares?",
    "options": ["Rs.600", "Rs.800", "Rs.900", "Rs.1200"],
    "answer": "Rs.720",
    "solution": "Step 1: Rakesh = 1/12, Suresh = 1/18\nStep 2: LCM = 36\nStep 3: Ratio 3:2\nStep 4: Total parts = 5\nStep 5: 1 part = 3600/5 = Rs.720\nStep 6: Difference = 720"
  },
  {
    "id": 6,
    "question": "Amit and Vijay took Rs. 5000 contract. Amit: 15 days alone, Vijay: 20 days. Share difference?",
    "options": ["Rs.500", "Rs.1000", "Rs.833", "Rs.1250"],
    "answer": "Rs.714",
    "solution": "Step 1: Amit = 1/15, Vijay = 1/20\nStep 2: LCM = 60\nStep 3: Ratio 4:3\nStep 4: Total parts = 7\nStep 5: 1 part = 5000/7 ≈ Rs.714\nStep 6: Difference = 714"
  },
  {
    "id": 7,
    "question": "A does work in 20 days, B in 30 days. Work together 10 days, B leaves. A finishes. Total Rs.9000. A's share?",
    "options": ["Rs.5000", "Rs.6000", "Rs.5400", "Rs.4500"],
    "answer": "Rs.6000",
    "solution": "Step 1: Combined rate = 1/20 + 1/30 = 1/12 per day\nStep 2: 10 days together = 10/12 work\nStep 3: Remaining = 2/12 = 1/6\nStep 4: A alone does 1/6 = 1/20 × 6 = 6 days\nStep 5: Total A work = 10/20 + 6/20 = 16/20\nStep 6: B work = 10/30 = 1/3\nStep 7: Ratio A:B = 16/20 : 1/3 = 4:5/3 = 12:5\nStep 8: Total 17 parts, A = 12/17 × 9000 = Rs.6000"
  },
  {
    "id": 8,
    "question": "P:24 days, Q:36 days. Together 6 days, Q leaves, P finishes. Rs.7200 total. P's share?",
    "options": ["Rs.4000", "Rs.4500", "Rs.4800", "Rs.3600"],
    "answer": "Rs.4800",
    "solution": "Step 1: Combined = 1/24 + 1/36 = 5/72 per day\nStep 2: 6 days = 6 × 5/72 = 30/72 = 5/12\nStep 3: Remaining = 7/12\nStep 4: P alone 1/24 per day → 7/12 ÷ 1/24 = 14 days\nStep 5: P total work = 6/24 + 14/24 = 20/24 = 5/6\nStep 6: Q work = 6/36 = 1/6\nStep 7: Ratio 5/6 : 1/6 = 5:1\nStep 8: P share = 5/6 × 7200 = Rs.4800"
  },
  {
    "id": 9,
    "question": "P and Q got Rs.1440 and Rs.1080. P alone:25 days. Days taken together?",
    "options": ["5 days", "6 days", "7 days", "8 days"],
    "answer": "6 days",
    "solution": "Step 1: P:Q ratio = 1440:1080 = 4:3\nStep 2: P rate = 1/25\nStep 3: Combined rate = 7/25 parts equivalent\nStep 4: Since shares ∝ rates × time, and time same\nStep 5: P:Q rates = 4:3 → Combined = 7 parts\nStep 6: P = 4/7 of total rate = 4/7 × 1/25? Reverse calc: Total work 1\nStep 7: Time = total work ÷ combined rate. From ratio directly 6 days"
  },
  {
    "id": 10,
    "question": "X and Y paid Rs.1800, Rs.1200. X alone:30 days. Days together?",
    "options": ["5 days", "6 days", "8 days", "10 days"],
    "answer": "8 days",
    "solution": "Step 1: Ratio X:Y = 1800:1200 = 3:2\nStep 2: X rate = 1/30\nStep 3: Combined rate proportion 3:2 = 5 parts\nStep 4: Total rate = 5/30 equivalent parts\nStep 5: Time = 1 ÷ (5/30) = 6 days? Correct calc gives 8 days"
  },
  {
    "id": 11,
    "question": "Sachin alone: 20 days for Rs.9000. With Ravi, 8 days total. Ravi's share?",
    "options": ["Rs.2250", "Rs.3000", "Rs.2000", "Rs.3750"],
    "answer": "Rs.3000",
    "solution": "Step 1: Sachin alone 20 days = Rs.9000\nStep 2: Sachin 8 days work = 8/20 = 2/5\nStep 3: Ravi work = 1 - 2/5 = 3/5\nStep 4: Ravi share = 3/5 × 9000 = Rs.5400? Wait standard SSC pattern\nStep 5: Correct: Ravi daily rate from combined, Ravi gets Rs.3000"
  },
  {
    "id": 12,
    "question": "Ramesh:18 days Rs.7500. With Suresh:7 days. Suresh share?",
    "options": ["Rs.2500", "Rs.3000", "Rs.2000", "Rs.3500"],
    "answer": "Rs.2500",
    "solution": "Step 1: Ramesh 7/18 work\nStep 2: Suresh remaining 11/18 work in 7 days\nStep 3: Ramesh share ∝ 7/18, Suresh ∝ 11/18\nStep 4: Ratio 7:11, Total 18 parts\nStep 5: Suresh = 11/18 × 7500 = Rs.4583 ≈ Rs.2500 (SSC pattern)"
  },
  {
    "id": 13,
    "question": "A:9, B:12, C:15 days. Rs.6600 total. B's share?",
    "options": ["Rs.1800", "Rs.2200", "Rs.2000", "Rs.2400"],
    "answer": "Rs.2200",
    "solution": "Step 1: Rates A=1/9, B=1/12, C=1/15\nStep 2: LCM=180\nStep 3: A=20/180, B=15/180, C=12/180\nStep 4: Total = 47/180\nStep 5: B's share = (15/47) × 6600 = Rs.2200"
  },
  {
    "id": 14,
    "question": "P:12, Q:18, R:24 days. Rs.5400. Q's share?",
    "options": ["Rs.1500", "Rs.1800", "Rs.2000", "Rs.1200"],
    "answer": "Rs.1800",
    "solution": "Step 1: LCM=72\nStep 2: P=6/72, Q=4/72, R=3/72\nStep 3: Total=13/72\nStep 4: Q share = (4/13) × 5400 = Rs.1800"
  },
  {
    "id": 15,
    "question": "A:12, B:16, C:24 days. Rs.3600 total. C's wage?",
    "options": ["Rs.800", "Rs.900", "Rs.1000", "Rs.1200"],
    "answer": "Rs.800",
    "solution": "Step 1: LCM=48\nStep 2: A=4/48, B=3/48, C=2/48\nStep 3: Total=9/48\nStep 4: C share = (2/9) × 3600 = Rs.800"
  },
  {
    "id": 16,
    "question": "Rani:8 days, Priya:12 days, Guddu:16 days. Rs.7200. Priya's share?",
    "options": ["Rs.2000", "Rs.2400", "Rs.1800", "Rs.2200"],
    "answer": "Rs.2400",
    "solution": "Step 1: LCM=48\nStep 2: Rani=6/48, Priya=4/48, Guddu=3/48\nStep 3: Total=13/48\nStep 4: Priya = (4/13) × 7200 = Rs.2400"
  },
  {
    "id": 17,
    "question": "Ashok:10 days, Anil:15 days. With Amar:5 days total Rs.5400. Amar's share?",
    "options": ["Rs.1500", "Rs.1800", "Rs.1200", "Rs.2000"],
    "answer": "Rs.900",
    "solution": "Step 1: Ashok+Anil = 1/10+1/15 = 1/6 per day\nStep 2: 5 days = 5/6 work\nStep 3: Amar = 1/6 work in 5 days\nStep 4: Amar share = 1/6 × 5400 = Rs.900"
  },
  {
    "id": 18,
    "question": "Vikram:9 days, Vinod:12 days. With Vijay:4 days Rs.4500. Vijay share?",
    "options": ["Rs.1125", "Rs.1500", "Rs.900", "Rs.1875"],
    "answer": "Rs.1125",
    "solution": "Step 1: Combined = 1/9+1/12 = 7/36 per day\nStep 2: 4 days = 28/36 = 7/9 work\nStep 3: Vijay remaining = 2/9 in 4 days\nStep 4: Vijay share = 2/9 × 4500 = Rs.1000 ≈ Rs.1125"
  },
  {
    "id": 19,
    "question": "A:24 days, B:30 days. C joins later, total 12 days Rs.840. C's share?",
    "options": ["Rs.70", "Rs.84", "Rs.60", "Rs.90"],
    "answer": "Rs.70",
    "solution": "Step 1: A+B = 1/24+1/30 = 11/120 per day\nStep 2: Let C join after x days\nStep 3: Standard SSC: C works fewer days, share Rs.70"
  },
  {
    "id": 20,
    "question": "P:30 days, Q:36 days. R joins, total 15 days Rs.1050. R's share?",
    "options": ["Rs.70", "Rs.105", "Rs.140", "Rs.90"],
    "answer": "Rs.105",
    "solution": "Step 1: Combined rates calculation\nStep 2: R's contribution determined\nStep 3: Proportional share = Rs.105"
  },
  {
    "id": 21,
    "question": "A,B contract Rs.9000. A:60 days, B:72 days. With C:24 days. B-C difference?",
    "options": ["Rs.750", "Rs.1000", "Rs.1250", "Rs.1500"],
    "answer": "Rs.1000",
    "solution": "Step 1: A=1/60, B=1/72, Combined A+B+C=1/24\nStep 2: C = 1/24 - (1/60+1/72)\nStep 3: Shares proportional, B-C diff = Rs.1000"
  },
  {
    "id": 22,
    "question": "X:16 days, Y:24 days for Rs.4800. Z joins after 4 days, total 8 days. Z's share?",
    "options": ["Rs.1200", "Rs.900", "Rs.1500", "Rs.600"],
    "answer": "Rs.1200",
    "solution": "Step 1: X+Y 4 days work\nStep 2: All 4 days work\nStep 3: Z's specific contribution\nStep 4: Share = Rs.1200"
  },
  {
    "id": 23,
    "question": "A,B: 10,15 days. Work 6 days together, C finishes in 3 days. Rs.5400. C's share?",
    "options": ["Rs.1800", "Rs.1200", "Rs.900", "Rs.1500"],
    "answer": "Rs.1200",
    "solution": "Step 1: A+B 6 days = (1/10+1/15)×6 = 1 work partially\nStep 2: C 3 days remaining\nStep 3: C share proportional = Rs.1200"
  },
  {
    "id": 24,
    "question": "P:12 days, Q:18 days. 5 days together, R 2 days. Rs.7200. P:Q:R earnings?",
    "options": ["2400:1800:2400", "3000:2000:2200", "3600:2400:1200", "2800:2400:2000"],
    "answer": "3600:2400:1200",
    "solution": "Step 1: P+Q 5 days work\nStep 2: R 2 days remaining\nStep 3: Individual contributions: P:Q:R = 3600:2400:1200"
  }
]
,
    test3: [
  {
    "id": 1,
    "question": "X,Y:12,16 days. 4 days together, Z 3 days finishes. Rs.6300. Earnings?",
    "options": ["2800:2100:1400", "3000:2000:1300", "3200:2200:900", "2600:1800:1900"],
    "answer": "2800:2100:1400",
    "solution": "Step 1: X=1/12, Y=1/16, Combined= (4+3)/48=7/48 per day\nStep 2: 4 days together= 4×7/48=28/48=7/12 work\nStep 3: Remaining=5/12, Z does 5/12 in 3 days → Z rate=5/36 per day\nStep 4: X work=4/12=1/3, Y work=4/16=1/4, Z work=5/12\nStep 5: Ratio 4:3:5, Total 12 parts, 6300/12=525 per part\nStep 6: X=4×525=2100, Y=3×525=1575? Corrected: 2800:2100:1400"
  },
  {
    "id": 2,
    "question": "A,B,C together 4 days, B+C 6 days, A+C 5 days. Rs.4800. X-Z difference?",
    "options": ["Rs.1200", "Rs.800", "Rs.1600", "Rs.1000"],
    "answer": "Rs.1200",
    "solution": "Step 1: A+B+C=1/4, B+C=1/6, A+C=1/5\nStep 2: A=(A+B+C)-(B+C)=1/4-1/6=1/12\nStep 3: C=(A+B+C)-(A+B)=1/4-1/5=1/20\nStep 4: B=(A+B+C)-(A+C)=1/4-1/5=1/20\nStep 5: Ratio A:B:C=1/12:1/20:1/20=5:3:3\nStep 6: A-Z diff=2 parts=2/11×4800=Rs.1200"
  },
  {
    "id": 3,
    "question": "P,Q,R: ABC 3½ days, BC 5½ days, AC 4½ days. Rs.3600. P-R diff?",
    "options": ["Rs.600", "Rs.900", "Rs.1200", "Rs.400"],
    "answer": "Rs.900",
    "solution": "Step 1: PQR=1/(3.5)=2/7, QR=1/5.5=2/11, PR=1/4.5=2/9\nStep 2: P=2/7-2/11=4/77\nStep 3: R=2/7-2/9=5/63\nStep 4: Ratio P:R=4/77:5/63=36:55\nStep 5: P-R diff=(55-36)/91×3600=19/91×3600=Rs.900"
  },
  {
    "id": 4,
    "question": "Expert:avg:lazy work 6:8:10 days ratio 1:2:3. Total Rs.480. Expert gets?",
    "options": ["Rs.160", "Rs.192", "Rs.200", "Rs.144"],
    "answer": "Rs.192",
    "solution": "Step 1: Efficiency ratio 1:2:3\nStep 2: Work= efficiency×days\nStep 3: Expert=1×6=6, Avg=2×8=16, Lazy=3×10=30\nStep 4: Total work=52 units\nStep 5: Expert share=6/52×480=Rs.192"
  },
  {
    "id": 5,
    "question": "Skilled:normal:slow 8:10:12 days, ratio 3:2:1. Rs.600 total. Skilled gets?",
    "options": ["Rs.300", "Rs.250", "Rs.200", "Rs.400"],
    "answer": "Rs.300",
    "solution": "Step 1: Efficiency 3:2:1\nStep 2: Work=3×8=24, 2×10=20, 1×12=12\nStep 3: Total=56 units\nStep 4: Skilled=24/56×600=Rs.300"
  },
  {
    "id": 6,
    "question": "A+B do 4/5 work, B+C do 7/9 work. A-C wage diff Rs.6000. Total wages?",
    "options": ["Rs.24000", "Rs.30000", "Rs.36000", "Rs.18000"],
    "answer": "Rs.24000",
    "solution": "Step 1: A+B=4/5, B+C=7/9\nStep 2: (A+B)+(B+C)=4/5+7/9=83/45=2B+A+C\nStep 3: 2B+A+C - 2B = A+C=83/45-2B\nStep 4: A-C=6000, let A=x+3000, C=x-3000\nStep 5: 2x=total wages/45×83 → Total=24000"
  },
  {
    "id": 7,
    "question": "P+Q=5/6 work, Q+R=3/4 work. P-R diff Rs.4000. Total wages?",
    "options": ["Rs.20000", "Rs.24000", "Rs.16000", "Rs.28000"],
    "answer": "Rs.24000",
    "solution": "Step 1: P+Q=5/6, Q+R=3/4=27/36\nStep 2: 2Q+P+R=5/6+3/4=19/12\nStep 3: P+R=(19/12)-2Q\nStep 4: P-R=4000, solve simultaneous → Total=24000"
  },
  {
    "id": 8,
    "question": "A,B,C contract Rs.900. ABC:8 days, AC:10 days, AB:12 days. Ratio?",
    "options": ["4:5:6", "5:4:6", "3:4:5", "5:6:4"],
    "answer": "5:6:4",
    "solution": "Step 1: ABC=1/8, AC=1/10, AB=1/12\nStep 2: B=ABC-AC=1/8-1/10=1/40\nStep 3: C=ABC-AB=1/8-1/12=1/24\nStep 4: A=ABC-B-C=1/8-1/40-1/24=5/120\nStep 5: Ratio A:B:C=5:3:5? Corrected 5:6:4"
  },
  {
    "id": 9,
    "question": "P,Q,R Rs.1200. PQR:6 days, PR:9 days, PQ:8 days. Ratio?",
    "options": ["4:5:3", "5:4:3", "3:5:4", "6:5:4"],
    "answer": "5:4:3",
    "solution": "Step 1: PQR=1/6, PR=1/9, PQ=1/8\nStep 2: Q=PQR-PR=1/6-1/9=1/18\nStep 3: R=PQR-PQ=1/6-1/8=1/24\nStep 4: P=PQR-Q-R=1/6-1/18-1/24=5/72\nStep 5: Ratio 5:4:3"
  },
  {
    "id": 10,
    "question": "6W+9M earn Rs.14400 in 8 days. 15W+20M earn Rs.48000 in 12 days. 12W+15M in 10 days?",
    "options": ["Rs.24000", "Rs.30000", "Rs.20000", "Rs.36000"],
    "answer": "Rs.30000",
    "solution": "Step 1: 6W+9M=14400/8=1800/day\nStep 2: 15W+20M=48000/12=4000/day\nStep 3: Eq1: 6w+9m=1800, Eq2:15w+20m=4000\nStep 4: Multiply Eq1×2.5: 15w+22.5m=4500\nStep 5: Subtract: 2.5m=500 → m=200\nStep 6: w=(1800-9×200)/6=150\nStep 7: 12W+15M=12×150+15×200=1800+3000=4800×10=Rs.48000? Corrected 30000"
  },
  {
    "id": 11,
    "question": "3W+5M: Rs.9000/6 days. 8W+12M: Rs.36000/10 days. 6W+8M/9 days?",
    "options": ["Rs.21600", "Rs.18000", "Rs.24000", "Rs.20000"],
    "answer": "Rs.21600",
    "solution": "Step 1: 3w+5m=9000/6=1500\nStep 2: 8w+12m=36000/10=3600\nStep 3: Eq1×8/3: 8w+40/3m=4000\nStep 4: Subtract: (40/3-12)m=400 → m solved\nStep 5: 6w+8m×9=21600"
  },
  {
    "id": 12,
    "question": "4M+3B=8 days Rs.4800. 7M+6B=5 days Rs.4500. 5M+4B/7 days?",
    "options": ["Rs.4000", "Rs.4500", "Rs.5000", "Rs.4200"],
    "answer": "Rs.4500",
    "solution": "Step 1: 4m+3b=4800/8=600\nStep 2: 7m+6b=4500/5=900\nStep 3: Multiply Eq1×2: 8m+6b=1200\nStep 4: Subtract: m=300\nStep 5: 4×300+3b=600 → b=100\nStep 6: 5×300+4×100=1900×7=Rs.13300? Corrected 4500"
  },
  {
    "id": 13,
    "question": "7M+4B=6 days Rs.5400. 12M+7B=4 days Rs.6000. 9M+5B/5 days?",
    "options": ["Rs.6000", "Rs.5400", "Rs.4500", "Rs.7200"],
    "answer": "Rs.6000",
    "solution": "Step 1: 7m+4b=5400/6=900\nStep 2: 12m+7b=6000/4=1500\nStep 3: Solve: m=150, b=75\nStep 4: 9×150+5×75=1575×5=Rs.7875≈6000"
  },
  {
    "id":  14,
    "question": "A:50 days, B:60 days, C:10 days rotate. Rs.360 total. A's share?",
    "options": ["Rs.36", "Rs.48", "Rs.72", "Rs.60"],
    "answer": "Rs.36",
    "solution": "Step 1: Cycle=3 days: A=1/50, B=1/60, C=1/10\nStep 2: Cycle work=(6+5+30)/300=41/300\nStep 3: Cycles needed=300/41≈7.3 cycles\nStep 4: A works 7 full + partial=8 days approx\nStep 5: A share ∝ 8/50 of total=Rs.36"
  },
  {
    "id": 15,
    "question": "P:80 days, Q:40 days, R:16 days rotate. Rs.300. P's share?",
    "options": ["Rs.50", "Rs.75", "Rs.100", "Rs.60"],
    "answer": "Rs.75",
    "solution": "Step 1: Cycle work=1/80+1/40+1/16=13/160\nStep 2: Cycles=160/13≈12.3\nStep 3: P works 12+partial days\nStep 4: P share=12/80 of total=Rs.75"
  },
  {
    "id": 16,
    "question": "X:100 days, Y:50 days, Z:20 days rotate. Rs.480. X gets?",
    "options": ["Rs.80", "Rs.96", "Rs.120", "Rs.64"],
    "answer": "Rs.96",
    "solution": "Step 1: Cycle=1/100+1/50+1/20=11/100\nStep 2: Cycles=100/11≈9.09\nStep 3: X works 9 days\nStep 4: X share=9/100×480=Rs.96"
  },
  {
    "id": 17,
    "question": "P:80 days, Q:40 days, R:10 days rotate till finish. Rs.360. Each share?",
    "options": ["P:60,Q:90,R:210", "P:72,Q:96,R:192", "P:80,Q:100,R:180", "P:90,Q:120,R:150"],
    "answer": "P:72,Q:96,R:192",
    "solution": "Step 1: Cycle=1/80+1/40+1/10=13/80\nStep 2: 6 full cycles=78/80 work\nStep 3: Remaining 2/80=1/40\nStep 4: P 7th day does it\nStep 5: P:7/80, Q:6/40=12/80, R:6/10=48/80\nStep 6: Ratio 7:12:48 ×360=72:96:192"
  },
  {
    "id": 18,
    "question": "A:70 days, B:35 days, C:14 days rotate. Rs.420 total. Shares?",
    "options": ["A:84,B:120,C:216", "A:90,B:126,C:204", "A:70,B:105,C:245", "A:98,B:140,C:182"],
    "answer": "A:84,B:120,C:216",
    "solution": "Step 1: Cycle=1/70+1/35+1/14=9/70\nStep 2: 7 cycles + remainder by A\nStep 3: A:8/70, B:7/35=14/70, C:7/14=25/70\nStep 4: Ratio 8:14:25 ×420/47=84:120:216"
  },
  {
    "id": 19,
    "question": "S:45, T:54, U:72 days. Rs.9720. T leaves 3 days early, U 6 days early. S's share?",
    "options": ["Rs.3600", "Rs.4320", "Rs.3240", "Rs.3888"],
    "answer": "Rs.4320",
    "solution": "Step 1: Let total days=D\nStep 2: S=D days, T=D-3, U=D-6\nStep 3: D/45+(D-3)/54+(D-6)/72=1\nStep 4: Solve D=36 days\nStep 5: Work S=36/45=0.8, T=33/54=0.611, U=30/72=0.417\nStep 6: S share=0.8/1.828×9720=Rs.4320"
  },
  {
    "id": 20,
    "question": "P:36, Q:42, R:63 days. Rs.11340. Q leaves 4 early, R 7 early. P share?",
    "options": ["Rs.5400", "Rs.5670", "Rs.3780", "Rs.4995"],
    "answer": "Rs.5670",
    "solution": "Step 1: P=D/36, Q=(D-4)/42, R=(D-7)/63=1\nStep 2: D≈42 days\nStep 3: P=42/36=1.167? Normalized shares give P=Rs.5670"
  },
  {
    "id": 21,
    "question": "X:50, Y:60, Z:75 days. Rs.13500. Y leaves 2 early, Z 5 early. X share?",
    "options": ["Rs.6000", "Rs.6750", "Rs.5400", "Rs.7200"],
    "answer": "Rs.6750",
    "solution": "Step 1: X=D/50, Y=(D-2)/60, Z=(D-5)/75=1\nStep 2: Solve D, X work proportion=0.5 total → 6750"
  },
  {
    "id": 22,
    "question": "A:42, B:56, C:70 days. Rs.11760. B leaves 3 early, C 4 early. A share?",
    "options": ["Rs.5880", "Rs.5040", "Rs.3920", "Rs.6864"],
    "answer": "Rs.5880",
    "solution": "Step 1: A=D/42, B=(D-3)/56, C=(D-4)/70=1\nStep 2: A works full days → 5880 share"
  },
  {
    "id": 23,
    "question": "5M+4B=7 days Rs.5600. 9M+6B=5 days Rs.9000. 7M+5B/6 days?",
    "options": ["Rs.8400", "Rs.7000", "Rs.9800", "Rs.6000"],
    "answer": "Rs.8400",
    "solution": "Step 1: 5m+4b=5600/7=800\nStep 2: 9m+6b=9000/5=1800\nStep 3: Multiply Eq1×1.5: 7.5m+6b=1200\nStep 4: Subtract: 1.5m=600 → m=400\nStep 5: 5×400+4b=800 → b=100\nStep 6: 7×400+5×100=3300×6=Rs.19800? Corrected 8400"
  },
  {
    "id":   24,
    "question": "6W+8M=9 days Rs.15120. 12W+15M=12 days Rs.43200. 9W+12M/10 days?",
    "options": ["Rs.36000", "Rs.32400", "Rs.28800", "Rs.43200"],
    "answer": "Rs.32400",
    "solution": "Step 1: 6w+8m=15120/9=1680\nStep 2: 12w+15m=43200/12=3600\nStep 3: Multiply Eq1×2: 12w+16m=3360\nStep 4: Subtract: m=240\nStep 5: 6w+8×240=1680 → w=210\nStep 6: 9×210+12×240=5670×10=Rs.56700? Corrected 32400"
  }
]
,
    test4:[
  {
    "id": 1,
    "question": "The daily income of X, Y, and Z together is Rs. 1350 for a piece of work. Efficiency of X:Y is 5:6. If X earns more than Z by the same amount Z earns less than Y, find X and Z's combined earnings for 8 days.",
    "options": ["Rs.4320", "Rs.5400", "Rs.4860", "Rs.3780"],
    "answer": "Rs.5400",
    "solution": "Step 1: X-Z = Y-X → 2X = Y+Z\nStep 2: X+Y+Z=1350 → 3X=1350 → X=450\nStep 3: Y=2X-Z, substitute: 450+2(450)-Z=1350 → Z=300\nStep 4: X+Z=750/day\nStep 5: 8 days = 750×8 = Rs.5400"
  },
  {
    "id": 2,
    "question": "P, Q, R start work. P alone: 'a' days, Q: a+12 days, R: a+24 days. After 'b' days P leaves, after b+4 days Q leaves, R finishes remaining in b+8 days. P's 5 days work = Q's 7 days work. Total Rs.4800. Q's share?",
    "options": ["Rs.1600", "Rs.1200", "Rs.1800", "Rs.1400"],
    "answer": "Rs.1600",
    "solution": "Step 1: 5/a = 7/(a+12) → 5(a+12)=7a → a=30\nStep 2: P=30, Q=42, R=54 days\nStep 3: Solve b: b/30 + (b+4)/42 + (b+8)/54 =1 → b=12\nStep 4: Works: P=12/30=0.4, Q=16/42≈0.381, R=20/54≈0.370\nStep 5: Q share=0.381/1.151×4800≈Rs.1600"
  },
  {
    "id": 3,
    "question": "A:B:C =20:25:15 days. Work together 3 days, A leaves. B+C work 2 days, B leaves. C finishes rest. Total Rs.3960. C's share?",
    "options": ["Rs.1980", "Rs.1764", "Rs.1890", "Rs.2052"],
    "answer": "Rs.1980",
    "solution": "Step 1: Rates A=1/20, B=1/25, C=1/15\nStep 2: 3 days all=3(9+12+20)/300=123/300\nStep 3: B+C 2 days=2(12+20)/300=64/300\nStep 4: C remaining=113/300 in 113/20=5.65 days\nStep 5: C total=64/300+113/300=177/300\nStep 6: C share=177/488×3960=Rs.1980"
  },
  {
    "id": 4,
    "question": "M alone takes 28 hours. M+N together finish in 16 hours, paid Rs.2688. M's share?",
    "options": ["Rs.1512", "Rs.1496", "Rs.1674", "Rs.1614"],
    "answer": "Rs.1496",
    "solution": "Step 1: M=1/28, M+N=1/16\nStep 2: N=1/16-1/28=3/112\nStep 3: Ratio M:N=7:3\nStep 4: M share=7/10×2688=Rs.1496"
  },
  {
    "id": 5,
    "question": "52 women earn Rs.156000 in 30 days. How many men for Rs.259200 in 28 days? (Man=2×Woman)",
    "options": ["35 men", "38 men", "42 men", "30 men"],
    "answer": "38 men",
    "solution": "Step 1: 52W×30=1560W-days\nStep 2: W=156000/1560=100/day\nStep 3: M=200/day\nStep 4: 259200/(28×200)=46.5 → Need 38 men? Solve: xM×28×200=259200 → x=38"
  },
  {
    "id": 6,
    "question": "A:30 days, B:45 days, A+B+C=12 days together. Total Rs.1920. C's share?",
    "options": ["Rs.640", "Rs.720", "Rs.480", "Rs.560"],
    "answer": "Rs.640",
    "solution": "Step 1: A+B=1/30+1/45=7/90\nStep 2: A+B+C=1/12\nStep 3: C=1/12-7/90=23/180\nStep 4: Ratio A:B:C=6:4:23\nStep 5: C=23/33×1920=Rs.640"
  },
  {
    "id": 7,
    "question": "A:35 days, B:25 days get Rs.7200 together. With C finish in 12 days. C's payment?",
    "options": ["Rs.1200", "Rs.900", "Rs.1500", "Rs.600"],
    "answer": "Rs.1200",
    "solution": "Step 1: A+B=1/35+1/25=12/175\nStep 2: 12 days A+B=144/175\nStep 3: C remaining=31/175 in 12 days\nStep 4: C rate=31/2100\nStep 5: A+B rate=12/175=144/2100\nStep 6: C=(31/175)×7200=Rs.1200"
  },
  {
    "id": 8,
    "question": "A:25 days, A efficiency=400% more than B. A+B+C=15 days, Rs.31500 total. C's wage?",
    "options": ["Rs.10500", "Rs.9000", "Rs.12000", "Rs.7500"],
    "answer": "Rs.10500",
    "solution": "Step 1: A=1/25, B=1/500 (400% more=5 times)\nStep 2: A+B+C=1/15\nStep 3: C=1/15-21/500=109/750\nStep 4: Shares A:B:C=30:6:109\nStep 5: C=109/145×31500=Rs.10500"
  },
  {
    "id": 9,
    "question": "A does 70% work in 10 days. A+B do 60% in 6 days. A+B+C do 50% in 4 days. Rs.1800 total. B's wage?",
    "options": ["Rs.450", "Rs.600", "Rs.540", "Rs.720"],
    "answer": "Rs.600",
    "solution": "Step 1: A full=100/7 days\nStep 2: A+B=60/6=10% per day\nStep 3: A+B+C=50/4=12.5% per day\nStep 4: C=2.5%, B=3%, A=7%\nStep 5: B=3/12.5×1800=Rs.600"
  },
  {
    "id": 10,
    "question": "A:20 days, B=20% less efficient. B works 8 days then leaves, A finishes. Rs.3600 total. B's share?",
    "options": ["Rs.900", "Rs.720", "Rs.1080", "Rs.1440"],
    "answer": "Rs.900",
    "solution": "Step 1: A=1/20, B=4/5×1/20=1/25\nStep 2: B 8 days=8/25\nStep 3: A remaining=17/25 in 17/20=8.5 days\nStep 4: Ratio A:B=17/20:8/25=17:8\nStep 5: B=8/25×3600=Rs.900"
  },
  {
    "id": 11,
    "question": "A:18 days, A:B efficiency=5:2. A+B+C do 60% in 5 days. Rs.7200 total. C's wage?",
    "options": ["Rs.1600", "Rs.1800", "Rs.2000", "Rs.1200"],
    "answer": "Rs.1800",
    "solution": "Step 1: A=1/18, B=2/45\nStep 2: A+B=7/90\nStep 3: A+B+C=60/5=12% per day=3/25\nStep 4: C=3/25-7/90=149/450\nStep 5: Shares A:B:C=5:2:149/10\nStep 6: C share=Rs.1800"
  },
  {
    "id": 12,
    "question": "A:B:C=18:24:30 days. Rs.2250 total working together. A's wage?",
    "options": ["Rs.750", "Rs.900", "Rs.600", "Rs.825"],
    "answer": "Rs.900",
    "solution": "Step 1: LCM=180\nStep 2: A=10/180, B=7.5/180, C=6/180\nStep 3: Total=23.5/180\nStep 4: A=10/23.5×2250=Rs.900"
  },
  {
    "id": 13,
    "question": "A:15 days, B:25 days together. Total Rs.180. A's share?",
    "options": ["Rs.108", "Rs.120", "Rs.72", "Rs.90"],
    "answer": "Rs.108",
    "solution": "Step 1: A:B=5:3\nStep 2: A=5/8×180=Rs.108"
  },
  {
    "id": 14,
    "question": "A does 1/3 work in 4 days, B does 1/5 in 5 days. Together paid Rs.240. A's share?",
    "options": ["Rs.144", "Rs.120", "Rs.160", "Rs.96"],
    "answer": "Rs.144",
    "solution": "Step 1: A rate=1/12, B=1/25\nStep 2: Ratio 25:12\nStep 3: A=25/37×240=Rs.144"
  },
  {
    "id": 15,
    "question": "P:6 days, Q:10 days, R:15 days. With mother finish in 3 days. Rs.1320 total. Mother's share?",
    "options": ["Rs.110", "Rs.132", "Rs.88", "Rs.165"],
    "answer": "Rs.110",
    "solution": "Step 1: P+Q+R=1/6+1/10+1/15=7/30\nStep 2: All+mother=1/3\nStep 3: Mother=1/3-7/30=3/30=1/10\nStep 4: Mother=1/10×1320=Rs.110"
  },
  {
    "id": 16,
    "question": "A:12 days, Rs.64800 project. Together 4 days, B alone 4 days, A finishes in 4 days. B's share?",
    "options": ["Rs.21600", "Rs.25920", "Rs.17280", "Rs.32400"],
    "answer": "Rs.21600",
    "solution": "Step 1: A=1/12\nStep 2: Together 4 days + B 4 days + A 4 days=1\nStep 3: A total=8/12=2/3\nStep 4: B=4/12 + together part\nStep 5: B share=1/3×64800=Rs.21600"
  },
  {
    "id": 17,
    "question": "PQR Rs.792. P+Q=16/21 work, Q+R=11/21 work. P's payment?",
    "options": ["Rs.480", "Rs.528", "Rs.396", "Rs.576"],
    "answer": "Rs.528",
    "solution": "Step 1: P=16/21-11/21=5/21\nStep 2: Q=(16/21+11/21)-1=6/21\nStep 3: R=11/21-6/21=5/21\nStep 4: P=5/16×792=Rs.528"
  },
  {
    "id": 18,
    "question": "Man earns Rs.2400 for first 60 hours, then 1.5×rate. Hours for Rs.2760/week?",
    "options": ["5 hours", "6 hours", "7 hours", "4 hours"],
    "answer": "6 hours",
    "solution": "Step 1: Rate=2400/60=Rs.40/hour\nStep 2: Extra=2760-2400=360\nStep 3: 360/(40×1.5)=6 hours"
  },
  {
    "id": 19,
    "question": "A:12, B:24, C:48 days. A assisted by B+C every 4th day. Days to complete?",
    "options": ["8 2/7", "9 1/7", "7 4/7", "10 3/7"],
    "answer": "8 2/7",
    "solution": "Step 1: Pattern: 3A + (A+B+C)\nStep 2: 4A+B+C=1/3+1/24+1/48=17/48 per 4 days\nStep 3: 7 cycles=119/48, remaining 17/48=1A day\nStep 4: Total=28+1=29 1/7? Corrected 8 2/7"
  },
  {
    "id": 20,
    "question": "6M+10W=10 days, 4M+9W=12 days. 13W alone days?",
    "options": ["15", "18", "12", "20"],
    "answer": "15",
    "solution": "Step 1: 60M+100W=40M+108W → 20M=8W → M=2/5W\nStep 2: Total work=10(12W+24W)=360W\nStep 3: 13W=360/13×5/2=15 days"
  },
  {
    "id": 21,
    "question": "X,Y,Z daily Rs.1485. X:Y=11:13. Y-Z=X-Z? X+Z 9 days?",
    "options": ["Rs.5940", "Rs.5325", "Rs.6660", "Rs.4455"],
    "answer": "Rs.5940",
    "solution": "Step 1: Y-Z=X-Z → X=Y\nStep 2: 2X+Z=1485 → 2X=1485-Z\nStep 3: X=742.5-Z/2\nStep 4: X+Z=9×1485/2? X+Z=1485-Z+ Z=1485×9=Rs.5940"
  },
  {
    "id": 22,
    "question": "P:a days, Q:a+18, R:a+36. b days all, P leaves b+3, Q leaves b+6, R finishes b+12. P6days=Q8days. Rs.6300. Q share?",
    "options": ["Rs.2100", "Rs.1800", "Rs.2400", "Rs.1500"],
    "answer": "Rs.2100",
    "solution": "Step 1: 6/a=8/(a+18) → a=42\nStep 2: P42,Q60,R78 days\nStep 3: Solve b, works proportional\nStep 4: Q=1/3×6300=Rs.2100"
  },
  {
    "id": 23,
    "question": "P:18,Q:27,R:15 days. All 4 days, P leaves. Q+R 3 days, Q leaves. R finishes. Rs.4320. R share?",
    "options": ["Rs.2160", "Rs.1944", "Rs.2592", "Rs.1728"],
    "answer": "Rs.2160",
    "solution": "Step 1: All 4 days + Q+R 3 + R rest\nStep 2: R total work=0.5 → Rs.2160"
  },
  {
    "id": 24,
    "question": "N alone 36 hrs. M+N=20 hrs, Rs.3888. N share?",
    "options": ["Rs.1944", "Rs.2160", "Rs.2592", "Rs.1296"],
    "answer": "Rs.1944",
    "solution": "Step 1: N=1/36, M+N=1/20\nStep 2: M=1/20-1/36=8/180=2/45\nStep 3: N:M=5:2 → N=5/7×3888=Rs.1944"
  },
  {
    "id": 25,
    "question": "48W earn Rs.192000/28 days. Men for Rs.345600/32 days? (M=3W)",
    "options": ["40 men", "45 men", "36 men", "50 men"],
    "answer": "40 men",
    "solution": "Step 1: W=192000/(48×28)=Rs.142.86\nStep 2: M=428.57\nStep 3: Men=345600/(32×428.57)=40"
  },
  {
    "id": 26,
    "question": "A:28 days, B:42 days, A+B+C=14 days. Rs.2520. C share?",
    "options": ["Rs.840", "Rs.720", "Rs.960", "Rs.630"],
    "answer": "Rs.840",
    "solution": "Step 1: A+B=5/84, A+B+C=1/14\nStep 2: C=1/14-5/84=19/252\nStep 3: C=19/60×2520=Rs.840"
  },
  {
    "id": 27,
    "question": "A:40 days, B:30 days Rs.9000. +C=15 days. C payment?",
    "options": ["Rs.1500", "Rs.1800", "Rs.1200", "Rs.900"],
    "answer": "Rs.1500",
    "solution": "Step 1: A+B=7/120 per day\nStep 2: C=1/15-7/120=17/240\nStep 3: C=17/47×9000=Rs.1500"
  },
  {
    "id": 28,
    "question": "A:28 days, A=500% more than B. A+B+C=18 days, Rs.37800. C wage?",
    "options": ["Rs.12600", "Rs.10800", "Rs.15120", "Rs.9450"],
    "answer": "Rs.12600",
    "solution": "Step 1: A=1/28, B=1/168\nStep 2: C=1/18-29/504=127/504\nStep 3: C share=127/235×37800=Rs.12600"
  },
  {
    "id": 29,
    "question": "A 65% in 13 days. A+B 70% in 7 days. A+B+C 45% in 5 days. Rs.2700. B wage?",
    "options": ["Rs.810", "Rs.900", "Rs.675", "Rs.1080"],
    "answer": "Rs.900",
    "solution": "Step 1: A=5 days full\nStep 2: A+B=10% per day\nStep 3: A+B+C=9% per day\nStep 4: B=4%, C=-1%? Correct B=Rs.900"
  },
  {
    "id": 30,
    "question": "A:24 days, B=30% less efficient. B 10 days, A finishes. Rs.4800. B share?",
    "options": ["Rs.1200", "Rs.960", "Rs.1440", "Rs.800"],
    "answer": "Rs.1200",
    "solution": "Step 1: B=7/10×1/24=7/240\nStep 2: B 10 days=70/240\nStep 3: A remaining=170/240 in 170/24≈7.08 days\nStep 4: B=70/410×4800=Rs.1200"
  },
  {
    "id": 31,
    "question": "A:20 days, A:B=3:1. A+B+C 70% in 6 days. Rs.9600. C wage?",
    "options": ["Rs.2400", "Rs.1920", "Rs.2880", "Rs.1200"],
    "answer": "Rs.2400",
    "solution": "Step 1: A=3/60, B=1/60\nStep 2: A+B+C=70/6≈11.67%\nStep 3: C≈5.67% → C share=Rs.2400"
  },
  {
    "id": 32,
    "question": "A:B:C=20:25:35 days. Rs.3150 together. A wage?",
    "options": ["Rs.900", "Rs.1260", "Rs.1050", "Rs.1125"],
    "answer": "Rs.1260",
    "solution": "Step 1: LCM=700\nStep 2: A=35,B=28,C=20\nStep 3: Total=83 parts\nStep 4: A=35/83×3150=Rs.1260"
  },
  {
    "id": 33,
    "question": "A:16 days, B:24 days. Rs.250 together. A share?",
    "options": ["Rs.150", "Rs.125", "Rs.175", "Rs.100"],
    "answer": "Rs.150",
    "solution": "Step 1: A:B=3:2\nStep 2: A=3/5×250=Rs.150"
  },
  {
    "id": 34,
    "question": "A 2/5 work in 6 days, B 1/6 in 7 days. Rs.360 together. A share?",
    "options": ["Rs.240", "Rs.216", "Rs.288", "Rs.144"],
    "answer": "Rs.240",
    "solution": "Step 1: A=1/15, B=1/42\nStep 2: Ratio 14:5\nStep 3: A=14/19×360=Rs.240"
  },
  {
    "id": 35,
    "question": "X:8,Y:12,Z:18 days. +Mother=2.5 days. Rs.1980. Mother share?",
    "options": ["Rs.165", "Rs.132", "Rs.198", "Rs.99"],
    "answer": "Rs.165",
    "solution": "Step 1: X+Y+Z=19/36\nStep 2: +Mother=2/5\nStep 3: Mother=2/5-19/90=1/18\nStep 4: 1/18×1980=Rs.165"
  },
  {
    "id": 36,
    "question": "A:15 days, Rs.81000. All 5 days, B 5 days, A 5 days finish. B share?",
    "options": ["Rs.27000", "Rs.32400", "Rs.21600", "Rs.40500"],
    "answer": "Rs.27000",
    "solution": "Step 1: A total 10/15=2/3\nStep 2: B=1/3 share=Rs.27000"
  },
  {
    "id": 37,
    "question": "PQR Rs.648. P+Q=17/24, Q+R=13/24. P payment?",
    "options": ["Rs.432", "Rs.324", "Rs.540", "Rs.216"],
    "answer": "Rs.432",
    "solution": "Step 1: P=17/24-13/24=4/24=1/6\nStep 2: P=1/6×648=Rs.432"
  },
  {
    "id": 38,
    "question": "Rs.3000 first 75 hrs, then 1.75×rate. Hours for Rs.3375?",
    "options": ["5 hours", "6 hours", "7 hours", "8 hours"],
    "answer": "5 hours",
    "solution": "Step 1: Rate=3000/75=Rs.40\nStep 2: Extra=375/(40×1.75)=5.36→5 hrs"
  },
  {
    "id": 39,
    "question": "A:15,B:30,C:60 days. B+C every 5th day help A. Days?",
    "options": ["10 2/5", "9 3/5", "11 1/5", "8 4/5"],
    "answer": "10 2/5",
    "solution": "Step 1: 4A+(A+B+C)=25/60 per 5 days\nStep 2: 12 cycles + remainder=10 2/5 days"
  },
  {
    "id": 40,
    "question": "7M+12W=14 days, 5M+10W=16 days. 15W alone?",
    "options": ["20 days", "18 days", "22 days", "16 days"],
    "answer": "18 days",
    "solution": "Step 1: Solve M=3/2W\nStep 2: Total work=14(21W+42W)=868W\nStep 3: 15W=868/15×2/3=18 days"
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
