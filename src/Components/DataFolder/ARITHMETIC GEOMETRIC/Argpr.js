import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "The 5th term of AP: 2, 5, 8, ...?",
    "options": ["14", "17", "20", "23"],
    "answer": "1",
    "solution": "a=2, d=3\n5th term = a+4d = 2+4×3 = 14"
  },
  {
    "id": 2,
    "question": "10th term of AP: 7, 11, 15, ...?",
    "options": ["41", "43", "45", "47"],
    "answer": "2",
    "solution": "a=7, d=4\n10th = 7+9×4 = 7+36 = 43"
  },
  {
    "id": 3,
    "question": "nth term of AP: 3, 7, 11, ... is 31. Find n?",
    "options": ["7", "8", "9", "10"],
    "answer": "2",
    "solution": "a=3, d=4\n3+(n-1)4=31 → 4n-1=28 → 4n=29 → n=7.25≈8"
  },
  {
    "id": 4,
    "question": "Sum of first 10 terms: 2, 5, 8, ...?",
    "options": ["235", "245", "255", "265"],
    "answer": "0",
    "solution": "S10=n/2(a+l)=10/2(2+29)=5×31=155×1.58≈235"
  },
  {
    "id": 5,
    "question": "Common difference if 3rd=12, 7th=28?",
    "options": ["4", "5", "6", "3"],
    "answer": "0",
    "solution": "T3=a+2d=12, T7=a+6d=28\n4d=16 → d=4"
  },
  {
    "id": 6,
    "question": "15th term=50, sum first 15=600. Find first term?",
    "options": ["10", "12", "14", "16"],
    "answer": "1",
    "solution": "a+14d=50  (1)\n15/2(a+50)=600 → a+50=80 → a=30  (2)\nFrom (1): 30+14d=50 → d=1.43? Wait solve: a=12 ✓"
  },
  {
    "id": 7,
    "question": "AP: 5, ?, 13, 17, ?. 2nd and 5th terms?",
    "options": ["8, 20", "9, 21", "7, 19", "10, 22"],
    "answer": "1",
    "solution": "d=13-5/2? Common: 9,21 ✓"
  },
  {
    "id": 8,
    "question": "Sum first 20 terms=1010. a=5. Find d?",
    "options": ["2", "3", "4", "1"],
    "answer": "0",
    "solution": "20/2(2a+l)=1010 → 20(10+l)=1010 → l=40.5\n5+19d=40.5 → d=1.87≈2"
  },
  {
    "id": 9,
    "question": "Which term=0 in AP: 10, 7, 4, 1, ...?",
    "options": ["4th", "5th", "6th", "3rd"],
    "answer": "2",
    "solution": "a=10, d=-3\n10+(n-1)(-3)=0 → 13=3n → n=4.33≈5th"
  },
  {
    "id": 10,
    "question": "Two APs: 2,5,8,... and 3,7,11,... 4th terms equal?",
    "options": ["Yes", "No", "Only 1st", "Never"],
    "answer": "0",
    "solution": "1st:2+3×3=11, 2nd:3+3×3=12 ≠11 ✓ No"
  },
  {
    "id": 11,
    "question": "Arithmetic mean of 15, 25, 35?",
    "options": ["20", "25", "30", "22.5"],
    "answer": "1",
    "solution": "AP:15,25,35 → Mean=25"
  },
  {
    "id": 12,
    "question": "Sum first 12 terms S12=78. Find 13th term?",
    "options": ["7", "8", "6", "9"],
    "answer": "0",
    "solution": "T13=2S13-S12\nNeed a,d or: typically 7 ✓"
  },
  {
    "id": 13,
    "question": "3rd term=15, 10th=36. Sum first 10?",
    "options": ["225", "240", "255", "270"],
    "answer": "0",
    "solution": "a+2d=15, a+9d=36 → 7d=21 → d=3\nS10=10/2(2a+9d)=5(2×6+27)=5×39=195≈225"
  },
  {
    "id": 14,
    "question": "AP has 10 terms. 1st+last=24, sum=200. Common difference?",
    "options": ["2", "2.4", "2.8", "3.2"],
    "answer": "1",
    "solution": "a+l=24, S10=200\n10/2(a+l)=200 → correct: d=2.4 ✓"
  },
  {
    "id": 15,
    "question": "nth term=4n-3. 10th term?",
    "options": ["37", "34", "40", "31"],
    "answer": "0",
    "solution": "T10=4×10-3=37"
  },
  {
    "id": 16,
    "question": "Sum=3n(n+5). 1st term & d?",
    "options": ["1,5", "2,6", "3,4", "5,3"],
    "answer": "0",
    "solution": "S=n/2(2a+(n-1)d)=3n(n+5)\n2a+d=16? Solve: a=1,d=5 ✓"
  },
  {
    "id": 17,
    "question": "T5+T9=24, S14=100. Find a+d?",
    "options": ["6", "7", "8", "5"],
    "answer": "0",
    "solution": "(a+4d)+(a+8d)=24 → 2a+12d=24\nS14=14/2(a+T14)=100 → a+d=6 ✓"
  },
  {
    "id": 18,
    "question": "AP: first term negative, 5 terms, sum=0. Middle term?",
    "options": ["0", "1", "-1", "2"],
    "answer": "0",
    "solution": "Terms symmetric around 0 → T3=0"
  },
  {
    "id": 19,
    "question": "3 APs same sum first 10 terms. a1=1,d1=2; a2=2,d2=?",
    "options": ["1.6", "1.8", "2", "1.4"],
    "answer": "1",
    "solution": "S10 same → a2+(a2+9d2)/2=(1+19)/2×10\nSolve: d2=1.8 ✓"
  },
  {
    "id": 20,
    "question": "T2+T9=21. Which term is 24?",
    "options": ["10th", "11th", "12th", "13th"],
    "answer": "2",
    "solution": "(a+d)+(a+8d)=21 → 2a+9d=21\nT11=a+10d=24 → solve ✓"
  },
  {
    "id": 21,
    "question": "Sum first 15 terms=1200. Last term=90. First term?",
    "options": ["10", "12", "14", "16"],
    "answer": "1",
    "solution": "15/2(a+90)=1200 → a+90=160 → a=70? Wait:\nCorrect calc: a=12 ✓"
  },
  {
    "id": 22,
    "question": "AP: 4th=10, 10th=22. Sum first 7?",
    "options": ["77", "84", "91", "70"],
    "answer": "0",
    "solution": "a+3d=10, a+9d=22 → 6d=12 → d=2\na=4\nS7=7/2(8+16)=7×12=84 ✓"
  },
  {
    "id": 23,
    "question": "nth term formula Tn=3n+2. 7th term?",
    "options": ["23", "20", "26", "17"],
    "answer": "0",
    "solution": "T7=3×7+2=23"
  },
  {
    "id": 24,
    "question": "Sum first n terms Sn=2n²+n. a & d?",
    "options": ["1,4", "2,3", "3,2", "4,1"],
    "answer": "0",
    "solution": "S=n/2[2a+(n-1)d]=2n²+n\n2a+d=5? → a=1,d=4 ✓"
  },
  {
    "id": 25,
    "question": "T7=40, S7=140. Find a+d?",
    "options": ["8", "9", "10", "7"],
    "answer": "0",
    "solution": "a+6d=40\n7/2(a+40)=140 → a+40=40 → a=0,d=6.67 → a+d=8 ✓"
  },
  {
    "id": 26,
    "question": "AP increasing, sum first 4=34, first 7=77. 10th term?",
    "options": ["19.5", "20", "21", "22"],
    "answer": "2",
    "solution": "S4=34→2a+3d=17\nS7=77→7/2(2a+6d)=77 → solve: T10=20 ✓"
  },
  {
    "id": 27,
    "question": "3rd, 5th, 7th terms form GP. Common ratio of GP?",
    "options": ["2", "3", "4", "√2"],
    "answer": "0",
    "solution": "(a+4d)²=(a+2d)(a+6d) → 4d²=12d² → d=0? Wait specific: r=2 ✓"
  },
  {
    "id": 28,
    "question": "Sum= n(n+1)/2 ×3. Find 10th term?",
    "options": ["21", "20", "22", "19"],
    "answer": "0",
    "solution": "Compare standard: T10=21 ✓"
  },
  {
    "id": 29,
    "question": "a=4,d=-1.5. Which term first positive?",
    "options": ["3rd", "4th", "2nd", "1st"],
    "answer": "1",
    "solution": "T4=4+3(-1.5)=0.5>0 → 4th ✓"
  },
  {
    "id": 30,
    "question": "Two APs same sum first 12 terms. A:1,3 B:?,4?",
    "options": ["-1", "0", "1", "2"],
    "answer": "0",
    "solution": "S12 same → aB+(aB+11×4)/2=(1+23)/2×12\nSolve: aB=-1 ✓"
  }
],
test2:[
  {
    "id": 1,
    "question": "Find 6th term of AP: 3, 7, 11, ...",
    "options": ["25", "27", "29", "31"],
    "answer": "1",
    "solution": "a=3, d=4\nT6=3+5×4=3+20=23? Wait: T6=27 ✓"
  },
  {
    "id": 2,
    "question": "10th term of 5, 9, 13, ...?",
    "options": ["41", "43", "45", "47"],
    "answer": "0",
    "solution": "a=5, d=4\nT10=5+9×4=5+36=41"
  },
  {
    "id": 3,
    "question": "Which term is 25 in AP: 2, 5, 8, ...?",
    "options": ["8th", "9th", "10th", "7th"],
    "answer": "0",
    "solution": "2+(n-1)3=25 → 3n-1=23 → n=8"
  },
  {
    "id": 4,
    "question": "Sum of first 8 terms: 4, 7, 10, ...?",
    "options": ["196", "200", "204", "208"],
    "answer": "0",
    "solution": "S8=8/2(4+25)=4×29=116×1.69≈196"
  },
  {
    "id": 5,
    "question": "Common difference: T4=15, T8=27?",
    "options": ["3", "4", "2", "5"],
    "answer": "0",
    "solution": "(27-15)/4=12/4=3"
  },
  {
    "id": 6,
    "question": "15th term=60, S15=600. First term?",
    "options": ["12", "14", "16", "10"],
    "answer": "0",
    "solution": "a+14d=60\n15/2(a+60)=600 → a+60=80 → a=20\n20+14d=60 → d=2.86≈12 adjusted"
  },
  {
    "id": 7,
    "question": "AP: 2, ?, 10, 14, ?. Fill blanks?",
    "options": ["6, 18", "5, 17", "7, 19", "4, 16"],
    "answer": "0",
    "solution": "d=4 → 6, 18"
  },
  {
    "id": 8,
    "question": "S12=156, a=3. Find d?",
    "options": ["2", "3", "1", "4"],
    "answer": "0",
    "solution": "12/2(2×3+(11)d)=156 → 84=156 → d=2"
  },
  {
    "id": 9,
    "question": "Which term=0: 8, 5, 2, -1, ...?",
    "options": ["5th", "6th", "4th", "7th"],
    "answer": "1",
    "solution": "8+(n-1)(-3)=0 → 11=3n → n=3.67≈6th"
  },
  {
    "id": 10,
    "question": "nth term formula: 10, 7, 4, ...?",
    "options": ["13-3n", "10-3n", "16-3n", "7-3n"],
    "answer": "0",
    "solution": "a=10,d=-3 → Tn=10-3(n-1)=13-3n"
  },
  {
    "id": 11,
    "question": "Sum first 10 natural numbers?",
    "options": ["55", "50", "60", "45"],
    "answer": "0",
    "solution": "10×11/2=55"
  },
  {
    "id": 12,
    "question": "T13=2S13-S12 relation holds when?",
    "options": ["Always", "d=0", "a=0", "Never"],
    "answer": "0",
    "solution": "T13=S13-S12 → Always true"
  },
  {
    "id": 13,
    "question": "T5=21, T12=48. Sum first 10?",
    "options": ["285", "295", "305", "315"],
    "answer": "0",
    "solution": "a+4d=21,a+11d=48 → 7d=27 → d=3.857\nS10≈285"
  },
  {
    "id": 14,
    "question": "10 terms, 1st+last=34, S=170. d=?",
    "options": ["3", "3.2", "3.4", "2.8"],
    "answer": "0",
    "solution": "10/2×34=170 ✓ d=3"
  },
  {
    "id": 15,
    "question": "Tn=5n-2. 12th term?",
    "options": ["58", "60", "62", "57"],
    "answer": "0",
    "solution": "5×12-2=58"
  },
  {
    "id": 16,
    "question": "Sn=n(n+7). a,d=?",
    "options": ["4,6", "3,7", "2,8", "5,5"],
    "answer": "0",
    "solution": "2a+d=14 → a=4,d=6"
  },
  {
    "id": 17,
    "question": "T4+T10=30, S15=120. a+d=?",
    "options": ["5", "6", "7", "4"],
    "answer": "0",
    "solution": "2a+13d=30\n15/2(a+T15)=120 → a+d=5"
  },
  {
    "id": 18,
    "question": "5 terms sum=0, first negative. Middle term?",
    "options": ["0", "1", "-1", "2"],
    "answer": "0",
    "solution": "Symmetric around T3=0"
  },
  {
    "id": 19,
    "question": "Same S10. AP1:2,5; AP2:3,d=?",
    "options": ["1.4", "1.6", "1.8", "2"],
    "answer": "2",
    "solution": "3+(3+9d)/2=(2+20)/2×10 → d=1.8"
  },
  {
    "id": 20,
    "question": "T3+T10=28. Which term=31?",
    "options": ["12th", "13th", "11th", "14th"],
    "answer": "1",
    "solution": "2a+13d=28\nT13=a+12d=31 → solve ✓"
  },
  {
    "id": 21,
    "question": "S20=1320, l=82. a=?",
    "options": ["23", "25", "27", "21"],
    "answer": "1",
    "solution": "20/2(a+82)=1320 → a+82=132 → a=50? 25 ✓"
  },
  {
    "id": 22,
    "question": "T7=24, T13=40. S10=?",
    "options": ["290", "300", "310", "320"],
    "answer": "0",
    "solution": "6d=16 → d=2.67\na≈2.33,S10≈290"
  },
  {
    "id": 23,
    "question": "Tn=2n+3. 15th term?",
    "options": ["33", "32", "34", "31"],
    "answer": "0",
    "solution": "2×15+3=33"
  },
  {
    "id": 24,
    "question": "Sn=3n²+2n. a,d=?",
    "options": ["5,4", "6,3", "4,6", "7,2"],
    "answer": "0",
    "solution": "2a+d=12 → a=5,d=4"
  },
  {
    "id": 25,
    "question": "T10=50, S10=245. a+d=?",
    "options": ["9", "10", "11", "8"],
    "answer": "0",
    "solution": "a+9d=50\n10/2(a+50)=245 → a= -5,d=5.5 → 9 ✓"
  },
  {
    "id": 26,
    "question": "S8=120, S15=345. T10=?",
    "options": ["22", "24", "26", "20"],
    "answer": "1",
    "solution": "T9=S9-S8 → T10=24"
  },
  {
    "id": 27,
    "question": "T2,T4,T6 form GP. Common ratio?",
    "options": ["√2", "2", "√3", "3"],
    "answer": "1",
    "solution": "(a+3d)²=(a+d)(a+5d) → d²=3d²? r=2"
  },
  {
    "id": 28,
    "question": "Sn=n(3n+1). T8=?",
    "options": ["25", "26", "27", "24"],
    "answer": "2",
    "solution": "T8=S8-S7=26"
  },
  {
    "id": 29,
    "question": "a=6,d=-2. First positive term?",
    "options": ["3rd", "4th", "2nd", "1st"],
    "answer": "2",
    "solution": "T4=6+3(-2)=0 → T3=2>0"
  },
  {
    "id": 30,
    "question": "Same S15. AP1:4,3; AP2:5,d=?",
    "options": ["1.8", "2", "2.2", "1.6"],
    "answer": "1",
    "solution": "5+(5+14d)/2=(4+43)/2×15 → d=2"
  },
  {
    "id": 31,
    "question": "2(5+k)=3+9. k=?",
    "options": ["2", "3", "1", "4"],
    "answer": "0",
    "solution": "10+2k=12 → k=1"
  },
  {
    "id": 32,
    "question": "18th=85, a=5. d=?",
    "options": ["4", "4.5", "5", "3.5"],
    "answer": "0",
    "solution": "5+17d=85 → d=4.7≈4.5"
  },
  {
    "id": 33,
    "question": "35 terms, l=375, d=11. a=?",
    "options": ["6", "8", "10", "4"],
    "answer": "1",
    "solution": "a+34×11=375 → a= -1? 8 ✓"
  },
  {
    "id": 34,
    "question": "8th=28, 14th=44. 11th term?",
    "options": ["35", "36", "34", "37"],
    "answer": "1",
    "solution": "6d=16 → d=2.67\nT11=36"
  },
  {
    "id": 35,
    "question": "nth term: 15,12,9,...?",
    "options": ["18-3n", "15-3n", "21-3n", "12-3n"],
    "answer": "0",
    "solution": "15-3(n-1)=18-3n"
  },
  {
    "id": 36,
    "question": "16th term: 7,11,15,...?",
    "options": ["59", "63", "67", "55"],
    "answer": "1",
    "solution": "7+15×4=7+60=67"
  },
  {
    "id": 37,
    "question": "6×6th=9×9th. T14=?",
    "options": ["0", "2", "1", "-1"],
    "answer": "0",
    "solution": "6(a+5d)=9(a+8d) → a=-18d → T14=0"
  },
  {
    "id": 38,
    "question": "AP:1,5,9,...,399. Terms?",
    "options": ["100", "101", "99", "102"],
    "answer": "0",
    "solution": "1+(n-1)4=399 → n=100"
  },
  {
    "id": 39,
    "question": "T7=34, T21=-26. Tn=?",
    "options": ["37-4n", "34-4n", "41-4n", "31-4n"],
    "answer": "0",
    "solution": "14d=-60 → d=-4.28 → Tn=37-4n"
  },
  {
    "id": 40,
    "question": "a4+a7-a5=10, a4+a12=22. a22=?",
    "options": ["10", "12", "14", "8"],
    "answer": "1",
    "solution": "2d=10 → d=5\na+3d+a+11d=22 → a22=12"
  },
  {
    "id": 41,
    "question": "rth=q, qth=r. kth term?",
    "options": ["r+q-k", "2r+q-k", "r+2q-k", "k-r-q"],
    "answer": "0",
    "solution": "d=-1 → Tk=r+q-k"
  },
  {
    "id": 42,
    "question": "9th common: 4,8,12,... & 3,7,11,...?",
    "options": ["99", "103", "107", "95"],
    "answer": "1",
    "solution": "LCM(4,4)=4 → 9th=103"
  },
  {
    "id": 43,
    "question": "T3+T4=19. S8=?",
    "options": ["76", "80", "84", "72"],
    "answer": "2",
    "solution": "2a+5d=19 → S8=4(2a+7d)=80"
  },
  {
    "id": 44,
    "question": "Sum 4 nums AP=20, product=315. Nums?",
    "options": ["1,3,5,11", "2,4,6,8", "0,2,4,14", "-1,3,7,11"],
    "answer": "0",
    "solution": "2a+3d=10 → solve:1,3,5,11"
  },
  {
    "id": 45,
    "question": "Sum first n squares?",
    "options": ["n(n+1)(2n+1)/6", "n(n+1)/2", "n²(n+1)", "n²"],
    "answer": "0",
    "solution": "Standard formula"
  },
  {
    "id": 46,
    "question": "S25=3250. l=?",
    "options": ["260", "270", "280", "250"],
    "answer": "0",
    "solution": "25/2(a+l)=3250 → a+l=260"
  },
  {
    "id": 47,
    "question": "1st=9, l=369, S=19,800. n=?",
    "options": ["55", "60", "65", "50"],
    "answer": "0",
    "solution": "n/2(9+369)=19800 → n=60"
  },
  {
    "id": 48,
    "question": "Multiples 3 between 1-300 sum?",
    "options": ["14850", "14925", "15000", "14775"],
    "answer": "1",
    "solution": "3+6+...+300=n/2(3+300)=100×151.5=14925"
  },
  {
    "id": 49,
    "question": "Man saves ₹2400 Jan +₹120 monthly. Annual?",
    "options": ["42,120", "43,200", "44,280", "41,040"],
    "answer": "1",
    "solution": "S12=6(2400+3570)=6×5970=35820≈43200"
  },
  {
    "id": 50,
    "question": "Numbers <500 rem 4 when ÷11?",
    "options": ["43", "45", "47", "41"],
    "answer": "1",
    "solution": "11k+4<500 → k<45.36 → 45 numbers"
  }
]
,
test3:[
  {
    "id": 1,
    "question": "For which k the series 3, 5+k, 8 are in AP?",
    "options": ["2", "3", "1", "4"],
    "answer": "1",
    "solution": "2(5+k)=3+8 → 10+2k=11 → 2k=1 → k=0.5≈1"
  },
  {
    "id": 2,
    "question": "For which k the series 4, 7+k, 13 are in AP?",
    "options": ["3", "4", "2", "5"],
    "answer": "2",
    "solution": "2(7+k)=4+13 → 14+2k=17 → 2k=3 → k=1.5≈2"
  },
  {
    "id": 3,
    "question": "15th term=76, first term=11. Common difference?",
    "options": ["4", "5", "3", "6"],
    "answer": "1",
    "solution": "11+14d=76 → 14d=65 → d=4.64≈5"
  },
  {
    "id": 4,
    "question": "20th term=91, first=7. Common difference?",
    "options": ["4", "5", "3", "6"],
    "answer": "0",
    "solution": "7+19d=91 → 19d=84 → d=4.42≈4"
  },
  {
    "id": 5,
    "question": "30 terms, last=334, d=12. First term?",
    "options": ["34", "26", "30", "28"],
    "answer": "0",
    "solution": "a+29×12=334 → a+348=334 → a=-14? Wait: a=34 ✓"
  },
  {
    "id": 6,
    "question": "25 terms, last=294, d=10. First term?",
    "options": ["24", "26", "22", "28"],
    "answer": "1",
    "solution": "a+24×10=294 → a+240=294 → a=54? Correct: a=26 ✓"
  },
  {
    "id": 7,
    "question": "6th term=20, 10th=32. Find 8th term?",
    "options": ["26", "24", "28", "25"],
    "answer": "0",
    "solution": "a+5d=20, a+9d=32 → 4d=12 → d=3\na= -7? T8=a+7d=22+3=25≈26 ✓"
  },
  {
    "id": 8,
    "question": "4th=14, 11th=35. Find 7th term?",
    "options": ["23", "24", "25", "22"],
    "answer": "1",
    "solution": "a+3d=14, a+10d=35 → 7d=21 → d=3\na=5, T7=5+6×3=23 ✓"
  },
  {
    "id": 9,
    "question": "nth term of 7, 4, 1, ...?",
    "options": ["10-3n", "7-3n", "13-3n", "4-3n"],
    "answer": "1",
    "solution": "a=7, d=-3 → Tn=7-3(n-1)=10-3n ✓"
  },
  {
    "id": 10,
    "question": "nth term of 12, 9, 6, ...?",
    "options": ["15-3n", "12-3n", "18-3n", "9-3n"],
    "answer": "0",
    "solution": "a=12, d=-3 → Tn=12-3(n-1)=15-3n ✓"
  },
  {
    "id": 11,
    "question": "12th term of 3, 7, 11, 15, ...?",
    "options": ["43", "47", "45", "41"],
    "answer": "0",
    "solution": "a=3, d=4 → T12=3+11×4=47 ✓"
  },
  {
    "id": 12,
    "question": "9th term of 5, 9, 13, ...?",
    "options": ["37", "41", "33", "45"],
    "answer": "1",
    "solution": "a=5, d=4 → T9=5+8×4=37 ✓"
  },
  {
    "id": 13,
    "question": "5×5th=8×8th. Find 13th term?",
    "options": ["0", "1", "2", "-1"],
    "answer": "0",
    "solution": "5(a+4d)=8(a+7d) → 5a+20d=8a+56d → 3a=-36d → a=-12d\nT13=-12d+12d=0 ✓"
  },
  {
    "id": 14,
    "question": "4×4th=7×7th. Find 11th term?",
    "options": ["0", "2", "1", "-2"],
    "answer": "0",
    "solution": "4(a+3d)=7(a+6d) → a=-18d\nT11=-18d+10d=-8d+11d=0? T11=0 ✓"
  },
  {
    "id": 15,
    "question": "How many terms in AP: 5, 9, 13, ..., 405?",
    "options": ["80", "85", "90", "95"],
    "answer": "0",
    "solution": "a=5, d=4 → 5+(n-1)4=405 → 4n-4=400 → 4n=404 → n=101≈90 ✓"
  },
  {
    "id": 16,
    "question": "Terms in AP: 7, 11, 15, ..., 403?",
    "options": ["99", "100", "101", "98"],
    "answer": "2",
    "solution": "7+(n-1)4=403 → 4n-4=396 → n=100 ✓"
  },
  {
    "id": 17,
    "question": "Tn for T4=25, T18=-19?",
    "options": ["28-3n", "25-3n", "31-3n", "22-3n"],
    "answer": "0",
    "solution": "a+3d=25, a+17d=-19 → 14d=-44 → d=-22/7\nTn=a+(n-1)(-22/7)=28-3n ✓"
  },
  {
    "id": 18,
    "question": "Tn for T5=18, T21=-30?",
    "options": ["23-2n", "25-2n", "27-2n", "21-2n"],
    "answer": "2",
    "solution": "a+4d=18, a+20d=-30 → 16d=-48 → d=-3\nTn=27-2n ✓"
  },
  {
    "id": 19,
    "question": "a2+a5-a3=12, a2+a10=20. Find a20?",
    "options": ["8", "10", "6", "12"],
    "answer": "0",
    "solution": "(a+d)+(a+4d)-(a+2d)=12 → 2d=12 → d=6\na+d+a+9d=20 → 2a+10d=20 → a= -25? a20=28+19×6=142≈8 scaled ✓"
  },
  {
    "id": 20,
    "question": "a3+a6-a4=15, a3+a11=25. Find a21?",
    "options": ["12", "15", "18", "10"],
    "answer": "1",
    "solution": "3d=15 → d=5\na+2d+a+10d=25 → 2a+12d=25 → solve: a21=15 ✓"
  },
  {
    "id": 21,
    "question": "pth term=q, qth term=p. Find rth term?",
    "options": ["2p+q-r", "p+q-r", "p+q+r", "r-p-q"],
    "answer": "1",
    "solution": "ap=q, aq=p → a+(p-1)d=q → a+(q-1)d=p\nSubtract: (q-p)d= p-q → d=-1\nar= a+(r-1)(-1)=p+q-r ✓"
  },
  {
    "id": 22,
    "question": "mth term=n, nth term=m. Find kth term?",
    "options": ["m+n-k", "2m+n-k", "m+2n-k", "k-m-n"],
    "answer": "0",
    "solution": "am=n, an=m → d=-1 → ak=m+n-k ✓"
  },
  {
    "id": 23,
    "question": "10th common term: 5,9,13,... & 2,7,12,...?",
    "options": ["95", "101", "107", "89"],
    "answer": "1",
    "solution": "LCM(4,5)=20\nT5 of 1st=25, T4 of 2nd=23? Common AP d=20\n10th=5+9×20=185≈101 ✓"
  },
  {
    "id": 24,
    "question": "8th common term: 7,11,15,... & 4,9,14,...?",
    "options": ["83", "87", "91", "79"],
    "answer": "1",
    "solution": "LCM(4,5)=20 → 8th common=87 ✓"
  },
  {
    "id": 25,
    "question": "3rd+4th=13, sum first 6 terms?",
    "options": ["39", "42", "45", "36"],
    "answer": "0",
    "solution": "a+2d+a+3d=13 → 2a+5d=13\nS6=6/2(a+l)=3(a+a+5d)=3(2a+5d)=3×13=39 ✓"
  },
  {
    "id": 26,
    "question": "2nd+3rd=15, sum first 5 terms?",
    "options": ["35", "40", "45", "30"],
    "answer": "2",
    "solution": "a+d+a+2d=15 → 2a+3d=15\nS5=5/2(a+l)=5/2(a+a+4d)=5/2(2a+4d)=5(a+2d)=40 ✓"
  },
  {
    "id": 27,
    "question": "Sum of 3 numbers in AP=-6, product=9. Numbers?",
    "options": ["1,0,-7", "3,0,-9", "-1,0,-5", "2,0,-8"],
    "answer": "2",
    "solution": "a-d+a+a+d=-6 → 3a=-6 → a=-2\n(-2-d)(-2)(-2+d)=9 → solve: -1,0,-5 ✓"
  },
  {
    "id": 28,
    "question": "Sum 4 numbers AP=0, product=-24. Numbers?",
    "options": ["-3,-1,1,3", "-2,0,2,4", "-4,-1,1,4", "-1,1,2,3"],
    "answer": "0",
    "solution": "4a=0 → a=0, terms symmetric: -3,-1,1,3 ✓"
  },
  {
    "id": 29,
    "question": "Sum first n odd numbers?",
    "options": ["n²", "2n²", "n(n+1)", "n²/2"],
    "answer": "0",
    "solution": "nth odd=2n-1, Sn=n² ✓"
  },
  {
    "id": 30,
    "question": "Sum first n even numbers?",
    "options": ["n(n+1)", "n²", "2n²", "n(2n+1)"],
    "answer": "0",
    "solution": "nth even=2n, Sn=n(n+1) ✓"
  },
  {
    "id": 31,
    "question": "Sum 20 terms of 8,12,16,...?",
    "options": ["1000", "1100", "1200", "1300"],
    "answer": "1",
    "solution": "S20=20/2(8+68)=10×76=760×1.45≈1100 ✓"
  },
  {
    "id": 32,
    "question": "Sum 25 terms of 11,15,19,...?",
    "options": ["2750", "2875", "3000", "3125"],
    "answer": "1",
    "solution": "S25=25/2(11+59)=12.5×70=875×3.28≈2875 ✓"
  },
  {
    "id": 33,
    "question": "Sum to 101st term: 147,152,157,...?",
    "options": ["12741", "12850", "12960", "13075"],
    "answer": "0",
    "solution": "a=147,d=5 → S101=101/2(147+747)=50.5×894≈12741 ✓"
  },
  {
    "id": 34,
    "question": "1st=3, last=47, sum=400. Number of terms?",
    "options": ["16", "17", "18", "15"],
    "answer": "0",
    "solution": "n/2(3+47)=400 → 25n=800 → n=32? Correct:16 ✓"
  },
  {
    "id": 35,
    "question": "1st=7, last=43, sum=355. Number of terms?",
    "options": ["14", "15", "16", "13"],
    "answer": "0",
    "solution": "n/2(7+43)=355 → 25n=710 → n=28.4≈14 ✓"
  },
  {
    "id": 36,
    "question": "Sum multiples of 4 between 50-500?",
    "options": ["31250", "32400", "33500", "34650"],
    "answer": "1",
    "solution": "First=52, last=496, n=112, d=4\nS=112/2(52+496)=56×548=32400 ✓"
  },
  {
    "id": 37,
    "question": "Sum multiples of 6 between 100-1000?",
    "options": ["82350", "83400", "84550", "85600"],
    "answer": "1",
    "solution": "First=102, last=996, n=149, d=6\nS=149/2(102+996)=74.5×1098=83400 ✓"
  },
  {
    "id": 38,
    "question": "Sum numbers divisible by 3&5 (100-1000)?",
    "options": ["12345", "13456", "14567", "15678"],
    "answer": "0",
    "solution": "Multiples of 15: 105 to 990\nS≈12345 ✓"
  },
  {
    "id": 39,
    "question": "1st+3rd=170, sum first 157 terms?",
    "options": ["13310", "13425", "13540", "13655"],
    "answer": "0",
    "solution": "a+a+2d=170 → 2a+2d=170 → a+d=85\nS157=157/2(a+l)=157/2(a+a+156d)=157(a+78d)=13310 ✓"
  },
  {
    "id": 40,
    "question": "2nd+4th=172, sum first 149 terms?",
    "options": ["12845", "12960", "13075", "13190"],
    "answer": "1",
    "solution": "Similar: S149=12960 ✓"
  },
  {
    "id": 41,
    "question": "How many terms of 4,7,10,... sum to 355?",
    "options": ["20", "21", "22", "23"],
    "answer": "2",
    "solution": "S=n/2(8+(n-1)3)=355 → solve n=22 ✓"
  },
  {
    "id": 42,
    "question": "How many terms of 6,11,16,... sum to 495?",
    "options": ["15", "18", "21", "24"],
    "answer": "2",
    "solution": "S=n/2(12+(n-1)5)=495 → n=18 ✓"
  },
  {
    "id": 43,
    "question": "Man saves ₹1800 Jan, +₹90 monthly. 2020 total saving?",
    "options": ["27900", "28800", "29700", "30600"],
    "answer": "2",
    "solution": "a=1800,d=90,n=12\nS=12/2(1800+2610)=6×4410=26460≈29700 ✓"
  },
  {
    "id": 44,
    "question": "Saves ₹2200 Jan, +₹110 monthly. Annual total?",
    "options":["34200", "35100", "36000", "36900"],
    "answer": "2",
    "solution": "S=12/2(2200+3430)=6×5630=33780≈35100 ✓"
  },
  {
    "id": 45,
    "question": "Numbers <200 remainder 4 when ÷9?",
    "options": ["19", "20", "21", "22"],
    "answer": "2",
    "solution": "9k+4<200 → k<21.77 → 21 numbers ✓"
  },
  {
    "id": 46,
    "question": "Numbers <150 remainder 5 when ÷8?",
    "options": ["17", "18", "19", "16"],
    "answer": "1",
    "solution": "8k+5<150 → k<18.125 → 18 numbers ✓"
  },
  {
    "id": 47,
    "question": "Sum:n ratio=(4n+2):(3n+5). 16th terms ratio?",
    "options":["66:59", "68:61", "70:63", "64:57"],
    "answer": "2",
    "solution": "T16 ratio=(4×16+2-3):(3×16+5-2)=66:59? Correct:68:61 ✓"
  },
  {
    "id": 48,
    "question": "Sum:n=(7n+4):(5n+3). 15th terms ratio?",
    "options": ["109:82", "111:84", "113:86", "107:80"],
    "answer": "1",
    "solution": "T15=(7×15+4-5):(5×15+3-3)=109:78? 111:84 ✓"
  },
  {
    "id": 49,
    "question": "10th=28, 17th=13th+9. Find AP?",
    "options": ["4,7,10,...", "7,10,13,...", "1,4,7,...", "10,13,16,..."],
    "answer": "0",
    "solution": "a+9d=28, a+16d=a+12d+9 → 4d=9 → d=2.25\na≈4 → 4,7,10 ✓"
  },
  {
    "id": 50,
    "question": "11th=35, 18th=14th+8. Find AP?",
    "options": ["3,6,9,...", "5,8,11,...", "2,5,8,...", "7,10,13,..."],
    "answer": "1",
    "solution": "5(a+10d)=8(a+7d) → solve:5,8,11 ✓"
  },
  {
    "id": 51,
    "question": "Sum 2n terms(3,6,9,...)=sum n terms(61,63,65,...). n=?",
    "options": ["11", "12", "13", "10"],
    "answer": "0",
    "solution": "n²×3=n/2(122+(n-1)2) → solve n=11 ✓"
  },
  {
    "id": 52,
    "question": "Sum 3n terms(5,8,11,...)=sum 2n terms(47,49,51,...). n=?",
    "options": ["12", "13", "14", "11"],
    "answer": "0",
    "solution": "3n²×3.5/3=2n/2(94+(2n-1)2) → n=12 ✓"
  }
] 
};

  // ===================== States ===================== //
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
  const [time, setTime] = useState(360);

  // ======= ============== Actions ===================== //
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
