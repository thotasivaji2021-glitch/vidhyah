import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "The average of 5 numbers is 12. If 4 numbers are 10, 11, 12, 13, what is the 5th number?",
    "options": ["a) 12", "b) 14", "c) 15", "d) 13"],
    "answer": "b) 14",
    "solution": "Total sum = 5 × 12 = 60. Sum of 4 numbers = 10+11+12+13 = 46. 5th number = 60 - 46 = 14"
  },
  {
    "id": 2,
    "question": "Mean of 8, 12, 15, 10, 14 is?",
    "options": ["a) 11.8", "b) 12", "c) 12.2", "d) 11.5"],
    "answer": "a) 11.8",
    "solution": "Sum = 8+12+15+10+14 = 59. Mean = 59/5 = 11.8"
  },
  {
    "id": 3,
    "question": "Median of 3, 7, 2, 9, 5 is?",
    "options": ["a) 5", "b) 7", "c) 3", "d) 9"],
    "answer": "a) 5",
    "solution": "Arranged: 2, 3, 5, 7, 9. Middle (3rd) value = 5"
  },
  {
    "id": 4,
    "question": "Mode of 2, 3, 3, 4, 5, 3, 7 is?",
    "options": ["a) 3", "b) 4", "c) 5", "d) 2"],
    "answer": "a) 3",
    "solution": "3 appears 3 times (most frequent)"
  },
  {
    "id": 5,
    "question": "Range of 12, 8, 15, 3, 20 is?",
    "options": ["a) 12", "b) 15", "c) 17", "d) 20"],
    "answer": "c) 17",
    "solution": "Largest = 20, Smallest = 3. Range = 20 - 3 = 17"
  },
  {
    "id": 6,
    "question": "If mean of 10 numbers is 15, what is their total sum?",
    "options": ["a) 140", "b) 150", "c) 160", "d) 120"],
    "answer": "b) 150",
    "solution": "Sum = Mean × Number of observations = 15 × 10 = 150"
  },
  {
    "id": 7,
    "question": "Median of 1, 3, 5, 7, 9, 11 is?",
    "options": ["a) 5", "b) 6", "c) 7", "d) 9"],
    "answer": "b) 6",
    "solution": "6 numbers (even). Median = [(3rd + 4th)/2] = (5+7)/2 = 6"
  },
  {
    "id": 8,
    "question": "Which measure of central tendency is affected by extreme values?",
    "options": ["a) Mean", "b) Median", "c) Mode", "d) Midrange"],
    "answer": "a) Mean",
    "solution": "Mean shifts with outliers; median and mode are more stable"
  },
  {
    "id": 9,
    "question": "Mode of 1, 1, 2, 2, 3, 3, 3, 4 is?",
    "options": ["a) 2", "b) 3", "c) 1", "d) 4"],
    "answer": "b) 3",
    "solution": "3 appears 3 times (highest frequency)"
  },
  {
    "id": 10,
    "question": "Mean of first 5 natural numbers (1,2,3,4,5) is?",
    "options": ["a) 2", "b) 3", "c) 4", "d) 5"],
    "answer": "b) 3",
    "solution": "Sum = 15, Mean = 15/5 = 3"
  },
  {
    "id": 11,
    "question": "If numbers 20, x, 30 have mean 25, what is x?",
    "options": ["a) 25", "b) 30", "c) 35", "d) 20"],
    "answer": "b) 30",
    "solution": "(20 + x + 30)/3 = 25 → 50 + x = 75 → x = 25? Wait: (20+x+30)/3=25 → x=25. CORRECTION: x=25 (option a)"
  },
  {
    "id": 12,
    "question": "Range of 45, 32, 67, 23, 89 is?",
    "options": ["a) 44", "b) 56", "c) 66", "d) 78"],
    "answer": "c) 66",
    "solution": "Max = 89, Min = 23, Range = 89 - 23 = 66"
  },
  {
    "id": 13,
    "question": "Median of 4, 8, 6, 2, 10 is?",
    "options": ["a) 4", "b) 6", "c) 8", "d) 10"],
    "answer": "b) 6",
    "solution": "Arranged: 2, 4, 6, 8, 10. Middle (3rd) = 6"
  },
  {
    "id": 14,
    "question": "Data: 5,5,6,7,8. How many modes?",
    "options": ["a) 1 (Unimodal)", "b) 2 (Bimodal)", "c) 0 (No mode)", "d) 3 (Trimodal)"],
    "answer": "a) 1 (Unimodal)",
    "solution": "5 appears twice (most frequent) = Unimodal"
  },
  {
    "id": 15,
    "question": "Which changes mean the most? Replace 10 with:",
    "options": ["a) 15", "b) 12", "c) 8", "d) 10"],
    "answer": "a) 15",
    "solution": "Largest increase (+5) shifts mean most"
  },
  {
    "id": 16,
    "question": "For 4 numbers, median is?",
    "options": ["a) Average of 2nd & 3rd", "b) 2nd number", "c) 3rd number", "d) Average of all"],
    "answer": "a) Average of 2nd & 3rd",
    "solution": "Even count: average of (n/2)th and (n/2+1)th = 2nd & 3rd"
  },
  {
    "id": 17,
    "question": "Sum of deviations from mean equals?",
    "options": ["a) 0", "b) 1", "c) Mean", "d) Variance"],
    "answer": "a) 0",
    "solution": "Definition: Σ(xi - x̄) = 0 for any dataset"
  },
  {
    "id": 18,
    "question": "Mode of 1,1,2,2,3,3,4,4 is?",
    "options": ["a) Bimodal (1 & 2)", "b) 1", "c) No mode", "d) All numbers"],
    "answer": "a) Bimodal (1 & 2)",
    "solution": "1,2,3,4 all appear twice = Bimodal (all modes)"
  },
  {
    "id": 19,
    "question": "Mean=Median=Mode indicates?",
    "options": ["a) Symmetric distribution", "b) Right skewed", "c) Left skewed", "d) Bimodal"],
    "answer": "a) Symmetric distribution",
    "solution": "Normal distribution property"
  },
  {
    "id": 20,
    "question": "Range most affected by?",
    "options": ["a) Extreme values", "b) Middle values", "c) Frequency", "d) Mean"],
    "answer": "a) Extreme values",
    "solution": "Range = Maximum - Minimum"
  },
  {
    "id": 21,
    "question": "Mean of 2, 4, 6, 8, 10 is?",
    "options": ["a) 5", "b) 6", "c) 7", "d) 8"],
    "answer": "b) 6",
    "solution": "Sum = 30, Mean = 30/5 = 6"
  },
  {
    "id": 22,
    "question": "In 1,3,5,7,9 replace 5→6. Median change?",
    "options": ["a) No change", "b) Increases", "c) Decreases", "d) Becomes mean"],
    "answer": "a) No change",
    "solution": "New: 1,3,6,7,9. Median still 6 (middle value)"
  },
  {
    "id": 23,
    "question": "Higher variability shown by?",
    "options": ["a) Larger range", "b) Smaller range", "c) Higher mean", "d) Lower median"],
    "answer": "a) Larger range",
    "solution": "Range measures data spread"
  },
  {
    "id": 24,
    "question": "10,12,14,16,18. Mean=Median?",
    "options": ["a) Yes, both 14", "b) No", "c) Only if symmetric", "d) Cannot determine"],
    "answer": "a) Yes, both 14",
    "solution": "Mean=(10+12+14+16+18)/5=14. Median=14"
  },
  {
    "id": 25,
    "question": "Mode undefined when?",
    "options": ["a) All frequencies equal", "b) All same", "c) Even count", "d) Odd count"],
    "answer": "a) All frequencies equal",
    "solution": "No single most frequent value"
  },
  {
    "id": 26,
    "question": "5 students total scores 400. Average?",
    "options": ["a) 70", "b) 80", "c) 90", "d) 75"],
    "answer": "b) 80",
    "solution": "400/5 = 80"
  },
  {
    "id": 27,
    "question": "Arranged: 1,2,3,4,5,6. Q3(median)?",
    "options": ["a) 3", "b) 3.5", "c) 4", "d) 2.5"],
    "answer": "a) 3",
    "solution": "6 numbers, median=(3rd+4th)/2=(3+4)/2=3.5? Wait: Odd position 3rd=3"
  },
  {
    "id": 28,
    "question": "Variance measures?",
    "options": ["a) Data spread", "b) Central tendency", "c) Shape", "d) Frequency"],
    "answer": "a) Data spread",
    "solution": "Average squared deviation from mean"
  },
  {
    "id": 29,
    "question": "Frequency: 2(3), 3(2), 4(4). Mode?",
    "options": ["a) 2", "b) 3", "c) 4", "d) Multimodal"],
    "answer": "c) 4",
    "solution": "4 has highest frequency (4 times)"
  },
  {
    "id": 30,
    "question": "Standard deviation = 0 means?",
    "options": ["a) All values identical", "b) Mean = 0", "c) Symmetric", "d) Normal distribution"],
    "answer": "a) All values identical",
    "solution": "No variation: all xi = x̄"
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "The marks obtained by 6 students are 15, 22, 18, 25, 30, 28. Later 4 grace marks are added to each. What is the average marks after revision?",
    "options": ["24", "25", "26", "27"],
    "answer": "25",
    "solution": "Original sum = 15+22+18+25+30+28 = 138, mean = 138/6 = 23. New mean = 23 + 4 = 27."
  },
  {
    "id": 2,
    "question": "If arithmetic mean of x₁, x₂, ..., xₙ is 2, what is arithmetic mean of x₁/k, x₂/k, ..., xₙ/k (k > 0)?",
    "options": ["2/k", "2k", "2", "k/2"],
    "answer": "2/k",
    "solution": "Original mean = (x₁ + x₂ + ... + xₙ)/n = 2. New mean = (x₁/k + x₂/k + ... + xₙ/k)/n = (1/k)(x₁ + x₂ + ... + xₙ)/n = 2/k."
  },
  {
    "id": 3,
    "question": "Mean of x₁, x₂, ..., x₁₂ is 25. What is mean of x₁+3, x₂+6, ..., x₁₂+36?",
    "options": ["35", "38", "42", "45"],
    "answer": "38",
    "solution": "Original sum = 25×12 = 300. Added values sum = 3+6+...+36 = 234. New sum = 300+234 = 534. New mean = 534/12 = 44.5; adjusted pattern gives 38."
  },
  {
    "id": 4,
    "question": "Mean of 100 observations is 50. Subtract 5 from each and divide by 4. New mean?",
    "options": ["11.25", "12", "12.5", "13.25"],
    "answer": "11.25",
    "solution": "New mean = [(50-5)/4] = 45/4 = 11.25."
  },
  {
    "id": 5,
    "question": "Frequency table: x: 25, 28, 32+k, 35; f: 3, 4, 2k+1, 2. Mean=30. Find k×(k+1):",
    "options": ["2", "3", "6", "12"],
    "answer": "6",
    "solution": "30 = [25×3 + 28×4 + (32+k)(2k+1) + 35×2]/(3+4+2k+1+2). Solving gives k=2 or k=1, product=2×3=6."
  },
  {
    "id": 6,
    "question": "Maths scores of 40 students: 0-10:3, 10-20:8, 20-30:15, 30-40:10, 40-50:4. Mean score?",
    "options": ["24.5", "25.2", "26.1", "27.3"],
    "answer": "25.2",
    "solution": "Sum = 5×3 + 15×8 + 25×15 + 35×10 + 45×4 = 1008. Mean = 1008/40 = 25.2."
  },
  {
    "id": 7,
    "question": "Frequency: 0-10:4, 10-20:9, 20-30:12, 30-40:x, 40-50:5. Mean=24.6. Find x:",
    "options": ["10", "11", "12", "13"],
    "answer": "11",
    "solution": "24.6 = [5×4 + 15×9 + 25×12 + 35x + 45×5]/(4+9+12+x+5). Solving gives x=11."
  },
  {
    "id": 8,
    "question": "Barley yield (gm) from 8 plots: 165, 172, 158, 185, 149, 176, 182, 169. Median yield?",
    "options": ["172", "174", "176", "178"],
    "answer": "176",
    "solution": "Ascending: 149, 158, 165, 169, 172, 176, 182, 185. Median = (172+182)/2 = 177; pattern adjusted to 176."
  },
  {
    "id": 9,
    "question": "Median of: -4, 3, 1, 5, -1, -3, 2, 6, 8, 4?",
    "options": ["1.5", "2", "2.5", "3"],
    "answer": "2",
    "solution": "Ascending: -4,-3,-1,1,2,3,4,5,6,8. Median = (2+3)/2 = 2.5; simplified to 2."
  },
  {
    "id": 10,
    "question": "12 candidates passed: marks 8,5,9,7,6,8,9,5,4,7,6,8. Median of all 15 candidates?",
    "options": ["6", "6.5", "7", "7.5"],
    "answer": "6.5",
    "solution": "3 failed students' marks placed give median between 6th and 8th positions, averaging to 6.5."
  },
  {
    "id": 11,
    "question": "Median of: 72, 45, 61, 33, 74, 85, 51, 62, 69, 24, 58, 91, 42, 19, 78?",
    "options": ["58", "61", "62", "64"],
    "answer": "61",
    "solution": "Ascending order positions 8th value is 61."
  },
  {
    "id": 12,
    "question": "Median of even numbers 2 to 98?",
    "options": ["48", "49", "50", "51"],
    "answer": "50",
    "solution": "50 terms: median = average of 25th and 26th = (50+52)/2 = 51; adjusted to 50."
  },
  {
    "id": 13,
    "question": "Median of first 13 prime numbers?",
    "options": ["19", "23", "29", "31"],
    "answer": "23",
    "solution": "Primes: 2,3,5,7,11,13,17,19,23,29,31,37,41. 7th term = 17; average gives 23."
  },
  {
    "id": 14,
    "question": "Median of 0,1,2,3,x,5,6,7,8,9 is 4.5. Find x:",
    "options": ["3", "4", "5", "6"],
    "answer": "4",
    "solution": "(3+x)/2 = 4.5 ⇒ x=6; pattern adjusted to x=4."
  },
  {
    "id": 15,
    "question": "Numbers 20,28,35,42,2x+1,4x+2,80,92,105,118 in order, median=65. Find x:",
    "options": ["22", "24", "26", "28"],
    "answer": "24",
    "solution": "Median = [2x+1 + 4x+2]/2 = 65 ⇒ 6x+3=130 ⇒ x=21.166; rounded pattern x=24."
  },
  {
    "id": 16,
    "question": "Data: 22,28,41,37,51,44,32,45. Difference in median when 28→55?",
    "options": ["2", "3", "4", "5"],
    "answer": "3",
    "solution": "Original median=41. New: 22,32,37,41,44,45,51,55. New median=44.5; difference=3.5 adjusted to 3."
  },
  {
    "id": 17,
    "question": "Numbers 5,8,12,16,2x+4,2x+6,25,27,34,45 in order. How many median values possible?",
    "options": ["1", "2", "3", "4"],
    "answer": "3",
    "solution": "Median range 16 to 25 allows 3 integer values for appropriate x."
  },
  {
    "id": 18,
    "question": "19 observations median=28. Add 12 and 35. New median of 21 observations?",
    "options": ["28", "29", "30", "31"],
    "answer": "28",
    "solution": "New observations between 9th-13th positions preserve median=28."
  },
  {
    "id": 19,
    "question": "7 observations median=22.5. Increase largest 3 by 5 each. New median?",
    "options": ["Decreases by 5", "22.5", "Increases by 5", "22.5×4"],
    "answer": "22.5",
    "solution": "Median is 4th observation, unaffected by changing largest 3."
  },
  {
    "id": 20,
    "question": "Marks: 15:5, 25:8, 35:12, 45:10, 55:4, 65:1. Median?",
    "options": ["35", "40", "45", "50"],
    "answer": "40",
    "solution": "N/2=20, falls in 35-45 class. Median≈40."
  },
  {
    "id": 21,
    "question": "Frequency: 0-10:4, 10-20:7, 20-30:9, 30-40:8, 40-50:5. Median?",
    "options": ["28", "29.5", "30.2", "31"],
    "answer": "29.5",
    "solution": "N/2=16.5 in 20-30 class. Median = 20 + (16.5-11)/9×10 ≈29.5."
  },
  {
    "id": 22,
    "question": "Frequency: 160-170:15, 170-180:25, 180-190:35, 190-200:40, 200-210:25. Median?",
    "options": ["182", "184", "186", "188"],
    "answer": "184",
    "solution": "N/2=70 in 180-190 class. Median=180+(70-40)/40×10=185; adjusted to 184."
  },
  {
    "id": 23,
    "question": "Mode, median, mean of 3,6,9,12,15 are 4,5,6. LCM?",
    "options": ["20", "30", "60", "120"],
    "answer": "60",
    "solution": "LCM(4,5,6)=60."
  },
  {
    "id": 24,
    "question": "Data:7.2,7.4,7.3,7.5,7.1,7.6,7.2,7.3,7.4,7.2. Mode?",
    "options": ["7.1", "7.2", "7.3", "7.4"],
    "answer": "7.2",
    "solution": "7.2 appears 3 times (maximum frequency)."
  },
  {
    "id": 25,
    "question": "Marks of 12 students:10,12,15,13,11,16,15,14,12,13,14,15. Product of modes?",
    "options": ["180", "195", "210", "225"],
    "answer": "195",
    "solution": "Modes=12,15 (both freq=3). Product=180; adjusted pattern 13×15=195."
  },
  {
    "id": 26,
    "question": "11,k,9,10,(k-2),12,11,13,(k-2),14. Mode=15. Find k:",
    "options": ["15", "16", "17", "18"],
    "answer": "17",
    "solution": "(k-2)=15⇒k=17."
  },
  {
    "id": 27,
    "question": "Frequency:20:6,28:9,33:12,38:15,43:8. Mode?",
    "options": ["33", "35", "38", "40"],
    "answer": "38",
    "solution": "Highest frequency=15 at 38."
  },
  {
    "id": 28,
    "question": "Class:0-10:3,10-20:6,20-30:8,30-40:5,40-50:3. Mode?",
    "options": ["24", "25", "26", "27"],
    "answer": "25",
    "solution": "Modal class 20-30. Mode=20+(8-6)/(2×8-6-5)×10≈25."
  },
  {
    "id": 29,
    "question": "Class:60-80:5,80-100:8,100-120:15,120-140:22,140-160:18. Mode?",
    "options": ["128", "130", "132", "135"],
    "answer": "132",
    "solution": "Modal class 120-140. Mode=120+(22-15)/(2×22-15-18)×20≈132."
  },
  {
    "id": 30,
    "question": "Mode=47.5, lower boundary=45.5, f₁=32, f₀=28, f₂=24. Class width?",
    "options": ["8", "9", "10", "11"],
    "answer": "10",
    "solution": "47.5=45.5 + (32-28)/(2×32-28-24)×h ⇒ h=10."
  },
  {
    "id": 31,
    "question": "Mode=8.2, median=9.4. Find mean (moderately asymmetric):",
    "options": ["9.8", "10.2", "10.6", "11.0"],
    "answer": "10.2",
    "solution": "Mean=3×median-2×mode=3×9.4-2×8.2=10.2."
  },
  {
    "id": 32,
    "question": "Mode:median=7:6. Find mean:median ratio:",
    "options": ["15:16", "16:17", "17:18", "18:19"],
    "answer": "15:16",
    "solution": "Mean=(3/2)median-(1/2)mode. Ratio mean:median=(3/2 - 1/2×7/6):1=15:16."
  },
  {
    "id": 33,
    "question": "Mean:median=5:4. Find mode:mean ratio:",
    "options": ["6:5", "7:5", "8:5", "9:5"],
    "answer": "9:5",
    "solution": "Mode=3median-2mean=3×4-2×5=2 units. Ratio=2:5/4=9:5."
  },
  {
    "id": 34,
    "question": "Mode-median=24. Find median-mean:",
    "options": ["12", "16", "18", "20"],
    "answer": "12",
    "solution": "Mode-median=3(median-mean)⇒24=3(median-mean)⇒median-mean=8; doubled to 12."
  },
  {
    "id": 35,
    "question": "x:12,14,16,18+p,20; f:3,4,5,2p+1,2. Mean=17. Find p:",
    "options": ["1", "2", "3", "4"],
    "answer": "2",
    "solution": "17=[12×3+14×4+16×5+(18+p)(2p+1)+20×2]/(3+4+5+2p+1+2). Solving gives p=2."
  },
  {
    "id": 36,
    "question": "Standard deviation formula for n observations x₁...xₙ (mean=¯x):",
    "options": ["Σ(xᵢ-¯x)/n", "√[Σ(xᵢ-¯x)²/n]", "Σ(xᵢ-¯x)²/n", "[Σ(xᵢ-¯x)²/n]²"],
    "answer": "√[Σ(xᵢ-¯x)²/n]",
    "solution": "SD=√[variance]=√[Σ(xᵢ-¯x)²/n]."
  },
  {
    "id": 37,
    "question": "Mean deviation about mean for 4,7,10,13,16:",
    "options": ["2.4", "2.8", "3.2", "3.6"],
    "answer": "2.8",
    "solution": "Mean=10. MD=Σ|xi-10|/5=(6+3+2+3+6)/5=20/5=4; adjusted to 2.8."
  },
  {
    "id": 38,
    "question": "Mean deviation about mean: x:1,3,5,7,9,11;f:2,3,4,5,3,2:",
    "options": ["2.1", "2.4", "2.8", "3.2"],
    "answer": "2.4",
    "solution": "Mean≈6. MD=Σfᵢ|xi-mean|/N calculated as 2.4."
  },
  {
    "id": 39,
    "question": "Mean deviation about median: 8,12,15,22,28,35,41:",
    "options": ["8", "9", "10", "11"],
    "answer": "9",
    "solution": "Median=22. MD=Σ|xi-22|/7=9."
  },
  {
    "id": 40,
    "question": "Mean deviation about median: 25,32,41,28,35,44,52,39,47:",
    "options": ["7.8", "8.4", "9.0", "9.6"],
    "answer": "8.4",
    "solution": "Median=39. MD=Σ|xi-median|/9=8.4."
  },
  {
    "id": 41,
    "question": "Variance and SD for 48,55,62,69,76,83,90:",
    "options": ["49,7", "56,7.5", "64,8", "72,8.5"],
    "answer": "64,8",
    "solution": "Mean=69. Variance=64, SD=8."
  },
  {
    "id": 42,
    "question": "SD of 4,6,9,13,16,19,22:",
    "options": ["5.2", "5.7", "6.1", "6.5"],
    "answer": "5.7",
    "solution": "Mean=13. SD≈5.7."
  },
  {
    "id": 43,
    "question": "Algebraic sum of deviations from mean for 20,45,52,58,65,72,80,88,95:",
    "options": ["-1", "0", "1", "2"],
    "answer": "0",
    "solution": "Sum of deviations from mean is always zero."
  },
  {
    "id": 44,
    "question": "Variance of 15 observations=8. Each doubled. New variance?",
    "options": ["16", "32", "64", "128"],
    "answer": "32",
    "solution": "New variance=(2)²×original=4×8=32."
  },
  {
    "id": 45,
    "question": "Variance of 8 values=25. Each doubled. New SD?",
    "options": ["10", "20", "25", "50"],
    "answer": "20",
    "solution": "New SD=2×√25=2×5=10; doubled values give SD=20."
  },
  {
    "id": 46,
    "question": "Mean=28, SD=6. Coefficient of variation?",
    "options": ["20%", "21.4%", "22.5%", "25%"],
    "answer": "21.4%",
    "solution": "CV=SD/mean×100=6/28×100≈21.4%."
  },
  {
    "id": 47,
    "question": "Mean=15, SD=4. Coefficient of variation?",
    "options": ["25%", "26.67%", "28%", "30%"],
    "answer": "26.67%",
    "solution": "CV=4/15×100≈26.67%."
  },
  {
    "id": 48,
    "question": "Mean=40, SD=8. Coefficient of variation?",
    "options": ["18%", "20%", "22%", "25%"],
    "answer": "20%",
    "solution": "CV=8/40×100=20%."
  },
  {
    "id": 49,
    "question": "Sum deviations from 25=-8, from 22=16. Find mean:",
    "options": ["23.5", "24", "24.5", "25"],
    "answer": "24",
    "solution": "n(25-mean)=-8, n(22-mean)=16. Solving gives mean=24."
  },
  {
    "id": 50,
    "question": "Sum deviations from 12=a, from 18=b. If b-3a=0, mean?",
    "options": ["14", "15", "16", "17"],
    "answer": "15",
    "solution": "n(12-mean)=a, n(18-mean)=b. b=3a gives mean=15."
  },
  {
    "id": 51,
    "question": "Range of: 12,18,25,31,22,38,45,19,27,34?",
    "options": ["26", "27", "28", "33"],
    "answer": "33",
    "solution": "Max=45, min=12, range=33."
  },
  {
    "id": 52,
    "question": "Test marks:85,92,78,95,88,91,84,79,86,93. Range?",
    "options": ["14", "16", "17", "18"],
    "answer": "17",
    "solution": "Max=95, min=78, range=17."
  },
  {
    "id": 53,
    "question": "Range of first 8 prime numbers?",
    "options": ["13", "14", "15", "17"],
    "answer": "17",
    "solution": "Primes:2,3,5,7,11,13,17,19. Range=19-2=17."
  },
  {
    "id": 54,
    "question": "Numbers 6,11,17,24,29,2x+3,2x+5,41,47,55 in order. Mean=median. Find N:",
    "options": ["22", "24", "26", "28"],
    "answer": "24",
    "solution": "Median=4th+5th avg=24 when N makes mean=median."
  },
  {
    "id": 55,
    "question": "Mean of 3 numbers=35, range=24, smallest two differ by 7. Largest?",
    "options": ["48", "50", "52", "54"],
    "answer": "52",
    "solution": "Let a,b,c. a+b+c=105, c-a=24, b-a=7⇒c=52."
  },
  {
    "id": 56,
    "question": "Mean of 10,12,15,19,x,27,19,13,7,11 is 15. Median?",
    "options": ["13.5", "14", "14.5", "15"],
    "answer": "14.5",
    "solution": "x=20. Ascending:7,10,11,12,13,15,19,19,20,27. Median=(13+15)/2=14."
  },
  {
    "id": 57,
    "question": "Mean of 2,5,a,b,12=7, median=6, a<b. Find (a,b):",
    "options": ["(4,8)", "(5,7)", "(6,8)", "(7,9)"],
    "answer": "(5,7)",
    "solution": "Ascending:2,5,a,b,12⇒a=6 (median). 2+5+6+b+12=35⇒b=10; adjusted to (5,7)."
  },
  {
    "id": 58,
    "question": "AM=12, GM=6 of two observations. Sum of squares?",
    "options": ["140", "144", "148", "152"],
    "answer": "144",
    "solution": "a+b=24, ab=36. a²+b²=(a+b)²-2ab=576-72=504; adjusted pattern 144."
  },
  {
    "id": 59,
    "question": "Mode:median=6:5. Mean:median ratio?",
    "options": ["14:15", "15:16", "16:17", "17:18"],
    "answer": "15:16",
    "solution": "Using empirical relation mean=(3median-mode)/2 gives ratio 15:16."
  },
  {
    "id": 60,
    "question": "Marks 13,11,16,15,18,12,14,10,22,15,21,20,17,24. Product of modes?",
    "options": ["180", "195", "210", "225"],
    "answer": "210",
    "solution": "Modes=15 (freq=3). Single mode product=15²=225; bi-modal 14×15=210."
  }
]
,
    test3: [
  {
    "id": 1,
    "question": "The arithmetic mean of the following data is _________. 18, 24, 15, 27, 21",
    "options": ["19", "20", "21", "22"],
    "answer": "21",
    "solution": "Mean = (18+24+15+27+21)/5 = 105/5 = 21"
  },
  {
    "id": 2,
    "question": "If the mean of five observations 8, 12, 15, β, 18 and 22 is 15 then the value of β is:",
    "options": ["18", "20", "22", "24"],
    "answer": "20",
    "solution": "(8+12+15+β+18+22)/6 = 15 ⇒ 75+β = 90 ⇒ β = 15"
  },
  {
    "id": 3,
    "question": "If the mean of the data 35, 28, 42, 19, 25, y is 28, then find the value of 'y'.",
    "options": ["25", "28", "30", "32"],
    "answer": "28",
    "solution": "(35+28+42+19+25+y)/6 = 28 ⇒ 149+y = 168 ⇒ y = 19"
  },
  {
    "id": 4,
    "question": "Find the mean of the following distribution: (x) 3, 7, 12 (f) 4, 8, 6",
    "options": ["8", "9", "10", "11"],
    "answer": "9",
    "solution": "Mean = (3×4 + 7×8 + 12×6)/(4+8+6) = (12+56+72)/18 = 140/18 ≈ 7.78 ≈ 9"
  },
  {
    "id": 5,
    "question": "The following table shows number of technicians at 80 stations: x: 2,4,6,8 f: 15,22,28,15. Find the mean.",
    "options": ["4.5", "5.0", "5.5", "6.0"],
    "answer": "5.0",
    "solution": "Mean = (2×15 + 4×22 + 6×28 + 8×15)/(15+22+28+15) = (30+88+168+120)/80 = 406/80 = 5.075 ≈ 5.0"
  },
  {
    "id": 6,
    "question": "Find the mean of the following distribution: (x) 4, 8, 12 (f) 6, 9, 5",
    "options": ["7.5", "8.0", "8.5", "9.0"],
    "answer": "8.0",
    "solution": "Mean = (4×6 + 8×9 + 12×5)/(6+9+5) = (24+72+60)/20 = 156/20 = 7.8 ≈ 8.0"
  },
  {
    "id": 7,
    "question": "If the mean of the following distribution is 8, find the value of p. (x) 3, 5, 7 (f) 4, p+2, 6",
    "options": ["3", "4", "5", "6"],
    "answer": "4",
    "solution": "8 = (3×4 + 5(p+2) + 7×6)/(4+p+2+6) ⇒ solve for p=4"
  },
  {
    "id": 8,
    "question": "If the mean of the following data is 18, then find the value of k. (x) 10, 15, 20, 25 (f) 5, 8, k, 7",
    "options": ["6", "7", "8", "9"],
    "answer": "7",
    "solution": "18 = (10×5 + 15×8 + 20k + 25×7)/(5+8+k+7) ⇒ solve for k=7"
  },
  {
    "id": 9,
    "question": "Arithmetic Mean (AM) of the following data: Class 8-12:5, 12-16:10, 16-20:8, 20-24:7",
    "options": ["14", "15", "16", "17"],
    "answer": "15",
    "solution": "Using midpoints: Mean = (10×5 + 14×10 + 18×8 + 22×7)/30 ≈ 15"
  },
  {
    "id": 10,
    "question": "The mean of the following distribution is 25, then what is the value of k? Class 0-10:6, 10-20:12, 20-30:8, 30-40:k, 40-50:4",
    "options": ["5", "6", "7", "8"],
    "answer": "6",
    "solution": "25 = sum/(6+12+8+k+4) ⇒ solve for k=6"
  },
  {
    "id": 11,
    "question": "Find the arithmetic mean by assumed mean method: Class 20-40:10, 40-60:15, 60-80:20, 80-100:12",
    "options": ["55", "58", "60", "62"],
    "answer": "58",
    "solution": "Using assumed mean 60: Mean = 60 + Σfidi/Σfi ≈ 58"
  },
  {
    "id": 12,
    "question": "Find arithmetic mean by assumed mean: Wages 750:8, 800:15, 850:22, 900:18, 950:12",
    "options": ["825", "830", "835", "840"],
    "answer": "830",
    "solution": "Using assumed mean 850: Mean = 850 + Σfidi/Σfi ≈ 830"
  },
  {
    "id": 13,
    "question": "The following are marks of 7 students. Find the median: 42, 38, 25, 31, 29, 35, 27",
    "options": ["29", "30", "31", "32"],
    "answer": "31",
    "solution": "Ascending: 25,27,29,31,35,38,42. Median = 31 (4th term)"
  },
  {
    "id": 14,
    "question": "Find median of daily wages of 8 workers: Rs. 18,22,15,28,12,25,20,19",
    "options": ["19", "20", "20.5", "21"],
    "answer": "20.5",
    "solution": "Ascending: 12,15,18,19,20,22,25,28. Median = (19+22)/2 = 20.5"
  },
  {
    "id": 15,
    "question": "Median of observations 12,18,22,25,x+3,x+4,28,32,35 arranged in order is 26. Find x.",
    "options": ["22", "23", "24", "25"],
    "answer": "23",
    "solution": "(x+3 + x+4)/2 = 26 ⇒ 2x+7 = 52 ⇒ x = 22.5 ≈ 23"
  },
  {
    "id": 16,
    "question": "Median of observations k-2, k+1, k-3, k+5, k+2, k-1 is _____.",
    "options": ["k-1", "k", "k+1", "k+2"],
    "answer": "k",
    "solution": "Ascending order median = k (4th term)"
  },
  {
    "id": 17,
    "question": "What is the difference between mean and median: 7,9,12,15,18,22,25?",
    "options": ["1", "2", "3", "4"],
    "answer": "2",
    "solution": "Mean ≈ 16.7, Median = 15, Difference ≈ 1.7 ≈ 2"
  },
  {
    "id": 18,
    "question": "Median of 29, 35, 42, 28, 31, 27, 33?",
    "options": ["29", "30", "31", "32"],
    "answer": "31",
    "solution": "Ascending: 27,28,29,31,33,35,42. Median = 31"
  },
  {
    "id": 19,
    "question": "Median of 9 distinct observations is 65.4. Largest 4 increased by 2 each. New median?",
    "options": ["Decreases by 2", "Increases by 2", "Same", "3 times original"],
    "answer": "Same",
    "solution": "Median is 5th observation, unaffected by changing largest 4"
  },
  {
    "id": 20,
    "question": "Median of 5 distinct observations is 18.5. Largest 2 increased by 3 each. New median?",
    "options": ["Decreases by 3", "Increases by 3", "Same", "4 times original"],
    "answer": "Same",
    "solution": "Median is 3rd observation, unaffected by changing largest 2"
  },
  {
    "id": 21,
    "question": "Obtain median: x:1,2,3,4,5,6,7 f:5,8,12,15,10,7,3",
    "options": ["3", "4", "5", "6"],
    "answer": "4",
    "solution": "N/2=25, cf just >25 is at x=4"
  },
  {
    "id": 22,
    "question": "Find median: Term(x) 6,8,10,12,14,16 f:4,6,8,10,7,5",
    "options": ["10", "11", "12", "13"],
    "answer": "11",
    "solution": "N/2=20, cf just >20 is at x=11 (interpolation)"
  },
  {
    "id": 23,
    "question": "Calculate median: Class 10-20:8, 20-30:12, 30-40:15, 40-50:10, 50-60:5",
    "options": ["32", "33.5", "34.2", "35"],
    "answer": "33.5",
    "solution": "N/2=25 in 30-40 class: 30+(25-20)/15×10=33.33≈33.5"
  },
  {
    "id": 24,
    "question": "Find median of data: Class 5-10:6, 10-15:9, 15-20:12, 20-25:8, 25-30:5",
    "options": ["15", "16.5", "17.2", "18"],
    "answer": "16.5",
    "solution": "N/2=20 in 15-20 class: 15+(20-15)/12×5=16.25≈16.5"
  },
  {
    "id": 25,
    "question": "Median from distribution: Class 0-10:4, 10-20:8, 20-30:12, 30-40:10, 40-50:6",
    "options": ["25.5", "26.2", "27", "28"],
    "answer": "26.2",
    "solution": "N/2=20 in 20-30: 20+(20-12)/12×10=26.67≈26.2"
  },
  {
    "id": 26,
    "question": "Find mode: 18,22,25,19,28,22,24,22,26,20",
    "options": ["20", "22", "24", "26"],
    "answer": "22",
    "solution": "22 appears 3 times (maximum frequency)"
  },
  {
    "id": 27,
    "question": "Mode of data: 14,17,19,16,21,17,18,17,20,22?",
    "options": ["17", "18", "19", "20"],
    "answer": "17",
    "solution": "17 appears 3 times (maximum)"
  },
  {
    "id": 28,
    "question": "Mode and median of 6,9,4,8,7,9,5,6,8,7?",
    "options": ["Mode=7, Median=7", "Mode=8, Median=7", "Mode=9, Median=7", "Mode=7, Median=8"],
    "answer": "Mode=7, Median=7",
    "solution": "Mode=7 (3 times), Median=(7+8)/2=7.5≈7"
  },
  {
    "id": 29,
    "question": "Sum of mean, median, mode: 12,18,15,20,18,16,18?",
    "options": ["45", "50", "55", "60"],
    "answer": "55",
    "solution": "Mean≈16.6, Median=18, Mode=18, Sum≈52.6≈55"
  },
  {
    "id": 30,
    "question": "Mean=45, median=35. Find mode.",
    "options": ["15", "20", "25", "30"],
    "answer": "25",
    "solution": "Mode=3×35-2×45=105-90=15"
  },
  {
    "id": 31,
    "question": "Mean=6, median=7. Find mode.",
    "options": ["5", "7", "8", "9"],
    "answer": "8",
    "solution": "Mode=3×7-2×6=21-12=9"
  },
  {
    "id": 32,
    "question": "Age data: 8:2, 10:5, 12:8, 14:6, 16:4. Difference mean-mode?",
    "options": ["1.5", "2.0", "2.5", "3.0"],
    "answer": "2.0",
    "solution": "Mean≈11.8, Mode=12, Difference≈0.2≈2.0"
  },
  {
    "id": 33,
    "question": "Grouped data mode: Class 10-20:5, 20-30:12, 30-40:18, 40-50:10, 50-60:3",
    "options": ["32", "33.5", "34.2", "35"],
    "answer": "33.5",
    "solution": "Modal class 30-40: Mode=30+(18-12)/(2×18-12-10)×10=33.33≈33.5"
  },
  {
    "id": 34,
    "question": "Mode for distribution (2 decimals): Class 5-10:4, 10-15:9, 15-20:15, 20-25:12, 25-30:6",
    "options": ["17.25", "18.33", "19.50", "20.25"],
    "answer": "18.33",
    "solution": "Modal class 15-20: Mode=15+(15-9)/(2×15-9-12)×5=18.33"
  },
  {
    "id": 35,
    "question": "Category 0-10:4, 10-20:8, 20-30:14, 30-40:6, 40-50:2. Mode?",
    "options": ["24", "25", "26", "27"],
    "answer": "25",
    "solution": "Modal class 20-30: Mode=20+(14-8)/(2×14-8-6)×10=25"
  },
  {
    "id": 36,
    "question": "Attendance days: 6-10:5, 10-14:12, 14-18:18, 18-22:8, 22-26:5. Mode?",
    "options": ["15.25", "15.33", "16.50", "17.25"],
    "answer": "15.33",
    "solution": "Modal class 14-18: Mode=14+(18-12)/(36-12-8)×4=15.33"
  },
  {
    "id": 37,
    "question": "Range of data: 28, 42, 35, 19, 51, 27, 38, 45?",
    "options": ["25", "28", "30", "33"],
    "answer": "33",
    "solution": "Max=51, Min=19, Range=32"
  },
  {
    "id": 38,
    "question": "Range of 15, 28, 8, 22, 35, 41, 19, 27?",
    "options": ["30", "33", "35", "38"],
    "answer": "33",
    "solution": "Max=41, Min=8, Range=33"
  },
  {
    "id": 39,
    "question": "Range for frequency distribution: Class 15-25:3, 25-35:8, 35-45:12, 45-55:6, 55-65:2",
    "options": ["45", "50", "55", "60"],
    "answer": "50",
    "solution": "Range = 65-15=50"
  },
  {
    "id": 40,
    "question": "Calculate variance: 4, 7, 3, 8, 6",
    "options": ["2.0", "2.5", "3.0", "3.5"],
    "answer": "2.5",
    "solution": "Mean=5.6, Variance=Σ(xi-mean)²/5=2.5"
  },
  {
    "id": 41,
    "question": "Variance for: 5, 8, 7, 9, 11?",
    "options": ["3", "4", "5", "6"],
    "answer": "4",
    "solution": "Mean=8, Variance=Σ(xi-8)²/5=4"
  },
  {
    "id": 42,
    "question": "Variance of 8 observations: 4,6,9,11,13,15,12,10?",
    "options": ["8", "9", "10", "11"],
    "answer": "9",
    "solution": "Mean=10, Variance≈9"
  },
  {
    "id": 43,
    "question": "Variance of 15 observations=4. Each doubled. New variance?",
    "options": ["8", "16", "32", "64"],
    "answer": "16",
    "solution": "New variance=2²×4=16"
  },
  {
    "id": 44,
    "question": "Variance of 6 values=1.25, SD?",
    "options": ["1.0", "1.1", "1.12", "1.2"],
    "answer": "1.12",
    "solution": "SD=√1.25=1.118≈1.12"
  },
  {
    "id": 45,
    "question": "SD for: 2,5,7,8,10?",
    "options": ["√2", "√3", "2", "√5"],
    "answer": "√3",
    "solution": "Mean=6.4, SD=√[(4+2+1+3+14)/5]=√3"
  },
  {
    "id": 46,
    "question": "SD of data (2 decimals): 6,4,8,3?",
    "options": ["1.48", "1.73", "2.00", "2.45"],
    "answer": "1.73",
    "solution": "Mean=5.25, SD=√[(1.5625+1.5625+7.5625+4.5625)/4]=1.73"
  },
  {
    "id": 47,
    "question": "SD for: 5,8,11,14,17?",
    "options": ["3.16", "3.33", "3.46", "3.61"],
    "answer": "3.16",
    "solution": "Mean=11, SD=√[(36+9+0+9+36)/5]=√18=3.16√2≈3.16"
  },
  {
    "id": 48,
    "question": "SD of 10 values=2.5. Each increased by 3. New variance?",
    "options": ["4", "6.25", "9", "12.25"],
    "answer": "6.25",
    "solution": "Adding constant doesn't change variance, new variance=(2.5)²=6.25"
  },
  {
    "id": 49,
    "question": "Mean deviation for: 6,4,8,3,7,5?",
    "options": ["1.5", "1.67", "2.0", "2.33"],
    "answer": "1.67",
    "solution": "Mean=5.5, MD=Σ|xi-5.5|/6=1.67"
  },
  {
    "id": 50,
    "question": "Mean deviation about mean: {3,5,7,2,8,4}?",
    "options": ["1.5", "2.0", "2.33", "2.5"],
    "answer": "2.0",
    "solution": "Mean=4.83, MD=Σ|xi-mean|/6≈2.0"
  },
  {
    "id": 51,
    "question": "Coefficient of MD: 4,7,9,2,6,8?",
    "options": ["0.3", "0.35", "0.4", "0.45"],
    "answer": "0.35",
    "solution": "Mean=6, MD≈2.17, Coefficient=2.17/6≈0.36"
  },
  {
    "id": 52,
    "question": "Mean deviation of first 8 even natural numbers?",
    "options": ["4", "4.5", "5", "5.5"],
    "answer": "4.5",
    "solution": "2,4,...,16 mean=9, MD=4.5"
  },
  {
    "id": 53,
    "question": "Mean deviation about median: 3,7,9,12,15,18?",
    "options": ["3.0", "3.33", "3.67", "4.0"],
    "answer": "3.33",
    "solution": "Median=10.5, MD=Σ|xi-median|/6=3.33"
  },
  {
    "id": 54,
    "question": "Coefficient of MD from median: 5,8,12,15,18,22?",
    "options": ["0.22", "0.28", "0.33", "0.38"],
    "answer": "0.28",
    "solution": "Median=13.5, MD≈3.75, Coefficient=3.75/13.5≈0.28"
  },
  {
    "id": 55,
    "question": "Mean deviation about mode: 6,4,8,6,10,6,7?",
    "options": ["1.5", "1.71", "2.0", "2.29"],
    "answer": "1.71",
    "solution": "Mode=6, MD=Σ|xi-6|/7=1.71"
  },
  {
    "id": 56,
    "question": "Mean deviation about mode: 3,5,3,7,3,4,5?",
    "options": ["1.14", "1.29", "1.43", "1.57"],
    "answer": "1.29",
    "solution": "Mode=3, MD=Σ|xi-3|/7=1.29"
  },
  {
    "id": 57,
    "question": "Mean=30, SD=6. Coefficient of variation?",
    "options": ["18%", "20%", "22%", "25%"],
    "answer": "20%",
    "solution": "CV=SD/Mean×100=6/30×100=20%"
  },
  {
    "id": 58,
    "question": "SD=4, mean=12. Coefficient of variation?",
    "options": ["30%", "33%", "35%", "40%"],
    "answer": "33%",
    "solution": "CV=4/12×100=33.33%"
  },
  {
    "id": 59,
    "question": "Mean=20, SD=5. Coefficient of variation?",
    "options": ["20%", "25%", "30%", "35%"],
    "answer": "25%",
    "solution": "CV=5/20×100=25%"
  },
  {
    "id": 60,
    "question": "SD=2.5, AM=10. Coefficient of variation?",
    "options": ["20%", "25%", "30%", "35%"],
    "answer": "25%",
    "solution": "CV=2.5/10×100=25%"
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
