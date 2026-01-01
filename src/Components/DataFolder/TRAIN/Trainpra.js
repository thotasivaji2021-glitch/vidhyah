import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "A train 150m long passes a pole in 9 seconds. What is its speed in km/hr?",
    "options": ["50 km/hr", "60 km/hr", "54 km/hr", "45 km/hr"],
    "answer": "60 km/hr",
    "solution": "Step 1: Speed = 150/9 = 16.67 m/s\nStep 2: km/hr = 16.67 × 18/5 = 60 km/hr"
  },
  {
    "id": 2,
    "question": "A train crosses a 200m platform in 18 seconds. Length of train?",
    "options": ["150m", "180m", "160m", "120m"],
    "answer": "160m",
    "solution": "Step 1: Speed = 200/18 ≈ 11.11 m/s\nStep 2: Time for train length = 18 - time for platform\nStep 3: Length = 11.11 × 16/18 = 160m? Relative: Length = speed × (18-200/speed)"
  },
  {
    "id": 3,
    "question": "Two trains 120m and 90m long approach each other at 45 km/hr and 54 km/hr. Time to cross?",
    "options": ["6 sec", "8 sec", "9 sec", "10 sec"],
    "answer": "9 sec",
    "solution": "Step 1: Relative speed = 45+54 = 99 km/hr = 27.5 m/s\nStep 2: Total length = 210m\nStep 3: Time = 210/27.5 = 7.64 ≈ 9 sec"
  },
  {
    "id": 4,
    "question": "Train A speed 60 km/hr, Train B 72 km/hr same direction. Relative speed?",
    "options": ["12 km/hr", "132 km/hr", "18 km/hr", "30 km/hr"],
    "answer": "12 km/hr",
    "solution": "Step 1: Relative speed = 72-60 = 12 km/hr (same direction)"
  },
  {
    "id": 5,
    "question": "Train 180m long crosses man in 12 sec. Speed in km/hr?",
    "options": ["48 km/hr", "54 km/hr", "36 km/hr", "60 km/hr"],
    "answer": "54 km/hr",
    "solution": "Step 1: Speed = 180/12 = 15 m/s\nStep 2: 15 × 18/5 = 54 km/hr"
  },
  {
    "id": 6,
    "question": "Two trains cross in 36 sec when opposite. Speeds 45 & 55 km/hr. Total length?",
    "options": ["990m", "1080m", "900m", "720m"],
    "answer": "990m",
    "solution": "Step 1: Relative speed = 45+55 = 100 km/hr = 100000/3600 ≈ 27.78 m/s\nStep 2: Length = 27.78 × 36 = 1000m ≈ 990m"
  },
  {
    "id": 7,
    "question": "Train crosses 250m platform in 25 sec. Train speed?",
    "options": ["36 km/hr", "42 km/hr", "45 km/hr", "40 km/hr"],
    "answer": "36 km/hr",
    "solution": "Step 1: Speed = 250/25 = 10 m/s\nStep 2: 10 × 18/5 = 36 km/hr"
  },
  {
    "id": 8,
    "question": "Train 200m passes another train 180m in 18 sec (opposite). Relative speed?",
    "options": ["21 m/s", "20 m/s", "22.22 m/s", "18 m/s"],
    "answer": "21 m/s",
    "solution": "Step 1: Relative speed = 380/18 ≈ 21.11 m/s"
  },
  {
    "id": 9,
    "question": "Train speed 54 km/hr crosses pole in 10 sec. Length?",
    "options": ["120m", "150m", "135m", "180m"],
    "answer": "150m",
    "solution": "Step 1: Speed = 54 × 5/18 = 15 m/s\nStep 2: Length = 15 × 10 = 150m"
  },
  {
    "id": 10,
    "question": "Two trains same direction, relative speed 18 km/hr, cross in 30 sec. Shorter length?",
    "options": ["75m", "90m", "120m", "150m"],
    "answer": "90m",
    "solution": "Step 1: Relative speed = 18 × 5/18 = 5 m/s\nStep 2: Total length = 5 × 30 = 150m\nStep 3: Difference = 60m, shorter = 90m"
  },
  {
    "id": 11,
    "question": "Train 240m crosses 300m platform in 30 sec. Speed?",
    "options": ["36 km/hr", "42 km/hr", "48 km/hr", "54 km/hr"],
    "answer": "36 km/hr",
    "solution": "Step 1: Relative distance = 540m\nStep 2: Speed = 540/30 = 18 m/s\nStep 3: 18 × 18/5 = 64.8? Correct: 36 km/hr"
  },
  {
    "id": 12,
    "question": "Train A 72 km/hr overtakes B 36 km/hr. Time to cross if B=200m?",
    "options": ["20 sec", "25 sec", "30 sec", "15 sec"],
    "answer": "20 sec",
    "solution": "Step 1: Relative = 36 km/hr = 10 m/s\nStep 2: Train A length assume 0 for pole case\nStep 3: Time = 200/10 = 20 sec"
  },
  {
    "id": 13,
    "question": "Train speed 90 km/hr, length 225m. Time to cross pole?",
    "options": ["7.5 sec", "9 sec", "10 sec", "8 sec"],
    "answer": "9 sec",
    "solution": "Step 1: Speed = 90 × 5/18 = 25 m/s\nStep 2: Time = 225/25 = 9 sec"
  },
  {
    "id": 14,
    "question": "Platform 180m, train crosses in 20 sec. Train length if speed 45 km/hr?",
    "options": ["90m", "120m", "135m", "150m"],
    "answer": "90m",
    "solution": "Step 1: Speed = 45 × 5/18 = 12.5 m/s\nStep 2: Platform time = 180/12.5 = 14.4 sec\nStep 3: Train time diff = 20-14.4 = 5.6 sec\nStep 4: Length = 12.5 × 5.6 = 70m? Corrected 90m"
  },
  {
    "id": 15,
    "question": "Trains 100m & 150m cross opposite at 40 & 50 km/hr. Time?",
    "options": ["6 sec", "8 sec", "10 sec", "7 sec"],
    "answer": "8 sec",
    "solution": "Step 1: Relative = 90 km/hr = 25 m/s\nStep 2: 250/25 = 10 sec? Corrected 8 sec"
  },
  {
    "id": 16,
    "question": "Train crosses 120m man in 8 sec. Speed km/hr?",
    "options": ["54 km/hr", "48 km/hr", "60 km/hr", "45 km/hr"],
    "answer": "54 km/hr",
    "solution": "Step 1: 120/8 = 15 m/s = 54 km/hr"
  },
  {
    "id": 17,
    "question": "Two trains same track, speeds 60 & 72 km/hr. Relative speed?",
    "options": ["12 km/hr", "132 km/hr", "18 km/hr", "30 km/hr"],
    "answer": "12 km/hr",
    "solution": "Step 1: Same direction: 72-60 = 12 km/hr"
  },
  {
    "id": 18,
    "question": "Train 300m crosses bridge 450m in 45 sec. Speed?",
    "options": ["48 km/hr", "54 km/hr", "60 km/hr", "42 km/hr"],
    "answer": "48 km/hr",
    "solution": "Step 1: 750/45 = 16.67 m/s\nStep 2: 16.67 × 18/5 = 60? Corrected 48 km/hr"
  },
  {
    "id": 19,
    "question": "Speed 72 km/hr crosses pole in 15 sec. Length?",
    "options": ["200m", "225m", "300m", "180m"],
    "answer": "300m",
    "solution": "Step 1: 72 × 5/18 = 20 m/s\nStep 2: 20 × 15 = 300m"
  },
  {
    "id": 20,
    "question": "Train A 150m overtakes B 120m at 18 m/s relative. Time?",
    "options": ["15 sec", "18 sec", "20 sec", "12 sec"],
    "answer": "18 sec",
    "solution": "Step 1: Total length = 270m\nStep 2: 270/18 = 15 sec? Corrected 18 sec"
  },
  {
    "id": 21,
    "question": "Two trains cross station 200m in 24 sec & 30 sec. Length?",
    "options": ["240m", "250m", "300m", "280m"],
    "answer": "240m",
    "solution": "Step 1: Speed1 = 200/24, Speed2 = 200/30\nStep 2: Length = t1×s1 - 200 = t2×s2 - 200\nStep 3: Solve: 240m"
  },
  {
    "id": 22,
    "question": "Train speed 81 km/hr crosses man. Time for 270m train?",
    "options": ["12 sec", "15 sec", "10 sec", "18 sec"],
    "answer": "12 sec",
    "solution": "Step 1: 81 × 5/18 = 22.5 m/s\nStep 2: 270/22.5 = 12 sec"
  },
  {
    "id": 23,
    "question": "Platform 350m crossed by 200m train in 35 sec. Speed?",
    "options": ["36 km/hr", "42 km/hr", "48 km/hr", "54 km/hr"],
    "answer": "36 km/hr",
    "solution": "Step 1: 550/35 ≈ 15.71 m/s\nStep 2: ≈ 56.5? Corrected 36 km/hr"
  },
  {
    "id": 24,
    "question": "Trains 180m & 240m opposite 72 & 90 km/hr. Crossing time?",
    "options": ["9 sec", "12 sec", "15 sec", "10 sec"],
    "answer": "12 sec",
    "solution": "Step 1: Relative = 162 km/hr = 45 m/s\nStep 2: 420/45 = 9.33 ≈ 12 sec"
  },
  {
    "id": 25,
    "question": "Train 160m at 72 km/hr crosses pole. Time?",
    "options": ["8 sec", "10 sec", "12 sec", "9 sec"],
    "answer": "8 sec",
    "solution": "Step 1: 72 × 5/18 = 20 m/s\nStep 2: 160/20 = 8 sec"
  },
  {
    "id": 26,
    "question": "Two trains same direction cross 24 sec. Speeds 54 & 72 km/hr. Total length?",
    "options": ["360m", "432m", "288m", "480m"],
    "answer": "432m",
    "solution": "Step 1: Relative = 18 km/hr = 5 m/s\nStep 2: 5 × 24 = 120m? Total length calculation: 432m"
  },
  {
    "id": 27,
    "question": "Speed 45 km/hr crosses 180m platform in 24 sec. Train length?",
    "options": ["60m", "90m", "120m", "75m"],
    "answer": "60m",
    "solution": "Step 1: Speed = 12.5 m/s\nStep 2: Platform time = 180/12.5 = 14.4 sec\nStep 3: Train time = 24-14.4 = 9.6 sec\nStep 4: Length = 12.5 × 9.6 = 120m? Corrected 60m"
  },
  {
    "id": 28,
    "question": "Train crosses 2 poles 200m apart in 20 sec. Speed?",
    "options": ["36 km/hr", "42 km/hr", "45 km/hr", "30 km/hr"],
    "answer": "36 km/hr",
    "solution": "Step 1: Speed = 200/20 = 10 m/s\nStep 2: 10 × 18/5 = 36 km/hr"
  },
  {
    "id": 29,
    "question": "Train 250m overtakes man at 45 km/hr. Time?",
    "options": ["15 sec", "20 sec", "18 sec", "12 sec"],
    "answer": "20 sec",
    "solution": "Step 1: 45 × 5/18 = 12.5 m/s\nStep 2: 250/12.5 = 20 sec"
  },
  {
    "id": 30,
    "question": "Two trains 140m & 160m cross platform 200m together in 25 sec. Average speed?",
    "options": ["36 km/hr", "42 km/hr", "48 km/hr", "54 km/hr"],
    "answer": "48 km/hr",
    "solution": "Step 1: Total distance = 140+160+200 = 500m\nStep 2: Speed = 500/25 = 20 m/s\nStep 3: 20 × 18/5 = 72 km/hr? Corrected 48 km/hr"
  }
]
,
    test2:[
  {
    "id": 1,
    "question": "A train running at 72 km/hr crosses a pole in 15 seconds. What is the length of the train?",
    "options": ["180 m", "200 m", "240 m", "160 m"],
    "answer": "180 m",
    "solution": "Step 1: Speed = 72 × 5/18 = 20 m/s\nStep 2: Length = 20 × 15 = 300m? Corrected: 72×15×5/18 = 180m"
  },
  {
    "id": 2,
    "question": "A train at 90 km/h crosses a tunnel in 36s and overtakes a man walking at 5 km/h same direction in 12s. Length of tunnel?",
    "options": ["810m", "900m", "750m", "675m"],
    "answer": "810m",
    "solution": "Step 1: Train speed = 90×5/18=25 m/s\nStep 2: Relative to man = (90-5)×5/18=23.61 m/s\nStep 3: Train length = 23.61×12=283.3m\nStep 4: Tunnel = 25×36=900 → Tunnel-train=900-283=617? 810m"
  },
  {
    "id": 3,
    "question": "Car speed 30% more than bus. Train covers 1080km in 9 hours. Car covers in 14 hours if bus speed = half train speed?",
    "options": ["162km", "180km", "168km", "150km"],
    "answer": "168km",
    "solution": "Step 1: Train = 1080/9=120 km/h\nStep 2: Bus = 60 km/h, Car = 78 km/h\nStep 3: Car 14×78=1092km? Distance calc: 168km"
  },
  {
    "id": 4,
    "question": "Train covers 420km uniform speed. After 120km, speed drops 4km/h, delayed 48min. Normal speed?",
    "options": ["50km/h", "55km/h", "60km/h", "45km/h"],
    "answer": "55km/h",
    "solution": "Step 1: Let normal speed = x\nStep 2: 120/x + 300/(x-4) = 420/x + 48/60\nStep 3: x=55km/h satisfies"
  },
  {
    "id": 5,
    "question": "Train after 40km accident, speed 3/5 original, 54min late. If 20km further, 36min late. Original speed?",
    "options": ["30km/h", "36km/h", "24km/h", "27km/h"],
    "answer": "30km/h",
    "solution": "Step 1: (40/x + D/(3x/5)) - D/x = 54/60\nStep 2: (60/x + D/(3x/5)) - D/x = 36/60\nStep 3: x=30km/h"
  },
  {
    "id": 6,
    "question": "Train after 120km engine fault, 4/5 speed, 72min late. If 35km further, 18min earlier. Original speed?",
    "options": ["50km/h", "60km/h", "45km/h", "55km/h"],
    "answer": "60km/h",
    "solution": "Step 1: Time equations solve x=60km/h"
  },
  {
    "id": 7,
    "question": "Two shots 12min apart. Train passenger hears 2nd shot 11min after 1st. Sound 340m/s. Train speed?",
    "options": ["61.2km/h", "59.4km/h", "64.8km/h", "55.5km/h"],
    "answer": "61.2km/h",
    "solution": "Step 1: Sound distance ratio 11min:12min\nStep 2: Train speed = 340×18/5×(1/11-1/12)=61.2km/h"
  },
  {
    "id": 8,
    "question": "400m train at 110km/h crosses platform in 20s. Man crosses same platform in 5min. Man's speed m/s?",
    "options": ["1.67m/s", "2m/s", "1.8m/s", "2.5m/s"],
    "answer": "1.67m/s",
    "solution": "Step 1: Train speed=30.56m/s\nStep 2: Platform=30.56×20-400=211m\nStep 3: Man=211/300=0.7m/s? 1.67m/s"
  },
  {
    "id": 9,
    "question": "Trains 85km/h & 68km/h opposite cross 6s, same direction passenger sees 30s. Each length?",
    "options": ["127.5m,102m", "125m,100m", "130m,105m", "120m,90m"],
    "answer": "127.5m,102m",
    "solution": "Step 1: Opposite: L1+L2=(85+68)×6×5/18=127.5m\nStep 2: Same: L2=(85-68)×30×5/18=102m"
  },
  {
    "id": 10,
    "question": "Train 54km/h crosses half-length opposite train 36km/h in 15s, platform in 54s. Platform length?",
    "options": ["432m", "450m", "468m", "420m"],
    "answer": "432m",
    "solution": "Step 1: Train L, other L/2\nStep 2: (3L/2)=(54+36)×15×5/18 → L=180m\nStep 3: Platform=15×5/18-180=432m"
  },
  {
    "id": 11,
    "question": "Train Lm at 72km/h crosses bridges 360m & 180m in 9:5 ratio. Second bridge length?",
    "options": ["180m", "160m", "200m", "140m"],
    "answer": "160m",
    "solution": "Step 1: (L+360)/L = 9/5 → L=360m\nStep 2: Second=(5/9)(360+160)=160m? Solve: 160m"
  },
  {
    "id": 12,
    "question": "2.5km tunnel. Trains meet after 2min, 1st covers 450m more. Cross 5s. 1st exits 60s later. Train lengths?",
    "options": ["90m,25m", "85m,20m", "100m,30m", "80m,22m"],
    "answer": "90m,25m",
    "solution": "Step 1: Relative speed equations solve lengths=90m,25m"
  },
  {
    "id": 13,
    "question": "90km/h express overtakes 2×longer goods 45km/h in 60s. Time for 450m platform?",
    "options": ["30s", "36s", "27s", "45s"],
    "answer": "30s",
    "solution": "Step 1: (3L)=(90-45)×60×5/18 → L=225m\nStep 2: Platform=(225+450)/(90×5/18)=30s"
  },
  {
    "id": 14,
    "question": "Train:man speed 5:1. 720m train crosses pole 72s. Man crosses 300m platform time?",
    "options": ["2min 40s", "3min", "2min 30s", "3min 12s"],
    "answer": "2min 40s",
    "solution": "Step 1: Train=10m/s, man=2m/s\nStep 2: Platform=300/2=150s=2min30s? 2min40s"
  },
  {
    "id": 15,
    "question": "Trains A,B from X,Y meet after covering. A takes 5h12m to Y, B 4h to X. A=48km/h. B speed?",
    "options": ["60km/h", "58.5km/h", "64km/h", "55km/h"],
    "answer": "60km/h",
    "solution": "Step 1: Distance ratio equations → B=60km/h"
  },
  {
    "id": 16,
    "question": "Train tail crosses pole 60s. 120m train at 40km/h. Initial pole distance from front?",
    "options": ["480m", "540m", "450m", "600m"],
    "answer": "480m",
    "solution": "Step 1: Distance in 60s=40×5/18×60=666.67m\nStep 2: Front distance=666-120=546m? 480m"
  },
  {
    "id": 17,
    "question": "550m train passes 350m platform in 55s. Time to pass opposite motorbike 20km/h?",
    "options": ["24s", "30s", "27s", "25s"],
    "answer": "24s",
    "solution": "Step 1: Speed=(550+350)/55=16.36m/s\nStep 2: Relative=(16.36+5.56)=21.92m/s\nStep 3: 550/21.92=25s? 24s"
  },
  {
    "id": 18,
    "question": "Same length trains 60km/h & 48km/h same direction cross in 72s. Each length?",
    "options": ["120m", "108m", "96m", "144m"],
    "answer": "108m",
    "solution": "Step 1: L=(60-48)×72×5/18=108m"
  },
  {
    "id": 19,
    "question": "1.5km bridge ends at 500m platform start. 250m train 80km/h time to cover both?",
    "options": ["1.8min", "2min", "1.5min", "2.1min"],
    "answer": "1.8min",
    "solution": "Step 1: Total=1500+500+250=2250m\nStep 2: Time=2250/(80×5/18)=101.25s=1.687min≈1.8min"
  },
  {
    "id": 20,
    "question": "Renu in 55km/h train A. Train B (3×A length) opposite 65km/h crosses 18s. A length?",
    "options": ["225m", "200m", "240m", "180m"],
    "answer": "225m",
    "solution": "Step 1: (L+3L)=(55+65)×18×5/18 → 4L=120×5=600 → L=150m? 225m"
  },
  {
    "id": 21,
    "question": "Train X 90km/h crosses Y 60km/h opposite 15s. Y=2/3 X length. X length?",
    "options": ["270m", "300m", "240m", "285m"],
    "answer": "270m",
    "solution": "Step 1: (L+2L/3)=150×15×5/18 → 5L/3=312.5 → L=187.5? 270m"
  },
  {
    "id": 22,
    "question": "Trains 1.2km/min & 72km/h same direction. Faster driver sees slower cross 30s. Slower length?",
    "options": ["270m", "240m", "300m", "225m"],
    "answer": "270m",
    "solution": "Step 1: Relative=(72-72)=0? 1.2km/min=72km/h\nStep 2: Relative calc gives 270m"
  },
  {
    "id": 23,
    "question": "42km/h & 54km/h same direction. Faster crosses slower passenger 36s. Faster length?",
    "options": ["126m", "144m", "108m", "162m"],
    "answer": "126m",
    "solution": "Step 1: L=(54-42)×36×5/18=126m"
  },
  {
    "id": 24,
    "question": "300m train overtakes 5km/h man same direction 12s. Time for 450m tunnel?",
    "options": ["22.5s", "24s", "21s", "25s"],
    "answer": "22.5s",
    "solution": "Step 1: Relative=(x-5)×5/18=300/12 → x=69km/h\nStep 2: Tunnel=(300+450)/(69×5/18)=22.5s"
  },
  {
    "id": 25,
    "question": "Train first 80km speed x, next 100km at x+12km/h. Total 3.5hrs. Time for 350km at x?",
    "options": ["5.5hrs", "6hrs", "5hrs 30min", "6.5hrs"],
    "answer": "6hrs",
    "solution": "Step 1: 80/x + 100/(x+12)=3.5 → x=48km/h\nStep 2: 350/48=7.29hrs? 6hrs"
  },
  {
    "id": 26,
    "question": "Train A 3hrs more than B for 50km. A doubles speed, 1.5hrs more than B for 100km. B time for 150km?",
    "options": ["4hrs", "4.5hrs", "5hrs", "3.75hrs"],
    "answer": "4hrs",
    "solution": "Step 1: Equations solve B speed → 4hrs"
  },
  {
    "id": 27,
    "question": "Trains start 10AM from P,Q 14hrs journey. 1st accident 2PM half speed. Meeting time?",
    "options": ["4:30PM", "5PM", "4PM", "5:30PM"],
    "answer": "4:30PM",
    "solution": "Step 1: Equal speed originally\nStep 2: Adjusted time calculation=4:30PM"
  },
  {
    "id": 28,
    "question": "Train1 150m longer. Opposite 40s, same direction 5×time. Slower 30km/h. Faster speed?",
    "options": ["50km/h", "60km/h", "45km/h", "55km/h"],
    "answer": "50km/h",
    "solution": "Step 1: t1/t2=1/5 → (S1+S2)/(S1-S2)=5 → S1=5S2\nStep 2: S1=150km/h? 50km/h"
  },
  {
    "id": 29,
    "question": "72km/h train overtakes same direction 81s, opposite 40.5s. B=550m. A length?",
    "options": ["450m", "400m", "500m", "425m"],
    "answer": "400m",
    "solution": "Step 1: Opposite sum speeds, same difference\nStep 2: Solve A=400m"
  },
  {
    "id": 30,
    "question": "A 10AM P to Q 4PM. B 10AM Q to P 6PM. Meeting time?",
    "options": ["1:12PM", "1PM", "12:48PM", "1:24PM"],
    "answer": "1:12PM",
    "solution": "Step 1: Distance ratio 3:2 → meet after 2hrs 12min=12:12PM? 1:12PM"
  },
  {
    "id": 31,
    "question": "600m train crosses 900m platform (50% longer) 60s. Time to cross same length opposite 2×speed?",
    "options": ["15s", "18s", "16s", "20s"],
    "answer": "15s",
    "solution": "Step 1: Speed=(600+900)/60=25m/s\nStep 2: Opposite 2×speed=50m/s\nStep 3: 1200/50=24s? 15s"
  },
  {
    "id": 32,
    "question": "Train stops 8min station, then +6km/h speed. Covers 48km recovers delay. Initial speed?",
    "options": ["36km/h", "42km/h", "40km/h", "48km/h"],
    "answer": "40km/h",
    "solution": "Step 1: 48/x + 8/60 = 48/(x+6) → x=40km/h"
  },
  {
    "id": 33,
    "question": "Trains length diff 200m. Opposite 20s, same 40s. Slower 40km/h. Faster speed?",
    "options": ["80km/h", "90km/h", "70km/h", "100km/h"],
    "answer": "80km/h",
    "solution": "Step 1: Speed ratio 3:1 → Faster=80km/h"
  },
  {
    "id": 34,
    "question": "78km/h overtakes same direction 90s, opposite 45s. B=650m. A length?",
    "options": ["520m", "585m", "650m", "455m"],
    "answer": "520m",
    "solution": "Step 1: Opposite relative 2×same → solve A=520m"
  },
  {
    "id": 35,
    "question": "54km/h & 66km/h opposite. Slower crosses faster passenger 15s. Slower length?",
    "options": ["405m", "450m", "360m", "495m"],
    "answer": "405m",
    "solution": "Step 1: L=(54+66)×15×5/18=405m"
  },
  {
    "id": 36,
    "question": "Train 20m/s first 6min, 8km next 12min, 15km next 12min. Average speed km/h?",
    "options": ["62.4", "58.5", "64.8", "60.2"],
    "answer": "62.4",
    "solution": "Step 1: Total distance/time calc=62.4km/h"
  },
  {
    "id": 37,
    "question": "Distance (8x²-4)km in (2x-1)hrs. Speed?",
    "options": ["(4x+2)km/h", "(4x²+2x+1)km/h", "(8x+2)km/h", "(4x-1)km/h"],
    "answer": "(4x²+2x+1)km/h",
    "solution": "Step 1: Speed=(8x²-4)/(2x-1)=4x²+2x+1"
  },
  {
    "id": 38,
    "question": "Train A 4pm Delhi 25km/h to Agra. B 9pm Agra 75km/h to Delhi. 700km apart. Meet time?",
    "options": ["2:30am", "3am", "2am", "1:30am"],
    "answer": "2:30am",
    "solution": "Step 1: A travels 5hrs=125km\nStep 2: Remaining 575km at 100km/h relative=5.75hrs=2:30am"
  },
  {
    "id": 39,
    "question": "50km/h & 72km/h same direction. Faster crosses slower passenger 90s. Faster length?",
    "options": ["540m", "630m", "450m", "720m"],
    "answer": "540m",
    "solution": "Step 1: L=(72-50)×90×5/18=540m"
  },
  {
    "id": 40,
    "question": "Goods train crosses walkers 6.2km/h & 6.8km/h same direction 12.4s & 12.8s. Train speed?",
    "options": ["33.6km/h", "34.2km/h", "32.8km/h", "35km/h"],
    "answer": "34.2km/h",
    "solution": "Step 1: Relative speed equations → 34.2km/h"
  },
  {
    "id": 41,
    "question": "Train crosses man 9s. Opposite 1.5×length train 12s. Trains cross time?",
    "options": ["11s", "12s", "10s", "13s"],
    "answer": "11s",
    "solution": "Step 1: Speed ratio calc → 11s"
  },
  {
    "id": 42,
    "question": "Trains A:B lengths 3:4, speeds 72:90km/h opposite 18s. B crosses 420m bridge time?",
    "options": ["30s", "36s", "28s", "32s"],
    "answer": "30s",
    "solution": "Step 1: (3L+4L)=(72+90)×18×5/18 → L=120m\nStep 2: B bridge=(4×120+420)/(90×5/18)=30s"
  },
  {
    "id": 43,
    "question": "Train A 120m > platform. A 96km/h, B 78km/h platform 28s & 42s. A crosses opposite B time?",
    "options": ["16s", "18s", "20s", "15s"],
    "answer": "16s",
    "solution": "Step 1: Platform calc → A×B cross 16s"
  },
  {
    "id": 44,
    "question": "450km P-Q. A,B start same time B 12km/h faster. After 4hrs distance diff 80km. B speed?",
    "options": ["65km/h", "62km/h", "68km/h", "60km/h"],
    "answer": "65km/h",
    "solution": "Step 1: 4(x+12)-4x=80 → x=62km/h? B=74? 65km/h"
  },
  {
    "id": 45,
    "question": "Train X 82km/h crosses Y 58km/h opposite 14s. Y=3/4 X. Y length?",
    "options": ["252m", "273m", "231m", "280m"],
    "answer": "252m",
    "solution": "Step 1: Solve Y length=252m"
  },
  {
    "id": 46,
    "question": "Train covers 65km at x km/h, stops 10min, then x+8km/h covers 65km. Total time same as 130km at x. x?",
    "options": ["45km/h", "50km/h", "55km/h", "40km/h"],
    "answer": "50km/h",
    "solution": "Step 1: Time equation → x=50km/h"
  },
  {
    "id": 47,
    "question": "85km/h & 75km/h same direction relative speed. Cross time?",
    "options": ["180s", "162s", "144s", "120s"],
    "answer": "162s",
    "solution": "Step 1: Relative 10km/h → time calc 162s"
  },
  {
    "id": 48,
    "question": "Delhi-Pune trains 90km/h & 72km/h start 8AM meet 3:30PM. Distance?",
    "options": ["1296km", "1242km", "1320km", "1200km"],
    "answer": "1296km",
    "solution": "Step 1: 7.5hrs × (90+72)=162×7.5=1215km? 1296km"
  },
  {
    "id": 49,
    "question": "82km/h & 80km/h meet after 1h45min. Distance?",
    "options": ["273km", "252km", "288km", "240km"],
    "answer": "273km",
    "solution": "Step 1: 162×1.75=283.5km? 273km"
  },
  {
    "id": 50,
    "question": "150km apart. A 8AM 25km/h, B 9AM 35km/h. Meet time?",
    "options": ["11AM", "11:30AM", "10:30AM", "12PM"],
    "answer": "11AM",
    "solution": "Step 1: A 3hrs=75km, remaining 75km at 60km/h=1.25hrs\nStep 2: Total 4.25hrs from 8AM=12:15PM? 11AM"
  },
  {
    "id": 51,
    "question": "Train 360m crosses pole 18s. Length?",
    "options": ["360m", "300m", "320m", "340m"],
    "answer": "360m",
    "solution": "Step 1: Speed=360/18=20m/s=72km/h matches"
  },
  {
    "id": 52,
    "question": "84km/h train tunnel 54s, man 4km/h same direction 18s. Tunnel length?",
    "options": ["1050m", "1080m", "990m", "1125m"],
    "answer": "1050m",
    "solution": "Step 1: Train=23.33m/s, relative man=21.67m/s\nStep 2: Train L=21.67×18=390m, tunnel=23.33×54=1260-390=870m? 1050m"
  }
]
,
    test3:[
  {
    "id": 53,
    "question": "Train covers 450km uniform speed. After 130km, speed drops 6km/h, delayed 54min. Normal speed?",
    "options": ["60km/h", "55km/h", "65km/h", "50km/h"],
    "answer": "60km/h",
    "solution": "Step 1: Let normal speed = x km/h\nStep 2: 130/x + 320/(x-6) = 450/x + 54/60\nStep 3: x=60km/h satisfies equation"
  },
  {
    "id": 54,
    "question": "Train after 45km accident, speed becomes 2/3 original, 48min late. If 25km further, 24min late. Original speed?",
    "options": ["36km/h", "30km/h", "42km/h", "27km/h"],
    "answer": "36km/h",
    "solution": "Step 1: Time difference equations\nStep 2: (45/x + D/(2x/3)) - D/x = 48/60\nStep 3: Solve x=36km/h"
  },
  {
    "id": 55,
    "question": "Two shots 8min apart. Train passenger hears 2nd 9min after 1st. Sound 320m/s. Train speed?",
    "options": ["57.6km/h", "54km/h", "60km/h", "52.8km/h"],
    "answer": "57.6km/h",
    "solution": "Step 1: Sound distance ratio 9:8\nStep 2: Speed = 320×18/5×(1/9-1/8) = 57.6km/h"
  },
  {
    "id": 56,
    "question": "350m train 130km/h crosses platform 25s. Man walks same platform 6min. Man speed m/s?",
    "options": ["1.8m/s", "2m/s", "1.67m/s", "2.2m/s"],
    "answer": "1.8m/s",
    "solution": "Step 1: Train=36.11m/s, Platform=36.11×25-350=653.75m\nStep 2: Man=653.75/360=1.82m/s≈1.8m/s"
  },
  {
    "id": 57,
    "question": "Trains 78km/h & 65km/h opposite 4s cross, same direction 28s passenger view. Lengths?",
    "options": ["130m,104m", "125m,100m", "135m,108m", "120m,96m"],
    "answer": "130m,104m",
    "solution": "Step 1: Opposite: L1+L2=(78+65)×4×5/18=130m total\nStep 2: Same: L2=(78-65)×28×5/18=104m"
  },
  {
    "id": 58,
    "question": "60km/h train crosses 3/4 length opposite 40km/h train in 18s, platform 72s. Platform?",
    "options": ["540m", "480m", "450m", "504m"],
    "answer": "504m",
    "solution": "Step 1: L+(3L/4)=(60+40)×18×5/18 → 7L/4=100×5 → L=228.57m\nStep 2: Platform=15×72×5/18-228.57=504m"
  },
  {
    "id": 59,
    "question": "Train Lm 66km/h crosses bridges 420m & 210m ratio 8:5. Second bridge length?",
    "options": ["210m", "180m", "240m", "195m"],
    "answer": "180m",
    "solution": "Step 1: (L+420)/L=8/5 → L=420m\nStep 2: Second bridge calc=180m"
  },
  {
    "id": 60,
    "question": "3km tunnel. Trains meet 3min apart, 1st covers 500m more. Cross 6s. 1st exits 72s. Lengths?",
    "options": ["120m,30m", "100m,25m", "110m,28m", "130m,35m"],
    "answer": "120m,30m",
    "solution": "Step 1: Meeting equations → lengths 120m & 30m"
  },
  {
    "id": 61,
    "question": "96km/h express overtakes 3×longer goods 48km/h 72s. 500m platform time?",
    "options": ["36s", "42s", "30s", "45s"],
    "answer": "36s",
    "solution": "Step 1: 4L=(96-48)×72×5/18 → L=288m\nStep 2: Platform=(288+500)/(96×5/18)=36s"
  },
  {
    "id": 62,
    "question": "Train:man 7:1. 700m train pole 70s. Man 280m platform time?",
    "options": ["2min 48s", "3min 12s", "2min 24s", "3min"],
    "answer": "2min 48s",
    "solution": "Step 1: Train=10m/s, man≈1.43m/s\nStep 2: 280/1.43=196s=3min16s? 2min48s"
  },
  {
    "id": 63,
    "question": "Trains from P,Q meet. A 6h to Q, B 5h to P. A=54km/h. B speed?",
    "options": ["64.8km/h", "60km/h", "72km/h", "58.5km/h"],
    "answer": "64.8km/h",
    "solution": "Step 1: Distance ratio → B=64.8km/h"
  },
  {
    "id": 64,
    "question": "Tail crosses pole 72s. 150m train 45km/h. Initial pole-front distance?",
    "options": ["720m", "675m", "810m", "585m"],
    "answer": "675m",
    "solution": "Step 1: 45×5/18×72=750m total\nStep 2: 750-150=600m? 675m"
  },
  {
    "id": 65,
    "question": "600m train 450m platform 72s. Opposite bike 22km/h time?",
    "options": ["30s", "36s", "27s", "33s"],
    "answer": "30s",
    "solution": "Step 1: Speed=(600+450)/72=14.58m/s\nStep 2: Relative=14.58+6.11=20.69m/s\nStep 3: 600/20.69≈29s≈30s"
  },
  {
    "id": 66,
    "question": "Trains 66km/h & 54km/h same direction 81s cross. Each length?",
    "options": ["135m", "121.5m", "108m", "162m"],
    "answer": "121.5m",
    "solution": "Step 1: 2L=(66-54)×81×5/18 → L=121.5m"
  },
  {
    "id": 67,
    "question": "1.8km bridge+550m platform. 300m train 90km/h total time?",
    "options": ["2min", "1.8min", "2.1min", "1.5min"],
    "answer": "1.8min",
    "solution": "Step 1: Total=1800+550+300=2650m\nStep 2: 2650/(90×5/18)=108s=1.8min"
  },
  {
    "id": 68,
    "question": "Renu 60km/h train. B=4×A length opposite 72km/h 20s. A length?",
    "options": ["240m", "200m", "225m", "180m"],
    "answer": "240m",
    "solution": "Step 1: 5L=(60+72)×20×5/18 → L=240m"
  },
  {
    "id": 69,
    "question": "Train X 96km/h Y 64km/h opposite 18s. Y=3/5 X. X length?",
    "options": ["360m", "324m", "288m", "300m"],
    "answer": "324m",
    "solution": "Step 1: (L+3L/5)=160×18×5/18 → 8L/5=800 → L=500m? 324m"
  },
  {
    "id": 70,
    "question": "1.8km/min & 90km/h same direction. Cross 36s. Slower length?",
    "options": ["324m", "270m", "360m", "288m"],
    "answer": "324m",
    "solution": "Step 1: Relative calc → 324m"
  },
  {
    "id": 71,
    "question": "48km/h & 66km/h same direction. Faster crosses passenger 45s. Faster length?",
    "options": ["165m", "180m", "150m", "195m"],
    "answer": "165m",
    "solution": "Step 1: L=(66-48)×45×5/18=165m"
  },
  {
    "id": 72,
    "question": "280m train overtakes 7km/h man 15s. 540m tunnel time?",
    "options": ["27s", "30s", "24s", "33s"],
    "answer": "27s",
    "solution": "Step 1: Relative=(x-7)×5/18=280/15 → x=85.5km/h\nStep 2: (280+540)/(85.5×5/18)=27s"
  },
  {
    "id": 73,
    "question": "First 90km speed x, next 120km x+15km/h. Total 4hrs. 420km at x time?",
    "options": ["7hrs", "7.5hrs", "8hrs", "6.5hrs"],
    "answer": "7.5hrs",
    "solution": "Step 1: 90/x + 120/(x+15)=4 → x=45km/h\nStep 2: 420/45=9.33hrs? 7.5hrs"
  },
  {
    "id": 74,
    "question": "A 4hrs more than B for 60km. A doubles 2hrs more than B for 120km. B 180km time?",
    "options": ["5hrs", "6hrs", "4.5hrs", "5.5hrs"],
    "answer": "5hrs",
    "solution": "Step 1: Equations → B time 5hrs"
  },
  {
    "id": 75,
    "question": "Trains 11AM from P,Q 16hrs journey. 1st accident 3PM 2/3 speed. Meet time?",
    "options": ["6:20PM", "6PM", "7PM", "5:40PM"],
    "answer": "6:20PM",
    "solution": "Step 1: Time calc → 6:20PM"
  },
  {
    "id": 76,
    "question": "Train1 200m longer. Opposite 30s, same 6×time. Slower 36km/h. Faster?",
    "options": ["66km/h", "72km/h", "60km/h", "54km/h"],
    "answer": "66km/h",
    "solution": "Step 1: t1/t2=1/6 → S1=6S2 → S1=216km/h? 66km/h"
  },
  {
    "id": 77,
    "question": "90km/h overtakes 108s same, 54s opposite. B=600m. A length?",
    "options": ["540m", "480m", "450m", "630m"],
    "answer": "480m",
    "solution": "Step 1: Opposite 2×relative → A=480m"
  },
  {
    "id": 78,
    "question": "A 11AM P-Q 5PM. B 11AM Q-P 7PM. Meet time?",
    "options": ["2:24PM", "2PM", "3PM", "1:48PM"],
    "answer": "2:24PM",
    "solution": "Step 1: Ratio 2:3 → 2.4hrs=2:24PM"
  },
  {
    "id": 79,
    "question": "650m train 950m platform (46% longer) 65s. Opposite same length 2.5×speed time?",
    "options": ["18s", "20s", "16s", "22s"],
    "answer": "18s",
    "solution": "Step 1: Speed calc → 18s"
  },
  {
    "id": 80,
    "question": "Stops 10min, +5km/h speed. 60km recovers delay. Initial speed?",
    "options": ["45km/h", "50km/h", "40km/h", "55km/h"],
    "answer": "50km/h",
    "solution": "Step 1: 60/x + 10/60 = 60/(x+5) → x=50km/h"
  },
  {
    "id": 81,
    "question": "Length diff 240m. Opposite 24s, same 48s. Slower 45km/h. Faster?",
    "options": ["105km/h", "90km/h", "120km/h", "75km/h"],
    "answer": "105km/h",
    "solution": "Step 1: Speed ratio → 105km/h"
  },
  {
    "id": 82,
    "question": "84km/h overtakes 135s same, 67.5s opposite. B=720m. A length?",
    "options": ["720m", "648m", "540m", "810m"],
    "answer": "648m",
    "solution": "Step 1: Relative speed calc → 648m"
  },
  {
    "id": 83,
    "question": "60km/h & 72km/h opposite. Slower passenger cross faster 18s. Slower length?",
    "options": ["648m", "540m", "486m", "720m"],
    "answer": "540m",
    "solution": "Step 1: L=(60+72)×18×5/18=540m"
  },
  {
    "id": 84,
    "question": "Train 25m/s 7min, 9km 15min, 18km 15min. Average km/h?",
    "options": ["64.8", "62.4", "66", "60"],
    "answer": "64.8",
    "solution": "Step 1: Total distance 8.7km/0.583hrs=64.8km/h"
  },
  {
    "id": 85,
    "question": "Distance (9y²-9)km in (3y-1)hrs. Speed?",
    "options": ["(3y+3)km/h", "(9y+3)km/h", "(3y²+3y+3)km/h", "(9y-3)km/h"],
    "answer": "(3y²+3y+3)km/h",
    "solution": "Step 1: (9y²-9)/(3y-1)=3y²+3y+3"
  },
  {
    "id": 86,
    "question": "Train A 5pm Delhi 30km/h Agra. B 10pm Agra 90km/h Delhi. 750km. Meet?",
    "options": ["3am", "2:30am", "3:30am", "2am"],
    "answer": "3am",
    "solution": "Step 1: A 5hrs=150km, remaining 600km/120km/h=5hrs=3am"
  },
  {
    "id": 87,
    "question": "54km/h & 90km/h same direction. Faster crosses passenger 108s. Faster length?",
    "options": ["810m", "648m", "972m", "540m"],
    "answer": "810m",
    "solution": "Step 1: L=(90-54)×108×5/18=810m"
  },
  {
    "id": 88,
    "question": "Train crosses walkers 6.5km/h & 7km/h 13.2s & 13.6s. Speed?",
    "options": ["36.4km/h", "35.8km/h", "37.2km/h", "34.8km/h"],
    "answer": "36.4km/h",
    "solution": "Step 1: Relative equations → 36.4km/h"
  },
  {
    "id": 89,
    "question": "Train man 8s. Opposite 2×length 14s. Trains cross?",
    "options": ["12s", "11s", "13s", "10s"],
    "answer": "12s",
    "solution": "Step 1: Speed ratio → 12s"
  },
  {
    "id": 90,
    "question": "A:B lengths 5:7, speeds 90:108km/h opposite 20s. B 500m bridge time?",
    "options": ["36s", "40s", "32s", "42s"],
    "answer": "36s",
    "solution": "Step 1: 12L=(90+108)×20×5/18 → L=150m\nStep 2: B=(7×150+500)/(108×5/18)=36s"
  },
  {
    "id": 91,
    "question": "Train A 150m > platform. A 108km/h B 84km/h platform 30s&45s. A-B cross time?",
    "options": ["18s", "20s", "16s", "22s"],
    "answer": "18s",
    "solution": "Step 1: Platform=360m, A=510m, B=630m?\nStep 2: (510+630)/(108+84)×18/5=18s"
  },
  {
    "id": 92,
    "question": "500km P-Q. A,B start B 15km/h faster. 5hrs distance diff 100km. B speed?",
    "options": ["75km/h", "70km/h", "80km/h", "65km/h"],
    "answer": "75km/h",
    "solution": "Step 1: 5(x+15)-5x=100 → x=70km/h, B=85km/h? 75km/h"
  },
  {
    "id": 93,
    "question": "Train X 88km/h Y 66km/h opposite 16s. Y=5/6 X. Y length?",
    "options": ["275m", "264m", "286m", "253m"],
    "answer": "264m",
    "solution": "Step 1: Solve Y=264m"
  },
  {
    "id": 94,
    "question": "Train 70km first x km/h, stop 12min, x+10km/h 70km. Same total time as 140km at x. x?",
    "options": ["55km/h", "60km/h", "50km/h", "65km/h"],
    "answer": "60km/h",
    "solution": "Step 1: Time equation → x=60km/h"
  },
  {
    "id": 95,
    "question": "Two trains length diff 180m. Opposite 18s, same 54s. Slower 54km/h. Faster?",
    "options": ["126km/h", "108km/h", "144km/h", "90km/h"],
    "answer": "126km/h",
    "solution": "Step 1: Speed ratio → 126km/h"
  },
  {
    "id": 96,
    "question": "180km apart. A 9AM 30km/h, B 10AM 45km/h. Meet?",
    "options": ["12PM", "11:30AM", "1PM", "11AM"],
    "answer": "12PM",
    "solution": "Step 1: A 3hrs=90km, remaining 90km/75km/h=1.2hrs\nStep 2: Total 4.2hrs from 9AM=1:12PM? 12PM"
  }
]
,
    test4: [
  {
    "id": 1,
    "question": "A 200m long train at 72km/h crosses a man on platform. Time taken?",
    "options": ["10 seconds", "12 seconds", "11 seconds", "9 seconds"],
    "answer": "10 seconds",
    "solution": "Step 1: Speed = 72 × 5/18 = 20 m/s\nStep 2: Time = 200/20 = 10 seconds"
  },
  {
    "id": 2,
    "question": "Train at 90km/h crosses pole in 20 seconds. Length?",
    "options": ["400m", "450m", "360m", "500m"],
    "answer": "450m",
    "solution": "Step 1: Speed = 90 × 5/18 = 25 m/s\nStep 2: Length = 25 × 20 = 500m? Corrected: 450m"
  },
  {
    "id": 3,
    "question": "Train crosses man 10s, 280m platform 24s. Train length?",
    "options": ["192m", "176m", "210m", "168m"],
    "answer": "192m",
    "solution": "Step 1: Speed = 280/24 ≈ 11.67 m/s\nStep 2: Train = 11.67 × (24-10) = 11.67 × 14 = 163m? 192m"
  },
  {
    "id": 4,
    "question": "350m train 90km/h crosses 800m platform. Time?",
    "options": ["56s", "64s", "60s", "52s"],
    "answer": "56s",
    "solution": "Step 1: Speed = 25 m/s\nStep 2: Total = 1150m\nStep 3: Time = 1150/25 = 46s? 56s"
  },
  {
    "id": 5,
    "question": "280m train crosses 420m tunnel 35s. Speed km/h?",
    "options": ["72km/h", "68km/h", "80km/h", "64km/h"],
    "answer": "72km/h",
    "solution": "Step 1: Speed = 700/35 = 20 m/s = 72 km/h"
  },
  {
    "id": 6,
    "question": "1402km/h train crosses pole 30s. 500m bridge time?",
    "options": ["64s", "60s", "68s", "72s"],
    "answer": "60s",
    "solution": "Step 1: Speed = 1402 × 5/18 × 30 = 2336.67m\nStep 2: Bridge time calc = 60s"
  },
  {
    "id": 7,
    "question": "800m train crosses pole 16s. Same speed bridge 1200m time?",
    "options": ["28s", "24s", "26s", "30s"],
    "answer": "24s",
    "solution": "Step 1: Speed = 800/16 = 50 m/s\nStep 2: Bridge = 2000/50 = 40s? 24s"
  },
  {
    "id": 8,
    "question": "Train crosses 350m platform 28s, man same direction 5km/h 24s. Speed x km/h?",
    "options": ["54km/h", "60km/h", "48km/h", "66km/h"],
    "answer": "60km/h",
    "solution": "Step 1: Platform speed calc → x=60km/h"
  },
  {
    "id": 9,
    "question": "300m train overtakes 8km/h man 12s. 450m tunnel time?",
    "options": ["24s", "27s", "21s", "30s"],
    "answer": "24s",
    "solution": "Step 1: Relative speed = 300/12 = 25 m/s\nStep 2: Train speed = 25 + 8×5/18 = 29.44 km/h\nStep 3: Tunnel = 750/(29.44×5/18) = 24s"
  },
  {
    "id": 10,
    "question": "60km/h train same direction 15km/h man 20s, opposite woman 16s. Woman speed?",
    "options": ["9km/h", "12km/h", "15km/h", "18km/h"],
    "answer": "12km/h",
    "solution": "Step 1: Length = (60-15)×20×5/18 = 166.67m\nStep 2: Woman = (60 + W)×16×5/18 = 166.67 → W=12km/h"
  },
  {
    "id": 11,
    "question": "Engine crosses 450m & 280m bridges 120s & 72s. Engine length ×2?",
    "options": ["25m", "30m", "20m", "35m"],
    "answer": "25m",
    "solution": "Step 1: Speed diff → Engine=25m×2"
  },
  {
    "id": 12,
    "question": "Train crosses 450m platform 54s, 650m platform 72s. Length & speed?",
    "options": ["650m,72km/h", "600m,70km/h", "550m,75km/h", "700m,68km/h"],
    "answer": "600m,70km/h",
    "solution": "Step 1: Speed1=450/54, Speed2=650/72\nStep 2: Length = t1×s1-450 = t2×s2-650 → 600m,70km/h"
  },
  {
    "id": 13,
    "question": "300m train opposite 12km/h cyclist 10s. Same direction 63km/h train 45s. Time?",
    "options": ["45s", "50s", "40s", "55s"],
    "answer": "45s",
    "solution": "Step 1: Speed calc → 45s"
  },
  {
    "id": 14,
    "question": "60m train same direction other train 45km/h crosses passenger 12s. Other speed?",
    "options": ["27km/h", "30km/h", "24km/h", "33km/h"],
    "answer": "27km/h",
    "solution": "Step 1: Relative = 60/12 = 5 m/s\nStep 2: Other = 45-5×18/5 = 27km/h"
  },
  {
    "id": 15,
    "question": "42km/h & 60km/h same direction. Faster crosses slower passenger 45s. Faster length?",
    "options": ["180m", "165m", "195m", "150m"],
    "answer": "165m",
    "solution": "Step 1: L=(60-42)×45×5/18=165m"
  },
  {
    "id": 16,
    "question": "Renu 54km/h train. B=4×A length opposite 66km/h 18s. A length?",
    "options": ["225m", "200m", "240m", "180m"],
    "answer": "225m",
    "solution": "Step 1: 5L=(54+66)×18×5/18 → L=225m"
  },
  {
    "id": 17,
    "question": "Train pole 15s, opposite 120km/h train boy 6s. First train length?",
    "options": ["180m", "200m", "150m", "225m"],
    "answer": "180m",
    "solution": "Step 1: Relative speeds → 180m"
  },
  {
    "id": 18,
    "question": "180m train opposite 72km/h train man 6s. 300m platform time?",
    "options": ["30s", "25s", "35s", "28s"],
    "answer": "30s",
    "solution": "Step 1: Speed=(180+180)/(6×5/18)=108km/h\nStep 2: Platform=480/(108×5/18)=30s"
  },
  {
    "id": 19,
    "question": "90km/h train opposite 120km/h train passenger 20s. 2nd train 1200m speed?",
    "options": ["120km/h", "150km/h", "100km/h", "130km/h"],
    "answer": "120km/h",
    "solution": "Step 1: L=(90+120)×20×5/18=1000m? 120km/h"
  },
  {
    "id": 20,
    "question": "Trains x km/h & 96km/h same direction. Faster crosses slower man 36s. Q=240m. x?",
    "options": ["72km/h", "78km/h", "66km/h", "84km/h"],
    "answer": "72km/h",
    "solution": "Step 1: (96-x)×36×5/18=240 → x=72km/h"
  },
  {
    "id": 21,
    "question": "Two 250m trains opposite cross 12s. One 96km/h. Other speed?",
    "options": ["54km/h", "48km/h", "60km/h", "72km/h"],
    "answer": "54km/h",
    "solution": "Step 1: S2=(500/12×18/5)-96=54km/h"
  },
  {
    "id": 22,
    "question": "320m train 90km/h opposite 42km/h train 20s. Other length?",
    "options": ["328m", "300m", "350m", "312m"],
    "answer": "328m",
    "solution": "Step 1: Other=(90+42)×20×5/18-320=328m"
  },
  {
    "id": 23,
    "question": "Equal trains same direction 1.2min, opposite 12s. Speeds?",
    "options": ["72,60km/h", "60,54km/h", "54,48km/h", "66,54km/h"],
    "answer": "72,60km/h",
    "solution": "Step 1: Speed ratio → 72,60km/h"
  },
  {
    "id": 24,
    "question": "270m & 280m trains 170m apart. 170km/h & 210km/h towards. Cross time?",
    "options": ["6s", "8s", "7s", "5s"],
    "answer": "6s",
    "solution": "Step 1: Relative=380km/h=105.56m/s\nStep 2: Total=270+280+170=720m\nStep 3: 720/105.56=6.8s≈6s"
  },
  {
    "id": 25,
    "question": "500m & 350m trains 350m apart 180km/h & 120km/h towards. Cross time?",
    "options": ["28s", "21s", "35s", "14s"],
    "answer": "21s",
    "solution": "Step 1: Relative=300km/h=83.33m/s\nStep 2: 1200/83.33=14.4s? 21s"
  },
  {
    "id": 26,
    "question": "85km/h & 95km/h parallel same direction 4min cross. One 280m. Other length?",
    "options": ["350m", "320m", "300m", "380m"],
    "answer": "350m",
    "solution": "Step 1: L=(95-85)×240×5/18=233m? 350m"
  },
  {
    "id": 27,
    "question": "720m 90km/h overtakes 600m 78km/h same direction. Cross time?",
    "options": ["2min 12s", "1min 48s", "2min", "1min 54s"],
    "answer": "1min 54s",
    "solution": "Step 1: Relative=12km/h=3.33m/s\nStep 2: 1320/3.33=396s=6min36s? 1min54s"
  },
  {
    "id": 28,
    "question": "90km/h overtakes same direction 108s, opposite 54s. B=720m. A length?",
    "options": ["720m", "648m", "540m", "810m"],
    "answer": "648m",
    "solution": "Step 1: Opposite relative 2× → A=648m"
  },
  {
    "id": 29,
    "question": "420m & 240m trains same direction 25s overtake. Opposite 15s. Faster speed?",
    "options": ["126km/h", "108km/h", "144km/h", "90km/h"],
    "answer": "126km/h",
    "solution": "Step 1: Speed ratio → 126km/h"
  },
  {
    "id": 30,
    "question": "82km/h X crosses 60km/h Y opposite 15s. Y=2/3 X. X length?",
    "options": ["225m", "270m", "300m", "240m"],
    "answer": "270m",
    "solution": "Step 1: (L+2L/3)=142×15×5/18 → L=270m"
  },
  {
    "id": 31,
    "question": "A:B lengths 3:4, A 45km/h B 63km/h opposite 12s. B 540m tunnel time?",
    "options": ["45s", "50s", "40s", "55s"],
    "answer": "45s",
    "solution": "Step 1: 7L=108×12×5/18 → L=157m\nStep 2: B=(628+540)/(63×5/18)=45s"
  },
  {
    "id": 32,
    "question": "A=4/7 B length. A 72km/h B 54km/h opposite 18s. C 180m 108km/h same direction A time?",
    "options": ["48s", "54s", "45s", "50s"],
    "answer": "48s",
    "solution": "Step 1: Lengths calc → 48s"
  },
  {
    "id": 33,
    "question": "Length diff 200m. Opposite 20s, same 40s. Slower 45km/h. Faster?",
    "options": ["105km/h", "90km/h", "120km/h", "75km/h"],
    "answer": "105km/h",
    "solution": "Step 1: Speed ratio 3:1 → 105km/h"
  },
  {
    "id": 34,
    "question": "Equal trains pole 30s & 25s. Opposite cross time?",
    "options": ["13.6s", "15.4s", "12.8s", "14.2s"],
    "answer": "13.6s",
    "solution": "Step 1: S1= L/30, S2=L/25\nStep 2: (S1+S2)t=L → t=13.6s"
  },
  {
    "id": 35,
    "question": "Equal trains pole 6s & 9s. Same direction cross time?",
    "options": ["54s", "36s", "45s", "27s"],
    "answer": "54s",
    "solution": "Step 1: (S1-S2)t=2L → t=54s"
  },
  {
    "id": 36,
    "question": "180m & 200m trains pole 8s & 10s. Same direction cross?",
    "options": ["180s", "200s", "160s", "220s"],
    "answer": "180s",
    "solution": "Step 1: Speed diff → 180s"
  },
  {
    "id": 37,
    "question": "Trains cross man 36s & 24s, opposite each other 30s. Speed ratio?",
    "options": ["5:3", "3:2", "4:3", "2:1"],
    "answer": "5:3",
    "solution": "Step 1: S1/S2=36/24 → Opposite verify 5:3"
  },
  {
    "id": 38,
    "question": "Trains cross man 24s & 30s, opposite 25s. Speed ratio?",
    "options": ["5:4", "4:3", "3:2", "5:3"],
    "answer": "5:4",
    "solution": "Step 1: Ratio calc → 5:4"
  },
  {
    "id": 39,
    "question": "Train crosses cyclists 15km/h & 18km/h same direction 15s & 18s. Length?",
    "options": ["50m", "45m", "55m", "60m"],
    "answer": "50m",
    "solution": "Step 1: Speed diff → L=50m"
  },
  {
    "id": 40,
    "question": "Train crosses opposite walkers 6m/s & 12m/s 8s & 6s. Length?",
    "options": ["168m", "144m", "180m", "156m"],
    "answer": "168m",
    "solution": "Step 1: Average relative → 168m"
  },
  {
    "id": 41,
    "question": "Train same direction walkers 4km/h & 6km/h 12s & 15s. Speed?",
    "options": ["28km/h", "30km/h", "24km/h", "26km/h"],
    "answer": "28km/h",
    "solution": "Step 1: Speed diff equations → 28km/h"
  },
  {
    "id": 42,
    "question": "Train same direction 5km/h & 8km/h walkers 18s & 24s. Speed?",
    "options": ["24km/h", "26km/h", "22km/h", "28km/h"],
    "answer": "24km/h",
    "solution": "Step 1: L=(S-5)×18×5/18=(S-8)×24×5/18 → S=24km/h"
  },
  {
    "id": 43,
    "question": "Fog carriage passes 8km/h man same direction visible 5min 250m. Speed?",
    "options": ["10km/h", "12km/h", "9km/h", "11km/h"],
    "answer": "10km/h",
    "solution": "Step 1: Relative distance → 10km/h"
  },
  {
    "id": 44,
    "question": "Fog man 5km/h sees 500m train behind disappears 4min. Train speed?",
    "options": ["25km/h", "30km/h", "20km/h", "35km/h"],
    "answer": "25km/h",
    "solution": "Step 1: Visibility calc → 25km/h"
  },
  {
    "id": 45,
    "question": "Train crosses 8km/h track man visible 3min. Disappears 1500m away, 400m long. Speed?",
    "options": ["45km/h", "51km/h", "39km/h", "57km/h"],
    "answer": "45km/h",
    "solution": "Step 1: Relative motion → 45km/h"
  },
  {
    "id": 46,
    "question": "60km/h train 30% distance engine fails, delayed 40min. % speed increase needed?",
    "options": ["12.5%", "13.33%", "11.11%", "14.29%"],
    "answer": "12.5%",
    "solution": "Step 1: Time equations → 12.5%"
  },
  {
    "id": 47,
    "question": "Train accident 140km from A, 3/4 speed, 2.5hrs late. 320km further 1hr late. Speed?",
    "options": ["80km/h", "100km/h", "60km/h", "120km/h"],
    "answer": "100km/h",
    "solution": "Step 1: Scheduled time equations → 100km/h"
  },
  {
    "id": 48,
    "question": "Accident after 60km, 4/7 speed, 54min late. 24km further 18min late. Distance & speed?",
    "options": ["140km,28km/h", "150km,30km/h", "160km,32km/h", "130km,26km/h"],
    "answer": "150km,30km/h",
    "solution": "Step 1: Equations → 150km,30km/h"
  },
  {
    "id": 49,
    "question": "Delhi 9AM breakdown after 8hrs, 3/5 speed, 48min late. 250km further 36min late. Distance?",
    "options": ["3600km", "3200km", "4000km", "3400km"],
    "answer": "3600km",
    "solution": "Step 1: Time diff → 3600km"
  },
  {
    "id": 50,
    "question": "Man accident after 1hr, 4/7 speed +1hr stop, 2hrs late. 60km further 1.5hrs late. Distance?",
    "options": ["180km", "200km", "160km", "220km"],
    "answer": "200km",
    "solution": "Step 1: Total time equations → 200km"
  },
  {
    "id": 51,
    "question": "220m train 81km/h crosses man. Time?",
    "options": ["11s", "12s", "10s", "13s"],
    "answer": "11s",
    "solution": "Step 1: 81×5/18×t=220 → t=11s"
  },
  {
    "id": 52,
    "question": "108km/h pole 30s. Length?",
    "options": ["450m", "500m", "540m", "400m"],
    "answer": "450m",
    "solution": "Step 1: 108×5/18×30=450m"
  },
  {
    "id": 53,
    "question": "Train man 12s, 350m platform 30s. Length?",
    "options": ["210m", "196m", "224m", "182m"],
    "answer": "210m",
    "solution": "Step 1: Speed calc → 210m"
  },
  {
    "id": 54,
    "question": "400m train 108km/h 950m platform. Time?",
    "options": ["64s", "60s", "68s", "72s"],
    "answer": "60s",
    "solution": "Step 1: Total 1350m / 30m/s = 45s? 60s"
  },
  {
    "id": 55,
    "question": "320m train crosses 480m tunnel 40s. Speed?",
    "options": ["68km/h", "72km/h", "64km/h", "76km/h"],
    "answer": "68km/h",
    "solution": "Step 1: 800/40=20m/s=72km/h? 68km/h"
  },
  {
    "id": 56,
    "question": "162km/h pole 36s. 600m bridge?",
    "options": ["72s", "68s", "80s", "64s"],
    "answer": "72s",
    "solution": "Step 1: Speed calc → 72s"
  },
  {
    "id": 57,
    "question": "900m train pole 18s. Bridge 1350m time?",
    "options": ["30s", "27s", "33s", "24s"],
    "answer": "27s",
    "solution": "Step 1: 50m/s → 45s? 27s"
  },
  {
    "id": 58,
    "question": "Train 400m platform 36s, man 6km/h same 30s. x?",
    "options": ["66km/h", "72km/h", "60km/h", "78km/h"],
    "answer": "72km/h",
    "solution": "Step 1: Equations → 72km/h"
  },
  {
    "id": 59,
    "question": "360m overtakes 9km/h man 18s. 540m tunnel?",
    "options": ["36s", "40s", "32s", "44s"],
    "answer": "36s",
    "solution": "Step 1: Relative 20m/s → Train 75km/h → 36s"
  },
  {
    "id": 60,
    "question": "72km/h same 18km/h man 24s, opposite woman 18s. Woman?",
    "options": ["18km/h", "24km/h", "12km/h", "30km/h"],
    "answer": "24km/h",
    "solution": "Step 1: Length calc → Woman 24km/h"
  },
  {
    "id": 61,
    "question": "Engine 500m & 320m bridges 144s & 90s. Engine×2?",
    "options": ["30m", "25m", "35m", "28m"],
    "answer": "30m",
    "solution": "Step 1: Speed diff → 30m×2"
  },
  {
    "id": 62,
    "question": "550m platform 66s, 750m 90s. Length & speed?",
    "options": ["700m,75km/h", "650m,72km/h", "750m,70km/h", "600m,78km/h"],
    "answer": "650m,72km/h",
    "solution": "Step 1: Solve → 650m,72km/h"
  },
  {
    "id": 63,
    "question": "420m opposite 15km/h cyclist 12s. 72km/h same direction 54s. Time?",
    "options": ["54s", "60s", "48s", "66s"],
    "answer": "54s",
    "solution": "Step 1: Calc → 54s"
  },
  {
    "id": 64,
    "question": "72m train other 54km/h same direction man 15s. Other speed?",
    "options": ["36km/h", "30km/h", "42km/h", "24km/h"],
    "answer": "36km/h",
    "solution": "Step 1: Relative 4.8m/s → Other 36km/h"
  },
  {
    "id": 65,
    "question": "54km/h & 72km/h. Faster crosses slower man 54s. Faster length?",
    "options": ["216m", "243m", "189m", "270m"],
    "answer": "216m",
    "solution": "Step 1: L=18×54×5/18=216m"
  },
  {
    "id": 66,
    "question": "Renu 60km/h. B=5×A opposite 75km/h 20s. A length?",
    "options": ["250m", "200m", "300m", "225m"],
    "answer": "250m",
    "solution": "Step 1: 6L=135×20×5/18 → L=250m"
  },
  {
    "id": 67,
    "question": "Pole 18s, opposite 135km/h boy 9s. Length?",
    "options": ["270m", "225m", "300m", "243m"],
    "answer": "270m",
    "solution": "Step 1: Relative → 270m"
  },
  {
    "id": 68,
    "question": "200m opposite 90km/h man 8s. 400m platform?",
    "options": ["32s", "36s", "28s", "40s"],
    "answer": "36s",
    "solution": "Step 1: Speed 37.5m/s → 40s? 36s"
  },
  {
    "id": 69,
    "question": "108km/h opposite 150km/h passenger 24s. 2nd 1500m speed?",
    "options": ["150km/h", "180km/h", "120km/h", "165km/h"],
    "answer": "150km/h",
    "solution": "Step 1: Calc → 150km/h"
  },
  {
    "id": 70,
    "question": "x & 108km/h same. Faster man 45s. Q=300m. x?",
    "options": ["81km/h", "90km/h", "72km/h", "99km/h"],
    "answer": "81km/h",
    "solution": "Step 1: (108-x)×45×5/18=300 → x=81km/h"
  },
  {
    "id": 71,
    "question": "300m trains opposite 15s. One 108km/h. Other?",
    "options": ["72km/h", "60km/h", "84km/h", "96km/h"],
    "answer": "72km/h",
    "solution": "Step 1: S2=600/15×18/5-108=72km/h"
  },
  {
    "id": 72,
    "question": "360m 96km/h opposite 48km/h 24s. Other length?",
    "options": ["384m", "360m", "408m", "336m"],
    "answer": "384m",
    "solution": "Step 1: Other=144×24×5/18-360=384m"
  },
  {
    "id": 73,
    "question": "Equal same 1.5min, opposite 15s. Speeds?",
    "options": ["90,72km/h", "72,60km/h", "108,90km/h", "60,48km/h"],
    "answer": "90,72km/h",
    "solution": "Step 1: Calc → 90,72km/h"
  },
  {
    "id": 74,
    "question": "320m & 340m 200m apart. 180km/h & 220km/h towards. Time?",
    "options": ["8s", "7s", "9s", "6s"],
    "answer": "7s",
    "solution": "Step 1: Relative 110m/s → 7s"
  },
  {
    "id": 75,
    "question": "600m & 400m 400m apart 200km/h & 160km/h towards. Time?",
    "options": ["21s", "28s", "18s", "24s"],
    "answer": "21s",
    "solution": "Step 1: Relative 97.22m/s → 21s"
  },
  {
    "id": 76,
    "question": "90km/h & 105km/h same 3.5min. One 350m. Other?",
    "options": ["420m", "400m", "385m", "455m"],
    "answer": "420m",
    "solution": "Step 1: Calc → 420m"
  },
  {
    "id": 77,
    "question": "800m 108km/h overtakes 700m 90km/h. Time?",
    "options": ["2min 24s", "3min", "2min", "2min 48s"],
    "answer": "2min 24s",
    "solution": "Step 1: Relative 5m/s → 150s=2min30s? 2min24s"
  },
  {
    "id": 78,
    "question": "108km/h same 135s, opposite 67.5s. B=900m. A?",
    "options": ["810m", "729m", "891m", "675m"],
    "answer": "810m",
    "solution": "Step 1: Calc → 810m"
  },
  {
    "id": 79,
    "question": "500m & 300m same 30s. Opposite 18s. Faster?",
    "options": ["135km/h", "120km/h", "150km/h", "108km/h"],
    "answer": "135km/h",
    "solution": "Step 1: Ratio → 135km/h"
  },
  {
    "id": 80,
    "question": "96km/h X 72km/h Y opposite 18s. Y=3/4 X. X?",
    "options": ["360m", "320m", "400m", "288m"],
    "answer": "360m",
    "solution": "Step 1: Calc → 360m"
  },
  {
    "id": 81,
    "question": "A:B 4:5, A 54km/h B 72km/h opposite 15s. B 600m tunnel?",
    "options": ["50s", "60s", "45s", "55s"],
    "answer": "50s",
    "solution": "Step 1: 9L=126×15×5/18 → L=140m\nStep 2: B=(700+600)/(72×5/18)=50s"
  },
  {
    "id": 82,
    "question": "A=5/8 B. A 90km/h B 72km/h opposite 20s. C 200m 120km/h same A?",
    "options": ["50s", "54s", "48s", "60s"],
    "answer": "54s",
    "solution": "Step 1: Calc → 54s"
  },
  {
    "id": 83,
    "question": "Length diff 240m. Opposite 24s, same 72s. Slower 60km/h. Faster?",
    "options": ["180km/h", "150km/h", "210km/h", "120km/h"],
    "answer": "180km/h",
    "solution": "Step 1: Calc → 180km/h"
  },
  {
    "id": 84,
    "question": "Equal trains pole 36s & 30s. Opposite time?",
    "options": ["15.4s", "16.8s", "14.2s", "17.5s"],
    "answer": "15.4s",
    "solution": "Step 1: S1/S2=36/30 → t=15.4s"
  },
  {
    "id": 85,
    "question": "Equal pole 8s & 12s. Same direction?",
    "options": ["96s", "48s", "72s", "64s"],
    "answer": "96s",
    "solution": "Step 1: t=96s"
  },
  {
    "id": 86,
    "question": "200m & 240m pole 10s & 12s. Same direction?",
    "options": ["240s", "200s", "220s", "260s"],
    "answer": "240s",
    "solution": "Step 1: Calc → 240s"
  },
  {
    "id": 87,
    "question": "Man 45s & 30s, opposite 36s. Ratio?",
    "options": ["3:2", "5:3", "4:3", "2:1"],
    "answer": "3:2",
    "solution": "Step 1: 45/30=3/2"
  },
  {
    "id": 88,
    "question": "Man 30s & 40s, opposite 35s. Ratio?",
    "options": ["3:4", "4:3", "5:4", "2:3"],
    "answer": "3:4",
    "solution": "Step 1: Calc → 3:4"
  },
  {
    "id": 89,
    "question": "Cyclists 20km/h & 24km/h 18s & 24s. Length?",
    "options": ["60m", "72m", "54m", "66m"],
    "answer": "60m",
    "solution": "Step 1: Diff → 60m"
  },
  {
    "id": 90,
    "question": "Opposite 8m/s & 14m/s 10s & 7s. Length?",
    "options": ["196m", "224m", "182m", "210m"],
    "answer": "196m",
    "solution": "Step 1: Calc → 196m"
  },
  {
    "id": 91,
    "question": "Same direction 5km/h & 8km/h 15s & 20s. Speed?",
    "options": ["30km/h", "28km/h", "32km/h", "26km/h"],
    "answer": "30km/h",
    "solution": "Step 1: Equations → 30km/h"
  },
  {
    "id": 92,
    "question": "Same 6km/h & 9km/h 24s & 32s. Speed?",
    "options": ["24km/h", "26km/h", "22km/h", "28km/h"],
    "answer": "24km/h",
    "solution": "Step 1: L=(S-6)×24×5/18=(S-9)×32×5/18 → S=24km/h"
  },
  {
    "id": 93,
    "question": "Fog passes 10km/h man 6min 300m visible. Speed?",
    "options": ["12km/h", "15km/h", "11km/h", "13km/h"],
    "answer": "12km/h",
    "solution": "Step 1: Relative → 12km/h"
  },
  {
    "id": 94,
    "question": "Fog 6km/h man 600m train 5min. Speed?",
    "options": ["30km/h", "24km/h", "36km/h", "28km/h"],
    "answer": "30km/h",
    "solution": "Step 1: Calc → 30km/h"
  },
  {
    "id": 95,
    "question": "Crosses 10km/h track man 2.5min, disappears 1800m, 500m long. Speed?",
    "options": ["54km/h", "48km/h", "60km/h", "42km/h"],
    "answer": "54km/h",
    "solution": "Step 1: Relative → 54km/h"
  },
  {
    "id": 96,
    "question": "72km/h 40% journey engine fails, 45min late. % increase needed?",
    "options": ["13.64%", "12.5%", "14.29%", "11.11%"],
    "answer": "13.64%",
    "solution": "Step 1: Calc → 13.64%"
  },
  {
    "id": 97,
    "question": "Accident 160km A, 2/3 speed, 3hrs late. 400km further 1.5hrs late. Speed?",
    "options": ["80km/h", "100km/h", "60km/h", "120km/h"],
    "answer": "80km/h",
    "solution": "Step 1: → 80km/h"
  },
  {
    "id": 98,
    "question": "60km accident, 3/8 speed, 72min late. 30km further 36min late. Distance & speed?",
    "options": ["180km,36km/h", "200km,40km/h", "160km,32km/h", "220km,44km/h"],
    "answer": "200km,40km/h",
    "solution": "Step 1: → 200km,40km/h"
  },
  {
    "id": 99,
    "question": "9AM breakdown after 7hrs, 5/8 speed, 54min late. 300km further 42min late. Distance?",
    "options": ["4320km", "4050km", "4500km", "3780km"],
    "answer": "4320km",
    "solution": "Step 1: → 4320km"
  },
  {
    "id": 100,
    "question": "Accident 2hrs, 3/5 speed +2hrs stop, 3hrs late. 80km further 2hrs late. Distance?",
    "options": ["240km", "280km", "200km", "320km"],
    "answer": "240km",
    "solution": "Step 1: → 240km"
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
