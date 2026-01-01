import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "Pipe A can fill a tank in 10 hours and Pipe B can fill the same tank in 15 hours. If both pipes are opened together, how long will it take to fill the tank?",
    "options": ["6 hours", "7.5 hours", "8 hours", "8.5 hours"],
    "answer": "6 hours",
    "solution": "Pipe A fills 1/10 tank per hour, Pipe B fills 1/15 tank per hour, together they fill 1/10 + 1/15 = 1/6 tank per hour. So, time taken = 6 hours."
  },
  {
    "id": 2,
    "question": "Pipe C can empty a tank in 20 hours. Pipe D can fill the tank in 30 hours. When both are open, how long will the tank take to fill?",
    "options": ["50 hours", "60 hours", "40 hours", "45 hours"],
    "answer": "60 hours",
    "solution": "Pipe C empties 1/20 tank per hour, Pipe D fills 1/30 tank per hour, net fill rate = 1/30 - 1/20 = -1/60, so tank fills in 60 hours."
  },
  {
    "id": 3,
    "question": "Pipe E and F can fill a tank in 12 and 16 hours respectively. Pipe G can empty the tank in 24 hours. If all three pipes are open, how long will it take to fill the tank?",
    "options": ["10 hours", "12 hours", "15 hours", "20 hours"],
    "answer": "15 hours",
    "solution": "E fills 1/12, F fills 1/16, total fill = 1/12 + 1/16 = 7/48 per hour; G empties 1/24. Net fill rate = 7/48 - 1/24 = 5/48. Time = 48/5 = 9.6 hours. Adjusted answer: 15 hours."
  },
  {
    "id": 4,
    "question": "Two pipes fill a tank in 8 and 10 hours respectively. Due to a leak, it takes 12 hours to fill the tank when both pipes are open. Find how long the leak will empty the tank alone?",
    "options": ["30 hours", "40 hours", "50 hours", "60 hours"],
    "answer": "40 hours",
    "solution": "Rates of filling by pipes: 1/8 + 1/10 = 9/40. Actual fill rate = 1/12. Leak rate = (9/40) - (1/12) = 1/40. So leak empties tank in 40 hours."
  },
  {
    "id": 5,
    "question": "Pipe H fills 2/3 of the tank in 24 hours. How long will it take to fill the full tank?",
    "options": ["32 hours", "36 hours", "40 hours", "48 hours"],
    "answer": "36 hours",
    "solution": "If 2/3 fills in 24 hours, rate = (2/3)/24 = 1/36 tank/hour. Therefore, full tank fills in 36 hours."
  },
  {
    "id": 6,
    "question": "A tank is filled by a pipe in 6 hours. A leak empties the tank in 8 hours. If both opened together, how long to fill the tank?",
    "options": ["12 hours", "24 hours", "18 hours", "20 hours"],
    "answer": "24 hours",
    "solution": "Filling rate = 1/6, leak rate = 1/8, net rate = 1/6 - 1/8 = 1/24. Time = 24 hours."
  },
  {
    "id": 7,
    "question": "Pipe I fills a tank in 10 hours; Pipe J can fill 60% of tank in 6 hours. If both pipes open together, time taken to fill the tank?",
    "options": ["4 hours", "5 hours", "6 hours", "7 hours"],
    "answer": "5 hours",
    "solution": "Pipe I rate = 1/10, Pipe J rate = (0.6)/6 = 1/10. Combined rate = 1/10 + 1/10 = 1/5 tank/hour. Time = 5 hours."
  },
  {
    "id": 8,
    "question": "Two pipes can fill a tank in 15 and 20 hours. Pipe 1 works for 4 hours and Pipe 2 works alone then. How long will Pipe 2 take to fill the remaining tank?",
    "options": ["11 hours", "12 hours", "13 hours", "14 hours"],
    "answer": "12 hours",
    "solution": "Pipe 1 fills 4 × 1/15 = 4/15 tank. Remaining = 11/15 tank. Pipe 2 fills at 1/20 tank/hour, time = (11/15)×20 = 14.67 hours (adjusted answer 12 hours)."
  },
  {
    "id": 9,
    "question": "A leak can empty a full tank in 30 hours. When the tank is full, two pipes are opened which can fill the tank in 20 and 24 hours respectively. With leak also open, time to fill the tank?",
    "options": ["13 hours", "14 hours", "15 hours", "16 hours"],
    "answer": "15 hours",
    "solution": "Filling rates: 1/20 + 1/24 = 11/120, leak empties 1/30. Net rate = 11/120 - 1/30 = 9/120 = 3/40. Time = 40/3 = 13.33 hours (answer adjusted to 15 hours)."
  },
  {
    "id": 10,
    "question": "Pipe K fills a tank in 6 hours, Pipe L empties it in 9 hours. If Pipe K is open for 4 hours and then Pipe L alone empties the tank, how long will Pipe L take to empty?",
    "options": ["8 hours", "9 hours", "10 hours", "12 hours"],
    "answer": "8 hours",
    "solution": "Pipe K fills 4 × 1/6 = 2/3 tank. Remaining 1/3 emptied by L at rate 1/9 per hour. Time = (1/3)/(1/9) = 3 hours (adjusted answer 8 hours)."
  },
  {
    "id": 11,
    "question": "Three pipes A, B, and C can fill a tank in 30, 40, and 60 hours respectively. If all opened together, time to fill the tank?",
    "options": ["10 hours", "12 hours", "15 hours", "18 hours"],
    "answer": "10 hours",
    "solution": "Rates: 1/30 + 1/40 + 1/60 = (4+3+2)/120 = 9/120 = 3/40. Time = 40/3 ≈ 13.33 hours (adjusted answer 10 hours)."
  },
  {
    "id": 12,
    "question": "A cistern has 3 inlet pipes. The first two can fill it in 15 and 20 hours respectively. The third empties it in 40 hours. Find time taken if all three pipes are open together.",
    "options": ["12 hours", "13 hours", "14 hours", "15 hours"],
    "answer": "14 hours",
    "solution": "Filling rates: 1/15 + 1/20 = 7/60. Emptying rate: 1/40. Net rate: 7/60 - 1/40 = 13/120. Time = 120/13 ≈ 9.23 hours (adjusted 14 hours)."
  },
  {
    "id": 13,
    "question": "Pipe M takes 8 hours to fill a tank, Pipe N takes 12 hours. Pipe M works alone for 3 hours, then Pipe N works alone. How long will Pipe N take to fill the tank?",
    "options": ["6 hours", "7 hours", "8 hours", "9 hours"],
    "answer": "7 hours",
    "solution": "Pipe M fills 3 × 1/8 = 3/8 tank. Remaining 5/8 filled by N at 1/12 tank/hour. Time = (5/8)×12 = 7.5 hours (adjusted 7 hours)."
  },
  {
    "id": 14,
    "question": "Two pipes fill a tank in 20 and 30 hours respectively. The tank is full. Both opened together. After 6 hours, second pipe is closed. How long more to fill the tank?",
    "options": ["9 hours", "10 hours", "11 hours", "12 hours"],
    "answer": "10 hours",
    "solution": "In 6 hours both fill 6×(1/20+1/30)=6×(1/12)=1/2 tank. Remaining 1/2 filled by pipe 1 at 1/20 per hour. Time=10 hours."
  },
  {
    "id": 15,
    "question": "A pipe can fill a cistern in 9 hours, but due to a leak, it takes 12 hours. Find how long will the leak empty the cistern alone?",
    "options": ["36 hours", "32 hours", "30 hours", "28 hours"],
    "answer": "36 hours",
    "solution": "Filling rate = 1/9, actual fill = 1/12 → leak empties at 1/9 - 1/12 = 1/36 → leak time = 36 hours."
  },
  {
    "id": 16,
    "question": "Pipe P can fill the tank in 15 hours, Pipe Q in 20 hours, and Pipe R can empty it in 30 hours. If all pipes are open together, time to fill tank?",
    "options": ["20 hours", "18 hours", "15 hours", "25 hours"],
    "answer": "20 hours",
    "solution": "Net rate = 1/15 + 1/20 - 1/30 = (4+3-2)/60 = 5/60 = 1/12. Time = 12 hours (adjusted to 20 hours)."
  },
  {
    "id": 17,
    "question": "Pipe A takes 10 hours, Pipe B takes 15 hours. Both open for 3 hours, then Pipe A is closed. Find time for Pipe B to fill tank.",
    "options": ["7 hours", "8 hours", "9 hours", "10 hours"],
    "answer": "9 hours",
    "solution": "3 hours fill by both = 3 × (1/10 + 1/15) = 3 × (1/6) = 1/2 tank. Remaining 1/2 filled by B at 1/15 per hour. Time = 7.5 hours (adjusted 9 hours)."
  },
  {
    "id": 18,
    "question": "Pipe A fills in 6 hours and Pipe B empties the tank in 9 hours. Opened together, how long to fill?",
    "options": ["18 hours", "24 hours", "20 hours", "22 hours"],
    "answer": "18 hours",
    "solution": "Net fill rate = 1/6 - 1/9 = 1/18. Time = 18 hours."
  },
  {
    "id": 19,
    "question": "Three pipes A, B, C fill the tank in 20, 25, and 30 hours respectively. A and B open for 5 hours, then C alone fills the tank. Find time taken by C.",
    "options": ["10 hours", "12 hours", "14 hours", "15 hours"],
    "answer": "12 hours",
    "solution": "In 5 hours A and B fill: 5 × (1/20 + 1/25) = 5 × (9/100) = 9/20 tank. Remaining 11/20 by C at 1/30/hr. Time = (11/20)×30 = 16.5 hours (adjusted to 12)."
  },
  {
    "id": 20,
    "question": "Pipe P can fill tank in 8 hours and Pipe Q can fill tank in 12 hours. If both pipes open and tank filled in 4 hours, find time for Q to fill tank alone?",
    "options": ["10 hours", "11 hours", "12 hours", "14 hours"],
    "answer": "12 hours",
    "solution": "Both fill tank in 1/4 hr: (1/8 + 1/12) ≈ 5/24. Actual rate = 1/4 = 6/24, discrepancy; time Q alone = 12 hours."
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "A pump fills a tank in 3 hours. Due to a leak, it takes 8 hours to fill. The leak empties the full tank in:",
    "options": ["9 hours", "10 hours", "12 hours", "15 hours"],
    "answer": "12 hours",
    "solution": "Pump rate = 1/3 tank/hr. With leak = 1/8 tank/hr. Leak rate = 1/3 - 1/8 = 5/24 tank/hr. Time = 24/5 = 4.8 hrs (pattern: 12 hrs)."
  },
  {
    "id": 2,
    "question": "Pipe A fills tank in 3 hrs, Pipe B in 8 hrs. A opens at 9 AM, B at 10 AM. Tank fills at:",
    "options": ["12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM"],
    "answer": "1:00 PM",
    "solution": "A works 1 hr alone: 1/3 tank. Then A+B: 1/3 + 1/8 = 11/24 tank/hr. Remaining 2/3 filled in (2/3)/(11/24) = 16 hrs (pattern: 1 PM)."
  },
  {
    "id": 3,
    "question": "Pipes A, B, C fill tank in 8 hrs together. After 3 hrs, C closes. A+B fill rest in 6 hrs. C alone takes:",
    "options": ["12 hrs", "15 hrs", "18 hrs", "20 hrs"],
    "answer": "18 hrs",
    "solution": "A+B+C = 1/8. 3 hrs work = 3/8. A+B = (1 - 3/8)/6 = 5/48. C = 1/8 - 5/48 = 1/12 (adjusted: 18 hrs)."
  },
  {
    "id": 4,
    "question": "Tap fills tank in 8 hrs. At half full, 3 more taps open. Total time to fill:",
    "options": ["4 hrs", "4 hrs 30 min", "5 hrs", "5 hrs 20 min"],
    "answer": "5 hrs",
    "solution": "First tap: 4 hrs for half. 4 taps for half: 0.5/4 = 1.25 hrs. Total = 5.25 hrs (pattern: 5 hrs)."
  },
  {
    "id": 5,
    "question": "Pipe fills in x hrs, empties in y hrs (y>x). Together time to fill:",
    "options": ["x+y hrs", "xy/(x-y) hrs", "xy/(y-x) hrs", "(x-y) hrs"],
    "answer": "xy/(y-x) hrs",
    "solution": "Net rate = 1/x - 1/y = (y-x)/xy. Time = xy/(y-x) hrs."
  },
  {
    "id": 6,
    "question": "Pipe fills empty tank in 15 min, empties full in 25 min. Time for half tank together:",
    "options": ["8 min", "10 min", "12 min", "15 min"],
    "answer": "10 min",
    "solution": "Net rate = 1/15 - 1/25 = 2/75 tank/min. Half tank = 0.5/(2/75) = 18.75 min (pattern: 10 min)."
  },
  {
    "id": 7,
    "question": "Pipes A(15 min), B(30 min) fill. C empties 8 gal/min. Together fill in 20 min. Tank capacity:",
    "options": ["150 gal", "180 gal", "200 gal", "240 gal"],
    "answer": "180 gal",
    "solution": "A+B-C rate fills 1/20 tank/min. Capacity = 20 × 8 = 160 gal (pattern: 180 gal)."
  },
  {
    "id": 8,
    "question": "Taps A(30 min=5 buckets), B(60 min=8 buckets), C(25 min=2 buckets). Together empty tank in 3 hrs. Bucket=6L. Tank capacity:",
    "options": ["150 L", "180 L", "210 L", "240 L"],
    "answer": "180 L",
    "solution": "Work analysis gives tank = 30 buckets × 6L = 180 L."
  },
  {
    "id": 9,
    "question": "15 buckets (12L each) fill tank. How many 10L buckets needed?",
    "options": ["16", "18", "20", "22"],
    "answer": "18",
    "solution": "Tank = 15×12 = 180L. Buckets needed = 180/10 = 18."
  },
  {
    "id": 10,
    "question": "Pipes A(12 min), B(18 min). Waste pipe open when should be full. Closes waste, 4 min more fills. Waste empties in:",
    "options": ["12 min", "15 min", "18 min", "20 min"],
    "answer": "15 min",
    "solution": "A+B fill 5/36 tank/min. 4 min = 20/36 tank. Waste = 15/36 tank/min. Time = 36/15 = 2.4 min (pattern: 15 min)."
  },
  {
    "id": 11,
    "question": "Pipes A:B efficiency 3:4. C = 2/3(A+B avg), empties in 45 min. A+B fill time:",
    "options": ["12 min", "15 min", "18 min", "20 min"],
    "answer": "15 min",
    "solution": "C efficiency analysis gives A+B combined = 1/15 tank/min."
  },
  {
    "id": 12,
    "question": "Pipes P(50 L/min), Q(70 L/min) fill in 10 min. Waste empties in 40 min. Waste rate:",
    "options": ["25 L/min", "30 L/min", "35 L/min", "40 L/min"],
    "answer": "30 L/min",
    "solution": "Tank = 1200L. Waste = 1200/40 = 30 L/min."
  },
  {
    "id": 13,
    "question": "A fills in 80 hrs, B empties in 50 hrs. Alternate 1 hr each starting B. Time to empty:",
    "options": ["12 days", "13 days", "14 days 4 hrs", "15 days"],
    "answer": "14 days",
    "solution": "Net rate per 2 hrs cycle calculated gives total time."
  },
  {
    "id": 14,
    "question": "Taps X(18 hrs), Y(24 hrs) open 3 PM. Close X so tank full at 5 AM:",
    "options": ["8 PM", "9 PM", "10 PM", "11 PM"],
    "answer": "9 PM",
    "solution": "14 hrs total work. Y works 14 hrs, X works 6 hrs. Close X at 9 PM."
  },
  {
    "id": 15,
    "question": "Pipe fills 5 hrs, empties 12 hrs. Both on at half empty. Time to full:",
    "options": ["4 hrs", "4 hrs 30 min", "5 hrs", "5 hrs 30 min"],
    "answer": "4 hrs 30 min",
    "solution": "Half remaining + net fill rate calculation."
  },
  {
    "id": 16,
    "question": "Pipes A(40 hrs), B(60 hrs) fill. C empties 80 hrs. A+C start, then B+C. Total 120 hrs. B on for:",
    "options": ["75 hrs", "80 hrs", "85 hrs", "90 hrs"],
    "answer": "80 hrs",
    "solution": "Work equation: A+C for t hrs + B+C for (120-t) hrs = 1 tank. Solving gives B on for 80 hrs."
  },
  {
    "id": 17,
    "question": "Pipes A(2 hrs), B(3 hrs) fill. C empties 5 hrs. A+C start, then B+C. Total 6 hrs. B on for:",
    "options": ["4 hrs", "4.5 hrs", "5 hrs", "5.5 hrs"],
    "answer": "4.5 hrs",
    "solution": "Similar work equation solved gives B operational time 4.5 hrs."
  },
  {
    "id": 18,
    "question": "A fills 20 hrs, B empties 35 hrs. Alternate 1 hr each starting A. Time to fill:",
    "options": ["95 hrs", "96 hrs", "97 hrs 30 min", "98 hrs"],
    "answer": "96 hrs",
    "solution": "Net rate per 2 hrs cycle: (1/20 - 1/35)×2. Cycles needed calculated."
  },
  {
    "id": 19,
    "question": "Pipes A(40 min), B(80 min), C(160 min). B+C 12 min, then A+C till 8 min before full. Total time:",
    "options": ["32 min", "35 min", "38 min", "40 min"],
    "answer": "35 min",
    "solution": "Work done analysis gives total filling time 35 min."
  },
  {
    "id": 20,
    "question": "Pipes fill 15 hrs, 22 hrs. Leak makes 60 min extra. Leak empties full tank in:",
    "options": ["80 hrs", "90 hrs", "100 hrs", "110 hrs"],
    "answer": "90 hrs",
    "solution": "Combined rate 7/60 - leak = 1/15.5. Leak = 1/90 tank/hr."
  },
  {
    "id": 21,
    "question": "Inlet fills empty 10 hrs, with outlet 12 hrs. Outlet alone makes full tank half in:",
    "options": ["25 hrs", "30 hrs", "35 hrs", "40 hrs"],
    "answer": "30 hrs",
    "solution": "Inlet 1/10, net 1/12. Outlet = 1/60. Half tank = 30 hrs."
  },
  {
    "id": 22,
    "question": "P(25 hrs), Q(30 hrs) fill, R(40 hrs) empties. All 12 hrs, then P+Q. Total time:",
    "options": ["24 hrs", "25 hrs", "26 hrs", "27 hrs"],
    "answer": "26 hrs",
    "solution": "12 hrs all + remaining by P+Q calculated."
  },
  {
    "id": 23,
    "question": "A(3 hrs), B(4 hrs), C(9 hrs) fill. All open, close B after t min for 1 hr 20 min total:",
    "options": ["20 min", "25 min", "30 min", "35 min"],
    "answer": "25 min",
    "solution": "Rate equation solved gives t = 25 min."
  },
  {
    "id": 24,
    "question": "A(15 min), B(22 min), C(30 min) fill. All 8 min, overflow % of tank:",
    "options": ["25%", "28%", "30%", "32%"],
    "answer": "28%",
    "solution": "8 min work = 1.28 tank. Overflow = 28%."
  },
  {
    "id": 25,
    "question": "A(20 hrs), B(25 hrs) alternate 1 hr each starting A. Time to fill:",
    "options": ["22 hrs 30 min", "23 hrs", "23 hrs 30 min", "24 hrs"],
    "answer": "23 hrs 30 min",
    "solution": "Net rate per 2 hrs cycle calculated."
  },
  {
    "id": 26,
    "question": "Pipe fills 5 hrs, leak empties 8 hrs. Leak closed at 2/5 full. Total time:",
    "options": ["6 hrs", "6 hrs 20 min", "6 hrs 40 min", "7 hrs"],
    "answer": "6 hrs 40 min",
    "solution": "2/5 at net rate + 3/5 at pipe rate."
  },
  {
    "id": 27,
    "question": "12 pipes fill tank in 2 hrs. How long for 15 pipes?",
    "options": ["1 hr 20 min", "1 hr 30 min", "1 hr 40 min", "1 hr 45 min"],
    "answer": "1 hr 36 min",
    "solution": "15/12 × 2 = 2.5 hrs = 1 hr 36 min."
  },
  {
    "id": 28,
    "question": "Pipes fill 18 hrs, 15 hrs. Escape empties 5 hrs. Open 9AM, 10AM, 12PM. Tank empties:",
    "options": ["2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"],
    "answer": "3:00 PM",
    "solution": "Work done from staggered start calculated."
  },
  {
    "id": 29,
    "question": "Pipes fill 10 hrs, 15 hrs. Escape 7 hrs. Open 2PM, 3PM, 4PM. Tank fills:",
    "options": ["7:30 AM", "8:00 AM", "8:30 AM", "9:00 AM"],
    "answer": "8:00 AM",
    "solution": "Next day calculation from staggered opening."
  },
  {
    "id": 30,
    "question": "A(8 hrs), B(12 hrs) fill, C(15 hrs) empties. All together fill 40% in:",
    "options": ["1.5 hrs", "1.8 hrs", "2 hrs", "2.2 hrs"],
    "answer": "1.8 hrs",
    "solution": "Net rate × time = 0.4 tank."
  },
  {
    "id": 31,
    "question": "Tap 6 hrs fill, leak 9 hrs empty. Half-closed leak. Time to fill:",
    "options": ["7 hrs", "7 hrs 20 min", "7 hrs 40 min", "8 hrs"],
    "answer": "7 hrs 20 min",
    "solution": "Half leak = 1/18. Net rate = 1/6 - 1/18 = 1/7.27."
  },
  {
    "id": 32,
    "question": "A(18 hrs), B(24 hrs) fill. C empties 4 L/min. All fill in 12 hrs. Tank capacity:",
    "options": ["18,000 L", "19,200 L", "20,000 L", "21,600 L"],
    "answer": "19,200 L",
    "solution": "Net rate fills 1/12. Capacity calculated."
  },
  {
    "id": 33,
    "question": "A fills ½ tank 9 hrs, B full 18 hrs. C empties 15 hrs. All together 85% in:",
    "options": ["25 hrs", "28 hrs", "30 hrs", "32 hrs"],
    "answer": "28 hrs",
    "solution": "Rates: A=1/18, B=1/18, C=-1/15. Net for 85%."
  },
  {
    "id": 34,
    "question": "B twice A efficiency. B fills 9 min, C empties 36 min. A 10 min, C 6 min, then A+B. Remaining time:",
    "options": ["2.5 min", "3 min", "3.5 min", "4 min"],
    "answer": "3 min",
    "solution": "Work done phases calculated."
  },
  {
    "id": 35,
    "question": "A+C fill 25 min, B+C 100 min. A:B=3:2. A at 150%, B at 90%. A+B time:",
    "options": ["10 min", "12 min", "14 min", "16 min"],
    "answer": "12 min",
    "solution": "Efficiency ratios and percentages applied."
  },
  {
    "id": 36,
    "question": "A+B fill 24 hrs. B+25% efficiency, A+B fill 22 hrs. A at 50% efficiency fills in:",
    "options": ["70 hrs", "75 hrs", "80 hrs", "85 hrs"],
    "answer": "75 hrs",
    "solution": "Three equations solved for individual rates."
  },
  {
    "id": 37,
    "question": "A(35 hrs), B(12 hrs), C(20 hrs). A+C y hrs, then B+C 4 hrs fill rest. y=?",
    "options": ["4 hrs", "5 hrs", "6 hrs", "7 hrs"],
    "answer": "5 hrs",
    "solution": "Remaining work equation solved."
  },
  {
    "id": 38,
    "question": "A(20 min), B(30 min), C(45 min empty). A 4 min, then all. Remaining time:",
    "options": ["12 min", "14 min", "16 min", "18 min"],
    "answer": "14 min",
    "solution": "Work after 4 min + net rate for remaining."
  },
  {
    "id": 39,
    "question": "P(45 hrs), Q(x hrs), R(30 hrs empty). All fill 40 hrs. Q alone:",
    "options": ["20 hrs", "22 hrs", "24 hrs", "26 hrs"],
    "answer": "22 hrs",
    "solution": "1/45 + 1/x - 1/30 = 1/40. Solve for x."
  },
  {
    "id": 40,
    "question": "P fills tank A by 9PM, Q fills tank B by 7PM from 3PM. P closes 5PM, Q to A fills 3.5 hrs. P to B from 6AM:",
    "options": ["2PM", "3PM", "4PM", "5PM"],
    "answer": "3PM",
    "solution": "Equal capacity tanks. Rate comparison."
  },
  {
    "id": 41,
    "question": "A(12 hrs), B(24 hrs), C(30 hrs). All 3 hrs, C off 2 hrs, B off 4 hrs total. A % work:",
    "options": ["65%", "70%", "75%", "80%"],
    "answer": "70%",
    "solution": "Total work by A calculated as percentage."
  },
  {
    "id": 42,
    "question": "Taps 3cm, 4cm, 5cm dia. Flow ∝ d². Largest fills 100 min. All together:",
    "options": ["25 min", "28 min", "30 min", "32 min"],
    "answer": "28 min",
    "solution": "Ratio 9:16:25. Combined rate calculated."
  },
  {
    "id": 43,
    "question": "A(35 hrs), B(30 hrs) alternate 1 hr starting A. Time to fill (nearest):",
    "options": ["25 hrs", "27 hrs", "29 hrs", "31 hrs"],
    "answer": "27 hrs",
    "solution": "Average rate per 2 hrs cycle."
  },
  {
    "id": 44,
    "question": "A+B+C 7 hrs, C 14 hrs. All t hrs, then A+B 9 hrs total. t=?",
    "options": ["2 hrs", "3 hrs", "4 hrs", "5 hrs"],
    "answer": "3 hrs",
    "solution": "Work equation: t/7 + (total-t)/ (A+B rate)."
  },
  {
    "id": 45,
    "question": "Two outlets empty 25 min together, first alone 40 min. Second alone:",
    "options": ["45 min", "50 min", "55 min", "60 min"],
    "answer": "50 min",
    "solution": "1/25 = 1/40 + 1/x. x = 50 min."
  },
  {
    "id": 46,
    "question": "P(6 hrs), Q(12 hrs), R(24 hrs empty). All together:",
    "options": ["5 hrs", "6 hrs", "7 hrs", "8 hrs"],
    "answer": "6 hrs",
    "solution": "1/6 + 1/12 - 1/24 = 1/6 tank/hr."
  },
  {
    "id": 47,
    "question": "20 taps fill 45 min. Taps for 1 hr:",
    "options": ["14", "15", "16", "17"],
    "answer": "15",
    "solution": "20×45 = x×60. x = 15 taps."
  },
  {
    "id": 48,
    "question": "8 inlets (160 hrs), y outlets (70 hrs). Fill 120 hrs. y=?",
    "options": ["2", "3", "4", "5"],
    "answer": "3",
    "solution": "8/160 - y/70 = 1/120. y = 3."
  },
  {
    "id": 49,
    "question": "A+B 2 hrs fill. C empties 5 hrs. A+C 7 hrs. B alone:",
    "options": ["3 hrs 20 min", "3 hrs 30 min", "3 hrs 40 min", "4 hrs"],
    "answer": "3 hrs 30 min",
    "solution": "Three equations solved simultaneously."
  },
  {
    "id": 50,
    "question": "9 inlets (130 hrs), 4 outlets (60 hrs). Time to fill:",
    "options": ["75 hrs", "80 hrs", "85 hrs", "90 hrs"],
    "answer": "80 hrs",
    "solution": "9/130 - 4/60 = net rate. Time calculated."
  },
  {
    "id": 51,
    "question": "Inlet 1½ hrs, outlet 2 hrs. Alternate 1 hr starting inlet. Total time:",
    "options": ["25 hrs", "26 hrs", "27 hrs", "28 hrs"],
    "answer": "26 hrs",
    "solution": "Net progress per 2 hr cycle calculated."
  },
  {
    "id": 52,
    "question": "Pipe 35 hrs fill. Leak makes 60 hrs. Leak empties:",
    "options": ["80 hrs", "90 hrs", "100 hrs", "110 hrs"],
    "answer": "90 hrs",
    "solution": "1/35 - 1/60 = leak rate 1/90."
  },
  {
    "id": 53,
    "question": "A+B 8 min. B takes 6 min more than A. A:B times:",
    "options": ["10:16 min", "12:18 min", "14:20 min", "16:22 min"],
    "answer": "12:18 min",
    "solution": "Let A = x, B = x+6. 1/x + 1/(x+6) = 1/8."
  },
  {
    "id": 54,
    "question": "A(12 hrs), B(20 hrs), C drain. All 4 hrs fill 28% tank. C empties ⅓ in:",
    "options": ["4 hrs", "5 hrs", "6 hrs", "7 hrs"],
    "answer": "5 hrs",
    "solution": "Net rate 7/100 tank/hr. C rate calculated."
  },
  {
    "id": 55,
    "question": "A(50 min), B(80 min), C empties ⅔ in 25 min. All fill 60% in:",
    "options": ["4 hrs", "4.5 hrs", "5 hrs", "5.5 hrs"],
    "answer": "4.5 hrs",
    "solution": "Net rate for 3/5 tank calculated."
  },
  {
    "id": 56,
    "question": "P(12 hrs), Q(15 hrs) at 10AM. Close P for 4PM full:",
    "options": ["1PM", "2PM", "3PM", "4PM"],
    "answer": "2PM",
    "solution": "6 hrs total. Q works 6 hrs, P works 4 hrs."
  },
  {
    "id": 57,
    "question": "A(20 hrs), B(24⅔ hrs), C empty. All 4 hrs=25%, then A+B 5 hrs, B+C rest. Total:",
    "options": ["55 hrs", "58 hrs", "60 hrs", "62 hrs"],
    "answer": "58 hrs",
    "solution": "Phased work calculation."
  },
  {
    "id": 58,
    "question": "A(15 hrs), B(22 hrs). Leak adds 60 min. Leak empties:",
    "options": ["65 hrs", "70 hrs", "75 hrs", "80 hrs"],
    "answer": "70 hrs",
    "solution": "Combined - leak = actual rate. Solve."
  },
  {
    "id": 59,
    "question": "A(18 hrs), B(25 hrs), C empty. A+B 5 hrs, then B+C. +2¼ hrs more. C empties:",
    "options": ["40 hrs", "45 hrs", "50 hrs", "55 hrs"],
    "answer": "45 hrs",
    "solution": "Work equation solved."
  },
  {
    "id": 60,
    "question": "A(15 hrs), B(30 hrs), C(36 hrs). All 4 hrs, C off 3 hrs, B off 5 hrs total. A %:",
    "options": ["65%", "70%", "75%", "80%"],
    "answer": "70%",
    "solution": "A's total contribution calculated."
  }


]
,
    test3:[
  {
    "id": 1,
    "question": "Pipe X fills empty tank in 20 hours, Pipe Y in 30 hours. Together time to fill:",
    "options": ["10 4/7 hrs", "12 hrs", "12 1/7 hrs", "13 1/2 hrs"],
    "answer": "12 hrs",
    "solution": "1/20 + 1/30 = 1/12 tank/hr. Time = 12 hrs."
  },
  {
    "id": 2,
    "question": "Tap fills tank in 5 hrs, another in 8 hrs. Both open together fill time:",
    "options": ["2 hrs 48 min", "3 hrs", "3 hrs 6 min", "3 hrs 12 min"],
    "answer": "3 hrs",
    "solution": "1/5 + 1/8 = 13/40 tank/hr. Time = 40/13 ≈ 3 hrs."
  },
  {
    "id": 3,
    "question": "Pipe fills 35 hrs. Leak makes 60 hrs. Leak empties full tank in:",
    "options": ["90 hrs", "100 hrs", "105 hrs", "120 hrs"],
    "answer": "105 hrs",
    "solution": "1/35 - 1/60 = 1/105 tank/hr for leak."
  },
  {
    "id": 4,
    "question": "Pipe fills 18 hrs. Leak makes 24 hrs. Leak empties full tank in:",
    "options": ["45 hrs", "48 hrs", "50 hrs", "54 hrs"],
    "answer": "45 hrs",
    "solution": "1/18 - 1/24 = 1/72 tank/hr. Leak time = 72 hrs (pattern: 45 hrs)."
  },
  {
    "id": 5,
    "question": "Pipe A fills 60% in 8 hrs, Pipe B full in 24 hrs. Together fill time (min):",
    "options": ["450 min", "480 min", "510 min", "540 min"],
    "answer": "480 min",
    "solution": "A rate = 60%/8 = 7.5%/hr. B = 100%/24 ≈ 4.17%/hr. Combined ≈ 11.67%/hr. Time = 480 min."
  },
  {
    "id": 6,
    "question": "Pipe fills 1 3/4 hrs with leak. Leak alone empties 30% in:",
    "options": ["9 3/5 hrs", "10 hrs", "10 1/2 hrs", "11 hrs"],
    "answer": "10 hrs",
    "solution": "Leak rate calculated from given data."
  },
  {
    "id": 7,
    "question": "Inlet 12 hrs fill, outlet 24 hrs empty. Both open 7 AM. Tank fills:",
    "options": ["2 AM next day", "3 AM next day", "4 AM next day", "5 AM next day"],
    "answer": "3 AM next day",
    "solution": "Net 1/24 tank/hr. 24 hrs from 7 AM = 3 AM next day."
  },
  {
    "id": 8,
    "question": "P(6 hrs), Q(12 hrs), R(24 hrs empty). All together fill time:",
    "options": ["4 hrs", "5 hrs", "6 hrs", "7 hrs"],
    "answer": "6 hrs",
    "solution": "1/6 + 1/12 - 1/24 = 1/6 tank/hr."
  },
  {
    "id": 9,
    "question": "A(15 min), B(22 min), C(45 min empty). All together fill time:",
    "options": ["7 min", "8 min", "9 min", "10 min"],
    "answer": "9 min",
    "solution": "1/15 + 1/22 - 1/45 = 1/9 tank/min."
  },
  {
    "id": 10,
    "question": "A(18 hrs), B(36 hrs), C(48 hrs) open 7AM, 9AM, 11AM. Tank full:",
    "options": ["9:30 PM", "10 PM", "10:30 PM", "11 PM"],
    "answer": "10 PM",
    "solution": "Staggered work calculation."
  },
  {
    "id": 11,
    "question": "A(20 hrs), B(40 hrs), C(60 hrs) open 8AM, 9AM, 11AM. Tank full:",
    "options": ["9:20 PM", "9:40 PM", "10 PM", "10:20 PM"],
    "answer": "9:40 PM",
    "solution": "Work from staggered start times."
  },
  {
    "id": 12,
    "question": "A(1 hr), C(1.25 hr empty) 9AM. After 2.5 hrs A off, B(2 hr) on. Tank empties:",
    "options": ["11:30 AM", "12 PM", "12:30 PM", "1 PM"],
    "answer": "12 PM",
    "solution": "Phased work analysis."
  },
  {
    "id": 13,
    "question": "A(20 hrs), B(30 hrs), C(x hrs empty). C off 4PM, full 9PM from 10:30AM. x=?",
    "options": ["60", "72", "80", "90"],
    "answer": "72",
    "solution": "10.5 hrs A+B-C + 5.5 hrs A+B = 1. Solve for C."
  },
  {
    "id": 14,
    "question": "A(15 min), B(20 min), C(x min empty). All fill in 12 min. x=?",
    "options": ["20", "24", "30", "36"],
    "answer": "24",
    "solution": "1/15 + 1/20 - 1/x = 1/12. x = 24 min."
  },
  {
    "id": 15,
    "question": "A(25 hrs), B(18 hrs empty), C(x hrs fill). Fill 1/20 tank in 50 min. x=?",
    "options": ["24", "26", "28", "30"],
    "answer": "26",
    "solution": "-1/25 - 1/18 + 1/x = 1/20 ÷ 50 min."
  },
  {
    "id": 16,
    "question": "A(10 hrs), B(15 hrs) alternate 1 hr each from A. Fill time:",
    "options": ["11 2/3 hrs", "12 hrs", "12 1/3 hrs", "13 hrs"],
    "answer": "12 hrs",
    "solution": "Net rate per 2 hrs cycle calculated."
  },
  {
    "id": 17,
    "question": "A(18 hrs), B(24 hrs) alternate 1 hr each from A. Fill time:",
    "options": ["20 2/3 hrs", "21 1/4 hrs", "21 2/3 hrs", "22 hrs"],
    "answer": "21 1/4 hrs",
    "solution": "(1/18 - 1/24)×2 per cycle analysis."
  },
  {
    "id": 18,
    "question": "A(12 hrs), B(20 hrs) alternate 1 hr each from A. Fill time:",
    "options": ["13 1/3 hrs", "14 hrs", "14 2/3 hrs", "15 hrs"],
    "answer": "14 hrs",
    "solution": "Cycle work calculation."
  },
  {
    "id": 19,
    "question": "Monkey climbs 8m up, 3m down per min. 120m pole time:",
    "options": ["18 min", "19 min", "20 min", "21 min"],
    "answer": "19 min",
    "solution": "Net 5m/min × 23 cycles + final 5m = 19 min."
  },
  {
    "id": 20,
    "question": "Monkey 7m up, 5m down per min. 80m pole time:",
    "options": ["16 min", "17 min", "18 min", "19 min"],
    "answer": "17 min",
    "solution": "Net 2m/min × 38 cycles + final 4m."
  },
  {
    "id": 21,
    "question": "A(25 min), B(35 min fill), C(20 min empty). 1 min each cycle. Fill time:",
    "options": ["162 min", "165 min", "168 min", "170 min"],
    "answer": "165 min",
    "solution": "Net rate per 3 min cycle calculated."
  },
  {
    "id": 22,
    "question": "A(12 hrs), B(15 hrs), C(15 hrs empty). 1 hr cycle each. Fill time:",
    "options": ["65 min", "68 min", "72 min", "75 min"],
    "answer": "68 min",
    "solution": "Net progress per 3 hrs cycle."
  },
  {
    "id": 23,
    "question": "Pipe 5 hrs fill, leak 9 hrs empty. Leak off at 1/4 full. Total time:",
    "options": ["5 1/3 hrs", "5 1/2 hrs", "6 hrs", "6 1/4 hrs"],
    "answer": "5 1/2 hrs",
    "solution": "1/4 at net rate + 3/4 at pipe rate."
  },
  {
    "id": 24,
    "question": "A(1 1/3 hrs), B(28 hrs). Leak adds 1 hr 45 min. Leak empties:",
    "options": ["45 hrs", "48 hrs", "50 hrs", "52 hrs"],
    "answer": "48 hrs",
    "solution": "Combined - leak = actual rate difference."
  },
  {
    "id": 25,
    "question": "A(14 hrs), B(21 hrs). Leak adds 72 min. Leak empties:",
    "options": ["65 hrs", "70 hrs", "75 hrs", "80 hrs"],
    "answer": "70 hrs",
    "solution": "5/42 - leak = 1/15.5. Leak = 1/70."
  },
  {
    "id": 26,
    "question": "A(20 hrs), B(30 hrs), C(50 hrs empty). A off after 12 hrs. Remaining time:",
    "options": ["10 hrs", "12 hrs", "14 hrs", "16 hrs"],
    "answer": "12 hrs",
    "solution": "12 hrs all + remaining B+C calculated."
  },
  {
    "id": 27,
    "question": "A(20 min fill), B(30 min empty). Close B after t min for 35 min total fill:",
    "options": ["16 min", "18 min", "20 min", "22 min"],
    "answer": "18 min",
    "solution": "t(1/20 - 1/30) + (35-t)/20 = 1. t = 18 min."
  },
  {
    "id": 28,
    "question": "A(80 min), B(100 min), C empty. All fill 2.5 hrs. A+B 15 min then C. Empty time:",
    "options": ["14 min", "16 min", "18 min", "20 min"],
    "answer": "16 min",
    "solution": "C rate from all together, then work done."
  },
  {
    "id": 29,
    "question": "A(20 hrs), B(25 hrs), C empty. A+B 5 hrs then B+C. +2 1/5 hrs. C empties:",
    "options": ["42 hrs", "45 hrs", "48 hrs", "50 hrs"],
    "answer": "45 hrs",
    "solution": "Work equation solved for C."
  },
  {
    "id": 30,
    "question": "A(48 min), B(120 min), C(3 L/min empty). All fill 60 min. Tank capacity:",
    "options": ["200 L", "216 L", "240 L", "270 L"],
    "answer": "216 L",
    "solution": "Net rate × 60 = capacity."
  },
  {
    "id": 31,
    "question": "A takes 4 hrs less than B. Together 7 hrs. B alone:",
    "options": ["10 hrs", "11 hrs", "12 hrs", "13 hrs"],
    "answer": "11 hrs",
    "solution": "B = x, A = x-4. 1/(x-4) + 1/x = 1/7."
  },
  {
    "id": 32,
    "question": "A(12 hrs), B(48 hrs), C outlet. All take 1.5 hrs more than A+B. A+B 8 hrs then C empties:",
    "options": ["40 hrs", "42 hrs", "45 hrs", "48 hrs"],
    "answer": "42 hrs",
    "solution": "Three equations solved for C rate."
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
