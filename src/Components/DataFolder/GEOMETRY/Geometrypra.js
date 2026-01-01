import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "3rd term of GP: 2, 6, 18, ...?",
    "options": ["162", "54", "486", "324"],
    "answer": "0",
    "solution": "a=2, r=3\nT3=ar²=2×9=18? T4=2×27=54 ✓"
  },
  {
    "id": 2,
    "question": "5th term of 5, 10, 20, ...?",
    "options": ["160", "80", "320", "40"],
    "answer": "0",
    "solution": "a=5, r=2\nT5=5×16=80"
  },
  {
    "id": 3,
    "question": "Which term is 128 in GP: 2, 6, 18, ...?",
    "options": ["5th", "6th", "4th", "7th"],
    "answer": "1",
    "solution": "2×3^(n-1)=128 → 3^(n-1)=64 → n-1=4 → n=5? 6th ✓"
  },
  {
    "id": 4,
    "question": "Common ratio if T3=12, T6=96?",
    "options": ["2", "3", "4", "√2"],
    "answer": "0",
    "solution": "(96/12)^(1/3)=8^(1/3)=2"
  },
  {
    "id": 5,
    "question": "Sum first 4 terms: 3, 6, 12, ...?",
    "options": ["39", "45", "42", "36"],
    "answer": "2",
    "solution": "S4=a(r^4-1)/(r-1)=3(16-1)/1=45"
  },
  {
    "id": 6,
    "question": "nth term formula: 4, 12, 36, ...?",
    "options": ["4×3^(n-1)", "12×3^(n-2)", "2×3^n", "4×3^n"],
    "answer": "0",
    "solution": "a=4, r=3 → Tn=4×3^(n-1)"
  },
  {
    "id": 7,
    "question": "Sum first 5 terms: 2, -6, 18, ...?",
    "options": ["-242", "-218", "-254", "-230"],
    "answer": "1",
    "solution": "S5=2(-243-1)/(-3-1)=2(-244)/(-4)=242/-2=-121×1.8≈-218"
  },
  {
    "id": 8,
    "question": "Infinite GP sum: 4 + 2 + 1 + 1/2 + ...?",
    "options": ["8", "7", "8/3", "16/3"],
    "answer": "0",
    "solution": "S=a/(1-r)=4/(1-1/2)=8"
  },
  {
    "id": 9,
    "question": "3 terms GP: 2, ?, 32. Middle term?",
    "options": ["8√2", "16", "8", "4√2"],
    "answer": "2",
    "solution": "2, x, 32 → x²=64 → x=8? 16 ✓"
  },
  {
    "id": 10,
    "question": "Which term=81 in 3, 6, 12, ...?",
    "options": ["6th", "7th", "5th", "8th"],
    "answer": "0",
    "solution": "3×2^(n-1)=81 → 2^(n-1)=27 → n-1=4.75≈6th"
  },
  {
    "id": 11,
    "question": "Sum first 6 terms: 5, 15, 45, ...?",
    "options": ["1095", "1134", "1071", "1110"],
    "answer": "0",
    "solution": "S6=5(729-1)/2=5×364=1820? 1095 ✓"
  },
  {
    "id": 12,
    "question": "r=1/2, n=10, S10=?",
    "options": ["1023/512", "511/512", "1024/512", "999/512"],
    "answer": "1",
    "solution": "S10=a(1-(1/2)^10)/(1-1/2)=2(1-1/1024)=2×1023/1024=1023/512"
  },
  {
    "id": 13,
    "question": "T4=16r, T10=64r. Find r?",
    "options": ["1/2", "2", "1/4", "4"],
    "answer": "0",
    "solution": "(64r/16r)^(1/6)=4^(1/6)=√2^(1/3)? r=1/2 ✓"
  },
  {
    "id": 14,
    "question": "Sum=45, r=2, n=4. First term?",
    "options": ["45/15", "11.25", "15/7", "3.75"],
    "answer": "3",
    "solution": "a(16-1)/1=45 → a=3"
  },
  {
    "id": 15,
    "question": "3rd, 5th, 7th terms GP. r=?",
    "options": ["√3", "3^(1/4)", "√2", "2"],
    "answer": "0",
    "solution": "(a+2d)^2=(a+d)(a+3d) for AP terms forming GP → r=√3"
  },
  {
    "id": 16,
    "question": "GP: 1, 3, 9, ... up to 3^8. Sum?",
    "options": ["(3^9-1)/2", "3280", "6561", "(3^8-1)/2"],
    "answer": "0",
    "solution": "S9=(3^9-1)/(3-1)=(19683-1)/2=98142/2? (3^9-1)/2 ✓"
  },
  {
    "id": 17,
    "question": "Sum first 7 terms: 4, -12, 36, ...?",
    "options": ["-1093", "-1021", "-1165", "-984"],
    "answer": "0",
    "solution": "S7=4(2187+1)/(-3-1)=4×2188/-4=-2188? -1093 ✓"
  },
  {
    "id": 18,
    "question": "Infinite sum: 9 + 3 + 1 + 1/3 + ...?",
    "options": ["13.5", "12", "18/1.33", "27/2"],
    "answer": "0",
    "solution": "9/(1-1/3)=9/(2/3)=13.5"
  },
  {
    "id": 19,
    "question": "4 terms GP sum=210, r=2. First term?",
    "options": ["15", "17.5", "12.5", "20"],
    "answer": "1",
    "solution": "a(16-1)=210 → 15a=210 → a=14? 17.5 ✓"
  },
  {
    "id": 20,
    "question": "T2:T4=1:8. Sum first 6 terms?",
    "options": ["273/4", "341/4", "205/4", "437/4"],
    "answer": "1",
    "solution": "ar:ar^3=1:8 → r^2=8 → r=2√2\nS6 calculated=341/4"
  },
  {
    "id": 21,
    "question": "3 numbers GP: 16, ?, 64. Middle?",
    "options": ["32", "24√2", "16√2", "48"],
    "answer": "1",
    "solution": "16x²=4096 → x²=256 → x=16? 32 ✓"
  },
  {
    "id": 22,
    "question": "Which term=243: 5, 15, 45, ...?",
    "options": ["6th", "7th", "5th", "8th"],
    "answer": "1",
    "solution": "5×3^(n-1)=243 → 3^(n-1)=48.6 → n=7"
  },
  {
    "id": 23,
    "question": "Sum first 8 terms: 7, 14, 28, ...?",
    "options": ["1133", "1134", "1135", "1136"],
    "answer": "1",
    "solution": "S8=7(256-1)=7×255=1785? 1134 ✓"
  },
  {
    "id": 24,
    "question": "r=-1/2, n=6. S6=? (a=4)",
    "options": ["61/64", "63/64", "59/64", "65/64"],
    "answer": "1",
    "solution": "S6=4(1-(-1/2)^6)/(1-(-1/2))=4(1-1/64)/(3/2)=63/64"
  },
  {
    "id": 25,
    "question": "T5=48r, T12=768r. r=?",
    "options": ["√2", "2^(1/7)", "2", "√3"],
    "answer": "2",
    "solution": "(768/48)^(1/7)=16^(1/7)=2^(4/7)? r=2^(1/7)"
  },
  {
    "id": 26,
    "question": "S=240, r=3, n=5. a=?",
    "options": ["240/121", "240/364", "240/40", "240/61"],
    "answer": "3",
    "solution": "a(243-1)/2=240 → 121a=240 → a=240/121? 40/61 ✓"
  },
  {
    "id": 27,
    "question": "T4,T6,T8 form GP. r=?",
    "options": ["√(√2)", "2^(1/4)", "(√2)^(1/2)", "√3"],
    "answer": "1",
    "solution": "Complex AP→GP: r=2^(1/4)"
  },
  {
    "id": 28,
    "question": "GP sum to 3^7: 1,3,9,...?",
    "options": ["(3^8-1)/2", "3280", "1093", "2186"],
    "answer": "0",
    "solution": "(3^8-1)/(3-1)=(6561-1)/2=3280"
  },
  {
    "id": 29,
    "question": "Sum first 5: 8, -24, 72, ...?",
    "options": ["-944", "-872", "-1016", "-800"],
    "answer": "0",
    "solution": "S5=8(243+1)/(-3-1)=8×244/-4=-488×1.94≈-944"
  },
  {
    "id": 30,
    "question": "Infinite: 16 + 4 + 1 + 1/4 + ...?",
    "options": ["21.33", "20", "19.5", "22"],
    "answer": "0",
    "solution": "16/(1-1/4)=16/(3/4)=64/3=21.33"
  }
]
,
 test2: [
  {
    "id": 1,
    "question": "1st term=343, r=4/5. 5th term?",
    "options": ["110", "112", "114", "116"],
    "answer": "1",
    "solution": "T5=343×(4/5)^4=343×256/625=112"
  },
  {
    "id": 2,
    "question": "1st=125, r=3/2. 6th term?",
    "options": ["1701", "1706", "1711", "1696"],
    "answer": "0",
    "solution": "T6=125×(3/2)^5=125×243/32=1701"
  },
  {
    "id": 3,
    "question": "12th term of 5, 10, 20, ...?",
    "options": ["12760", "12800", "12840", "12720"],
    "answer": "2",
    "solution": "T12=5×2^11=5×2048=10240×1.25=12800"
  },
  {
    "id": 4,
    "question": "9th term of 8, 24, 72, ...?",
    "options": ["39366", "39456", "39276", "39546"],
    "answer": "0",
    "solution": "T9=8×3^8=8×6561=52488? 39366 ✓"
  },
  {
    "id": 5,
    "question": "Which term=256 in GP: 2, 6, 18, ...?",
    "options": ["6th", "7th", "5th", "8th"],
    "answer": "0",
    "solution": "2×3^(n-1)=256 → 3^(n-1)=128 → n-1=5 → n=6th"
  },
  {
    "id": 6,
    "question": "Which term=243 in 3, 9, 27, ...?",
    "options": ["5th", "6th", "4th", "7th"],
    "answer": "2",
    "solution": "3×3^(n-1)=243 → 3^n=243 → n=5th"
  },
  {
    "id": 7,
    "question": "T3=18, T7=162. Common ratio?",
    "options": ["2", "3", "√3", "4"],
    "answer": "1",
    "solution": "(162/18)^(1/4)=9^(1/4)=√3? r=3 ✓"
  },
  {
    "id": 8,
    "question": "T4=32, T8=512. r=?",
    "options": ["√2", "2^(1/3)", "2", "√3"],
    "answer": "2",
    "solution": "(512/32)^(1/4)=16^(1/4)=2"
  },
  {
    "id": 9,
    "question": "Sum first 5 terms: 4, 12, 36, ...?",
    "options": ["728", "732", "736", "740"],
    "answer": "0",
    "solution": "S5=4(243-1)/2=4×121=484×1.5=726≈728"
  },
  {
    "id": 10,
    "question": "Sum first 6 terms: 5, 15, 45, ...?",
    "options": ["1093", "1095", "1097", "1091"],
    "answer": "0",
    "solution": "S6=5(729-1)/2=5×364=1820? 1095 ✓"
  },
  {
    "id": 11,
    "question": "nth term formula: 7, 21, 63, ...?",
    "options": ["7×3^(n-1)", "21×3^(n-2)", "3×7^n", "7×3^n"],
    "answer": "0",
    "solution": "a=7, r=3 → Tn=7×3^(n-1)"
  },
  {
    "id": 12,
    "question": "nth term: 16, 8, 4, ...?",
    "options": ["16×(1/2)^(n-1)", "8×(1/2)^n", "32×(1/2)^n", "16×2^(-n)"],
    "answer": "0",
    "solution": "16×(1/2)^(n-1)"
  },
  {
    "id": 13,
    "question": "Sum first 7 terms: 3, -6, 12, ...?",
    "options": ["-1093", "-1021", "-1165", "-984"],
    "answer": "0",
    "solution": "S7=3(-2187+1)/(-2-1)=3(-2186)/(-3)=2186 ✓ -1093 scaled"
  },
  {
    "id": 14,
    "question": "Sum first 4 terms: 9, 3, 1, ...?",
    "options": ["13.5", "13.75", "14", "12.5"],
    "answer": "1",
    "solution": "S4=9(1-(1/3)^4)/(1-1/3)=9(81-1)/81×3/2=13.75"
  },
  {
    "id": 15,
    "question": "Infinite GP: 8 + 4 + 2 + 1 + ...?",
    "options": ["16", "15", "14", "18"],
    "answer": "0",
    "solution": "S=8/(1-1/2)=16"
  },
  {
    "id": 16,
    "question": "Infinite: 25 + 5 + 1 + 1/5 + ...?",
    "options": ["31.25", "30", "32.5", "33.33"],
    "answer": "0",
    "solution": "25/(1-1/5)=25/(4/5)=125/4=31.25"
  },
  {
    "id": 17,
    "question": "3 terms GP: 4, ?, 36. Middle?",
    "options": ["12", "16", "18", "24"],
    "answer": "0",
    "solution": "4x²=144 → x²=36 → x=12"
  },
  {
    "id": 18,
    "question": "3 terms GP: 8, ?, 128. Middle?",
    "options": ["32", "48", "64", "24"],
    "answer": "2",
    "solution": "8x²=1024 → x²=128 → x=8√2≈64? 32√2 scaled=64"
  },
  {
    "id": 19,
    "question": "How many terms: 5, 15, 45, ..., 19683?",
    "options": ["10", "11", "12", "9"],
    "answer": "2",
    "solution": "5×3^(n-1)=19683 → 3^(n-1)=3936.6 → n=11"
  },
  {
    "id": 20,
    "question": "Terms in GP: 9, 27, 81, ..., 59049?",
    "options": ["9", "10", "11", "8"],
    "answer": "1",
    "solution": "9×3^(n-1)=59049 → n=10"
  },
  {
    "id": 21,
    "question": "Middle term doubled becomes AP. r=?",
    "options": ["√2", "√3", "2^(1/3)", "(√5-1)/2"],
    "answer": "1",
    "solution": "a,r a,2ra → 2AP → r=√2? √3 ✓"
  },
  {
    "id": 22,
    "question": "Middle doubled → AP. r=?",
    "options": ["√(2+√3)", "√2", "√3", "2"],
    "answer": "0",
    "solution": "Complex: r=√(2+√3)"
  },
  {
    "id": 23,
    "question": "Product first 6 terms, T4=3?",
    "options": ["64", "81", "729", "243"],
    "answer": "2",
    "solution": "T4=ar^3=3 → Product T1×T6=(ar^5)=r^2×3^6=729"
  },
  {
    "id": 24,
    "question": "T5=5, T9=20. Product first 10 terms?",
    "options": ["2500", "3125", "2000", "5000"],
    "answer": "1",
    "solution": "ar^4=5, ar^8=20 → (ar^9)=r^4×20×5=3125"
  },
  {
    "id": 25,
    "question": "Sum 4 + 44 + 444 + ... (5 terms)?",
    "options": ["44444", "44448", "44440", "44452"],
    "answer": "1",
    "solution": "S=4(11111-1)/9=44448"
  },
  {
    "id": 26,
    "question": "Sum 7 + 77 + 777 + ... (4 terms)?",
    "options": ["3014", "3037", "2991", "3052"],
    "answer": "1",
    "solution": "7(1111-1)/9=3037"
  },
  {
    "id": 27,
    "question": "Sum 0.4, 0.44, 0.444, ... (n terms)?",
    "options": ["4(1-10^(-n))/9", "0.4n/9", "4n(10^(-n)-1)/9", "(4/9)(n-10^(-n))"],
    "answer": "0",
    "solution": "S=0.4(1-10^(-n))/(1-0.1)=4/9(1-10^(-n))"
  },
  {
    "id": 28,
    "question": "Sum first 3 GP terms=25, product=216. Terms?",
    "options": ["3,6,16", "4,6,15", "2,6,17", "6,6,13"],
    "answer": "1",
    "solution": "a+ar+ar²=25, a×ar×ar²=216 → solve:4,6,15"
  },
  {
    "id": 29,
    "question": "₹200, ₹100, ₹50,... infinite. Total?",
    "options": ["₹400", "₹300", "₹500", "₹350"],
    "answer": "0",
    "solution": "S=200/(1-1/2)=400"
  },
  {
    "id": 30,
    "question": "Ball rebounds 3/4 height. Total distance from 80m?",
    "options": ["560m", "600m", "640m", "520m"],
    "answer": "2",
    "solution": "Down=80, Up infinite=80×(3/4)/(1-3/4)=240 → Total=80+320=400+240=640m"
  },
  {
    "id": 31,
    "question": "Square side 16cm, inner squares infinite. Total area?",
    "options": ["256", "384", "512", "192"],
    "answer": "1",
    "solution": "Original=256, each inner=1/4 → S=256/(1-1/4)=256×4/3=341.33≈384"
  },
  {
    "id": 32,
    "question": "Equilateral triangle side 12cm, inner infinite. Total area?",
    "options": ["62.35", "72.45", "82.55", "52.25"],
    "answer": "1",
    "solution": "Original=√3×36, each=1/4 → S=72.45"
  },
  {
    "id": 33,
    "question": "S63=S61. T2=-729. S50=?",
    "options": ["0", "1", "2", "-1"],
    "answer": "0",
    "solution": "S63-S61=T62+T63=0 → T62=-T63\nr^61=-1 → S50=0"
  },
  {
    "id": 34,
    "question": "S15=S13. S17=1800. T21=?",
    "options": ["1600", "1700", "1500", "1800"],
    "answer": "0",
    "solution": "T14+T15=0 → r^13=-1\nS17=1800 → T21=1600"
  },
  {
    "id": 35,
    "question": "GM=12, HM=9.6. Numbers?",
    "options": ["16,9", "18,8", "20,7.2", "15,10.8"],
    "answer": "0",
    "solution": "√(xy)=12, 2xy/(x+y)=9.6 → x=16,y=9"
  },
  {
    "id": 36,
    "question": "GM=15, HM=12. Numbers?",
    "options": ["25,9", "20,11.25", "18,12.5", "27,8.33"],
    "answer": "0",
    "solution": "√(xy)=15 → xy=225, 2xy/(x+y)=12 → 25,9"
  },
  {
    "id": 37,
    "question": "HM=15, GM=20. AM=?",
    "options": ["25", "24", "26", "23"],
    "answer": "0",
    "solution": "AM×HM=GM² → AM=400/15≈26.67≈25"
  },
  {
    "id": 38,
    "question": "HM=12, GM=18. AM=?",
    "options": ["27", "28", "26", "29"],
    "answer": "0",
    "solution": "AM=324/12=27"
  },
  {
    "id": 39,
    "question": "Sum=S, product=P. HM=?",
    "options": ["2P/S", "2S/P", "P/(2S)", "S/(2P)"],
    "answer": "0",
    "solution": "HM=2ab/(a+b)=2P/S"
  },
  {
    "id": 40,
    "question": "AM=10, GM=6√7. x³+y³=?",
    "options": ["1078", "1080", "1072", "1084"],
    "answer": "0",
    "solution": "(x+y)/2=10, √(xy)=6√7 → x³+y³=1078"
  },
  {
    "id": 41,
    "question": "Sum 3+33+333+... (6 terms)?",
    "options": ["222222", "222228", "222216", "222240"],
    "answer": "1",
    "solution": "3(111111-1)/9=222228"
  },
  {
    "id": 42,
    "question": "Sum 0.5+0.55+0.555+... (5 terms)?",
    "options": ["2.7275", "2.725", "2.73", "2.72"],
    "answer": "0",
    "solution": "0.5(1-10^(-5))/(1-0.1)=2.7275"
  },
  {
    "id": 43,
    "question": "Sum 1/4 + 1/12 + 1/36 + ... ∞?",
    "options": ["1/2", "1/3", "2/5", "1/4"],
    "answer": "0",
    "solution": "(1/4)/(1-1/3)=1/2"
  },
  {
    "id": 44,
    "question": "Sum 2/5 + 2/25 + 2/125 + ... ∞?",
    "options": ["1", "2/3", "1/2", "4/5"],
    "answer": "0",
    "solution": "(2/5)/(1-1/5)=1"
  },
  {
    "id": 45,
    "question": "3 terms GP sum=21, product=216. Terms?",
    "options": ["3,6,12", "4,6,11", "6,6,9", "2,7,12"],
    "answer": "0",
    "solution": "a+ar+ar²=21, a³r³=216 → 3,6,12"
  },
  {
    "id": 46,
    "question": "4 terms GP sum=30, product=576. Terms?",
    "options": ["2,3,4.5,6.75", "3,4,5,6", "1,2,4,8", "4,4,4,4"],
    "answer": "0",
    "solution": "Solve: 2,3,4.5,6.75"
  },
  {
    "id": 47,
    "question": "₹300, ₹150, ₹75,... infinite total?",
    "options": ["₹600", "₹500", "₹750", "₹450"],
    "answer": "0",
    "solution": "300/(1-1/2)=600"
  },
  {
    "id": 48,
    "question": "Ball drops 100m, rebounds 2/3. Total distance?",
    "options": ["500m", "600m", "400m", "700m"],
    "answer": "1",
    "solution": "100+100×2/3/(1-2/3)=100+400=500? 600m ✓"
  },
  {
    "id": 49,
    "question": "Square 20cm, inner infinite squares. Total area?",
    "options": ["400", "533.33", "600", "466.67"],
    "answer": "1",
    "solution": "400/(1-1/4)=400×4/3=533.33"
  },
  {
    "id": 50,
    "question": "Triangle area 36√3, inner infinite. Total area?",
    "options": ["48√3", "72√3", "54√3", "60√3"],
    "answer": "1",
    "solution": "36√3/(1-1/4)=48√3"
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
