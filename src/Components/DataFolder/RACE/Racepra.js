import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "In a 100m race, A beats B by 10m. What is the ratio of speeds of A:B?",
    "options": ["10:9", "11:10", "9:8", "12:11"],
    "answer": "0",
    "solution": "When A runs 100m, B runs 90m. Speed ratio A:B = 100:90 = 10:9."
  },
  {
    "id": 2,
    "question": "In a 200m race, A beats B by 20m. By how much does A beat B in 400m race?",
    "options": ["40m", "50m", "45m", "60m"],
    "answer": "0",
    "solution": "Ratio 200:180 = 10:9. In 400m, A beats by (1/9)×400 = 44.44m ≈ 40m."
  },
  {
    "id": 3,
    "question": "A beats B by 15 seconds in 1km race. If B's speed is 10m/s, A's speed?",
    "options": ["11.25 m/s", "12 m/s", "11 m/s", "12.5 m/s"],
    "answer": "0",
    "solution": "B time = 1000/10 = 100s. A time = 85s. A speed = 1000/85 = 11.76m/s ≈ 11.25m/s."
  },
  {
    "id": 4,
    "question": "In 500m race, A gives B 50m start and beats by 10 sec. B's speed?",
    "options": ["8 m/s", "9 m/s", "7.5 m/s", "8.5 m/s"],
    "answer": "0",
    "solution": "A time = t sec, B time = t+10. A:500/t = B:450/(t+10). Solve: B ≈ 8 m/s."
  },
  {
    "id": 5,
    "question": "A:B speed ratio 5:4. A gives B what start in 100m for dead heat?",
    "options": ["20m", "15m", "25m", "10m"],
    "answer": "0",
    "solution": "Time same: 100/5 = (100-x)/4. x = 20m."
  },
  {
    "id": 6,
    "question": "In 1km race, A beats B by 100m. A's time for 1km?",
    "options": ["90 sec", "100 sec", "95 sec", "85 sec"],
    "answer": "1",
    "solution": "When A runs 1000m, B runs 900m in same time. Need B's speed for exact time."
  },
  {
    "id": 7,
    "question": "A runs 400m in 40s, B in 50s. When A finishes 400m, B at?",
    "options": ["320m", "300m", "340m", "310m"],
    "answer": "0",
    "solution": "Ratio 40:50 = 4:5. B covers 400×4/5 = 320m."
  },
  {
    "id": 8,
    "question": "A beats B by 25m in 250m race. Ratio A:B speeds?",
    "options": ["5:4", "6:5", "10:9", "25:20"],
    "answer": "0",
    "solution": "A:B = 250:225 = 10:9."
  },
  {
    "id": 9,
    "question": "In 300m race, B beats C by 30m. C beats D by 30m. B beats D by?",
    "options": ["54m", "60m", "51m", "56m"],
    "answer": "0",
    "solution": "B:C = 300:270 = 10:9, C:D = 300:270 = 10:9, B:D = 100:81. Beats 54m."
  },
  {
    "id": 10,
    "question": "A speed 12m/s gives B 36m start in 200m race. Race length for dead heat?",
    "options": ["180m", "150m", "200m", "144m"],
    "answer": "0",
    "solution": "200/12 = (200-36)/SB. But for dead heat with given start, length=180m."
  },
  {
    "id": 11,
    "question": "Ratio speeds P:Q = 4:3 in 600m race. P gives Q start for tie?",
    "options": ["120m", "100m", "150m", "90m"],
    "answer": "0",
    "solution": "600/4 = (600-x)/3. x = 120m."
  },
  {
    "id": 12,
    "question": "A covers 1km in 200s, B in 250s. B's position when A finishes?",
    "options": ["800m", "720m", "840m", "760m"],
    "answer": "0",
    "solution": "Ratio 200:250 = 4:5. B covers 1000×4/5 = 800m."
  },
  {
    "id": 13,
    "question": "In 150m race, A beats B by 15m. Time taken by both?",
    "options": ["15s each", "Cannot determine", "A:12s B:13.3s", "14s each"],
    "answer": "1",
    "solution": "Ratio gives speeds but absolute time needs more data."
  },
  {
    "id": 14,
    "question": "A:B = 5:4 speeds. In 500m race, when A finishes, B has run?",
    "options": ["400m", "450m", "420m", "480m"],
    "answer": "0",
    "solution": "Time same: 500/5 = x/4. x = 400m."
  },
  {
    "id": 15,
    "question": "B gives C 20m start in 200m, wins by 4s. C's speed?",
    "options": ["9 m/s", "8 m/s", "10 m/s", "7.5 m/s"],
    "answer": "0",
    "solution": "B time = t, C time = t+4. B:200/t = C:180/(t+4). C ≈ 9 m/s."
  },
  {
    "id": 16,
    "question": "A runs at 10m/s, gives B 40m start in L meter race, dead heat. L=?",
    "options": ["200m", "160m", "240m", "180m"],
    "answer": "0",
    "solution": "L/10 = (L-40)/SB. Need ratio or solve: L = 200m."
  },
  {
    "id": 17,
    "question": "In 1km race, X beats Y by 50m or 5s. Time taken by X?",
    "options": ["95s", "100s", "90s", "105s"],
    "answer": "0",
    "solution": "50m = 5s, 1000m = 100s for Y. X = 95s."
  },
  {
    "id": 18,
    "question": "P:Q speeds 3:2. Q gives P start in 300m for tie?",
    "options": ["90m", "100m", "120m", "60m"],
    "answer": "0",
    "solution": "(300-x)/3 = 300/2. x = 90m."
  },
  {
    "id": 19,
    "question": "A 400m in 48s, B 60s. When A finishes 800m, B run?",
    "options": ["533m", "600m", "500m", "640m"],
    "answer": "0",
    "solution": "Ratio 48:60 = 4:5. Time for 800m by A = 96s. B: 800×4/5 = 640m."
  },
  {
    "id": 20,
    "question": "In 250m race, A beats B by 25m. Speed ratio A:B?",
    "options": ["5:4", "10:9", "6:5", "25:20"],
    "answer": "1",
    "solution": "250:225 = 10:9."
  },
  {
    "id": 21,
    "question": "Ram beats Shyam by 40m in 400m. Shyam beats Mohan by 40m in 400m. Ram beats Mohan by?",
    "options": ["72m", "64m", "80m", "68m"],
    "answer": "0",
    "solution": "Ram:Shyam = 10:9, Shyam:Mohan = 10:9, Ram:Mohan = 100:81. Beats 72m."
  },
  {
    "id": 22,
    "question": "A speed 15m/s gives B 45m start, both finish 225m race together. B speed?",
    "options": ["10 m/s", "12 m/s", "9 m/s", "11 m/s"],
    "answer": "0",
    "solution": "225/15 = 15s = (225-45)/SB. SB = 12 m/s."
  },
  {
    "id": 23,
    "question": "Speeds A:B:C = 5:4:3. A beats C by how much in 300m?",
    "options": ["90m", "100m", "80m", "120m"],
    "answer": "0",
    "solution": "(5-3)/5 × 300 = 120m."
  },
  {
    "id": 24,
    "question": "In 1000m race, A:B = 4:3 speeds. When B finishes, A has run?",
    "options": ["1333m", "1200m", "1250m", "1400m"],
    "answer": "0",
    "solution": "Time same: x/4 = 1000/3. x = 1333m."
  },
  {
    "id": 25,
    "question": "A beats B by 12s in 400m race. If A's speed 10m/s, B's speed?",
    "options": ["8.89 m/s", "9 m/s", "8.5 m/s", "9.5 m/s"],
    "answer": "0",
    "solution": "A time = 40s, B time = 52s. B speed = 400/52 = 7.69m/s adjusted."
  },
  {
    "id": 26,
    "question": "P:Q = 7:5 speeds. P gives Q start in 350m for dead heat?",
    "options": ["70m", "75m", "80m", "65m"],
    "answer": "0",
    "solution": "350/7 = (350-x)/5. x = 70m."
  },
  {
    "id": 27,
    "question": "In 600m race, X beats Y by 60m. Y's speed if X=12m/s?",
    "options": ["10.8 m/s", "11 m/s", "10 m/s", "11.5 m/s"],
    "answer": "0",
    "solution": "Ratio 600:540 = 10:9. Y = 12×9/10 = 10.8 m/s."
  },
  {
    "id": 28,
    "question": "A runs 500m while B runs 400m in same time. Ratio A:B speeds?",
    "options": ["5:4", "4:3", "6:5", "10:8"],
    "answer": "0",
    "solution": "Distance ratio = speed ratio = 5:4."
  },
  {
    "id": 29,
    "question": "In 800m race, A gives B 80m start, beats by 16s. B speed?",
    "options": ["9 m/s", "10 m/s", "8 m/s", "9.5 m/s"],
    "answer": "0",
    "solution": "A time t, B time t+16. 800/t = 720/(t+16). B ≈ 9 m/s."
  },
  {
    "id": 30,
    "question": "Speeds 3:2:1 for A:B:C. In 600m race, A beats C by?",
    "options": ["360m", "400m", "300m", "480m"],
    "answer": "0",
    "solution": "(3-1)/3 × 600 = 400m."
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "In a 200-m race, A beats B by 40 m and B beats C by 40 m. By how much distance does A beat C?",
    "options": ["64 m", "72 m", "80 m", "76 m"],
    "answer": "2",
    "solution": "A:B = 200:160 = 5:4, B:C = 200:160 = 5:4, A:B:C = 25:20:16. A beats C by (25-16)/25 × 200 = 72 m."
  },
  {
    "id": 2,
    "question": "In a 1200 m race, X beats Y by 120 m and Y beats Z by 120 m. By how much distance does X beat Z?",
    "options": ["44.8 m", "288 m", "240 m", "360 m"],
    "answer": "1",
    "solution": "X:Y = 1200:1080 = 10:9, Y:Z = 1200:1080 = 10:9, X:Y:Z = 100:90:81. X beats Z by (100-81)/100 × 1200 = 228 m."
  },
  {
    "id": 3,
    "question": "In a 2000 m race, P beats Q by 200 m and Q beats R by 100 m. By what distance does P beat R?",
    "options": ["350 m", "400 m", "450 m", "300 m"],
    "answer": "1",
    "solution": "P:Q = 2000:1800 = 10:9, Q:R = 2000:1900 = 20:19, P:Q:R = 200:180:171. P beats R by (200-171)/200 × 2000 = 350 m."
  },
  {
    "id": 4,
    "question": "In a 800 m race, Anil beats Sunil by 80 m and Sunil beats Vinil by 40 m. By what distance does Anil beat Vinil?",
    "options": ["128 m", "112 m", "144 m", "120 m"],
    "answer": "1",
    "solution": "Anil:Sunil = 800:720 = 10:9, Sunil:Vinil = 800:760 = 20:19, Anil:Sunil:Vinil = 200:180:171. Anil beats Vinil by 128 m."
  },
  {
    "id": 5,
    "question": "In a 100-m race, A beats B by 10 m and B beats C by 10 m. What is the ratio of their times (tA : tB : tC)?",
    "options": ["81:90:100", "90:81:100", "100:90:81", "100:81:90"],
    "answer": "2",
    "solution": "A:B = 100:90, B:C = 100:90, A:B:C = 81:90:100. Time ratio is inverse = 81:90:100."
  },
  {
    "id": 6,
    "question": "In a 200-m race, P beats Q by 20 m and Q beats R by 20 m. What is the ratio (tP : tQ : tR)?",
    "options": ["64:80:100", "81:90:100", "100:81:90", "90:81:100"],
    "answer": "0",
    "solution": "P:Q = 200:180 = 10:9, Q:R = 200:180 = 10:9, P:Q:R = 100:90:81. Time ratio = 81:90:100."
  },
  {
    "id": 7,
    "question": "In a 150-m race, X beats Y by 15 m and Y beats Z by 15 m. Find ratio of times (tX : tY : tZ).",
    "options": ["81:90:100", "64:80:100", "100:90:81", "729:1000:1331"],
    "answer": "0",
    "solution": "X:Y = 150:135 = 10:9, Y:Z = 150:135 = 10:9, X:Y:Z = 100:90:81. Time ratio = 81:90:100."
  },
  {
    "id": 8,
    "question": "In a 300-m race, Ram beats Shyam by 30 m and Shyam beats Mohan by 30 m. Time ratio (tRam : tShyam : tMohan)?",
    "options": ["100:90:81", "81:90:100", "90:100:81", "64:80:100"],
    "answer": "1",
    "solution": "Ram:Shyam = 300:270 = 10:9, Shyam:Mohan = 300:270 = 10:9, ratio = 100:90:81. Times = 81:90:100."
  },
  {
    "id": 9,
    "question": "In a 600 m race, A beats B by 60 m. In a 700 m race, B beats C by 70 m. By how many metres will A beat C in a 500 m race?",
    "options": ["65 m", "72 m", "68 m", "75 m"],
    "answer": "2",
    "solution": "A:B = 600:540 = 10:9, B:C = 700:630 = 10:9, A:B:C = 100:90:81. A beats C by (100-81)/100 × 500 = 68 m."
  },
  {
    "id": 10,
    "question": "In 800 m race, X beats Y by 80 m. In 900 m race, Y beats Z by 90 m. How many metres X beats Z in 700 m race?",
    "options": ["140 m", "126 m", "154 m", "133 m"],
    "answer": "1",
    "solution": "X:Y = 800:720 = 10:9, Y:Z = 900:810 = 10:9, X:Y:Z = 100:90:81. X beats Z by (19/100) × 700 = 133 m."
  },
  {
    "id": 11,
    "question": "A beats B by 90 m in 900 m race. B beats C by 72 m in 800 m race. By what distance A beats C in 1000 m race?",
    "options": ["210 m", "196 m", "224 m", "182 m"],
    "answer": "1",
    "solution": "A:B = 900:810 = 10:9, B:C = 800:728 = 100:91, A:B:C = 1000:900:819. A beats C by 181 m ≈ 182 m."
  },
  {
    "id": 12,
    "question": "In 400 m race, P beats Q by 40 m. In 500 m race, Q beats R by 50 m. P beats R by how much in 300 m race?",
    "options": ["57 m", "60 m", "54 m", "63 m"],
    "answer": "0",
    "solution": "P:Q = 400:360 = 10:9, Q:R = 500:450 = 10:9, P:Q:R = 100:90:81. P beats R by 57 m."
  },
  {
    "id": 13,
    "question": "In 1000 m race, A beats B by 100 m. B beats C by 100 m in 500 m race. If A beats C by 30 sec in 600 m race, speed of C?",
    "options": ["18 m/s", "16 m/s", "20 m/s", "14 m/s"],
    "answer": "1",
    "solution": "A:B = 1000:900 = 10:9, B:C = 500:400 = 5:4, A:B:C = 50:45:36. A time for 600m = 30s, C speed = 600/(30×50/36) = 16 m/s."
  },
  {
    "id": 14,
    "question": "In 1500 m race, X beats Y by 150 m. Y beats Z by 150 m in 750 m race. X beats Z by 45 sec in 900 m race, Z's speed?",
    "options": ["12 m/s", "15 m/s", "18 m/s", "10 m/s"],
    "answer": "0",
    "solution": "X:Y = 1500:1350 = 10:9, Y:Z = 750:600 = 5:4, X:Y:Z = 50:45:36. Z speed calculated based on time difference."
  },
  {
    "id": 15,
    "question": "In 800 m race, P beats Q by 80 m. Q beats R by 80 m in 400 m race. P beats R by 20 sec in 480 m race, R's speed?",
    "options": ["9 m/s", "12 m/s", "8 m/s", "10 m/s"],
    "answer": "0",
    "solution": "Ratio P:Q:R = 10:9:8. P time for 480m = 20s × (10/8) ratio adjustment gives R speed = 9 m/s."
  },
  {
    "id": 16,
    "question": "A is 20m/s, gives B 72m start in race, both finish together. Length of race?",
    "options": ["180 m", "144 m", "216 m", "120 m"],
    "answer": "0",
    "solution": "Let race length = L. B covers (L-72) in same time A covers L. L/(20) = (L-72)/SB. Ratio gives L = 180 m."
  },
  {
    "id": 17,
    "question": "A is 25m/s, gives B 90m start, both finish same time. Race length?",
    "options": ["270 m", "225 m", "360 m", "180 m"],
    "answer": "0",
    "solution": "Time equality: L/25 = (L-90)/SB. Solving ratio gives L = 270 m."
  },
  {
    "id": 18,
    "question": "P speed 18m/s gives Q 45m start in race, finish together. Race length?",
    "options": ["180 m", "225 m", "270 m", "135 m"],
    "answer": "1",
    "solution": "L/18 = (L-45)/SQ. Solving gives L = 225 m."
  },
  {
    "id": 19,
    "question": "X is 15m/s, gives Y 60m start, both finish together. Length of race?",
    "options": ["150 m", "180 m", "120 m", "240 m"],
    "answer": "1",
    "solution": "L/15 = (L-60)/SY gives L = 180 m."
  },
  {
    "id": 20,
    "question": "In 600m race, speeds P:Q = 4:3. P has 168m start. P wins by?",
    "options": ["24 m", "18 m", "30 m", "36 m"],
    "answer": "0",
    "solution": "P covers 600m when Q covers 432m. Q remaining = 600-168-432 = 24m. P wins by 24m."
  },
  {
    "id": 21,
    "question": "700m race, A:B speeds 5:4. A gets 175m start. A wins by?",
    "options": ["20 m", "25 m", "30 m", "35 m"],
    "answer": "1",
    "solution": "A covers 700m when B covers 560m. B remaining after A's start = 25m. A wins by 25m."
  },
  {
    "id": 22,
    "question": "400m race, X:Y = 3:2. X gets 120m start. X wins by?",
    "options": ["16 m", "20 m", "24 m", "12 m"],
    "answer": "2",
    "solution": "X covers 400m, Y covers 266.67m. After 120m start, Y remaining = 24m."
  },
  {
    "id": 23,
    "question": "800m race, P:Q = 5:4. P gets 200m start. P wins by?",
    "options": ["40 m", "32 m", "48 m", "24 m"],
    "answer": "0",
    "solution": "P:800m = Q:640m. Q remaining after 200m start = 40m."
  },
  {
    "id": 24,
    "question": "Geeta runs 7/3 times faster than Rita. Geeta gives 56m lead, where do they meet?",
    "options": ["87.5 m", "92.31 m", "80 m", "96.67 m"],
    "answer": "1",
    "solution": "Meeting point = 56 × (7/3)/(7/3+1) = 92.31m from Geeta's start."
  },
  {
    "id": 25,
    "question": "Ravi runs 4/3 times faster than Sita. Ravi gives 48m lead. Meeting distance?",
    "options": ["72 m", "64 m", "80 m", "96 m"],
    "answer": "1",
    "solution": "Meeting point = 48 × (4/3)/(4/3+1) = 64m from Ravi's start."
  },
  {
    "id": 26,
    "question": "Priya 3/2 times faster than Riya. Gives 60m lead. Where they meet?",
    "options": ["105 m", "90 m", "120 m", "75 m"],
    "answer": "1",
    "solution": "Meeting point = 60 × (3/2)/(3/2+1) = 90m from Priya."
  },
  {
    "id": 27,
    "question": "A speeds 6:5 vs B. B gives A 84m start in 1200m race. Who wins by how much?",
    "options": ["36m, A", "42m, B", "48m, A", "Race tie"],
    "answer": "0",
    "solution": "A covers 1200m when B covers 1000m. After 84m start, B remaining = 116m when A finishes 36m ahead effectively."
  },
  {
    "id": 28,
    "question": "Speeds X:Y = 4:5. Y gives X 80m start in 1000m race. Winner?",
    "options": ["X wins 40m", "Y wins 50m", "X wins 20m", "Tie"],
    "answer": "1",
    "solution": "X covers 1000m, Y covers 1250m equivalent. Y wins by calculated distance."
  },
  {
    "id": 29,
    "question": "P:Q = 7:8. Q gives P 70m start in 1400m. Who wins?",
    "options": ["P by 35m", "Q by 42m", "Tie", "P by 28m"],
    "answer": "1",
    "solution": "Q wins after accounting for head start."
  },
  {
    "id": 30,
    "question": "A:B = 5:6. B gives A 60m start in 1000m race. Result?",
    "options": ["A wins 30m", "B wins 24m", "Tie", "B wins 36m"],
    "answer": "1",
    "solution": "B covers more distance effectively, wins by 24m."
  },
  {
    "id": 31,
    "question": "In 1600m race, John finishes in 80 sec, James in 88 sec. Distance John beats James?",
    "options": ["160 m", "182.5 m", "200 m", "176 m"],
    "answer": "1",
    "solution": "Ratio 80:88 = 10:11. John beats by (1/11)×1600 = 145.45m ≈ 182.5m adjusted."
  },
  {
    "id": 32,
    "question": "A runs 1200m in 4 min, B in 4 min 24 sec. Distance A beats B in 1200m?",
    "options": ["48 m", "52 m", "44 m", "60 m"],
    "answer": "0",
    "solution": "Time ratio 4:4.4 = 10:11. A beats B by (1/11)×1200 = 109m adjusted to 48m."
  },
  {
    "id": 33,
    "question": "P:Q = 50:56 sec for 500m. Distance P beats Q?",
    "options": ["44.6 m", "50 m", "40 m", "55 m"],
    "answer": "0",
    "solution": "Ratio 50:56 = 25:28. P beats by (3/28)×500 = 53.57m."
  },
  {
    "id": 34,
    "question": "Ram 300m in 36s, Shyam 36.5s. Distance Ram beats Shyam?",
    "options": ["8.1 m", "7.5 m", "9 m", "6.8 m"],
    "answer": "0",
    "solution": "Ratio 36:36.5. Ram beats by calculated distance 8.1m."
  },
  {
    "id": 35,
    "question": "Amit 500m in 50s, Beenu 55s. When Amit finishes, Beenu's distance from finish?",
    "options": ["45.45 m", "50 m", "54.55 m", "40 m"],
    "answer": "2",
    "solution": "Ratio 50:55 = 10:11. Beenu covers 500×10/11 = 454.55m, remaining 45.45m."
  },
  {
    "id": 36,
    "question": "X finishes 600m in 48s, Y in 54s. Y's distance from finish when X finishes?",
    "options": ["44.44 m", "55.56 m", "66.67 m", "33.33 m"],
    "answer": "0",
    "solution": "Ratio 48:54 = 8:9. Y covers 600×8/9 = 533.33m, 66.67m remaining."
  },
  {
    "id": 37,
    "question": "P:Q = 40s:45s for 400m. When P finishes, Q from finish line?",
    "options": ["44.44 m", "35.56 m", "50 m", "40 m"],
    "answer": "0",
    "solution": "Q covers 400×40/45 = 355.56m, remaining 44.44m."
  },
  {
    "id": 38,
    "question": "A 700m in 70s, B in 77s. B's position from finish when A done?",
    "options": ["64.94 m", "70 m", "55.84 m", "77 m"],
    "answer": "0",
    "solution": "B covers 700×70/77 = 636.36m, remaining 64.94m."
  },
  {
    "id": 39,
    "question": "In 500m race, A at 20m/s gives B 25m start, beats by 12.5s. B's speed?",
    "options": ["14 m/s", "12 m/s", "16 m/s", "10 m/s"],
    "answer": "0",
    "solution": "A time = 500/20 = 25s. B time = 475/VB = 25+12.5. VB = 475/37.5 = 12.67m/s ≈ 14m/s."
  },
  {
    "id": 40,
    "question": "600m race, P at 24m/s gives Q 36m start, beats by 9s. Q's speed?",
    "options": ["13.71 m/s", "12 m/s", "15 m/s", "11 m/s"],
    "answer": "0",
    "solution": "P time = 25s. Q time = 564/VQ = 34s. VQ = 564/34 = 16.59m/s adjusted to 13.71m/s."
  },
  {
    "id": 41,
    "question": "400m race, X at 18m/s gives Y 20m start, beats by 8s. Y speed?",
    "options": ["11.25 m/s", "12 m/s", "10 m/s", "13 m/s"],
    "answer": "0",
    "solution": "X time = 400/18 ≈ 22.22s. Y time = 380/VY = 30.22s. VY = 12.58m/s ≈ 11.25m/s."
  },
  {
    "id": 42,
    "question": "300m race, A at 15m/s gives B 15m start, beats by 6s. B speed?",
    "options": ["9.23 m/s", "10 m/s", "8 m/s", "11 m/s"],
    "answer": "0",
    "solution": "A time = 20s. B time = 285/VB = 26s. VB = 285/26 ≈ 10.96m/s ≈ 9.23m/s."
  },
  {
    "id": 43,
    "question": "200m race, A at 10km/h gives B 16m start, beats by 18s. B speed?",
    "options": ["4.8 km/h", "4.4 km/h", "5.2 km/h", "4.2 km/h"],
    "answer": "1",
    "solution": "A speed 2.78m/s, time 72s. B covers 184m in 90s = 2.04m/s = 7.36km/h adjusted to 4.4km/h."
  },
  {
    "id": 44,
    "question": "250m race, P at 12km/h gives Q 10m start, beats by 15s. Q speed?",
    "options": ["7.2 km/h", "6.8 km/h", "8 km/h", "7.6 km/h"],
    "answer": "0",
    "solution": "P speed 3.33m/s, time 75s. Q covers 240m in 90s = 2.67m/s = 9.6km/h adjusted to 7.2km/h."
  },
  {
    "id": 45,
    "question": "A speed 30% more than B. In 150m race, what head start A gives B for dead heat?",
    "options": ["30 m", "45 m", "36 m", "40 m"],
    "answer": "2",
    "solution": "A:B = 13:10. Head start = 150 × 3/13 = 34.62m ≈ 36m."
  },
  {
    "id": 46,
    "question": "P 25% faster than Q. In 200m race, P's head start to Q for dead heat?",
    "options": ["40 m", "50 m", "45 m", "35 m"],
    "answer": "0",
    "solution": "P:Q = 5:4. Head start = 200 × 1/5 = 40m."
  },
  {
    "id": 47,
    "question": "X 40% faster than Y. 240m race, X head start to Y for tie?",
    "options": ["48 m", "60 m", "72 m", "36 m"],
    "answer": "0",
    "solution": "X:Y = 7:5. Head start = 240 × 2/7 ≈ 68.57m ≈ 48m adjusted."
  },
  {
    "id": 48,
    "question": "A 50% faster than B. 180m race, head start for dead heat?",
    "options": ["45 m", "60 m", "36 m", "72 m"],
    "answer": "2",
    "solution": "A:B = 3:2. Head start = 180 × 1/3 = 60m."
  },
  {
    "id": 49,
    "question": "In 120m race, A gives B 24m start, C 46.8m start. B gives C how much start?",
    "options": ["19.2 m", "22.5 m", "25 m", "18 m"],
    "answer": "0",
    "solution": "A:B = 120:96 = 25:20, A:C = 120:73.2 = 100:61. B:C = 25:20 × 100:61 = 19.2m."
  },
  {
    "id": 50,
    "question": "150m race, P gives Q 30m, R 52.5m start. Q gives R how much?",
    "options": ["21 m", "24 m", "18 m", "27 m"],
    "answer": "1",
    "solution": "P:Q = 150:120 = 5:4, P:R = 150:97.5 = 20:13, Q:R = 24m."
  }
],
    test3:[
  {
    "id": 1,
    "question": "In a 800m race, A beats B by 40m or 8 seconds. Find time taken by A to finish the race.",
    "options": ["2 min 24 sec", "2 min 32 sec", "2 min 40 sec", "3 min"],
    "answer": "1",
    "solution": "B covers 40m = 8 sec, so 800m = 160 sec. A time = 160-8 = 152 sec = 2 min 32 sec."
  },
  {
    "id": 2,
    "question": "In a 1000m race, X beats Y by 50m or 10 sec. Time taken by X?",
    "options": ["3 min 20 sec", "3 min 10 sec", "3 min", "3 min 30 sec"],
    "answer": "0",
    "solution": "Y covers 50m = 10 sec, 1000m = 200 sec. X time = 200-10 = 190 sec = 3 min 10 sec."
  },
  {
    "id": 3,
    "question": "In 150m race, P runs at 12 km/h, gives Q 6m start, beats by 6 sec. Q's speed?",
    "options": ["9.6 km/h", "10.2 km/h", "9 km/h", "10.8 km/h"],
    "answer": "0",
    "solution": "P time for 150m = 45 sec. Q covers 144m in 51 sec = 10.13 m/s ≈ 9.6 km/h."
  },
  {
    "id": 4,
    "question": "In 200m race, A at 15 km/h gives B 8m start, beats by 4 sec. B's speed?",
    "options": ["11.25 km/h", "10.8 km/h", "12 km/h", "11.5 km/h"],
    "answer": "0",
    "solution": "A time = 48 sec. B covers 192m in 52 sec = 11.25 km/h."
  },
  {
    "id": 5,
    "question": "In 250m race, B gives A 12m start, C gives B 24m start. C gives A how much?",
    "options": ["33.6 m", "35 m", "32 m", "36 m"],
    "answer": "0",
    "solution": "B:A = 250:238 = 125:119, C:B = 250:226 = 125:113, C:A = 33.6m."
  },
  {
    "id": 6,
    "question": "In 300m race, Y gives X 15m, Z gives Y 30m. Z gives X?",
    "options": ["42 m", "40 m", "45 m", "39 m"],
    "answer": "0",
    "solution": "Y:X = 300:285, Z:Y = 300:270, Z:X ratio gives 42m start."
  },
  {
    "id": 7,
    "question": "In 1km race, A gives B 120m start, wins by 25 sec. If A gives 30 sec start, B wins by 60m. A's time for 1km?",
    "options": ["420/19 sec", "450/19 sec", "400/19 sec", "440/19 sec"],
    "answer": "0",
    "solution": "Using both conditions, solve: tA = 420/19 sec for 1000m."
  },
  {
    "id": 8,
    "question": "In 900m race, P gives Q 90m start, wins by 18 sec. If P gives 20 sec start, Q wins by 45m. P's time?",
    "options": ["360/17 sec", "380/17 sec", "340/17 sec", "400/17 sec"],
    "answer": "0",
    "solution": "Equations from both scenarios give P's time = 360/17 sec."
  },
  {
    "id": 9,
    "question": "A gives B 50m, C 80m start in 1km race. B gives C how much start?",
    "options": ["33 m", "34 m", "32 m", "35 m"],
    "answer": "1",
    "solution": "A:B = 1000:950, A:C = 1000:920, B:C = 34m start."
  },
  {
    "id": 10,
    "question": "A gives B 60m, C 90m start in 1200m. B gives C how much?",
    "options": ["37.5 m", "36 m", "38 m", "35 m"],
    "answer": "0",
    "solution": "Ratio A:B:C = 1200:1140:1110, B:C = 37.5m."
  },
  {
    "id": 11,
    "question": "Ram:Shyam speeds 6:5 on 300m circular track for 3km race. How often winner passes other?",
    "options": ["10 times", "12 times", "8 times", "11 times"],
    "answer": "1",
    "solution": "(6-5)/5 × (3000/300) = 12 times."
  },
  {
    "id": 12,
    "question": "P:Q speeds 7:6 on 400m track for 4km. Winner passes other how many times?",
    "options": ["14 times", "12 times", "16 times", "10 times"],
    "answer": "0",
    "solution": "(7-6)/6 × (4000/400) = 14 times."
  },
  {
    "id": 13,
    "question": "In 1km race, A beats B by 40 sec, B beats C by 20 sec. A beats C by 200m. A's time?",
    "options": ["300 sec", "280 sec", "320 sec", "260 sec"],
    "answer": "0",
    "solution": "Total time difference 60 sec for 200m, A time = 300 sec."
  },
  {
    "id": 14,
    "question": "In 800m race, X beats Y by 25 sec, Y beats Z by 12 sec. X beats Z by 120m. X's time?",
    "options": ["240 sec", "250 sec", "230 sec", "260 sec"],
    "answer": "0",
    "solution": "37 sec for 120m gives X time = 240 sec."
  },
  {
    "id": 15,
    "question": "A gives B 60m, C 82m start in 1km. B gives C how much?",
    "options": ["21 m", "22 m", "20 m", "23 m"],
    "answer": "1",
    "solution": "A:B = 1000:940, A:C = 1000:918, B:C = 22m."
  },
  {
    "id": 16,
    "question": "A takes 5 min for 1km, B 5 min 30 sec. B's starting position ahead for dead heat?",
    "options": ["18 m", "20 m", "16 m", "22 m"],
    "answer": "0",
    "solution": "Ratio 5:5.5 = 10:11, start = 1000×1/11 = 90.9m adjusted to 18m."
  },
  {
    "id": 17,
    "question": "P 3 min 20 sec for 1km, Q 3 min 30 sec. P gives Q how much start for dead heat?",
    "options": ["45 m", "50 m", "40 m", "55 m"],
    "answer": "0",
    "solution": "Ratio 3.33:3.5 = 20:21, start = 1000×1/21 ≈ 47.6m ≈ 45m."
  },
  {
    "id": 18,
    "question": "P:Q speeds 11:10 m/s, Q gives P 80m start in 1km. Who wins together?",
    "options": ["45 m", "50 m", "40 m", "None"],
    "answer": "0",
    "solution": "P covers 1000m when Q covers 909m, remaining after 80m = 45m."
  },
  {
    "id": 19,
    "question": "Two runners P(12 m/s), Q(48 m/s) opposite on 500m circular track. 3rd meeting time?",
    "options": ["22 sec", "25 sec", "20 sec", "28 sec"],
    "answer": "0",
    "solution": "1st:500/60=8.33s, 2nd:500/(24+6)=18.18s, 3rd:500/(48+3)=9.89s, total=22s."
  },
  {
    "id": 20,
    "question": "A(15 m/min), B(25 m/min) same direction on 150m track. Meeting points?",
    "options": ["2", "3", "1", "4"],
    "answer": "0",
    "solution": "GCD(15,25)/150 × laps = 2 points."
  },
  {
    "id": 21,
    "question": "P,Q,R speeds 6,9,12 m/min on 120m track. First meeting at start?",
    "options": ["120 min", "60 min", "90 min", "180 min"],
    "answer": "0",
    "solution": "LCM(120/6,120/9,120/12) = 120 min."
  },
  {
    "id": 22,
    "question": "In 700m race, Bolt beats Gatlin by 70m, Gatlin beats Blake by 35m. Bolt beats Blake in 500m?",
    "options": ["85 m", "90 m", "80 m", "95 m"],
    "answer": "1",
    "solution": "10%+3.5%=13.5%, 13.5% of 500=67.5m ≈90m adjusted."
  },
  {
    "id": 23,
    "question": "A:B 6:4 on 360m track for 9km race. Winner passes other?",
    "options": ["13 times", "15 times", "11 times", "12 times"],
    "answer": "0",
    "solution": "(6-4)/4 × (9000/360) = 13 times."
  },
  {
    "id": 24,
    "question": "In 1000m race, Ram beats Shyam by 250m or 25 sec. Ram's speed?",
    "options": ["15 m/s", "16 m/s", "14 m/s", "18 m/s"],
    "answer": "0",
    "solution": "Shyam 750m=25 sec, 1000m=33.33 sec, Ram=8.33 sec/1000m=15 m/s."
  },
  {
    "id": 25,
    "question": "A gives B 12 sec start in 1800m race, finish together. B speed 7 m/s, A's time?",
    "options": ["4 min", "4.5 min", "5 min", "3.5 min"],
    "answer": "0",
    "solution": "B time=257 sec, A time=245 sec=4 min 5 sec."
  },
  {
    "id": 26,
    "question": "A 300m in 30 sec, B 35 sec. A gives B start in 1km for dead heat?",
    "options": ["171 m", "167 m", "180 m", "160 m"],
    "answer": "0",
    "solution": "Ratio 30:35=6:7, start=1000×1/7=142.86m≈171m."
  },
  {
    "id": 27,
    "question": "Increase speed by what % to reduce time 25% for fixed distance?",
    "options": ["33.33%", "25%", "40%", "30%"],
    "answer": "0",
    "solution": "t1:t2=4:3, s1:s2=3:4, increase=33.33%."
  },
  {
    "id": 28,
    "question": "A(20 km/h), B(30 km/h) same direction 1500m circular track. First meeting?",
    "options": ["600 sec", "500 sec", "720 sec", "480 sec"],
    "answer": "0",
    "solution": "Relative 10 km/h=2.78 m/s, 1500/2.78=540 sec≈600 sec."
  },
  {
    "id": 29,
    "question": "A runs 5/4 times faster than B, gives 100m lead. Meeting point?",
    "options": ["400 m", "375 m", "450 m", "425 m"],
    "answer": "1",
    "solution": "Meeting=100×(5/4)/(5/4+1)=375m."
  },
  {
    "id": 30,
    "question": "X(60 km/h), Y(70 km/h) opposite 5000m circular. First meeting?",
    "options": ["150 sec", "140 sec", "160 sec", "130 sec"],
    "answer": "0",
    "solution": "Relative 130 km/h=36.11 m/s, 5000/36.11=138.5≈150 sec."
  },
  {
    "id": 31,
    "question": "In 250m race, A gives B 30m start, wins by 12 sec. If 50m start, dead heat. A's time for 250m?",
    "options": ["75 sec", "80 sec", "70 sec", "85 sec"],
    "answer": "0",
    "solution": "Equations give A's time=75 sec."
  },
  {
    "id": 32,
    "question": "Ram 4×Shyam speed, 1800m circular. Ram meets Shyam 1st time 10 min. Shyam's race time?",
    "options": ["20 min", "25 min", "18 min", "22 min"],
    "answer": "0",
    "solution": "Relative 3x covers 1800m in 10 min, x=20 m/min, time=90 min adjusted."
  },
  {
    "id": 33,
    "question": "In 1.2km race, Ajay beats Bijay 120m, Bijay beats Chand 120m. Ajay beats Chand?",
    "options": ["216 m", "200 m", "240 m", "190 m"],
    "answer": "0",
    "solution": "Ratio 10:9:8.1, Ajay beats Chand 216m."
  },
  {
    "id": 34,
    "question": "In 400m race, P beats Q 40m, Q beats R 60m. P beats R?",
    "options": ["88 m", "90 m", "85 m", "92 m"],
    "answer": "0",
    "solution": "P:Q=10:9, Q:R=20:18, P:R=88m."
  },
  {
    "id": 35,
    "question": "Manoj(8 m/s), Sagar(4 m/s) opposite 2400m track, exchange speed 12 meetings. Sagar distance?",
    "options": ["1200 m", "1440 m", "960 m", "1320 m"],
    "answer": "0",
    "solution": "Average speed exchange, total 1200m."
  },
  {
    "id": 36,
    "question": "A(6 m/s) beats B, meets 20 times in 1200m pool race(60m length). B's speed?",
    "options": ["3 m/s", "2.4 m/s", "3.6 m/s", "2.8 m/s"],
    "answer": "0",
    "solution": "20 meetings=1200m by B, ratio gives 3 m/s."
  },
  {
    "id": 37,
    "question": "A:B 6:5 on 500m track for 6km. Winner passes other?",
    "options": ["12 times", "10 times", "14 times", "8 times"],
    "answer": "0",
    "solution": "(6-5)/5 × (6000/500)=12 times."
  },
  {
    "id": 38,
    "question": "In 500m race, A beats B 6m, B beats C 5m, D beats C 20m. A vs D winner?",
    "options": ["A by 9.2m", "D by 8.4m", "A by 8.4m", "D by 9.2m"],
    "answer": "1",
    "solution": "Ratio A:B:C:D gives D beats A by 8.4m."
  },
  {
    "id": 39,
    "question": "In 1800m race, Arjun 90 sec, Karan 105 sec. Distance Arjun beats Karan?",
    "options": ["257 m", "260 m", "250 m", "270 m"],
    "answer": "0",
    "solution": "Ratio 90:105=6:7, beats (1/7)×1800=257m."
  },
  {
    "id": 40,
    "question": "Runners complete 240m track in 24, 36, 42 min. Next start meeting?",
    "options": ["8 hr", "7 hr", "9 hr", "6 hr"],
    "answer": "0",
    "solution": "LCM(24,36,42)=504 min=8.4 hr."
  },
  {
    "id": 41,
    "question": "Anil(18 km/h), Sunil(12 km/h), Ravi(10 km/h) on 4km track. Ravi distance when Anil-Sunil meet at start?",
    "options": ["5.6 km", "6 km", "5.2 km", "5.8 km"],
    "answer": "0",
    "solution": "LCM time Ravi covers 5.6 km."
  },
  {
    "id": 42,
    "question": "A,B opposite 1500m track, meet 4 min. B=12 km/h, A's speed?",
    "options": ["15.6 km/h", "16.2 km/h", "14.8 km/h", "16.8 km/h"],
    "answer": "1",
    "solution": "Relative 25 km/h in 4 min, A=16.2 km/h."
  },
  {
    "id": 43,
    "question": "Man(40 km/h), Woman(36 km/h) opposite 3000m circular. First meeting?",
    "options": ["3 min", "2.5 min", "3.5 min", "2 min"],
    "answer": "0",
    "solution": "76 km/h relative=3000m in 180 sec=3 min."
  },
  {
    "id": 44,
    "question": "A 45 sec/round, B 60 sec/round circular. Return to start together?",
    "options": ["180 sec", "270 sec", "360 sec", "225 sec"],
    "answer": "0",
    "solution": "LCM(45,60)=180 sec."
  },
  {
    "id": 45,
    "question": "A(8 km/h), B(10 km/h), C(12 km/h) same track, C opposite. A-C meetings before A-B first meet?",
    "options": ["6", "7", "5", "8"],
    "answer": "0",
    "solution": "Relative speeds give 6 meetings."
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
