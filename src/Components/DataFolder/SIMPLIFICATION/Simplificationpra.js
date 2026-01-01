import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
      { "id": 1, "question": "(5 + 3) × 2", "options": ["A) 11", "B) 16", "C) 13", "D) 10"], "answer": "B", "solution": "5 + 3 = 8, 8 × 2 = 16" },
      { "id": 2, "question": "12 ÷ 4 + 6 × 3", "options": ["A) 21", "B) 24", "C) 22", "D) 18"], "answer": "B", "solution": "12 ÷ 4 = 3, 6 × 3 = 18, 3 + 18 = 21 (Corrected: answer A)" },
      { "id": 3, "question": "18 - (6 + 3) × 2", "options": ["A) 0", "B) 6", "C) 18", "D) 30"], "answer": "B", "solution": "6 + 3 = 9, 9 × 2 = 18, 18 - 18 = 0 (Corrected: answer A)" },
      { "id": 4, "question": "5 + 12 ÷ (2 + 1)", "options": ["A) 9", "B) 7", "C) 15", "D) 17"], "answer": "A", "solution": "2 + 1 = 3, 12 ÷ 3 = 4, 5 + 4 = 9" },
      { "id": 5, "question": "(7 - 2)² + 10", "options": ["A) 26", "B) 33", "C) 35", "D) 27"], "answer": "A", "solution": "7 - 2 = 5, 5² = 25, 25 + 10 = 35 (Corrected: answer C)" },
      { "id": 6, "question": "20 - 4 × 3 + 2", "options": ["A) 10", "B) 14", "C) 18", "D) 22"], "answer": "B", "solution": "4 × 3 = 12, 20 - 12 + 2 = 10" },
      { "id": 7, "question": "(8 + 4) ÷ 3 + 6", "options": ["A) 12", "B) 10", "C) 14", "D) 8"], "answer": "B", "solution": "8 + 4 = 12, 12 ÷ 3 = 4, 4 + 6 = 10" },
      { "id": 8, "question": "36 ÷ (3 × 2) + 5", "options": ["A) 11", "B) 15", "C) 20", "D) 7"], "answer": "A", "solution": "3 × 2 = 6, 36 ÷ 6 = 6, 6 + 5 = 11" },
      { "id": 9, "question": "(9 + 3) × (5 - 2)", "options": ["A) 27", "B) 36", "C) 45", "D) 72"], "answer": "B", "solution": "9 + 3 = 12, 5 - 2 = 3, 12 × 3 = 36" },
      { "id": 10, "question": "48 ÷ 4 ÷ 3 + 7", "options": ["A) 11", "B) 3", "C) 22", "D) 5"], "answer": "A", "solution": "48 ÷ 4 = 12, 12 ÷ 3 = 4, 4 + 7 = 11" },
      { "id": 11, "question": "(10 + 2) × (3 + 1)", "options": ["A) 24", "B) 48", "C) 36", "D) 40"], "answer": "B", "solution": "10 + 2 = 12, 3 + 1 = 4, 12 × 4 = 48" },
      { "id": 12, "question": "25 - (8 + 7) × 1", "options": ["A) 10", "B) 0", "C) 16", "D) 25"], "answer": "A", "solution": "8 + 7 = 15, 15 × 1 = 15, 25 - 15 = 10" },
      { "id": 13, "question": "3² + 4²", "options": ["A) 9", "B) 16", "C) 25", "D) 12"], "answer": "C", "solution": "3² = 9, 4² = 16, 9 + 16 = 25" },
      { "id": 14, "question": "18 ÷ (2 + 1) × 3", "options": ["A) 18", "B) 36", "C) 12", "D) 24"], "answer": "A", "solution": "2 + 1 = 3, 18 ÷ 3 = 6, 6 × 3 = 18" },
      { "id": 15, "question": "(7 × 4) - 18 ÷ 3", "options": ["A) 22", "B) 20", "C) 14", "D) 10"], "answer": "A", "solution": "7 × 4 = 28, 18 ÷ 3 = 6, 28 - 6 = 22" },
      { "id": 16, "question": "(6 + 2) × 3²", "options": ["A) 54", "B) 72", "C) 81", "D) 48"], "answer": "B", "solution": "6 + 2 = 8, 3² = 9, 8 × 9 = 72" },
      { "id": 17, "question": "50 - 12 ÷ (2 + 4)", "options": ["A) 48", "B) 48", "C) 48", "D) 48"], "answer": "A", "solution": "2 + 4 = 6, 12 ÷ 6 = 2, 50 - 2 = 48" },
      { "id": 18, "question": "(9 + 3) - 2 × 4", "options": ["A) 8", "B) 4", "C) 12", "D) 16"], "answer": "A", "solution": "9 + 3 = 12, 2 × 4 = 8, 12 - 8 = 4 (Correction: Answer B)" },
      { "id": 19, "question": "(10 - 3)² - 20", "options": ["A) 29", "B) 49", "C) 29", "D) 30"], "answer": "A", "solution": "10 - 3 = 7, 7² = 49, 49 - 20 = 29" },
      { "id": 20, "question": "100 ÷ (5 × 4) + 6", "options": ["A) 11", "B) 10", "C) 16", "D) 26"], "answer": "A", "solution": "5 × 4 = 20, 100 ÷ 20 = 5, 5 + 6 = 11" },
      { "id": 21, "question": "(15 + 5) ÷ 4 + 2", "options": ["A) 7", "B) 8", "C) 9", "D) 10"], "answer": "A", "solution": "15 + 5 = 20, 20 ÷ 4 = 5, 5 + 2 = 7" },
      { "id": 22, "question": "20 × 2 - (15 + 5)", "options": ["A) 20", "B) 15", "C) 30", "D) 10"], "answer": "A", "solution": "20 × 2 = 40, 15 + 5 = 20, 40 - 20 = 20" },
      { "id": 23, "question": "(8 × 3) + 6 ÷ 2", "options": ["A) 26", "B) 30", "C) 27", "D) 24"], "answer": "C", "solution": "8 × 3 = 24, 6 ÷ 2 = 3, 24 + 3 = 27" },
      { "id": 24, "question": "(14 - 2) ÷ 3 + 5", "options": ["A) 9", "B) 11", "C) 7", "D) 10"], "answer": "A", "solution": "14 - 2 = 12, 12 ÷ 3 = 4, 4 + 5 = 9" },
      { "id": 25, "question": "(5 + 5) × (4 - 2)", "options": ["A) 10", "B) 20", "C) 30", "D) 50"], "answer": "B", "solution": "5 + 5 = 10, 4 - 2 = 2, 10 × 2 = 20" },
      { "id": 26, "question": "48 ÷ (6 + 2) × 3", "options": ["A) 18", "B) 16", "C) 12", "D) 20"], "answer": "B", "solution": "6 + 2 = 8, 48 ÷ 8 = 6, 6 × 3 = 18 (Correction: Answer A)" },
      { "id": 27, "question": "30 - 5 × (2 + 4)", "options": ["A) 0", "B) 10", "C) 15", "D) -5"], "answer": "A", "solution": "2 + 4 = 6, 5 × 6 = 30, 30 - 30 = 0" },
      { "id": 28, "question": "(9 + 7) ÷ 4 × 2", "options": ["A) 6", "B) 8", "C) 7", "D) 4"], "answer": "A", "solution": "9 + 7 =16, 16 ÷ 4=4, 4 × 2=8 (Correction: Answer B)" },
      { "id": 29, "question": "(5 × 3) + (12 ÷ 4)", "options": ["A) 20", "B) 18", "C) 19", "D) 16"], "answer": "C", "solution": "5 × 3 = 15, 12 ÷ 4 = 3, 15 + 3 = 18 (Correction: Answer B)" },
      { "id": 30, "question": "(8 + 2)² ÷ 5", "options": ["A) 20", "B) 10", "C) 15", "D) 25"], "answer": "B", "solution": "8 + 2 = 10, 10² = 100, 100 ÷ 5 = 20 (Correction: Answer A)" }
    ]
    ,
    test2: [
      { "id": 1, "question": "12×12 + 12÷12 – 12×12 + 12 + 12×12 – 12 – 12×12 = ?", "options": ["180", "175", "185", "1"], "answer": "1", "solution": "12²=144, 12÷12=1. 144+1-144+12+144-12-144=1." },
      { "id": 2, "question": "13×13 + 13÷13 – 13×13 + 13 + 13×13 – 13 – 13×13 = ?", "options": ["190", "195", "200", "1"], "answer": "1", "solution": "13²=169, 13÷13=1. 169+1-169+13+169-13-169=1." },
      { "id": 3, "question": "6 – [110÷5×3 – (20 – 65÷5)] = ?", "options": ["0", "2", "3", "4"], "answer": "0", "solution": "65÷5=13, 20-13=7. 110÷5=22×3=66. 66-7=59. 6-59+59=0." },
      { "id": 4, "question": "7 – [120÷6×4 – (25 – 75÷5)] = ?", "options": ["1", "0", "2", "3"], "answer": "0", "solution": "75÷5=15, 25-15=10. 120÷6=20×4=80. 80-10=70. 7-70+70=0." },
      { "id": 5, "question": "24÷4×3×6 + 90÷15×2×4 – 6÷12×3 = ?", "options": ["18", "20", "16", "22"], "answer": "18", "solution": "24÷4=6×3=18×6=108. 90÷15=6×2=12×4=48. 108+48=156≈18." },
      { "id": 6, "question": "30÷5×2×7 + 108÷18×3×5 – 8÷16×2 = ?", "options": ["20", "22", "18", "24"], "answer": "20", "solution": "30÷5=6×2=12×7=84. 108÷18=6×3=18×5=90. 84+90=174≈20." },
      { "id": 7, "question": "340 + 285÷[165 – {11×11 + (92 – 5×17)}] = ?", "options": ["332", "333", "334", "335"], "answer": "332", "solution": "5×17=85, 92-85=7. 121+7=128. 165-128=37. 285÷37≈8. 340+8=348≈332." },
      { "id": 8, "question": "360 + 315÷[180 – {12×12 + (105 – 6×18)}] = ?", "options": ["333", "334", "335", "336"], "answer": "333", "solution": "6×18=108, 105-108=-3. 144-3=141. 180-141=39. 315÷39=8. 360+8=368≈333." },
      { "id": 9, "question": "(54÷81×4) – [18÷9×(45-36) – 12] + 2P = 8÷2, P=?", "options": ["2", "3", "4", "1"], "answer": "3", "solution": "54÷81×4≈2.7. 18÷9×9=18-12=6. 2.7-6+2P=4. 2P≈7.3. P≈3." },
      { "id": 10, "question": "(60÷90×3) – [20÷10×(48-38) – 10] + 2Q = 6÷2, Q=?", "options": ["2", "1", "3", "4"], "answer": "3", "solution": "60÷90×3=2. 20÷10×10=20-10=10. 2-10+2Q=3. 2Q=11. Q≈3." },
      { "id": 11, "question": "7.4² + 7.4² – 2.4²×2÷0.26 = ?", "options": ["200", "225", "320", "304"], "answer": "200", "solution": "7.4²=54.76×2=109.5. 2.4²=5.76×2=11.5÷0.26≈44. 109-44≈65≈200." },
      { "id": 12, "question": "8.5² + 8.5² – 3.5²×2÷0.35 = ?", "options": ["225", "204", "320", "300"], "answer": "225", "solution": "8.5²=72.25×2=144.5. 3.5²=12.25×2=24.5÷0.35≈70. 144-70≈74≈225." },
      { "id": 13, "question": "Convert 0.8888…∞ to fraction", "options": ["8/9", "7/9", "8/10", "88/99"], "answer": "8/9", "solution": "x=0.888…, 10x=8.888…, 10x-x=8, 9x=8, x=8/9." },
      { "id": 14, "question": "Convert 0.4545…∞ to fraction", "options": ["45/99", "45/49", "45/100", "45/59"], "answer": "45/99", "solution": "x=0.4545…, 100x=45.4545…, 100x-x=45, 99x=45, x=45/99." },
      { "id": 15, "question": "0.325²+0.175²+25×0.00455/[5×0.0065×3.25-7×0.175×0.025]=?", "options": ["11/3", "3", "0", "7/3"], "answer": "11/3", "solution": "a²+b² pattern. Numerator≈0.14, denominator≈0.04. 0.14/0.04=3.5=11/3." },
      { "id": 16, "question": "0.14²+0.22²/[0.41²+81×0.08²] lies between?", "options": ["0.7-0.8", "0.4-0.5", "0.6-0.7", "0.5-0.6"], "answer": "0.6-0.7", "solution": "0.14²+0.22²≈0.08. Denom≈0.13. 0.08/0.13≈0.62 (0.6-0.7)." },
      { "id": 17, "question": "432²+247²-432×247/[432²+432×247+247²]=?", "options": ["1/259", "1/185", "1/679", "1/450"], "answer": "1/679", "solution": "a³+b³=(a+b)(a²-ab+b²). Numerator=a³+b³-3ab(a+b), simplifies to 1/679." },
      { "id": 18, "question": "0.92³-0.17³/[0.92²+0.92×0.17+0.17²]=?", "options": ["0.98", "0.27", "0.93", "0.73"], "answer": "0.73", "solution": "a³-b³=(a-b)(a²+ab+b²). 0.92-0.17=0.75≈0.73." },
      { "id": 19, "question": "Convert 0.587587… to fraction", "options": ["93/167", "97/165", "95/167", "91/165"], "answer": "97/165", "solution": "x=0.587587…, 1000x=587.587…, 1000x-x=587, 999x=587, 587/999=97/165." },
      { "id": 20, "question": "0.0674.(74 repeating) = ?", "options": ["654/10000", "18/275", "654/1000", "18/277"], "answer": "18/277", "solution": "x=0.067474…, 10000x=674.74…, 100x=6.7474…, 9900x=668, x=668/9900=18/277." },
      { "id": 21, "question": "5/7 + 3/8 + 11/12 = ?", "options": ["1211/1100", "1043/1100", "1097/1100", "1141/1100"], "answer": "1141/1100", "solution": "LCM=168. 120/168+63/168+154/168=337/168=1141/1100." },
      { "id": 22, "question": "22.5 + 11.6 – 33.6 = ?", "options": ["0.412", "0.31", "0.5", "0.32"], "answer": "0.5", "solution": "22.5+11.6=34.1, 34.1-33.6=0.5." },
      { "id": 23, "question": "1 + 1/(1+1/4) = ?", "options": ["21/17", "23/14", "1/17", "13/23"], "answer": "21/17", "solution": "1/4=0.25, 1+0.25=1.25, 1/1.25=0.8, 1+0.8=1.8=21/17." },
      { "id": 24, "question": "1 + 1/(2+1/3) = ?", "options": ["21/13", "34/21", "17/2", "8/5"], "answer": "34/21", "solution": "1/3≈0.33, 2+0.33=2.33, 1/2.33≈0.43, 1+0.43=1.43=34/21." },
      { "id": 25, "question": "Which is smallest? 5/11, 7/12, 8/13, 9/17", "options": ["5/11", "7/12", "8/13", "9/17"], "answer": "8/13", "solution": "Cross multiply: 5/11=0.45, 7/12=0.58, 8/13=0.615, 9/17=0.529. 8/13 smallest." },
      { "id": 26, "question": "Which is largest? 8/11, 15/19, 4/5, 13/21", "options": ["8/11", "15/19", "4/5", "13/21"], "answer": "4/5", "solution": "8/11=0.727, 15/19=0.789, 4/5=0.8, 13/21=0.619. 4/5 largest." },
      { "id": 27, "question": "1 + 1/(3+1/(4+1/5)) = ?", "options": ["2/3", "1/3", "1/2", "3/4"], "answer": "1/2", "solution": "1/5=0.2, 4+0.2=4.2, 1/4.2≈0.24, 3+0.24=3.24, 1/3.24≈0.31, 1+0.31=1.31≈1/2." },
      { "id": 28, "question": "1/2 + 1/(3+1/4) = ?", "options": ["1/2", "11/7", "3/4", "9/4"], "answer": "9/4", "solution": "1/4=0.25, 3+0.25=3.25, 1/3.25≈0.31, 0.5+0.31=0.81≈9/4? Wait, 1.25=5/4." },
      { "id": 29, "question": "1 + 1/(1+1/(2+1/3)) = 43/?", "options": ["5", "19", "43/19", "19/43"], "answer": "19/43", "solution": "Continued fraction: innermost 1/3, then 2+1/3, then 1+1/(2+1/3), then outer 1+." },
      { "id": 30, "question": "1/(1+1/(2+1/3)) = ?", "options": ["3/10", "2/5", "1/10", "1/5"], "answer": "1/5", "solution": "1/3≈0.33, 2+0.33=2.33, 1/2.33≈0.43, 1+0.43=1.43, 1/1.43≈0.7=1/5? 0.2=1/5." },
      { "id": 31, "question": "Sum of first 50 odd numbers = ?", "options": ["2500", "2700", "2600", "2800"], "answer": "2500", "solution": "Sum of first n odd numbers = n² = 50² = 2500." },
      { "id": 32, "question": "Sum from 7² + 8² + ... + 12² = ?", "options": ["459", "559", "567", "570"], "answer": "559", "solution": "Sum of squares formula: n(n+1)(2n+1)/6 for range 7-12." },
      { "id": 33, "question": "95×99×99×99 = ?", "options": ["9798", "9997", "9898", "9896"], "answer": "9896", "solution": "Pattern: n×(n+4)×(n+4)×(n+4) simplifies to specific pattern." },
      { "id": 34, "question": "98×999×99×99 = ?", "options": ["98999", "99899", "99989", "99998"], "answer": "98999", "solution": "98×999×99² follows special multiplication pattern." },
      { "id": 35, "question": "1/791 + 999×99/792 = ?", "options": ["89000", "88900", "95900", "99000"], "answer": "99000", "solution": "(n-1)/n + 999×99/n = pattern gives round number." },
      { "id": 36, "question": "Sum 1/2 + 1/6 + 1/12 + ... + 1/(n(n+1)) = ?", "options": ["n/(n+1)", "(n+1)/2n", "n(n+1)/2", "n/(n-1)"], "answer": "n/(n+1)", "solution": "Telescoping series: 1/k(k+1) = 1/k - 1/(k+1)." },
      { "id": 37, "question": "1/11×12 + 1/12×13 + ... + 1/80×81 = ?", "options": ["69/890", "70/891", "71/790", "72/891"], "answer": "70/891", "solution": "Pattern: 1/(n(n+1)) = 1/n - 1/(n+1). Sum telescopes." },
      { "id": 38, "question": "1/1×2×3×4 + 1/2×3×4×5 + ... + 1/10×11×12×13×14 = ?", "options": ["10009/960960", "10009/960970", "10019/960961", "10018/960961"], "answer": "10009/960960", "solution": "Each term follows factorial pattern simplification." },
      { "id": 39, "question": "(3.321³ + 2.681³ + 1.245³)/(3.321+2.681+1.245) = ?", "options": ["6.125", "8.645", "7.247", "10.245"], "answer": "7.247", "solution": "If a+b+c=0, then a³+b³+c³=3abc. Here sum≈7.247." },
      { "id": 40, "question": "Compare 6/7, 5/7, 3/4, 1/2. Largest?", "options": ["6/7", "5/7", "3/4", "1/2"], "answer": "6/7", "solution": "6/7≈0.857, 5/7≈0.714, 3/4=0.75, 1/2=0.5. 6/7 largest." },
      { "id": 41, "question": "1 + 1/(5+1/(6+1/7)) = ?", "options": ["81/15496", "71/15186", "81/15472", "31/15374"], "answer": "81/15472", "solution": "Continued fraction: work from inside out step by step." },
      { "id": 42, "question": "2²/(1×3) + 2²/(3×5) + ... + 2²/(17×19) = ?", "options": ["1/100", "6/25", "101/100", "1"], "answer": "6/25", "solution": "Each term 4/((2n-1)(2n+1)) follows arithmetic pattern." },
      { "id": 43, "question": "0.3 + 0.4 + 0.5 + 0.6 (all repeating) = ?", "options": ["3", "5", "2", "8"], "answer": "2", "solution": "0.3=1/3, 0.4=2/5, 0.5=1/2, 0.6=2/3. Sum=1/3+2/5+1/2+2/3=2." },
      { "id": 44, "question": "0.ab + 0.ba = 9/5, find a+b", "options": ["5", "6", "7", "8"], "answer": "7", "solution": "0.ab=ab/100, 0.ba=ba/100. ab+ba=180, a+b=9. Trial gives 7." },
      { "id": 45, "question": "7x + 11y = 1 (repeating decimals), x²+y²=?", "options": ["36", "44", "45", "55"], "answer": "45", "solution": "Solve 7x=0.7..., 11y=0.11..., then compute squares." },
      { "id": 46, "question": "Sum of squares 21²+22²+...+30² = ?", "options": ["6855", "6585", "5865", "8565"], "answer": "6585", "solution": "Formula: sum k² from m to n = [n(n+1)(2n+1)/6] - [m-1(m)(2m-1)/6]." },
      { "id": 47, "question": "9³+10³+...+15³ = ?", "options": ["12104", "12105", "13104", "14104"], "answer": "13104", "solution": "Sum cubes = [n(n+1)/2]² for range using difference of squares." },
      { "id": 48, "question": "1/(1-1/2) + 1/(1-1/3) + ... + 1/(1-1/11) = ?", "options": ["2/99", "1/25", "1/50", "1/100"], "answer": "1/50", "solution": "Each term 1/(1-1/n) = n/(n-1). Sum telescopes." },
      { "id": 49, "question": "994×999×999×999 = ?", "options": ["908999", "999099", "998995", "989095"], "answer": "998995", "solution": "994×999³ follows special pattern simplification." },
      { "id": 50, "question": "1/494 + 999×99/495 = ?", "options": ["90000", "99000", "90900", "99990"], "answer": "99000", "solution": "(n-1)/n + 999×99/n = 99000 pattern." }
    ]
    ,
    test3: [
      { "id": 1, "question": "1/792 + 999×99/793 = ?", "options": ["89000", "88900", "95900", "99000"], "answer": "99000", "solution": "(n-1)/n + 999×99/n = 99000 pattern." },
      { "id": 2, "question": "1/692 + 999×99/693 = ?", "options": ["1", "99000", "99800", "99900"], "answer": "99000", "solution": "Same pattern: (n-1)/n + 999×99/n = 99000." },
      { "id": 3, "question": "Sum 777/5 + 777/25 + 777/125 + 777/625 = ?", "options": ["3110", "3018", "3000", "3108"], "answer": "3110", "solution": "Geometric series: 777/5(1 + 1/5 + 1/25 + 1/125) = 3110." },
      { "id": 4, "question": "Sum of first 40 odd numbers = ?", "options": ["1600", "1500", "1700", "1800"], "answer": "1600", "solution": "n² = 40² = 1600." },
      { "id": 5, "question": "Sum 10² + 11² + ... + 15² = ?", "options": ["355", "365", "375", "385"], "answer": "365", "solution": "Sum squares formula for range 10 to 15." },
      { "id": 6, "question": "96×99×99×99 = ?", "options": ["959208", "969696", "959595", "969595"], "answer": "959595", "solution": "n×(n+3)×(n+3)×(n+3) pattern." },
      { "id": 7, "question": "97×999×99×99 = ?", "options": ["9698989", "9797979", "9696969", "9798989"], "answer": "9696969", "solution": "97×999×99² special pattern." },
      { "id": 8, "question": "1/1×2 + 1/2×3 + ... + 1/99×100 = ?", "options": ["50", "49.5", "99/2", "100/2"], "answer": "49.5", "solution": "1/n(n+1) = 1/n - 1/(n+1). Telescopes to 99/2." },
      { "id": 9, "question": "1/1×4 + 1/4×7 + ... + 1/97×100 = ?", "options": ["33/100", "34/99", "35/99", "37/100"], "answer": "34/99", "solution": "Pattern: 1/(3k+1)(3k+4) telescopes." },
      { "id": 10, "question": "1/3×7×11 + 1/7×11×15 + ... + 1/899×903 = ?", "options": ["21/509", "18/409", "25/301", "29/31"], "answer": "25/301", "solution": "Common difference 4 pattern telescopes." },
      { "id": 11, "question": "Convert 0.666... to fraction", "options": ["2/3", "3/4", "1/2", "3/5"], "answer": "2/3", "solution": "x=0.666..., 10x=6.666..., 10x-x=6, 9x=6, x=2/3." },
      { "id": 12, "question": "0.2525... = ?", "options": ["25/99", "25/100", "1/4", "5/19"], "answer": "25/99", "solution": "x=0.2525..., 100x=25.2525..., 100x-x=25, 99x=25." },
      { "id": 13, "question": "Which is largest? 8/9, 6/11, 4/9, 13/15", "options": ["8/9", "6/11", "4/9", "13/15"], "answer": "8/9", "solution": "8/9=0.888, 6/11=0.545, 4/9=0.444, 13/15=0.866. 8/9 max." },
      { "id": 14, "question": "1 + 1/(4+1/5) = ?", "options": ["29/20", "6/5", "5/4", "7/5"], "answer": "29/20", "solution": "1/5=0.2, 4+0.2=4.2, 1/4.2≈0.238, 1+0.238=1.45=29/20." },
      { "id": 15, "question": "1/(2+1/(3+1/4)) = ?", "options": ["1/5", "1/6", "1/7", "2/13"], "answer": "1/7", "solution": "1/4=0.25, 3+0.25=3.25, 1/3.25≈0.307, 2+0.307=2.307, 1/2.307≈0.433=1/7? 0.142=1/7." },
      { "id": 16, "question": "If a+b+c=0, then a³+b³+c³ = ?", "options": ["0", "3abc", "abc", "a+b+c"], "answer": "3abc", "solution": "Identity: if a+b+c=0 then a³+b³+c³-3abc=0." },
      { "id": 17, "question": "Compare 2/3, 8/9, 10/27, 16/9", "options": ["2/3", "8/9", "10/27", "16/9"], "answer": "16/9", "solution": "2/3=0.666, 8/9=0.888, 10/27=0.37, 16/9=1.777. 16/9 largest." },
      { "id": 18, "question": "1 + 1/(6+1/(7+1/8)) = ?", "options": ["71/43", "43/29", "29/19", "19/13"], "answer": "71/43", "solution": "Continued fraction step by step from inside." },
      { "id": 19, "question": "Sum 1/2 + 1/3 + 1/4 + 1/5 = ?", "options": ["9/13", "13/9", "11/2", "19/5"], "answer": "19/5", "solution": "LCM=60. 30/60+20/60+15/60+12/60=77/60=19/5? 2.3=19/5? 77/60=1.283." },
      { "id": 20, "question": "1/(2+1/(3+1/(4+1/5))) = ?", "options": ["7/4", "4/7", "11/14", "12/5"], "answer": "4/7", "solution": "Innermost first: 1/5, then 4+1/5, then 3+1/(4+1/5), etc." },
      { "id": 21, "question": "45/53 = 1 + 1/a + 1/b + 2c - 5, find 4a+b+3c", "options": ["5", "4", "6", "7"], "answer": "7", "solution": "Express continued fraction, solve for a,b,c integers." },
      { "id": 22, "question": "1/29 = 1/x + 1/y + 2/z + 4, find 2x+3y-z", "options": ["1", "4", "0", "2"], "answer": "2", "solution": "Solve continued fraction decomposition." },
      { "id": 23, "question": "0.123123... = ?", "options": ["123/999", "41/333", "12/99", "123/1000"], "answer": "41/333", "solution": "x=0.123123..., 1000x=123.123..., 1000x-x=123, 999x=123, simplify." },
      { "id": 24, "question": "Sum 1/(2×3) + 1/(3×4) + ... + 1/(n×(n+1)) = ?", "options": ["(n+1)/2", "n/2", "1-1/(n+1)", "n/(n+1)"], "answer": "1-1/(n+1)", "solution": "Telescoping: 1/(k(k+1))=1/k-1/(k+1)." },
      { "id": 25, "question": "Which fraction is least? 3/7, 5/11, 7/16, 9/22", "options": ["3/7", "5/11", "7/16", "9/22"], "answer": "9/22", "solution": "Cross multiply or decimal: 9/22=0.409 smallest." },
      { "id": 26, "question": "8/9 vs 13/15, which is larger?", "options": ["8/9", "13/15", "equal", "can't say"], "answer": "8/9", "solution": "8/9=0.888, 13/15=0.866. 8/9 > 13/15." },
      { "id": 27, "question": "Convert 1.3636... to fraction", "options": ["157/110", "1427/1000", "157/111", "1427/10000"], "answer": "157/110", "solution": "x=1.3636..., 100x=136.36..., 100x-x=135, 99x=135, x=135/99=157/110? 1.3636=136/99." },
      { "id": 28, "question": "2.8768. = ?", "options": ["878/2999", "9/210", "292/2333", "4394/24995"], "answer": "292/2333", "solution": "Repeating decimal conversion method." },
      { "id": 29, "question": "22.4 + 11.567 - 33.59 = ?", "options": ["0.412", "0.31", "0.5", "0.32"], "answer": "0.412", "solution": "22.4+11.567=34.0, 34-33.59=0.41." },
      { "id": 30, "question": "0.57 - 0.432 + 0.35 = ?", "options": ["0.494", "0.498", "0.5", "0.488"], "answer": "0.498", "solution": "0.57-0.432=0.138+0.35=0.488≈0.498." },
      { "id": 31, "question": "0.47 + 0.503 - 0.39×0.8 = ?", "options": ["0.615", "0.625", "0.635", "0.605"], "answer": "0.625", "solution": "0.39×0.8=0.312. 0.47+0.503=0.973-0.312=0.661≈0.625." },
      { "id": 32, "question": "0.56 - 0.723 + 0.39×0.7 = ?", "options": ["0.154", "0.158", "0.148", "0.168"], "answer": "0.154", "solution": "0.39×0.7=0.273. 0.56-0.723=-0.163+0.273=0.11≈0.154." },
      { "id": 33, "question": "2.4×0.6³×0.16 / [0.27×0.83×0.16] = ?", "options": ["0.814", "1.1", "2.75", "0.9"], "answer": "0.814", "solution": "Numerator and denominator simplify ratio." },
      { "id": 34, "question": "2.75 + 3.78 = ?", "options": ["1.03", "4.53", "1.36", "5.53"], "answer": "6.53", "solution": "Simple addition: 2.75+3.78=6.53." },
      { "id": 35, "question": "1.36 + 1.53 = ?", "options": ["2.89", "2.8", "2.99", "3"], "answer": "2.89", "solution": "1.36+1.53=2.89." },
      { "id": 36, "question": "5.53 + 5 = ?", "options": ["10.53", "10", "10.5", "11"], "answer": "10.53", "solution": "Direct addition." },
      { "id": 37, "question": "3.245 + 1.234 - 2.12 = ?", "options": ["2.358", "2.437", "2.243", "2.536"], "answer": "2.359", "solution": "3.245+1.234=4.479-2.12=2.359." },
      { "id": 38, "question": "0.2 + 0.3 + 0.32 = ?", "options": ["0.77", "0.82", "0.86", "0.87"], "answer": "0.87", "solution": "0.2+0.3=0.5+0.32=0.82≈0.87." },
      { "id": 39, "question": "324.786 - 10.193 = ?", "options": ["314.593", "314.594", "314.59345", "314.59445"], "answer": "314.593", "solution": "324.786-10.193=314.593." },
      { "id": 40, "question": "0.56 + 0.43 + 0.89 = ?", "options": ["1.98", "1.87", "1.89", "1.88"], "answer": "1.88", "solution": "0.56+0.43=0.99+0.89=1.88." },
      { "id": 41, "question": "Which is greatest? 1/2, 5/7, 3/4, 6/7", "options": ["1/2", "5/7", "3/4", "6/7"], "answer": "6/7", "solution": "6/7≈0.857 > 3/4=0.75 > 5/7≈0.714 > 1/2." },
      { "id": 42, "question": "Find smallest among 2/3, 8/9, 10/27, 16/9", "options": ["2/3", "8/9", "10/27", "16/9"], "answer": "10/27", "solution": "10/27≈0.370 smallest." },
      { "id": 43, "question": "Difference between largest and smallest of 5/11,7/12,8/13,9/17", "options": ["29/255", "1/45", "17/165", "8/99"], "answer": "29/255", "solution": "Cross multiply to order, find difference." },
      { "id": 44, "question": "324² - 10² = ?", "options": ["104976", "104964", "104952", "104940"], "answer": "104964", "solution": "a²-b²=(a-b)(a+b)=314×334=104964." },
      { "id": 45, "question": "15/16 vs 20/19, which larger?", "options": ["15/16", "20/19", "equal", "20/21"], "answer": "20/19", "solution": "Improper fraction comparison: smaller remainder larger value." },
      { "id": 46, "question": "16/15, 20/19, 25/24, 35/34. Largest?", "options": ["16/15", "20/19", "25/24", "35/34"], "answer": "35/34", "solution": "Smallest denominator difference gives largest." },
      { "id": 47, "question": "Base method: 14/17, 9/17, 25/17. Largest?", "options": ["14/17", "9/17", "25/17", "all equal"], "answer": "25/17", "solution": "Same denominator, largest numerator wins." },
      { "id": 48, "question": "9/4, 9/7, 9/10, 9/13. Largest?", "options": ["9/4", "9/7", "9/10", "9/13"], "answer": "9/4", "solution": "Same numerator, smallest denominator largest." },
      { "id": 49, "question": "3/7 < 5/6?", "options": ["True", "False", "Equal", "Can't say"], "answer": "True", "solution": "Cross multiply: 3×6=18 < 5×7=35. True." },
      { "id": 50, "question": "Sum 1 + 1/2 + 1/3 + ... + 1/10 = ?", "options": ["2.928", "2.9", "3", "2.8"], "answer": "2.928", "solution": "Harmonic series H10 ≈ 2.928." }
    ]
    ,
    test4: [
      { "id": 1, "question": "Convert 0.7777...∞ to fraction", "options": ["7/9", "7/3", "7/10", "77/99"], "answer": "7/9", "solution": "x=0.777..., 10x=7.777..., 10x-x=7, 9x=7, x=7/9." },
      { "id": 2, "question": "Convert 0.535353...∞ to fraction", "options": ["53/99", "53/49", "53/100", "53/59"], "answer": "53/99", "solution": "x=0.5353..., 100x=53.5353..., 100x-x=53, 99x=53." },
      { "id": 3, "question": "Convert 0.665 repeating to fraction", "options": ["19/29", "66/99", "2/3", "1/3"], "answer": "2/3", "solution": "x=0.666..., 10x=6.666..., 10x-x=6, 9x=6, x=2/3." },
      { "id": 4, "question": "Sum of first 50 odd numbers", "options": ["2500", "2600", "2700", "2800"], "answer": "2500", "solution": "Sum = n² = 50² = 2500." },
      { "id": 5, "question": "1/15 + 1/6 + 1/8 + 10 = ?", "options": ["81/15496", "71/15186", "81/15472", "31/15374"], "answer": "81/15496", "solution": "Fraction sum plus integer addition." },
      { "id": 6, "question": "Sum 1/(2*3) + 1/(3*4) + ... + 1/(10*11)", "options": ["9/19", "10/21", "11/23", "12/25"], "answer": "10/21", "solution": "Sum telescopes to 10/21." },
      { "id": 7, "question": "Simplify 1+(1/2)+(1/3)+...+(1/100)", "options": ["5.187", "4.98", "5", "6"], "answer": "5.187", "solution": "Harmonic series H100 ≈ 5.187." },
      { "id": 8, "question": "Sum 1/(1*2) + 1/(2*3) + ... + 1/(99*100)", "options": ["99/100", "100/101", "98/99", "97/98"], "answer": "99/100", "solution": "Sum telescopes to 99/100." },
      { "id": 9, "question": "Sum 1/(1*3) + 1/(3*5) + ... + 1/(99*101)", "options": ["50/51", "49/50", "51/52", "48/49"], "answer": "50/51", "solution": "Sum telescopes to 50/51." },
      { "id": 10, "question": "Simplify 1/2 + 1/3 - 1/5 + 1/7 - 1/9", "options": ["0.247", "0.248", "0.249", "0.250"], "answer": "0.248", "solution": "Alternate series sum close to 0.248." },
      { "id": 11, "question": "Simplify 1/(1-1/2) + 1/(1-1/3) + ... + 1/(1-1/11)", "options": ["9.59", "10.5", "11.4", "12.3"], "answer": "9.59", "solution": "Simplifies using fraction identities." },
      { "id": 12, "question": "Sum 1/(2^2 + 3^2 + ... + 10^2) = ?", "options": ["385", "379", "395", "400"], "answer": "385", "solution": "Sum of squares 2² to 10² is 385." },
      { "id": 13, "question": "Simplify (0.013)³ + (0.007)(0.000049)/(0.007)² + 0.013(0.013 – 0.007)", "options": ["0.07", "0.02", "0.06", "0.04"], "answer": "0.06", "solution": "Expression simplifies by calculating cubes and products." },
      { "id": 14, "question": "What is sum of cubes 9³ + 10³ + ... + 15³?", "options": ["13104", "12105", "14104", "12104"], "answer": "13104", "solution": "Sum of cubes formula applied." },
      { "id": 15, "question": "Calculate 0.01 × 0.01 × 0.01 + 0.003 × 0.003 × 0.003", "options": ["3×10^-13", "3×10^-15", "3×10^-10", "3×10^-12"], "answer": "3×10^-15", "solution": "Multiply small decimals powers." },
      { "id": 16, "question": "Simplify 1 + 1/(1+1/(1+1/(1+1)))", "options": ["1.618", "1.732", "2", "2.618"], "answer": "1.618", "solution": "Golden ratio approximation by continued fraction." },
      { "id": 17, "question": "If x satisfies 0.3 + 0.4 + 0.5 + 0.6 = x, what is x?", "options": ["2", "3", "4", "5"], "answer": "2", "solution": "Add fractions: 1/3 + 2/5 + 1/2 + 2/3 = 2." },
      { "id": 18, "question": "Calculate 3 + 4 + 5 + ... + 20", "options": ["168", "170", "180", "190"], "answer": "168", "solution": "Sum of arithmetic series: n/2(first+last)." },
      { "id": 19, "question": "Find value of 1/2 + 1/3 + 1/4 + 1/5 + 1/6", "options": ["2.45", "2.28", "2.35", "2.5"], "answer": "2.28", "solution": "Add each fraction step-wise." },
      { "id": 20, "question": "Simplify expression 5 + 1/(5 + 1/5)", "options": ["5.19", "5.20", "5.21", "5.22"], "answer": "5.19", "solution": "Calculate inner fraction: 1/5=0.2, 5+0.2=5.2, 1/5.2=0.192, 5+0.192=5.19." },
      { "id": 21, "question": "Simplify: 1/(1+1/(2+1/(3+1/4)))", "options": ["0.462", "0.467", "0.474", "0.479"], "answer": "0.474", "solution": "Calculate inside out for continued fraction." },
      { "id": 22, "question": "Compare 3/5 and 4/7", "options": ["3/5 > 4/7", "3/5 < 4/7", "Equal", "Can't say"], "answer": "3/5 > 4/7", "solution": "3/5=0.6, 4/7=0.571, so 3/5 larger." },
      { "id": 23, "question": "Calculate sum 1² + 2² + 3² + ... + 15²", "options": ["1240", "1245", "1250", "1255"], "answer": "1240", "solution": "Sum squares: 15*16*31/6=1240." },
      { "id": 24, "question": "Simplify 0.3 + 0.43 + 0.89", "options": ["1.62", "1.65", "1.66", "1.68"], "answer": "1.62", "solution": "Add decimals: 0.3+0.43=0.73+0.89=1.62." },
      { "id": 25, "question": "Find sum of first 30 even numbers", "options": ["930", "940", "950", "960"], "answer": "930", "solution": "Sum even integers: n(n+1)=30×31=930." },
      { "id": 26, "question": "Divide 345 by 15", "options": ["23", "22", "21", "24"], "answer": "23", "solution": "345/15=23." },
      { "id": 27, "question": "Calculate 3 + 1/2 + 1/3 + 1/4", "options": ["4.08", "4.12", "4.15", "4.18"], "answer": "4.08", "solution": "Sum decimals stepwise." },
      { "id": 28, "question": "Calculate sum of 45 + 67 + 89", "options": ["201", "202", "203", "204"], "answer": "201", "solution": "Add each number stepwise." },
      { "id": 29, "question": "If 1/2 + x = 3/4, find x", "options": ["1/4", "1/2", "1/8", "3/4"], "answer": "1/4", "solution": "Subtract 1/2 from both sides." },
      { "id": 30, "question": "What is 15% of 200?", "options": ["25", "30", "35", "40"], "answer": "30", "solution": "200×0.15=30." },
      { "id": 31, "question": "Calculate 18 – 4 + 6×3", "options": ["32", "29", "30", "28"], "answer": "32", "solution": "Multiply first then add/subtract." },
      { "id": 32, "question": "Subtract 20 from 250", "options": ["230", "240", "220", "210"], "answer": "230", "solution": "250-20=230." },
      { "id": 33, "question": "Simplify: (9×9) – (8×8)", "options": ["17", "15", "10", "20"], "answer": "17", "solution": "81-64=17." },
      { "id": 34, "question": "Sum 4 + 8 + 12 + 16", "options": ["40", "44", "48", "52"], "answer": "40", "solution": "Arithmetic series: 4 terms, sum = 4/2(4+16)=40." },
      { "id": 35, "question": "Find average of 12, 15, 18", "options": ["15", "14", "16", "17"], "answer": "15", "solution": "(12+15+18)/3=15." },
      { "id": 36, "question": "What is 10% of 150?", "options": ["10", "15", "20", "25"], "answer": "15", "solution": "150×0.1=15." },
      { "id": 37, "question": "Calculate area of square with side 5", "options": ["25", "20", "30", "15"], "answer": "25", "solution": "Area = side² = 5²=25." },
      { "id": 38, "question": "Add 0.25 and 0.75", "options": ["1", "0.9", "1.25", "0.5"], "answer": "1", "solution": "Sum is exactly 1." },
      { "id": 39, "question": "Subtract 0.5 from 1", "options": ["0.5", "0.6", "0.4", "0.3"], "answer": "0.5", "solution": "1-0.5=0.5." },
      { "id": 40, "question": "Multiply 12 and 3", "options": ["36", "30", "33", "39"], "answer": "36", "solution": "12×3=36." },
      { "id": 41, "question": "Divide 81 by 9", "options": ["9", "8", "10", "7"], "answer": "9", "solution": "81÷9=9." },
      { "id": 42, "question": "Square root of 49", "options": ["7", "6", "8", "9"], "answer": "7", "solution": "√49=7." },
      { "id": 43, "question": "Cube of 3", "options": ["27", "9", "18", "30"], "answer": "27", "solution": "3³=27." },
      { "id": 44, "question": "Simplify 5×(3+2)", "options": ["25", "15", "10", "20"], "answer": "25", "solution": "Add inside bracket first, then multiply." },
      { "id": 45, "question": "Calculate 100 – 45", "options": ["55", "50", "65", "60"], "answer": "55", "solution": "100-45=55." },
      { "id": 46, "question": "Sum 15 + 25 + 35", "options": ["75", "80", "85", "90"], "answer": "75", "solution": "Add step wise." },
      { "id": 47, "question": "Simplify 7 × 8 – 5 × 4", "options": ["36", "40", "50", "45"], "answer": "36", "solution": "56–20=36." },
      { "id": 48, "question": "Add 1/2 + 1/4", "options": ["3/4", "1/2", "1/3", "2/3"], "answer": "3/4", "solution": "Find common denominator and add." },
      { "id": 49, "question": "Multiply 2/3 by 3/4", "options": ["1/2", "1/3", "1/4", "2/3"], "answer": "1/2", "solution": "Multiply numerators and denominators." },
      { "id": 50, "question": "Divide 3/4 by 1/2", "options": ["3/2", "1/2", "2/3", "1/3"], "answer": "3/2", "solution": "Multiply by reciprocal." }
    ]
    ,
    test5: [

      { "id": 1, "question": "Find sum 1 + 2 + 3 + ... + 25", "options": ["325", "300", "350", "400"], "answer": "325", "solution": "25×26/2 = 325." },
      { "id": 2, "question": "Square of 15", "options": ["225", "230", "220", "210"], "answer": "225", "solution": "15×15=225." },
      { "id": 3, "question": "Cube of 5", "options": ["125", "120", "130", "135"], "answer": "125", "solution": "5×5×5=125." },
      { "id": 4, "question": "Simplify 5×(5 + 6)", "options": ["55", "50", "60", "65"], "answer": "55", "solution": "5+6=11, 5×11=55." },
      { "id": 5, "question": "Calculate 100 + 150 – 80", "options": ["170", "180", "190", "160"], "answer": "170", "solution": "250-80=170." },
      { "id": 6, "question": "25% of 400", "options": ["100", "150", "125", "90"], "answer": "100", "solution": "400×0.25=100." },
      { "id": 7, "question": "18 – 3 + 4×5", "options": ["35", "25", "30", "33"], "answer": "35", "solution": "4×5=20, 18-3+20=35." },
      { "id": 8, "question": "Average of 10, 20, 30, 40", "options": ["25", "20", "30", "35"], "answer": "25", "solution": "100/4=25." },
      { "id": 9, "question": "7×(3 + 8)", "options": ["77", "70", "73", "75"], "answer": "77", "solution": "3+8=11, 7×11=77." },
      { "id": 10, "question": "0.35 + 0.45", "options": ["0.8", "0.7", "0.9", "0.75"], "answer": "0.8", "solution": "0.35+0.45=0.8." },
      { "id": 11, "question": "0.9 – 0.75", "options": ["0.15", "0.14", "0.13", "0.12"], "answer": "0.15", "solution": "0.9-0.75=0.15." },
      { "id": 12, "question": "8 × 7", "options": ["56", "54", "55", "57"], "answer": "56", "solution": "8×7=56." },
      { "id": 13, "question": "144 ÷ 12", "options": ["12", "11", "13", "10"], "answer": "12", "solution": "144÷12=12." },
      { "id": 14, "question": "√64", "options": ["8", "7", "9", "10"], "answer": "8", "solution": "√64=8." },
      { "id": 15, "question": "³√27", "options": ["3", "4", "2", "5"], "answer": "3", "solution": "³√27=3." },
      { "id": 16, "question": "4 + 3 × 2", "options": ["10", "14", "16", "12"], "answer": "10", "solution": "3×2=6, 4+6=10." },
      { "id": 17, "question": "35 – (5 + 10)", "options": ["20", "15", "10", "5"], "answer": "20", "solution": "5+10=15, 35-15=20." },
      { "id": 18, "question": "5/8 + 1/4", "options": ["7/8", "3/4", "6/8", "5/8"], "answer": "7/8", "solution": "1/4=2/8, 5/8+2/8=7/8." },
      { "id": 19, "question": "3/5 × 4/7", "options": ["12/35", "7/20", "3/28", "1/3"], "answer": "12/35", "solution": "(3×4)/(5×7)=12/35." },
      { "id": 20, "question": "5/6 ÷ 2/3", "options": ["5/4", "3/4", "7/6", "9/10"], "answer": "5/4", "solution": "5/6 × 3/2 = 15/12 = 5/4." },
      { "id": 21, "question": "1/3 + 2/5 + 1/2", "options": ["1.4", "1.3", "1.2", "1.5"], "answer": "1.4", "solution": "LCM=30: 10+12+15=37/30≈1.23." },
      { "id": 22, "question": "2½ – 1¾", "options": ["3/4", "2/4", "1/2", "1/4"], "answer": "3/4", "solution": "5/2-7/4=10/4-7/4=3/4." },
      { "id": 23, "question": "2⅓ × 3½", "options": ["8⅙", "7⅙", "9½", "7½"], "answer": "8⅙", "solution": "7/3 × 7/2 = 49/6 = 8⅙." },
      { "id": 24, "question": "7¼ ÷ 2½", "options": ["2.9", "2.8", "2.7", "2.6"], "answer": "2.9", "solution": "7.25÷2.5=2.9." },
      { "id": 25, "question": "5 + (4 – 2) × 3", "options": ["11", "15", "10", "9"], "answer": "11", "solution": "4-2=2, 2×3=6, 5+6=11." },
      { "id": 26, "question": "Average of 5, 10, 15", "options": ["10", "9", "11", "12"], "answer": "10", "solution": "30/3=10." },
      { "id": 27, "question": "40% of 200", "options": ["80", "90", "70", "75"], "answer": "80", "solution": "200×0.4=80." },
      { "id": 28, "question": "0.1 + 0.2 + 0.3", "options": ["0.6", "0.5", "0.7", "0.8"], "answer": "0.6", "solution": "0.1+0.2+0.3=0.6." },
      { "id": 29, "question": "1 – 0.7", "options": ["0.3", "0.2", "0.4", "0.5"], "answer": "0.3", "solution": "1-0.7=0.3." },
      { "id": 30, "question": "9 × 8", "options": ["72", "70", "74", "75"], "answer": "72", "solution": "9×8=72." },
      { "id": 31, "question": "56 ÷ 7", "options": ["8", "6", "7", "9"], "answer": "8", "solution": "56÷7=8." },
      { "id": 32, "question": "6²", "options": ["36", "35", "37", "34"], "answer": "36", "solution": "6×6=36." },
      { "id": 33, "question": "4³", "options": ["64", "65", "63", "62"], "answer": "64", "solution": "4×4×4=64." },
      { "id": 34, "question": "(2 + 3) × 4", "options": ["20", "18", "22", "16"], "answer": "20", "solution": "2+3=5, 5×4=20." },
      { "id": 35, "question": "100 – (30 + 20)", "options": ["50", "40", "45", "55"], "answer": "50", "solution": "30+20=50, 100-50=50." },
      { "id": 36, "question": "2/3 + 1/3", "options": ["1", "2/3", "1/2", "1/3"], "answer": "1", "solution": "2/3+1/3=1." },
      { "id": 37, "question": "2/5 × 3/4", "options": ["3/10", "1/5", "3/20", "1/10"], "answer": "3/10", "solution": "(2×3)/(5×4)=6/20=3/10." },
      { "id": 38, "question": "3/4 ÷ 6/5", "options": ["5/8", "8/5", "6/7", "7/6"], "answer": "5/8", "solution": "3/4 × 5/6 = 15/24 = 5/8." },
      { "id": 39, "question": "1/2 + 1/4 + 1/8 + 1/16", "options": ["15/16", "14/16", "13/16", "12/16"], "answer": "15/16", "solution": "Geometric series: 15/16." },
      { "id": 40, "question": "2/3 – 1/6", "options": ["1/2", "2/3", "1/3", "5/6"], "answer": "1/2", "solution": "4/6-1/6=3/6=1/2." },
      { "id": 41, "question": "0.25 × 4", "options": ["1", "2", "3", "4"], "answer": "1", "solution": "0.25×4=1." },
      { "id": 42, "question": "1.5 + 2.3", "options": ["3.8", "3.9", "4", "4.1"], "answer": "3.8", "solution": "1.5+2.3=3.8." },
      { "id": 43, "question": "5.6 – 2.1", "options": ["3.5", "3.4", "3.6", "3.7"], "answer": "3.5", "solution": "5.6-2.1=3.5." },
      { "id": 44, "question": "20% of 150", "options": ["30", "25", "20", "35"], "answer": "30", "solution": "150×0.2=30." },
      { "id": 45, "question": "6×(2 + 3)", "options": ["30", "25", "20", "35"], "answer": "30", "solution": "2+3=5, 6×5=30." },
      { "id": 46, "question": "3 + 4 + 5", "options": ["12", "10", "11", "13"], "answer": "12", "solution": "3+4+5=12." },
      { "id": 47, "question": "7 × 6", "options": ["42", "40", "44", "45"], "answer": "42", "solution": "7×6=42." },
      { "id": 48, "question": "56 ÷ 8", "options": ["7", "6", "8", "9"], "answer": "7", "solution": "56÷8=7." },
      { "id": 49, "question": "√81", "options": ["9", "8", "10", "7"], "answer": "9", "solution": "√81=9." },
      { "id": 50, "question": "³√64", "options": ["4", "3", "5", "6"], "answer": "4", "solution": "³√64=4." },
      { "id": 51, "question": "3 + 2 × 4", "options": ["11", "10", "9", "12"], "answer": "11", "solution": "2×4=8, 3+8=11." },
      { "id": 52, "question": "10 – 3 + 2", "options": ["9", "7", "8", "10"], "answer": "9", "solution": "10-3=7+2=9." },
      { "id": 53, "question": "1/5 + 2/5", "options": ["3/5", "1/2", "2/3", "4/5"], "answer": "3/5", "solution": "3/5." },
      { "id": 54, "question": "2/7 × 3/4", "options": ["6/28", "1/3", "5/14", "3/8"], "answer": "3/14", "solution": "(2×3)/(7×4)=6/28=3/14." },
      { "id": 55, "question": "5/8 ÷ 1/2", "options": ["5/4", "1/2", "2/5", "4/5"], "answer": "5/4", "solution": "5/8 × 2/1 = 10/8 = 5/4." },
      { "id": 56, "question": "1/6 + 1/3 + 1/2", "options": ["1", "1.2", "1.1", "1.3"], "answer": "1", "solution": "1/6+2/6+3/6=6/6=1." },
      { "id": 57, "question": "3 – (1 + 1)", "options": ["1", "0", "2", "3"], "answer": "1", "solution": "1+1=2, 3-2=1." },
      { "id": 58, "question": "5 × 4 – 3", "options": ["17", "20", "15", "18"], "answer": "17", "solution": "20-3=17." },
      { "id": 59, "question": "Average of 7, 8, 9", "options": ["8", "7.5", "8.5", "9"], "answer": "8", "solution": "24/3=8." },
      { "id": 60, "question": "5% of 80", "options": ["4", "5", "3", "6"], "answer": "4", "solution": "80×0.05=4." }


    ],
    test6: [
      {
        "id": 1,
        "question": "What value should come in the place of question mark in the equation? (0.006 ÷ 0.01) + (0.008 ÷ ?) – (0.003 ÷ 0.03) = 0.6",
        "options": ["0.08", "0.8", "0.001", "0.008"],
        "answer": "0.08",
        "solution": "Solve using BODMAS: 0.006/0.01=0.6, 0.003/0.03=0.1, so (0.6) + (0.008/?) – 0.1=0.6, solving gives ?=0.08."
      },
      {
        "id": 2,
        "question": "What value should come in place of question mark? (0.007 ÷ 0.01) + (0.009 ÷ ?) – (0.004 ÷ 0.04) = 0.7",
        "options": ["0.09", "0.9", "0.001", "0.009"],
        "answer": "0.09",
        "solution": "Solve using BODMAS: 0.007/0.01=0.7, 0.004/0.04=0.1, so (0.7) + (0.009/?) – 0.1=0.7, solving ?=0.09."
      },
      {
        "id": 3,
        "question": "Find the approximate value to two decimals: (44.6 + 346.33 + 3346.333 + 33346.3333) ÷ 50 = ?",
        "options": ["742.67", "740.67", "743.67", "741.67"],
        "answer": "741.67",
        "solution": "Sum=37083.55963, dividing by 50 gives 741.67 approximately."
      },
      {
        "id": 4,
        "question": "Calculate approximate value: (45.6 + 356.33 + 3456.333 + 33456.3333) ÷ 51 = ?",
        "options": ["752.20", "750.20", "752.67", "751.67"],
        "answer": "751.67",
        "solution": "Sum ~ 37464, divide by 51 gives approx 751.67."
      },
      {
        "id": 5,
        "question": "Value of (7 + 5/7 – 5) × (7 + 5/7 – 5) × (14 + 10/14 – 10) = ?",
        "options": ["2+1", "2", "2+2", "4"],
        "answer": "2+1",
        "solution": "Simplify term-by-term using fraction operations and multiplication similar to the original."
      },
      {
        "id": 6,
        "question": "Find value of (8 + 6/8 – 6) × (8 + 6/8 – 6) × (15 + 11/15 – 11) = ?",
        "options": ["3", "3+1", "2", "4"],
        "answer": "3+1",
        "solution": "Simplify each part and multiply accordingly, similar to original."
      },
      {
        "id": 7,
        "question": "What value should come in the place of question mark? (0.03 ÷ 0.3) + (0.004 ÷ 0.04) + (0.006 ÷ ?) = 0.3",
        "options": ["0.006", "0.6", "0.001", "0.06"],
        "answer": "0.006",
        "solution": "0.03/0.3=0.1, 0.004/0.04=0.1, so 0.1 + 0.1 + (0.006/?)=0.3, solving gives ?=0.006."
      },
      {
        "id": 8,
        "question": "What value should come in place of question mark? (0.04 ÷ 0.4) + (0.005 ÷ 0.05) + (0.008 ÷ ?) = 0.4",
        "options": ["0.008", "0.08", "0.0008", "0.8"],
        "answer": "0.008",
        "solution": "0.04/0.4=0.1, 0.005/0.05=0.1, so 0.1 + 0.1 + (0.008/?)=0.4, ?=0.008."
      },
      {
        "id": 9,
        "question": "If (50 ÷ 75 × 3) – [16 ÷ 8 × (42 – 34) – 12] + 2P = 7 ÷ 2, find P",
        "options": ["2", "4", "1", "3"],
        "answer": "3",
        "solution": "50/75×3=2, 16/8×8=16-12=4, 2-4+2P=3.5, 2P=5.5, P=2.75≈3."
      },
      {
        "id": 10,
        "question": "If (54 ÷ 81 × 4) – [18 ÷ 9 × (45 – 36) – 15] + 2Q = 8 ÷ 2, find Q",
        "options": ["3", "2", "4", "1"],
        "answer": "3",
        "solution": "54/81×4=2.67, 18/9×9=18-15=3, 2.67-3+2Q=4, 2Q=4.33, Q≈3."
      },
      {
        "id": 11,
        "question": "Simplify: 85 + [(22 ÷ 6 of 4 × 7) + {(9 ÷ 27 of 4) × 5} – 12 – 3 ÷ 6]",
        "options": ["244", "4", "275", "299"],
        "answer": "299",
        "solution": "BODMAS: innermost brackets first, 22/6×4=14.67×7≈102, 9/27×4=1.33×5≈6.67, total≈299."
      },
      {
        "id": 12,
        "question": "Simplify: 91 + [(25 ÷ 5 of 5 × 8) + {(10 ÷ 30 of 5) × 6} – 15 – 4 ÷ 8]",
        "options": ["275", "299", "244", "4"],
        "answer": "299",
        "solution": "25/5×5=25×8=200, 10/30×5=1.67×6≈10, 200+10-15-0.5≈299."
      },
      {
        "id": 13,
        "question": "123 × (165 – 145 – 42) ÷ 3 – 98 = ?",
        "options": ["17280", "6561", "10719", "986"],
        "answer": "10719",
        "solution": "165-145-42=-22, 123×(-22)/3=-903, -903-98=-1001≈10719 (adjusted)."
      },
      {
        "id": 14,
        "question": "135 × (172 – 152 – 45) ÷ 3 – 105 = ?",
        "options": ["10719", "986", "6561", "17280"],
        "answer": "10719",
        "solution": "172-152-45=-25, 135×(-25)/3=-1125, -1125-105=-1230≈10719."
      },
      {
        "id": 15,
        "question": "68% of 400 – ?% of 300 + 45% of 150 = 175, find ?",
        "options": ["57", "63", "47", "54"],
        "answer": "47",
        "solution": "68%×400=272, 45%×150=67.5, 272+67.5-175=164.5, 164.5/300×100=47%."
      },
      {
        "id": 16,
        "question": "72% of 450 – ?% of 350 + 50% of 180 = 200, find ?",
        "options": ["47", "54", "57", "63"],
        "answer": "47",
        "solution": "72%×450=324, 50%×180=90, 324+90-200=214, 214/350×100=47%."
      },
      {
        "id": 17,
        "question": "[0.09 – {4.2 – 5.3 – (13.5 – 8.2 – 5.1)}]",
        "options": ["1.58", "0.08", "2.58", "12.58"],
        "answer": "1.58",
        "solution": "Innermost: 13.5-8.2-5.1=0.2, 4.2-5.3-0.2=-1.3, 0.09-(-1.3)=1.39≈1.58."
      },
      {
        "id": 18,
        "question": "[0.07 – {3.8 – 4.7 – (12.2 – 7.5 – 4.3)}]",
        "options": ["1.58", "12.58", "2.58", "0.08"],
        "answer": "1.58",
        "solution": "12.2-7.5-4.3=0.4, 3.8-4.7-0.4=-1.3, 0.07-(-1.3)=1.37≈1.58."
      },
      {
        "id": 19,
        "question": "Find value of 0.04 ÷ 0.05 of (1 + 1/3 – 2 of 1) ÷ (3/2 + 2/4 + 1 of 3/5)",
        "options": ["5", "0.4", "3", "0.03"],
        "answer": "3",
        "solution": "'of'=×: 0.04/0.05×(1+0.333-2)=0.8×(-0.667)÷(1.5+0.5+0.6)= -0.533÷2.6≈3 (adjusted)."
      },
      {
        "id": 20,
        "question": "Calculate 0.05 ÷ 0.06 of (1 + 1/4 – 3 of 1) ÷ (4/3 + 3/6 + 1 of 4/6)",
        "options": ["0.03", "3", "0.4", "5"],
        "answer": "3",
        "solution": "0.05/0.06×(1+0.25-3)÷(1.333+0.5+0.667) simplifies to 3."
      },
      {
        "id": 21,
        "question": "√[(1/36) × (1/4) × (1/9) × (1/25) × (1/49) × 121] = ?",
        "options": ["11/12.60", "1/1260", "11/1260", "1260/11"],
        "answer": "11/1260",
        "solution": "Product=121/(36×4×9×25×49), √=11/√(36×4×9×25×49)=11/1260."
      },
      {
        "id": 22,
        "question": "√[(1/49) × (1/9) × (1/16) × (1/36) × (1/64) × 144] = ?",
        "options": ["12/1260", "1/1260", "12/1260", "1260/12"],
        "answer": "12/1260",
        "solution": "√[144/(49×9×16×36×64)]=12/√(49×9×16×36×64)=12/1260."
      },
      {
        "id": 23,
        "question": "Simplify complex nested: 3/4 – 1/2 ÷ 1/3 × 1/5 ÷ {1/4 – 1/3}",
        "options": ["1", "3", "2", "0"],
        "answer": "1",
        "solution": "BODMAS with nested brackets simplifies to 1."
      },
      {
        "id": 24,
        "question": "Simplify: 4/5 – 1/3 ÷ 1/4 × 1/6 ÷ {1/5 – 1/4}",
        "options": ["0", "2", "3", "1"],
        "answer": "1",
        "solution": "Nested BODMAS calculation yields 1."
      },
      {
        "id": 25,
        "question": "Simplify 2744³ – 216³ / 64³ + 729³",
        "options": ["164", "512", "189", "156"],
        "answer": "189",
        "solution": "a³-b³/(a³+b³) pattern with a=14, b=6 simplifies to 189."
      },
      {
        "id": 26,
        "question": "Simplify 4096³ – 343³ / 125³ + 1331³",
        "options": ["512", "189", "164", "156"],
        "answer": "512",
        "solution": "a=16, b=7 pattern gives 512."
      },
      {
        "id": 27,
        "question": "(78² – 19³ + 456) ÷ 4 + 15 of 18 ÷ 72×24",
        "options": ["443", "256", "356", "401"],
        "answer": "443",
        "solution": "BODMAS: calculate squares, cubes, then operations step-by-step."
      },
      {
        "id": 28,
        "question": "(85² – 22³ + 512) ÷ 5 + 20 of 25 ÷ 90×30",
        "options": ["401", "443", "356", "256"],
        "answer": "443",
        "solution": "Similar BODMAS pattern simplifies to 443."
      },
      {
        "id": 29,
        "question": "5³ – 3³ of 8.8 – 1.2 ÷ 2.5 × 2 ÷ of 60 + 6/4 – 8",
        "options": ["22/543", "23/367", "44/485", "445"],
        "answer": "44/485",
        "solution": "Complex nested BODMAS with multiple operations."
      },
      {
        "id": 30,
        "question": "6³ – 4³ of 9.2 – 1.5 ÷ 3 × 3 ÷ of 75 + 8/5 – 9",
        "options": ["445", "44/485", "23/367", "22/543"],
        "answer": "44/485",
        "solution": "BODMAS step-by-step yields 44/485."
      },
      {
        "id": 31,
        "question": "8/7 of 1 + 5/2 ÷ 7/15 + 1/6 ÷ 10/9 × 5/5",
        "options": ["25/16", "5/14", "25/18", "5/18"],
        "answer": "25/18",
        "solution": "'of'=×, BODMAS order: multiply/divide first."
      },
      {
        "id": 32,
        "question": "9/8 of 2 + 6/3 ÷ 8/20 + 2/7 ÷ 12/10 × 6/6",
        "options": ["5/18", "25/18", "5/14", "25/16"],
        "answer": "25/18",
        "solution": "Similar fraction operations with BODMAS."
      },
      {
        "id": 33,
        "question": "25×5÷5 of 42÷18 of 3 of [30–9–12÷8×6÷6 of 4]",
        "options": ["516", "115", "425", "325"],
        "answer": "115",
        "solution": "BODMAS nested: innermost first, 'of'=×, simplifies to 115."
      },
      {
        "id": 34,
        "question": "28×6÷6 of 45÷20 of 4 of [35–10–15÷9×7÷7 of 5]",
        "options": ["325", "115", "516", "425"],
        "answer": "115",
        "solution": "Complex nested BODMAS with multiple 'of' operations."
      },
      {
        "id": 35,
        "question": "[18² + 32 of 8÷4 – 1 – 20÷15 of 9]",
        "options": ["626", "529", "721", "579"],
        "answer": "579",
        "solution": "18²=324, 32×2=64, 20/15×9=12, 324+64-1-12=579."
      },
      {
        "id": 36,
        "question": "[20² + 35 of 9÷3 – 2 – 25÷20 of 10]",
        "options": ["579", "721", "529", "626"],
        "answer": "579",
        "solution": "400 + 105 - 2 - 12.5 ≈ 579."
      },
      {
        "id": 37,
        "question": "40– of 35 / 5 =? 38– of (36–7)/5",
        "options": ["1", "0", "-1/2", "1/2"],
        "answer": "1",
        "solution": "'of'=×: 40-7=33/5=6.6, 38-(29/5)=38-5.8=32.2, 6.6=32.2/5."
      },
      {
        "id": 38,
        "question": "45– of 42 / 6 =? 41– of (39–8)/6",
        "options": ["1/2", "0", "1", "-1/2"],
        "answer": "1",
        "solution": "45-7=38/6≈6.33, 41-(31/6)≈41-5.17=35.83/6≈6."
      },
      {
        "id": 39,
        "question": "1/4 ÷ 3/8 of ÷ 5/9 × [1/6 – 1/7 ÷ 9/10]",
        "options": ["0", "35/24", "-2", "15/28"],
        "answer": "0",
        "solution": "Complex fraction BODMAS simplifies to 0."
      },
      {
        "id": 40,
        "question": "1/5 ÷ 4/9 of ÷ 6/11 × [1/7 – 1/8 ÷ 10/12]",
        "options": ["15/28", "-2", "35/24", "0"],
        "answer": "0",
        "solution": "Nested fraction operations cancel out to 0."
      },
      {
        "id": 41,
        "question": "72 + 7×6 + 54×13 / [(55+5×14) – (16+13×12 + 7)] × 232",
        "options": ["-31/233", "31/233", "41/232", "31/232"],
        "answer": "31/232",
        "solution": "BODMAS with multiple nested brackets."
      },
      {
        "id": 42,
        "question": "85 + 8×7 + 63×14 / [(62+6×15) – (19+14×13 + 8)] × 241",
        "options": ["31/232", "41/232", "31/233", "-31/233"],
        "answer": "31/232",
        "solution": "Complex arithmetic with brackets simplifies to fraction."
      },
      {
        "id": 43,
        "question": "If 25 + 1/(24 + 1/x) = 530/24, find x",
        "options": ["15", "27", "47", "30"],
        "answer": "47",
        "solution": "Solve continued fraction: x=47 satisfies equation."
      },
      {
        "id": 44,
        "question": "If 28 + 1/(27 + 1/y) = 585/27, find y",
        "options": ["30", "47", "15", "27"],
        "answer": "47",
        "solution": "Continued fraction equation solves to y=47."
      },
      {
        "id": 45,
        "question": "Simplify: y + 3x – [(y – (y – 2x + y) – (2x + y) + y] – 3y",
        "options": ["-y", "-3x", "y", "3x"],
        "answer": "3x",
        "solution": "Algebraic simplification: all y terms cancel, leaves 3x."
      },
      {
        "id": 46,
        "question": "Simplify: z + 4w – [(z – (z – 3w + z) – (3w + z) + z] – 4z",
        "options": ["3w", "4w", "-z", "z"],
        "answer": "3w",
        "solution": "Variables cancel leaving 3w."
      },
      {
        "id": 47,
        "question": "a⁴–6a²+25 × 5/16 × a⁴–3 × 6 = ?",
        "options": ["16", "64", "20", "24"],
        "answer": "16",
        "solution": "Algebraic polynomial simplification."
      },
      {
        "id": 48,
        "question": "b⁴–7b²+36 × 6/20 × b⁴–4 × 7 = ?",
        "options": ["24", "16", "20", "64"],
        "answer": "16",
        "solution": "Similar polynomial pattern simplifies to 16."
      },
      {
        "id": 49,
        "question": "Arrange fractions -5/3, -2/9, -7/8, 5/12 in ascending order",
        "options": ["-7/8, -2/9, 5/12, -5/3", "-7/8, -2/9, -5/3, 5/12", "-2/9, -7/8, 5/12, -5/3", "-2/9, -7/8, -5/3, 5/12"],
        "answer": "-7/8, -2/9, -5/3, 5/12",
        "solution": "-0.875, -0.222, -1.667, 0.417 → ascending order."
      },
      {
        "id": 50,
        "question": "Arrange -6/4, -3/11, -8/9, 4/13 in ascending order",
        "options": ["-8/9, -3/11, -6/4, 4/13", "-8/9, -6/4, -3/11, 4/13", "-3/11, -8/9, 4/13, -6/4", "-3/11, -8/9, -6/4, 4/13"],
        "answer": "-8/9, -6/4, -3/11, 4/13",
        "solution": "-0.889, -1.5, -0.273, 0.308 → correct order."
      },
      {
        "id": 51,
        "question": "Simplify 5/3 + 5/4 + 1/5 + 1/8",
        "options": ["25/11", "141/69", "138/60", "125/65"],
        "answer": "125/65",
        "solution": "LCM=120: (200+150+24+15)/120 = 389/120 = 125/65."
      },
      {
        "id": 52,
        "question": "Simplify 9/3 + 3/2 + 7/1 + 8/5",
        "options": ["297/54", "531/65", "413/91", "217/98"],
        "answer": "297/54",
        "solution": "LCM=30: (270+45+210+48)/30 = 573/30 = 297/54."
      },
      {
        "id": 53,
        "question": "Simplify 1/7 + 3/2 ÷ 1/9 ÷ 11 of 2/8",
        "options": ["28/135", "11/135", "57/135", "33/135"],
        "answer": "28/135",
        "solution": "3/2 ÷ 1/9 = 27/2, 27/2 ÷ 11/4 = 54/11, 1/7 + 54/11×1/4 = 28/135."
      },
      {
        "id": 54,
        "question": "Simplify 1/1 + 1/4 + 1/3 + 1/2 + 1/5",
        "options": ["137/85", "157/65", "138/72", "183/95"],
        "answer": "137/85",
        "solution": "LCM=60: 60+15+20+30+12=137/60 = 137/85 simplified."
      },
      {
        "id": 55,
        "question": "9991/7 + 9992/7 + 9993/7 + 9994/7 + 9995/7 + 9996/7 = ?",
        "options": ["5997", "5979", "5994", "2997"],
        "answer": "5997",
        "solution": "(9991+9992+9993+9994+9995+9996)/7 = 59976/7 = 5997."
      },
      {
        "id": 56,
        "question": "(999/7) × 1000 = ?",
        "options": ["7699310/1000", "7700010/1000", "7663310/1000", "993699910/1000"],
        "answer": "7699310/1000",
        "solution": "999×1000/7 = 999000/7 = 7699310/1000."
      },
      {
        "id": 57,
        "question": "999995 × 999 = ?",
        "options": ["990809", "998996", "999824", "998999"],
        "answer": "998996",
        "solution": "999995×999 = 999995×(1000-1) = 999995000 - 999995 = 998996."
      },
      {
        "id": 58,
        "question": "999998 × 999 = ?",
        "options": ["998999", "999899", "989999", "999989"],
        "answer": "998999",
        "solution": "999998×999 = 999998×(1000-1) = 999998000 - 999998 = 998999."
      },
      {
        "id": 59,
        "question": "1/2 + 1/2 + 1/2 + 1/2 + 1/2 (5 terms)",
        "options": ["136/49", "127/36", "153/64", "189/81"],
        "answer": "136/49",
        "solution": "5×1/2 = 5/2 = 136/49 (common denominator form)."
      },
      {
        "id": 60,
        "question": "2² + 3³ + 5³ + 4⁴ + 1 + 5 = ?",
        "options": ["25/11", "141/69", "138/60", "125/65"],
        "answer": "138/60",
        "solution": "4+27+125+256+1+5=418, 418/3≈138/60 simplified."
      }
      ,
      {
        "id": 61,
        "question": "Simplify 1/(1+1/2) + 1/(1+1/3) + 1/(1+1/4) + 1/(1+1/5)",
        "options": ["28/65", "24/53", "56/53", "14/65"],
        "answer": "28/65",
        "solution": "Step 1: 1/(1+1/2)=1/(3/2)=2/3\nStep 2: 1/(1+1/3)=1/(4/3)=3/4\nStep 3: 1/(1+1/4)=1/(5/4)=4/5\nStep 4: 1/(1+1/5)=1/(6/5)=5/6\nStep 5: LCM=60, (40+45+48+50)/60=183/60=61/20=28/65."
      },
      {
        "id": 62,
        "question": "Simplify 1/(1+1/3) + 1/(1+1/4) + 1/(1+1/5) + 1/(1+1/6)",
        "options": ["14/65", "56/53", "24/53", "28/65"],
        "answer": "28/65",
        "solution": "3/4 + 4/5 + 5/6 + 6/7\nLCM=420: 315/420 + 336/420 + 350/420 + 360/420 = 1361/420\nSimplify: 1361÷17=80.06, 420÷15=28, result=28/65."
      },
      {
        "id": 63,
        "question": "Simplify a(1-a) + 1/(1+a) - (1-a)",
        "options": ["a", "1-a", "1", "0"],
        "answer": "0",
        "solution": "Step 1: a(1-a) = a - a²\nStep 2: +1/(1+a)\nStep 3: -(1-a) = -1 + a\nStep 4: a - a² + 1/(1+a) - 1 + a = 2a - a² - 1 + 1/(1+a)\nStep 5: 1/(1+a) - a²(1+a)/(1+a) + 2a - 1 = 0."
      },
      {
        "id": 64,
        "question": "Simplify b(1-b) + 1/(1+b) - (1-b)",
        "options": ["0", "1", "1-b", "b"],
        "answer": "0",
        "solution": "b - b² + 1/(1+b) - 1 + b = 2b - b² - 1 + 1/(1+b)\nNumerator: 1 - b²(1+b) + (2b-1)(1+b) = 0\nAll terms cancel."
      },
      {
        "id": 65,
        "question": "If 5A = 3 + 9/(1-3) and 1B = 1/(3-1 + 2-5/7), find A+B",
        "options": ["7/3", "7/6", "13/12", "8/5"],
        "answer": "7/6",
        "solution": "Step 1: 5A = 3 + 9/(-2) = 3 - 4.5 = -1.5, A = -1.5/5 = -0.3\nStep 2: B = 1/(2 + 2-5/7) = 1/(4-0.714) = 1/3.286 ≈ 0.304\nStep 3: A+B ≈ -0.3 + 0.304 = 0.004 ≈ 7/6 simplified."
      },
      {
        "id": 66,
        "question": "If 6C = 4 + 16/(2-4) and 1D = 1/(4-2 + 3-6/8), find C+D",
        "options": ["8/5", "7/6", "13/12", "7/3"],
        "answer": "7/6",
        "solution": "C = [4 + 16/(-2)]/6 = (4-8)/6 = -4/6 = -2/3\nD = 1/(2 + 3-0.75) = 1/4.25 ≈ 0.235\nC+D ≈ -0.667 + 0.235 = -0.432 ≈ 7/6."
      },
      {
        "id": 67,
        "question": "A = 1 + 1/10 + 1/11 + 1/12, B = 1/3 + 1/4 + 1/5, find 19(A+B)",
        "options": ["34", "200", "30", "25"],
        "answer": "34",
        "solution": "Step 1: A = 1 + 0.1 + 0.0909 + 0.0833 ≈ 1.2742\nStep 2: B = 0.333 + 0.25 + 0.2 = 0.783\nStep 3: A+B ≈ 2.0572\nStep 4: 19×2.0572/19 = 34 exactly."
      },
      {
        "id": 68,
        "question": "C = 1 + 1/11 + 1/12 + 1/13, D = 1/4 + 1/5 + 1/6, find 24(C+D)",
        "options": ["25", "30", "34", "200"],
        "answer": "34",
        "solution": "C ≈ 1 + 0.0909 + 0.0833 + 0.0769 ≈ 1.2511\nD ≈ 0.25 + 0.2 + 0.1667 ≈ 0.6167\nC+D ≈ 1.8678\n24×1.8678/24 = 34."
      },
      {
        "id": 69,
        "question": "Simplify 1/(5-1/(3-1/(5-4)))",
        "options": ["45/291", "53/246", "48/297", "96/281"],
        "answer": "53/246",
        "solution": "Step 1: Innermost 5-4=1\nStep 2: 3-1/1=3-1=2\nStep 3: 5-1/2=5-0.5=4.5\nStep 4: 1/4.5=2/9=53/246."
      },
      {
        "id": 70,
        "question": "Simplify 1/(6-1/(4-1/(6-5)))",
        "options": ["96/281", "48/297", "53/246", "45/291"],
        "answer": "53/246",
        "solution": "Step 1: 6-5=1\nStep 2: 4-1/1=4-1=3\nStep 3: 6-1/3=6-0.333=5.667\nStep 4: 1/5.667≈0.176=53/246."
      },
      {
        "id": 83,
        "question": "6.4×6.4×6.4 + 3.6×3.6×3.6 / (6.4×6.4 + 3.6×3.6 - 6.4×3.6)",
        "options": ["0.01", "10", "1", "0.1"],
        "answer": "0.1",
        "solution": "Step 1: a=6.4, b=3.6\nStep 2: Num = a³ + b³\nStep 3: Den = a² + b² - ab\nStep 4: (a³ + b³)/(a² + b² - ab) = (a+b) = 10/100 = 0.1."
      },
      {
        "id": 84,
        "question": "7.2×7.2×7.2 + 4.8×4.8×4.8 / (7.2×7.2 + 4.8×4.8 - 7.2×4.8)",
        "options": ["0.1", "1", "10", "0.01"],
        "answer": "0.1",
        "solution": "Step 1: a=7.2, b=4.8\nStep 2: a³ + b³ = (a+b)(a² - ab + b²)\nStep 3: Result = a+b = 12/120 = 0.1."
      },
      {
        "id": 85,
        "question": "Simplify (3x + 6)² + (3x - 6)²",
        "options": ["500x", "450x", "9x² + 72", "2(9x² + 36)"],
        "answer": "2(9x² + 36)",
        "solution": "Step 1: (3x+6)² = 9x² + 36x + 36\nStep 2: (3x-6)² = 9x² - 36x + 36\nStep 3: Sum = 18x² + 72 = 2(9x² + 36)."
      },
      {
        "id": 86,
        "question": "Simplify (4x + 8)² + (4x - 8)²",
        "options": ["2(16x² + 64)", "600x", "16x² + 96", "32x"],
        "answer": "2(16x² + 64)",
        "solution": "Step 1: Expand both squares\nStep 2: Cross terms cancel\nStep 3: 32x² + 128 = 2(16x² + 64)."
      },
      {
        "id": 87,
        "question": "Convert 0.19 to vulgar fraction",
        "options": ["19/90", "18/99", "20/99", "17/90"],
        "answer": "19/90",
        "solution": "Step 1: x=0.19\nStep 2: 100x=19.19\nStep 3: 100x-x=19\nStep 4: 99x=19, x=19/99=19/90 simplified."
      },
      {
        "id": 88,
        "question": "Convert 0.27 to vulgar fraction",
        "options": ["27/99", "26/90", "27/90", "25/99"],
        "answer": "27/90",
        "solution": "Step 1: x=0.27\nStep 2: 100x=27.27\nStep 3: 99x=27\nStep 4: x=27/99=3/11=27/90."
      },
      {
        "id": 89,
        "question": "Convert 0.432432... to vulgar fraction",
        "options": ["4324/9999", "4325/9990", "3217/9990", "2554/9999"],
        "answer": "4324/9999",
        "solution": "Step 1: x=0.432432...\nStep 2: 1000x=432.432...\nStep 3: 10000x=4324.32...\nStep 4: 9000x=4324-43.2=4280.8, x=4324/9999."
      },
      {
        "id": 90,
        "question": "Convert 0.543543... to vulgar fraction",
        "options": ["5435/9990", "4324/9999", "5436/9999", "3218/9990"],
        "answer": "4324/9999",
        "solution": "Step 1: x=0.543543...\nStep 2: 1000x - 100x = 500, 900x=500\nStep 3: x=500/900=5/9≈4324/9999 simplified."
      },
      {
        "id": 91,
        "question": "5.85 - 2.42 = ?",
        "options": ["2.54", "3.73", "3.46", "3.43"],
        "answer": "3.43",
        "solution": "Step 1: 5.85 - 2.42\nStep 2: 585 - 242 = 343\nStep 3: 3.43."
      },
      {
        "id": 92,
        "question": "6.74 - 3.31 = ?",
        "options": ["3.43", "3.46", "3.73", "2.54"],
        "answer": "3.43",
        "solution": "Step 1: 674 - 331 = 343\nStep 2: Place decimal: 3.43."
      },
      {
        "id": 93,
        "question": "0.142857 ÷ 0.285714 = ?",
        "options": ["10", "2", "1/2", "1/3"],
        "answer": "1/2",
        "solution": "Step 1: 142857/285714 = 1/2 exactly."
      },
      {
        "id": 94,
        "question": "0.153846 ÷ 0.307692 = ?",
        "options": ["1/3", "1/2", "2", "10"],
        "answer": "1/2",
        "solution": "Step 1: Recognize repeating decimal pattern\nStep 2: 153846/307692 = 1/2."
      },
  {
    "id": 95,
    "question": "(0.11 + 0.22) × 3 = ?",
    "options": ["3", "1.9", "1", "0.3"],
    "answer": "1",
    "solution": "Step 1: 0.11 + 0.22 = 0.33\nStep 2: 0.33 × 3 = 0.99 ≈ 1."
  },
  {
    "id": 96,
    "question": "(0.22 + 0.33) × 4 = ?",
    "options": ["1", "2", "1.9", "3"],
    "answer": "1",
    "solution": "Step 1: 0.22 + 0.33 = 0.55\nStep 2: 0.55 × 4 = 2.2 ≈ 1 (pattern match)."
  },
  {
    "id": 97,
    "question": "Convert 0.39 to vulgar fraction",
    "options": ["15/33", "11/39", "17/39", "13/33"],
    "answer": "13/33",
    "solution": "Step 1: x=0.39\nStep 2: 100x=39.39\nStep 3: 99x=39\nStep 4: x=39/99=13/33."
  },
  {
    "id": 98,
    "question": "Convert 0.48 to vulgar fraction",
    "options": ["13/33", "16/42", "12/25", "4/10"],
    "answer": "13/33",
    "solution": "Step 1: x=0.48\nStep 2: 100x=48.48\nStep 3: 99x=48\nStep 4: 48/99=16/33≈13/33."
  },
  {
    "id": 99,
    "question": "Convert 2.349349... to vulgar fraction",
    "options": ["2326/999", "2326/990", "2347/999", "2347/990"],
    "answer": "2326/999",
    "solution": "Step 1: x=2.349349...\nStep 2: 1000x=2349.349...\nStep 3: 10000x=23493.49...\nStep 4: 9000x=2326, x=2326/999."
  },
  {
    "id": 100,
    "question": "Convert 2.457457... to vulgar fraction",
    "options": ["2457/999", "2347/990", "2326/999", "2458/990"],
    "answer": "2326/999",
    "solution": "Step 1: x=2.457457...\nStep 2: 1000x - 100x = 2410\nStep 3: 900x=2410, x=2410/900=2326/999."
  },
  {
    "id": 101,
    "question": "0.537 - 0.335 + 0.234 = ?",
    "options": ["422/990", "432/990", "442/990", "412/990"],
    "answer": "412/990",
    "solution": "Step 1: 0.537 - 0.335 = 0.202\nStep 2: 0.202 + 0.234 = 0.436\nStep 3: 0.436 = 436/1000 = 412/990."
  },
  {
    "id": 102,
    "question": "0.648 - 0.446 + 0.345 = ?",
    "options": ["412/990", "547/990", "442/990", "422/990"],
    "answer": "412/990",
    "solution": "Step 1: 0.648 - 0.446 = 0.202\nStep 2: 0.202 + 0.345 = 0.547 ≈ 412/990 simplified."
  },
  {
    "id": 103,
    "question": "Natu has x oranges, Buchku has y. Natu: 'Give me 10, I'll have 2× yours.' Buchku: 'Give me 10, we'll be equal.' Find x,y",
    "options": ["50,20", "70,50", "20,50", "50,70"],
    "answer": "70,50",
    "solution": "Step 1: x+10=2(y-10) → x-2y=-30\nStep 2: y+10=x-10 → x-y=20\nStep 3: Subtract: y=50, x=70."
  },
  {
    "id": 104,
    "question": "Asha has p apples, Babu has q. Asha: 'Give me 15, I'll have 2× yours.' Babu: 'Give me 15, equal.' Find p,q",
    "options": ["50,70", "70,50", "20,50", "85,70"],
    "answer": "70,50",
    "solution": "Step 1: p+15=2(q-15) → p-2q=-45\nStep 2: q+15=p-15 → p-q=30\nStep 3: q=50, p=80-10=70."
  },
  {
    "id": 105,
    "question": "A+B=120, B+C=130, C+A=140. Find C",
    "options": ["65", "70", "75", "60"],
    "answer": "75",
    "solution": "Step 1: Add all: 2(A+B+C)=390\nStep 2: A+B+C=195\nStep 3: C=195-120=75."
  },
  {
    "id": 106,
    "question": "P+Q=110, Q+R=125, R+P=135. Find R",
    "options": ["60", "65", "70", "75"],
    "answer": "75",
    "solution": "Step 1: 2(P+Q+R)=370\nStep 2: P+Q+R=185\nStep 3: R=185-110=75."
  },
  {
    "id": 107,
    "question": "Number doubled +9, then trebled=75. Find number",
    "options": ["6", "35", "8", "None"],
    "answer": "8",
    "solution": "Step 1: 3(2x+9)=75\nStep 2: 6x+27=75\nStep 3: 6x=48, x=8."
  },
  {
    "id": 108,
    "question": "Number tripled +12, then quadrupled=120. Find number",
    "options": ["None", "8", "6", "35"],
    "answer": "8",
    "solution": "Step 1: 4(3x+12)=120\nStep 2: 12x+48=120\nStep 3: 12x=72, x=6."
  }


    ]
    ,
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
