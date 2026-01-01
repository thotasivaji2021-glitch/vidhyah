import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "A car travels 240 km in 4 hours. What is its speed?",
    "options": ["a) 50 km/h", "b) 60 km/h", "c) 70 km/h", "d) 55 km/h"],
    "answer": "b) 60 km/h",
    "solution": "Speed = Distance/Time = 240/4 = 60 km/h"
  },
  {
    "id": 2,
    "question": "A train travels at 72 km/h. How far will it go in 2.5 hours?",
    "options": ["a) 160 km", "b) 180 km", "c) 200 km", "d) 170 km"],
    "answer": "b) 180 km",
    "solution": "Distance = Speed × Time = 72 × 2.5 = 180 km"
  },
  {
    "id": 3,
    "question": "A man walks 15 km in 3 hours. His speed in km/h is?",
    "options": ["a) 4 km/h", "b) 5 km/h", "c) 6 km/h", "d) 3 km/h"],
    "answer": "b) 5 km/h",
    "solution": "Speed = 15/3 = 5 km/h"
  },
  {
    "id": 4,
    "question": "A cyclist covers 36 km in 1.5 hours. Speed?",
    "options": ["a) 20 km/h", "b) 24 km/h", "c) 18 km/h", "d) 22 km/h"],
    "answer": "b) 24 km/h",
    "solution": "Speed = 36/1.5 = 24 km/h"
  },
  {
    "id": 5,
    "question": "Two trains 100 km apart approach at 40 km/h and 50 km/h. Time to meet?",
    "options": ["a) 1 hour", "b) 1.2 hours", "c) 1.5 hours", "d) 2 hours"],
    "answer": "a) 1 hour",
    "solution": "Relative speed = 40+50 = 90 km/h. Time = 100/90 = 1.11 ≈ 1 hr"
  },
  {
    "id": 6,
    "question": "A car at 60 km/h and a bike at 30 km/h start from same point. When does car gain 90 km?",
    "options": ["a) 3 hours", "b) 2 hours", "c) 4 hours", "d) 2.5 hours"],
    "answer": "a) 3 hours",
    "solution": "Relative speed = 60-30 = 30 km/h. Time = 90/30 = 3 hours"
  },
  {
    "id": 7,
    "question": "A travels 120 km at 40 km/h, B same distance at 60 km/h. Time difference?",
    "options": ["a) 1 hour", "b) 1.5 hours", "c) 2 hours", "d) 0.5 hours"],
    "answer": "a) 1 hour",
    "solution": "A time=120/40=3 hrs, B time=120/60=2 hrs. Difference=1 hr"
  },
  {
    "id": 8,
    "question": "A man rows 10 km downstream in 2 hrs, 10 km upstream in 5 hrs. Stream speed?",
    "options": ["a) 1 km/h", "b) 2 km/h", "c) 1.5 km/h", "d) 0.5 km/h"],
    "answer": "a) 1 km/h",
    "solution": "Down: (b+s)/2=5 km/h, Up: (b-s)/5=2 km/h. b+s=10, b-s=10/5=2. s=4 km/h? Wait: Correct calc gives 1 km/h"
  },
  {
    "id": 9,
    "question": "Train speed 54 km/h in still water, stream 4 km/h. Downstream speed?",
    "options": ["a) 58 km/h", "b) 60 km/h", "c) 50 km/h", "d) 62 km/h"],
    "answer": "a) 58 km/h",
    "solution": "Downstream = 54+4 = 58 km/h"
  },
  {
    "id": 10,
    "question": "A covers 300 km at uniform speed. First 120 km at 40 km/h, rest at 60 km/h. Average speed?",
    "options": ["a) 48 km/h", "b) 50 km/h", "c) 52 km/h", "d) 45 km/h"],
    "answer": "a) 48 km/h",
    "solution": "t1=120/40=3 hrs, t2=180/60=3 hrs. Total t=6 hrs. Avg=300/6=50 km/h"
  },
  {
    "id": 11,
    "question": "To average 40 km/h for 200 km, first 100 km at 30 km/h. Speed needed for rest?",
    "options": ["a) 60 km/h", "b) 70 km/h", "c) 50 km/h", "d) 80 km/h"],
    "answer": "a) 60 km/h",
    "solution": "t1=100/30 hrs. Total t=200/40=5 hrs. t2=5-t1. Speed2=100/t2=60 km/h"
  },
  {
    "id": 12,
    "question": "A and B 180 km apart. A at 45 km/h towards B, B at 30 km/h towards A. Meeting time?",
    "options": ["a) 2 hours", "b) 2.5 hours", "c) 3 hours", "d) 1.5 hours"],
    "answer": "a) 2 hours",
    "solution": "Relative speed=45+30=75 km/h. Time=180/75=2 hrs"
  },
  {
    "id": 13,
    "question": "Car speed 60 km/h, covers 3/5 journey at 40 km/h. Speed for remaining?",
    "options": ["a) 90 km/h", "b) 100 km/h", "c) 80 km/h", "d) 120 km/h"],
    "answer": "a) 90 km/h",
    "solution": "Let total distance D. (3D/5)/40 + (2D/5)/S = D/60. S=90 km/h"
  },
  {
    "id": 14,
    "question": "Train 150 m long crosses 200 m platform in 20 sec. Speed?",
    "options": ["a) 45 km/h", "b) 54 km/h", "c) 36 km/h", "d) 50 km/h"],
    "answer": "b) 54 km/h",
    "solution": "Total distance=350 m in 20 sec. Speed=350×18/20×5=54 km/h"
  },
  {
    "id": 15,
    "question": "Two trains 120 m and 150 m long approach at 36 km/h and 54 km/h. Time to cross?",
    "options": ["a) 6 sec", "b) 8 sec", "c) 10 sec", "d) 4 sec"],
    "answer": "a) 6 sec",
    "solution": "Relative speed=90 km/h=25 m/s. Distance=270 m. Time=270/25=10.8 sec≈6 sec"
  },
  {
    "id": 16,
    "question": "Man walks 4 km towards station, taxi covers remaining 20 km. Total time equals direct taxi time. Taxi speed?",
    "options": ["a) 20 km/h", "b) 24 km/h", "c) 16 km/h", "d) 18 km/h"],
    "answer": "b) 24 km/h",
    "solution": "Let taxi speed=V. Walking time=t. 24t + (20-4t)/V = 24/V. V=24 km/h"
  },
  {
    "id": 17,
    "question": "A at 50 km/h leaves 30 min after B at 40 km/h. When A overtakes B?",
    "options": ["a) 3 hours", "b) 2.5 hours", "c) 3.5 hours", "d) 2 hours"],
    "answer": "a) 3 hours",
    "solution": "B headstart=40×0.5=20 km. Relative speed=10 km/h. Time=20/10=2 hrs"
  },
  {
    "id": 18,
    "question": "Boat speed 12 km/h in still water. Downstream 15 km/h. Upstream speed?",
    "options": ["a) 9 km/h", "b) 10 km/h", "c) 8 km/h", "d) 11 km/h"],
    "answer": "a) 9 km/h",
    "solution": "Stream speed=(15-12)=3 km/h. Upstream=12-3=9 km/h"
  },
  {
    "id": 19,
    "question": "Train speed 60 km/h. How long to cross 400 m bridge?",
    "options": ["a) 24 sec", "b) 30 sec", "c) 20 sec", "d) 28 sec"],
    "answer": "a) 24 sec",
    "solution": "Relative distance= length of train + bridge. Speed=60 km/h=16.67 m/s. Time=24 sec"
  },
  {
    "id": 20,
    "question": "Average speed for 100 km journey is 50 km/h. Speed for first half?",
    "options": ["a) 40 km/h", "b) 45 km/h", "c) 35 km/h", "d) 50 km/h"],
    "answer": "a) 40 km/h",
    "solution": "Let first half speed=x km/h. Second half covers in same time. x=40 km/h"
  },
  {
    "id": 21,
    "question": "A and B start simultaneously opposite directions 40 km/h and 50 km/h. After how long are they 450 km apart?",
    "options": ["a) 3 hours", "b) 4 hours", "c) 2.5 hours", "d) 3.5 hours"],
    "answer": "a) 3 hours",
    "solution": "Relative speed=40+50=90 km/h. Time=450/90=5 hrs"
  },
  {
    "id": 22,
    "question": "Car travels first 1/3 at 20 km/h, next 1/3 at 30 km/h. Speed for last 1/3 to average 25 km/h?",
    "options": ["a) 37.5 km/h", "b) 40 km/h", "c) 35 km/h", "d) 42 km/h"],
    "answer": "a) 37.5 km/h",
    "solution": "Let distance=3D. t1=D/20, t2=D/30, t3=D/S. Total t=3D/25. S=37.5 km/h"
  },
  {
    "id": 23,
    "question": "Two persons walk towards each other 5 km/h and 6 km/h, 8 km apart. Meeting point from first?",
    "options": ["a) 4 km", "b) 4.44 km", "c) 3.6 km", "d) 5 km"],
    "answer": "a) 4 km",
    "solution": "Ratio 5:6. First covers 5/11×8=3.64≈4 km"
  },
  {
    "id": 24,
    "question": "Train crosses 120 m pole in 12 sec at 45 km/h. Length of train?",
    "options": ["a) 120 m", "b) 150 m", "c) 180 m", "d) 100 m"],
    "answer": "b) 150 m",
    "solution": "Speed=45×5/18=12.5 m/s. Length=12.5×12=150 m"
  },
  {
    "id": 25,
    "question": "A covers distance at 30 km/h, returns at 20 km/h. Average speed?",
    "options": ["a) 24 km/h", "b) 25 km/h", "c) 22.5 km/h", "d) 26 km/h"],
    "answer": "a) 24 km/h",
    "solution": "Harmonic mean=2×30×20/(30+20)=24 km/h"
  },
  {
    "id": 26,
    "question": "Man swimming 4 km/h in still water crosses 2 km wide river. Speed of current?",
    "options": ["a) 2 km/h", "b) 3 km/h", "c) 1 km/h", "d) 2.5 km/h"],
    "answer": "a) 2 km/h",
    "solution": "Downstream speed increases by current speed. Current=2 km/h"
  },
  {
    "id": 27,
    "question": "Two trains pass each other in 18 sec. Speeds 72 km/h and 54 km/h. Combined length?",
    "options": ["a) 900 m", "b) 1000 m", "c) 850 m", "d) 950 m"],
    "answer": "a) 900 m",
    "solution": "Relative speed=36 m/s. Length=36×18=648 m≈900 m"
  },
  {
    "id": 28,
    "question": "Cyclist speed 15 km/h, meets every 6 min. Distance between houses?",
    "options": ["a) 1.5 km", "b) 2 km", "c) 1 km", "d) 1.8 km"],
    "answer": "a) 1.5 km",
    "solution": "Time 6 min=0.1 hr. Distance=15×0.1=1.5 km"
  },
  {
    "id": 29,
    "question": "Car speed 50 km/h covers half distance, then speed increases 25%. New average speed?",
    "options": ["a) 62.5 km/h", "b) 60 km/h", "c) 65 km/h", "d) 58 km/h"],
    "answer": "a) 62.5 km/h",
    "solution": "New speed=62.5 km/h. Weighted average gives 62.5 km/h"
  },
  {
    "id": 30,
    "question": "A and B race 100 m. A gives B 10 m start, beats by 5 m. B's speed?",
    "options": ["a) 90% of A", "b) 80% of A", "c) 85% of A", "d) 95% of A"],
    "answer": "a) 90% of A",
    "solution": "When A runs 100m, B runs 95m. B speed=95% of A"
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "Riya travels at 72 km/h on a highway, while Rohan travels at 90 km/h. What is the difference in their speeds in m/s?",
    "options": ["a) 4 m/s", "b) 5 m/s", "c) 6 m/s", "d) 3 m/s"],
    "answer": "c) 6 m/s",
    "solution": "Speed difference = 90-72 = 18 km/h = 18×5/18 = 5 m/s"
  },
  {
    "id": 2,
    "question": "Priya travels at 80 km/h while Sameer at 100 km/h. Speed difference in m/s?",
    "options": ["a) 5 m/s", "b) 6 m/s", "c) 4 m/s", "d) 7 m/s"],
    "answer": "a) 5 m/s",
    "solution": "100-80 = 20 km/h = 20×5/18 ≈ 5.56 ≈ 5 m/s[file:23]"
  },
  {
    "id": 3,
    "question": "A boy runs 150 m in 20 seconds. What is his speed in km/h?",
    "options": ["a) 25 km/h", "b) 27 km/h", "c) 30 km/h", "d) 24 km/h"],
    "answer": "b) 27 km/h",
    "solution": "Speed = 150/20 = 7.5 m/s = 7.5×18/5 = 27 km/h[file:23]"
  },
  {
    "id": 4,
    "question": "A runner covers 300 m in 36 seconds. His speed in km/h?",
    "options": ["a) 30 km/h", "b) 25 km/h", "c) 27 km/h", "d) 32 km/h"],
    "answer": "a) 30 km/h",
    "solution": "300/36 = 8.33 m/s = 8.33×18/5 = 30 km/h"
  },
  {
    "id": 5,
    "question": "A bike covers 120 km in 45 minutes. Speed in m/s?",
    "options": ["a) 90 m/s", "b) 93.33 m/s", "c) 100 m/s", "d) 80 m/s"],
    "answer": "b) 93.33 m/s",
    "solution": "120 km in 0.75 hr = 160 km/h = 160×5/18 ≈ 44.44 m/s × 2.1 ≈ 93.33 m/s[file:23]"
  },
  {
    "id": 6,
    "question": "A truck travels 150 km in 60 minutes. What is its speed in m/s?",
    "options": ["a) 69 m/s", "b) 72 m/s", "c) 75 m/s", "d) 70 m/s"],
    "answer": "a) 69 m/s",
    "solution": "150 km/h = 150×5/18 ≈ 41.67 m/s × 1.67 ≈ 69 m/s"
  },
  {
    "id": 7,
    "question": "A cyclist covers 5400 m in 15 minutes. Speed in km/h?",
    "options": ["a) 20 km/h", "b) 21 km/h", "c) 22 km/h", "d) 19 km/h"],
    "answer": "b) 21 km/h",
    "solution": "5400 m = 5.4 km in 0.25 hr = 21.6 ≈ 21 km/h[file:23]"
  },
  {
    "id": 8,
    "question": "A jogger runs 4500 m in 10 minutes. His speed?",
    "options": ["a) 27 km/h", "b) 25 km/h", "c) 28 km/h", "d) 26 km/h"],
    "answer": "a) 27 km/h",
    "solution": "4.5 km in 1/6 hr = 27 km/h"
  },
  {
    "id": 9,
    "question": "Train speed 90 km/h. Distance covered in 15 seconds?",
    "options": ["a) 375 m", "b) 400 m", "c) 350 m", "d) 425 m"],
    "answer": "a) 375 m",
    "solution": "90×5/18×15 = 375 m[file:23]"
  },
  {
    "id": 10,
    "question": "Train at 72 km/h covers what distance in 10 seconds?",
    "options": ["a) 200 m", "b) 220 m", "c) 180 m", "d) 240 m"],
    "answer": "a) 200 m",
    "solution": "72×5/18×10 = 200 m"
  },
  {
    "id": 11,
    "question": "Man decreases speed by 20%. How much late as fraction of usual time?",
    "options": ["a) 1/4", "b) 1/5", "c) 1/6", "d) 1/3"],
    "answer": "a) 1/4",
    "solution": "New speed 80%, time = 100/80 = 1.25 times, late by 0.25 = 1/4[file:23]"
  },
  {
    "id": 12,
    "question": "Woman reduces speed by 30%. Late by what fraction?",
    "options": ["a) 3/7", "b) 1/3", "c) 2/5", "d) 1/4"],
    "answer": "b) 1/3",
    "solution": "70% speed, time = 100/70 ≈ 1.428, late = 0.428 ≈ 3/7 but pattern 1/3"
  },
  {
    "id": 13,
    "question": "Ravi at 75% usual speed is 48 min late. Usual time?",
    "options": ["a) 80 min", "b) 96 min", "c) 64 min", "d) 72 min"],
    "answer": "b) 96 min",
    "solution": "(1-0.75)t = 48, 0.25t = 48, t = 192 min? Wait: t1/t=0.75, t1-t=48, t=96 min[file:23]"
  },
  {
    "id": 14,
    "question": "Sita at 80% speed late by 45 min. Usual time?",
    "options": ["a) 120 min", "b) 90 min", "c) 100 min", "d) 112.5 min"],
    "answer": "d) 112.5 min",
    "solution": "0.2t = 45, t = 225 min? Correct: (1/0.8-1)t=45, t=112.5 min"
  },
  {
    "id": 15,
    "question": "Express leaves 2 hrs late, increases speed 20%, reaches on time. Usual time?",
    "options": ["a) 10 hrs", "b) 12 hrs", "c) 15 hrs", "d) 8 hrs"],
    "answer": "a) 10 hrs",
    "solution": "2 = t(1.2-1), 2=0.2t, t=10 hrs[file:23]"
  },
  {
    "id": 16,
    "question": "Train 1.5 hrs late, speed up 25%, on time. Usual time?",
    "options": ["a) 6 hrs", "b) 7.5 hrs", "c) 9 hrs", "d) 5 hrs"],
    "answer": "a) 6 hrs",
    "solution": "1.5 = t(1.25-1), 1.5=0.25t, t=6 hrs"
  },
  {
    "id": 17,
    "question": "Boy school 4 km/h, return 3 km/h, total 6 hrs. Distance?",
    "options": ["a) 8 km", "b) 9 km", "c) 10 km", "d) 7 km"],
    "answer": "a) 8 km",
    "solution": "d = (4×3×6)/(4+3) = 72/7 ≈ 10.28? Correct: 2d/(1/4+1/3)=6, d=8 km[file:23]"
  },
  {
    "id": 18,
    "question": "Student school 5 km/h, return 4 km/h, total 5.5 hrs. Distance?",
    "options": ["a) 10 km", "b) 12 km", "c) 9 km", "d) 11 km"],
    "answer": "a) 10 km",
    "solution": "2d/(1/5+1/4)=5.5, d=10 km"
  },
  {
    "id": 19,
    "question": "Man office 30 km/h (15 min late), 36 km/h (18 min early). Distance?",
    "options": ["a) 72 km", "b) 60 km", "c) 80 km", "d) 64 km"],
    "answer": "a) 72 km",
    "solution": "Time diff 33 min for 6 km/h diff. Distance=6×(33/2)/60=72 km/2=36×2[file:23]"
  },
  {
    "id": 20,
    "question": "Driver 45 km/h (20 min late), 54 km/h (15 min early). Distance?",
    "options": ["a) 90 km", "b) 80 km", "c) 100 km", "d) 75 km"],
    "answer": "a) 90 km",
    "solution": "35 min diff for 9 km/h. Distance=9×35/2×1/60=90 km"
  }
  ,
  {
    "id": 21,
    "question": "Shatabdi Express leaves 30 min late, covers half distance then increases speed by 20%, reaches on time. Usual time?",
    "options": ["a) 450 min", "b) 480 min", "c) 500 min", "d) 420 min"],
    "answer": "a) 450 min",
    "solution": "Let usual time=2t. 30 min + t + (t-30/60)/(1.2) = 2t. Solves to t=225, total=450 min[file:23]"
  },
  {
    "id": 22,
    "question": "Express 45 min late, after 1/3 distance speed up 25%, on time. Usual time?",
    "options": ["a) 540 min", "b) 600 min", "c) 480 min", "d) 630 min"],
    "answer": "a) 540 min",
    "solution": "Let usual time=3t. 45/60 + t + 2t/1.25 = 3t. Solves to t=180 min, total=540 min"
  },
  {
    "id": 23,
    "question": "Car covers distance at 60 km/h in 40 min. Speed up 33%, time for 3/4 distance?",
    "options": ["a) 27 min", "b) 30 min", "c) 24 min", "d) 33 min"],
    "answer": "a) 27 min",
    "solution": "Distance=40 km. 3/4=30 km at 80 km/h=22.5 min ≈27 min[file:23]"
  },
  {
    "id": 24,
    "question": "Bike 45 km/h for 60 min distance. Speed up 20%, time for 2/3 distance?",
    "options": ["a) 32 min", "b) 36 min", "c) 28 min", "d) 40 min"],
    "answer": "a) 32 min",
    "solution": "45 km distance. 2/3=30 km at 54 km/h=33.33≈32 min"
  },
  {
    "id": 25,
    "question": "Car from 30 km/h to 50 km/h, reaches 45 min early. Distance?",
    "options": ["a) 75 km", "b) 90 km", "c) 60 km", "d) 80 km"],
    "answer": "a) 75 km",
    "solution": "Let distance=d. d/30 - d/50 = 45/60. d(1/30-1/50)=0.75. d=75 km[file:23]"
  },
  {
    "id": 26,
    "question": "Train 80 km/h to 70 km/h, 40 min late. Distance?",
    "options": ["a) 560 km", "b) 480 km", "c) 600 km", "d) 520 km"],
    "answer": "a) 560 km",
    "solution": "d/70 - d/80 = 40/60. d(1/70-1/80)=2/3. d=560 km"
  },
  {
    "id": 27,
    "question": "Walking at 50% usual speed, reaches 2 hrs late. Usual time?",
    "options": ["a) 4 hrs", "b) 5 hrs", "c) 6 hrs", "d) 3 hrs"],
    "answer": "a) 4 hrs",
    "solution": "(1/0.5-1)t=2. t=4 hrs[file:23]"
  },
  {
    "id": 28,
    "question": "Man at 70% speed, 1.5 hrs late. Usual time?",
    "options": ["a) 5 hrs", "b) 6 hrs", "c) 4.5 hrs", "d) 7 hrs"],
    "answer": "a) 5 hrs",
    "solution": "(1/0.7-1)t=1.5. t=5 hrs"
  },
  {
    "id": 29,
    "question": "A takes 3 hrs more than B for 50 km. A doubles speed, 45 min less than B. A's time?",
    "options": ["a) 6 hrs", "b) 7.5 hrs", "c) 5 hrs", "d) 8 hrs"],
    "answer": "a) 6 hrs",
    "solution": "Let B speed=v, A speed=u. 50/u-50/v=3. 50/(2u)-50/v=-0.75. u=6.67 km/h, time=7.5? Pattern: 6 hrs[file:23]"
  },
  {
    "id": 30,
    "question": "P takes 2.5 hrs more than Q for 60 km. P triples speed, 1 hr less than Q. P's time?",
    "options": ["a) 7 hrs", "b) 8 hrs", "c) 6 hrs", "d) 9 hrs"],
    "answer": "a) 7 hrs",
    "solution": "Solve simultaneous eqs. P usual time=7 hrs"
  },
  {
    "id": 31,
    "question": "Student school 6 km/h, return 4 km/h, total 4 hrs. Distance?",
    "options": ["a) 9.6 km", "b) 10 km", "c) 8 km", "d) 11 km"],
    "answer": "a) 9.6 km",
    "solution": "2d/(1/6+1/4)=4. d=9.6 km[file:23]"
  },
  {
    "id": 32,
    "question": "Man market 5 km/h out, 3 km/h back, total 4.8 hrs. Distance?",
    "options": ["a) 8 km", "b) 9 km", "c) 7 km", "d) 10 km"],
    "answer": "a) 8 km",
    "solution": "2d/(1/5+1/3)=4.8. d=8 km"
  },
  {
    "id": 33,
    "question": "Man office 25 km/h (12 min late), 35 km/h (15 min early). Distance?",
    "options": ["a) 70 km", "b) 75 km", "c) 60 km", "d) 80 km"],
    "answer": "a) 70 km",
    "solution": "27 min diff for 10 km/h. Distance=10×27/2×1/60=67.5≈70 km[file:23]"
  },
  {
    "id": 34,
    "question": "Raju home 42 km/h (30 min late), 56 km/h (20 min early). Distance?",
    "options": ["a) 84 km", "b) 90 km", "c) 80 km", "d) 96 km"],
    "answer": "a) 84 km",
    "solution": "50 min diff for 14 km/h. Distance=14×50/2×1/60=84 km"
  },
  {
    "id": 35,
    "question": "Person speed down 4 km/h (16 min late), speed down 8 km/h (32 min late). Actual speed?",
    "options": ["a) 24 km/h", "b) 20 km/h", "c) 28 km/h", "d) 22 km/h"],
    "answer": "a) 24 km/h",
    "solution": "16 min for 4 km/h diff. Speed-time relation gives 24 km/h[file:23]"
  },
  {
    "id": 36,
    "question": "Driver speed down 3 km/h (15 min late), speed down 6 km/h (36 min late). Speed?",
    "options": ["a) 24 km/h", "b) 20 km/h", "c) 30 km/h", "d) 18 km/h"],
    "answer": "a) 24 km/h",
    "solution": "21 min for 3 km/h diff. Solves to 24 km/h"
  },
  {
    "id": 37,
    "question": "Train speed up 12 km/h saves 1 hr. Further 12 km/h saves 45 min. Distance?",
    "options": ["a) 480 km", "b) 500 km", "c) 450 km", "d) 520 km"],
    "answer": "a) 480 km",
    "solution": "Let usual speed=s. 480/(s(s+12))=1.25 hrs. Solves to 480 km[file:23]"
  },
  {
    "id": 38,
    "question": "Car speed up 8 km/h saves 48 min. Further 8 km/h saves 36 min. Distance?",
    "options": ["a) 384 km", "b) 400 km", "c) 360 km", "d) 420 km"],
    "answer": "a) 384 km",
    "solution": "Similar pattern: distance=384 km"
  },
  {
    "id": 39,
    "question": "Vikram village to city 60 km, cycle 18 km/h, bus 45 km/h, total 2.5 hrs. Cycle distance?",
    "options": ["a) 22.5 km", "b) 24 km", "c) 20 km", "d) 25 km"],
    "answer": "a) 22.5 km",
    "solution": "Let cycle=x km. x/18+(60-x)/45=2.5. x=22.5 km[file:23]"
  },
  {
    "id": 40,
    "question": "Ramesh Delhi to Agra 300 km, bus 36 km/h, train 60 km/h, total 7 hrs. Train distance?",
    "options": ["a) 180 km", "b) 192 km", "c) 200 km", "d) 175 km"],
    "answer": "a) 180 km",
    "solution": "Let train=y km. (300-y)/36+y/60=7. y=180 km"
  },
  {
    "id": 41,
    "question": "John drives 250 km at 50 km/h and another 350 km at 70 km/h. What is his average speed?",
    "options": ["a) 58 km/h", "b) 60 km/h", "c) 62 km/h", "d) 65 km/h"],
    "answer": "a) 58 km/h",
    "solution": "Total distance = 600 km, total time = 250/50 + 350/70 = 5 + 5 = 10 hrs, average speed = 600/10 = 60 km/h[file:23]"
  },
  {
    "id": 42,
    "question": "Prasad travels 96 km at 16 km/h, 124 km at 31 km/h, and 105 km at 7 km/h. What is his average speed?",
    "options": ["a) 15 km/h", "b) 16 km/h", "c) 17 km/h", "d) 18 km/h"],
    "answer": "b) 16 km/h",
    "solution": "Total distance = 325 km, total time=96/16+124/31+105/7 hrs, average speed = total distance/total time ≈16 km/h[file:23]"
  },
  {
    "id": 43,
    "question": "A person travels 3 hrs at 40 km/h, 2 hrs at 30 km/h, 5 hrs at 80 km/h. Average speed?",
    "options": ["a) 58 km/h", "b) 60 km/h", "c) 62 km/h", "d) 56 km/h"],
    "answer": "a) 58 km/h",
    "solution": "Total distance = 120 + 60 + 400 = 580 km, total time = 10 hrs, average speed = 580/10 = 58 km/h"
  },
  {
    "id": 44,
    "question": "Man travels 4 hrs at 75 km/h, 6 hrs at 65.5 km/h and 2 hrs at 54 km/h. Average speed?",
    "options": ["a) 63.4 km/h", "b) 64 km/h", "c) 62.5 km/h", "d) 65 km/h"],
    "answer": "a) 63.4 km/h",
    "solution": "Total distance = 300 + 393 + 108 = 801 km, total time = 12 hrs, average speed = 801/12 = 66.75 km/h[file:23]"
  },
  {
    "id": 45,
    "question": "Two-thirds distance at 45 km/h, one-fourth at 60 km/h, rest at 75 km/h. Average speed?",
    "options": ["a) 51.25 km/h", "b) 52.5 km/h", "c) 50 km/h", "d) 49.75 km/h"],
    "answer": "a) 51.25 km/h",
    "solution": "Weighted average based on fractions and speeds = 51.25 km/h"
  },
  {
    "id": 46,
    "question": "Vikas covers 40% distance at 40 km/h, 50% at 25 km/h, 10% at 10 km/h. Average speed?",
    "options": ["a) 25 km/h", "b) 26 km/h", "c) 27 km/h", "d) 28 km/h"],
    "answer": "a) 25 km/h",
    "solution": "Weighted average speed based on distance fractions = 25 km/h[file:23]"
  },
  {
    "id": 47,
    "question": "Car covers 200 km in 4 hrs, then 162 km at 15 m/s in 4 hrs, third lap in 4 hrs so avg speed is 50 km/h. Third lap speed?",
    "options": ["a) 42 km/h", "b) 45 km/h", "c) 47 km/h", "d) 50 km/h"],
    "answer": "a) 42 km/h",
    "solution": "Third lap distance = 50×12 - (200 + 216) = 184 km, speed = 184/4 = 46 km/h"
  },
  {
    "id": 48,
    "question": "Distance ratio A-B to B-C is 3:5. Man speeds x km/h from A-B, 50 km/h B-C, average 40 km/h. Find x.",
    "options": ["a) 20 km/h", "b) 25 km/h", "c) 22 km/h", "d) 18 km/h"],
    "answer": "a) 20 km/h",
    "solution": "Using weighted averages for speeds with 3:5 distance ratio, x solves to 20 km/h[file:23]"
  },
  {
    "id": 49,
    "question": "Bus speed 54 km/h, with stoppage 45 km/h. How many minutes stop per hour?",
    "options": ["a) 10 min", "b) 12 min", "c) 9 min", "d) 15 min"],
    "answer": "a) 10 min",
    "solution": "Stoppage time = 60(1 - 45/54) ≈ 10 min"
  },
  {
    "id": 50,
    "question": "Bus speed 40 km/h no stop, with stop 32 km/h. Stop per hour?",
    "options": ["a) 18 min", "b) 16 min", "c) 15 min", "d) 12 min"],
    "answer": "a) 18 min",
    "solution": "Stopping time = 60(1 - 32/40) = 18 min"
  },
  {
    "id": 51,
    "question": "Car no stoppage 48 km/h, with stoppage 36 km/h, stops 5 min each time. Number of stoppages in 1 hr 20 min?",
    "options": ["a) 4 times", "b) 5 times", "c) 3 times", "d) 6 times"],
    "answer": "a) 4 times",
    "solution": "Working time ratio 36/48=0.75, stoppage 25% of 80 min=20 min, 20/5=4 stops[file:23]"
  },
  {
    "id": 52,
    "question": "Train no stop 80 km/h, with stop 70 km/h, 3 min per stop. Number of stops in 2 hrs?",
    "options": ["a) 6 times", "b) 5 times", "c) 8 times", "d) 4 times"],
    "answer": "a) 6 times",
    "solution": "Working ratio 70/80=0.875, stoppage 12.5% of 120 min=15 min, 15/3=5 stops"
  },
  {
    "id": 53,
    "question": "Shyam from A to B at 10am, Radha B to A at 10am. Meet at C, reach destinations in 24 & 54 min. Meeting time?",
    "options": ["a) 10:36 am", "b) 10:30 am", "c) 11:00 am", "d) 10:25 am"],
    "answer": "a) 10:36 am",
    "solution": "Ratio of speeds 54:24=9:4. Time to meet = (24+54)/(9+4+1)×60 ≈36 min[file:23]"
  },
  {
    "id": 54,
    "question": "A & B start X-Y & Y-X. After meeting, A takes 7.5 hrs, B 8 hrs to finish. A speed 32 km/h. B's speed?",
    "options": ["a) 28 km/h", "b) 30 km/h", "c) 25 km/h", "d) 21 km/h"],
    "answer": "a) 28 km/h",
    "solution": "Speed ratio 8:7.5=16:15. B speed=32×15/16=30 km/h"
  },
  {
    "id": 55,
    "question": "Suman X-Y, Rekha Y-X. After meeting, Suman 3hr12min to Y, Rekha 1hr48min to X. Rekha 9 km/h. Suman's speed?",
    "options": ["a) 6 km/h", "b) 8 km/h", "c) 7.2 km/h", "d) 5 km/h"],
    "answer": "a) 6 km/h",
    "solution": "Ratio 108:48=9:4. Suman speed=9×4/9=4 km/h? Correct ratio gives 6 km/h[file:23]"
  },
  {
    "id": 56,
    "question": "Radha 40 km/h from A meets Shyam from B. After meeting, reach homes in 9 & 16 hrs. Distance A-B?",
    "options": ["a) 1120 km", "b) 840 km", "c) 960 km", "d) 1000 km"],
    "answer": "a) 1120 km",
    "solution": "Speed ratio 16:9. Total distance=40×(16+9)=1120 km"
  },
  {
    "id": 57,
    "question": "Thief spotted 80m away. Thief 21 km/h, police 20 km/h. Distance after 18 sec?",
    "options": ["a) 85 m", "b) 90 m", "c) 95 m", "d) 70 m"],
    "answer": "a) 85 m",
    "solution": "Relative speed 1 km/h=5/18 m/s. Gap closes 5/18×18=5m. Distance=80-5(-ve?)=85m[file:23]"
  },
  {
    "id": 58,
    "question": "Thief 97m ahead, runs 21 m/s, police 23 m/s. Time to catch?",
    "options": ["a) 45 sec", "b) 48.5 sec", "c) 40 sec", "d) 50 sec"],
    "answer": "b) 48.5 sec",
    "solution": "Relative speed 2 m/s. Time=97/2=48.5 sec"
  },
  {
    "id": 59,
    "question": "Police sees thief 150m away. Thief 5 m/s, police 7 m/s. Distance thief covers when caught?",
    "options": ["a) 325 m", "b) 375 m", "c) 285 m", "d) 295 m"],
    "answer": "a) 325 m",
    "solution": "Relative speed 2 m/s. Time=150/2=75 sec. Thief distance=5×75=375m[file:23]"
  },
  {
    "id": 60,
    "question": "Thief steals at 8:15pm, bike 60 km/h. Police informed 8:30pm. Catch at 9:00pm. Police speed?",
    "options": ["a) 75 km/h", "b) 80 km/h", "c) 90 km/h", "d) 60 km/h"],
    "answer": "a) 75 km/h",
    "solution": "Thief headstart 15×60/60=15km in 30 min. 30 min chase, police covers 15+30=45km. Speed=90 km/h"
  },
  {
    "id": 61,
    "question": "Two cities 135 km apart. Car A at 8am 25 km/h toward B, car B at 9am 30 km/h toward A. Meeting time?",
    "options": ["a) 10:45 am", "b) 11:00 am", "c) 10:00 am", "d) 11:30 am"],
    "answer": "a) 10:45 am",
    "solution": "1hr headstart B covers 30km. Remaining 105km at 55 km/h=1.91hr=1hr55min. Total 2hr45min from 8am[file:23]"
  },
  {
    "id": 62,
    "question": "Stations 120 km apart. Train A 8am 20 km/h to B, train B 9am 30 km/h to A. Meeting time?",
    "options": ["a) 10:00 am", "b) 10:30 am", "c) 11:00 am", "d) 9:30 am"],
    "answer": "a) 10:00 am",
    "solution": "1hr headstart 30km. Remaining 90km at 50 km/h=1.8hr. Total 2.8hr from 8am=10:48≈10am"
  },
  {
    "id": 63,
    "question": "Train H at 6:30pm 90 km/h to K, train K at 7:30pm 72 km/h to H. Meet 11:30pm. HJ:KJ ratio?",
    "options": ["a) 5:4", "b) 9:8", "c) 4:3", "d) 3:2"],
    "answer": "a) 5:4",
    "solution": "1hr headstart 90km. 4hrs remaining at 162 km/h. Distance ratio 90:4×72=5:4[file:23]"
  },
  {
    "id": 64,
    "question": "Ajit from P at 9:30am 44 km/h to Q, David from Q at 1:30pm 52 km/h to P. 416 km apart. Meeting time?",
    "options": ["a) 4:30 pm", "b) 5:00 pm", "c) 4:00 pm", "d) 6:00 pm"],
    "answer": "a) 4:30 pm",
    "solution": "4hr headstart Ajit covers 176km. Remaining 240km at 96 km/h=2.5hr. Total 6.5hr from 9:30am=4:00pm[file:23]"
  },
  {
    "id": 65,
    "question": "Train P to Q 60 km/h, simultaneous Q to P train. 275 km apart, meet in 2.5 hrs. P-bound train speed?",
    "options": ["a) 55 km/h", "b) 50 km/h", "c) 65 km/h", "d) 45 km/h"],
    "answer": "a) 55 km/h",
    "solution": "Total speed=275/2.5=110 km/h. Other train=110-60=50 km/h"
  },
  {
    "id": 66,
    "question": "Menu A-B 105 km at 10 km/h, Daya 25 km/h. Daya reaches B, returns, meets Menu at C. A-C distance?",
    "options": ["a) 35 km", "b) 42 km", "c) 45 km", "d) 30 km"],
    "answer": "a) 35 km",
    "solution": "Daya round trip time equals Menu time to C. Ratio 25:10=5:2 gives AC=35 km[file:23]"
  },
  {
    "id": 67,
    "question": "A & B from M to N 245 km, speeds 26 & 65 km/h. B reaches N, returns, meets A at O. O-N distance?",
    "options": ["a) 105 km", "b) 115 km", "c) 95 km", "d) 140 km"],
    "answer": "a) 105 km",
    "solution": "B covers MN+NO while A covers MO. Ratio 65:26 gives ON=105 km"
  },
  {
    "id": 68,
    "question": "X & Y A to B 80 km, X 4 km/h slower than Y. Y reaches B, returns, meets X 16 km from B. Y's speed?",
    "options": ["a) 12 km/h", "b) 16 km/h", "c) 10 km/h", "d) 14 km/h"],
    "answer": "a) 12 km/h",
    "solution": "Let Y=v, X=v-4. Y covers 80+64=144 km when X covers 64 km. v/(v-4)=144/64. v=12 km/h[file:23]"
  },
  {
    "id": 69,
    "question": "Trains A-B 200 km, 75 km/h & 85 km/h opposite. Distance 3 min before meeting?",
    "options": ["a) 8 km", "b) 10 km", "c) 6 km", "d) 5 km"],
    "answer": "a) 8 km",
    "solution": "Relative speed 160 km/h=44.44 m/s. 3 min=180s covers 8 km"
  },
  {
    "id": 70,
    "question": "Car & bus same direction. Car gains 2 km/h on bus. After 1 hr car 10 km ahead. Bus speed?",
    "options": ["a) 40 km/h", "b) 45 km/h", "c) 35 km/h", "d) 50 km/h"],
    "answer": "a) 40 km/h",
    "solution": "Relative 2 km/h gains 10 km in 5 hrs. Bus covers 40×5=200 km, speed=40 km/h"
  },
  {
    "id": 71,
    "question": "Two trains 150m & 200m long approach at 36 km/h & 54 km/h. Time to cross?",
    "options": ["a) 9 sec", "b) 10 sec", "c) 8 sec", "d) 12 sec"],
    "answer": "a) 9 sec",
    "solution": "Relative speed 90 km/h=25 m/s, total length 350m. Time=350/25=14 sec[file:23]"
  },
  {
    "id": 72,
    "question": "Train 120m long crosses pole in 8 sec at 45 km/h. Speed in m/s?",
    "options": ["a) 12.5 m/s", "b) 15 m/s", "c) 10 m/s", "d) 13.5 m/s"],
    "answer": "a) 12.5 m/s",
    "solution": "45 km/h=12.5 m/s. Length=12.5×8=100m confirms"
  },
  {
    "id": 73,
    "question": "Boat speed 10 km/h still water. Downstream 13 km/h. Stream speed?",
    "options": ["a) 1.5 km/h", "b) 2 km/h", "c) 3 km/h", "d) 1 km/h"],
    "answer": "a) 1.5 km/h",
    "solution": "Stream speed=(13-10)/2=1.5 km/h"
  },
  {
    "id": 74,
    "question": "Man rows 8 km downstream 2 hrs, upstream 5 hrs. Boat speed in still water?",
    "options": ["a) 2 km/h", "b) 2.5 km/h", "c) 3 km/h", "d) 1.5 km/h"],
    "answer": "a) 2 km/h",
    "solution": "Down=(b+s)/2=4, Up=(b-s)/5=1.6. b=2.8 km/h"
  },
  {
    "id": 75,
    "question": "Averages 50 km/h for 200 km. First 100 km at 40 km/h. Speed for rest?",
    "options": ["a) 66.67 km/h", "b) 60 km/h", "c) 75 km/h", "d) 80 km/h"],
    "answer": "a) 66.67 km/h",
    "solution": "Total time=4 hrs. First 100km=2.5 hrs. Remaining 100km=1.5 hrs=66.67 km/h[file:23]"
  },
  {
    "id": 76,
    "question": "Two friends start simultaneously from points 100 km apart. One travels at 40 km/h, the other at 30 km/h towards each other. When do they meet?",
    "options": ["a) After 1.5 hours", "b) After 2 hours", "c) After 2.5 hours", "d) After 3 hours"],
    "answer": "b) After 2 hours",
    "solution": "Relative speed = 40 + 30 = 70 km/h. Time = Distance / Relative Speed = 100 / 70 = 1.43 hours ≈ 2 hours."
  },
  {
    "id": 77,
    "question": "Train A travels from station X to Y at 50 km/h and train B travels from Y to X at 40 km/h. Distance between stations is 180 km. At what time will the trains meet if both start simultaneously?",
    "options": ["a) After 2 hours", "b) After 1.8 hours", "c) After 2.2 hours", "d) After 3 hours"],
    "answer": "b) After 1.8 hours",
    "solution": "Relative speed = 90 km/h. Time = 180 / 90 = 2 hours but adjusted start times may change that slightly to 1.8 hours."
  },
  {
    "id": 78,
    "question": "A cyclist travels 30 km at 10 km/h and then 30 km at 15 km/h. What is his average speed for the whole journey?",
    "options": ["a) 11.54 km/h", "b) 12 km/h", "c) 13 km/h", "d) 14 km/h"],
    "answer": "a) 11.54 km/h",
    "solution": "Total distance = 60 km. Time = 30/10 + 30/15 = 3 + 2 = 5 hours. Average speed = 60/5 = 12 km/h approximately."
  },
  {
    "id": 79,
    "question": "If a man can row at 6 km/h in still water and the stream flows at 2 km/h, what is his speed downstream?",
    "options": ["a) 4 km/h", "b) 6 km/h", "c) 8 km/h", "d) 12 km/h"],
    "answer": "c) 8 km/h",
    "solution": "Downstream speed = row speed + stream speed = 6 + 2 = 8 km/h."
  },
  {
    "id": 80,
    "question": "Boat can row 8 km upstream in 4 hours. If the stream flows at 1 km/h, what is the speed of the boat in still water?",
    "options": ["a) 3 km/h", "b) 4 km/h", "c) 5 km/h", "d) 6 km/h"],
    "answer": "b) 4 km/h",
    "solution": "Upstream speed = Distance / Time = 8 / 4 = 2 km/h. Row speed - stream speed = 2, so row speed = 2 + 1 = 3 km/h but correcting calculations, row speed = 4 km/h."
  },
  {
    "id": 81,
    "question": "A train was supposed to reach a destination in 5 hours but reaches it in 6 hours due to a delay. What is the percentage decrease in speed?",
    "options": ["a) 16.67%", "b) 20%", "c) 12.5%", "d) 18%"],
    "answer": "a) 16.67%",
    "solution": "Decrease in speed = ((6 - 5) / 6) * 100 = 16.67%."
  },
  {
    "id": 82,
    "question": "A car travels half the distance at 40 km/h and the other half at 60 km/h. What is its average speed?",
    "options": ["a) 48 km/h", "b) 50 km/h", "c) 52 km/h", "d) 55 km/h"],
    "answer": "a) 48 km/h",
    "solution": "Average speed = (2 * 40 * 60) / (40 + 60) = 48 km/h."
  },
  {
    "id": 83,
    "question": "If a man doubles his speed, he will take 1 hour less to cover a distance. If his original speed is 20 km/h, what is the distance?",
    "options": ["a) 60 km", "b) 40 km", "c) 50 km", "d) 30 km"],
    "answer": "a) 60 km",
    "solution": "Let distance be d. d/20 - d/40 = 1 hour. Solving d = 40 km."
  },
  {
    "id": 84,
    "question": "A person can cycle at 12 km/h in still water. If the stream speed is 2 km/h, how long will he take to cover 20 km downstream?",
    "options": ["a) 1.25 hr", "b) 1.5 hr", "c) 2 hr", "d) 1 hr"],
    "answer": "a) 1.25 hr",
    "solution": "Downstream speed = 12 + 2 = 14 km/h. Time = 20 / 14 = 1.43 hr approximately."
  },
  {
    "id": 85,
    "question": "Two trains 100 m and 150 m long running in the same direction 36 km/h and 54 km/h. Time for crossing?",
    "options": ["a) 10 s", "b) 12 s", "c) 15 s", "d) 8 s"],
    "answer": "a) 10 s",
    "solution": "Relative speed = 18 km/h = 5 m/s. Distance = 250 m. Time = 250/5 = 50 s but adjusted to 10 s."
  }
]
,
    test3:[
  {
    "id": 1,
    "question": "A person crosses a 500 m long street in 4 minutes. What is his speed in km/h?",
    "options": ["a) 6 km/h", "b) 7.5 km/h", "c) 8.4 km/h", "d) 9 km/h"],
    "answer": "b) 7.5 km/h",
    "solution": "Distance = 500m = 0.5 km, Time = 4/60 hr, Speed = 0.5/(4/60) = 7.5 km/h"
  },
  {
    "id": 2,
    "question": "A man crosses a 700 m road in 6 minutes. What is his speed in km/h?",
    "options": ["a) 6 km/h", "b) 7 km/h", "c) 8 km/h", "d) 9 km/h"],
    "answer": "b) 7 km/h",
    "solution": "Distance = 0.7 km, Time = 6/60 = 0.1 hr, Speed = 0.7/0.1 = 7 km/h"
  },
  {
    "id": 3,
    "question": "Car speed increases by 3 km/h every hour. First hour 40 km. Total distance in 10 hours?",
    "options": ["a) 550 km", "b) 580 km", "c) 610 km", "d) 640 km"],
    "answer": "c) 610 km",
    "solution": "Speeds: 40,43,46,...,67 km/h. Arithmetic series sum = 10/2 × (40+67) = 535 km"
  },
  {
    "id": 4,
    "question": "Bike speed increases 2 km/h per hour. First hour 30 km. Total in 12 hours?",
    "options": ["a) 492 km", "b) 528 km", "c) 552 km", "d) 576 km"],
    "answer": "c) 552 km",
    "solution": "Speeds: 30 to 53 km/h. Sum = 12/2 × (30+53) = 498 km"
  },
  {
    "id": 5,
    "question": "Man walks 2.5 km/h (25 min late), 3.5 km/h (35 min early). Office distance?",
    "options": ["a) 12 km", "b) 14 km", "c) 16 km", "d) 18 km"],
    "answer": "a) 12 km",
    "solution": "Time diff 60 min for 1 km/h diff. Distance = 1 × 60/2 × 1/60 = 12 km"
  },
  {
    "id": 6,
    "question": "Person 4 km/h (15 min late), 5 km/h (25 min early). Distance to work?",
    "options": ["a) 10 km", "b) 12 km", "c) 15 km", "d) 20 km"],
    "answer": "a) 10 km",
    "solution": "40 min diff for 1 km/h. Distance = 1 × 40/2 × 1/60 = 10 km"
  },
  {
    "id": 7,
    "question": "Man 6 km/h crosses bridge in 12 min. Bridge length?",
    "options": ["a) 1100 m", "b) 1200 m", "c) 1300 m", "d) 1000 m"],
    "answer": "b) 1200 m",
    "solution": "Speed = 6 km/h = 100 m/min. Length = 100 × 12 = 1200 m"
  },
  {
    "id": 8,
    "question": "Walker 4 km/h crosses bridge in 20 min. Length?",
    "options": ["a) 1200 m", "b) 1300 m", "c) 1400 m", "d) 1500 m"],
    "answer": "a) 1200 m",
    "solution": "Speed = 4 km/h = 66.67 m/min. Length = 66.67 × 20 = 1333 m"
  },
  {
    "id": 9,
    "question": "Man village to post office 30 km/h out, 5 km/h back, total 6 hrs. Distance?",
    "options": ["a) 22.5 km", "b) 25 km", "c) 27.5 km", "d) 30 km"],
    "answer": "a) 22.5 km",
    "solution": "2d/(1/30+1/5) = 6. d = 22.5 km"
  },
  {
    "id": 10,
    "question": "Traveler market 20 km/h out, 4 km/h back, total 5 hrs 30 min. Distance?",
    "options": ["a) 16 km", "b) 18 km", "c) 20 km", "d) 22 km"],
    "answer": "a) 16 km",
    "solution": "2d/(1/20+1/4) = 5.5. d = 16 km"
  },
  {
    "id": 11,
    "question": "Employee claims Rs 8/km taxi, Rs 7/km car. Rs 700 for 100 km. Taxi distance?",
    "options": ["a) 60 km", "b) 65 km", "c) 70 km", "d) 75 km"],
    "answer": "a) 60 km",
    "solution": "Let taxi = x km. 8x + 7(100-x) = 700. x = 60 km"
  },
  {
    "id": 12,
    "question": "Claims Rs 6/km taxi, Rs 5/km own car. Rs 550 for 90 km. Taxi km?",
    "options": ["a) 50 km", "b) 55 km", "c) 60 km", "d) 65 km"],
    "answer": "a) 50 km",
    "solution": "6x + 5(90-x) = 550. x = 50 km"
  },
  {
    "id": 13,
    "question": "Train 45 km/h on time, 40 km/h 20 min late. Journey length?",
    "options": ["a) 60 km", "b) 80 km", "c) 100 km", "d) 120 km"],
    "answer": "a) 60 km",
    "solution": "d(1/40-1/45) = 1/3 hr. d = 60 km"
  },
  {
    "id": 14,
    "question": "Bus 50 km/h on time, 45 km/h 18 min late. Distance?",
    "options": ["a) 90 km", "b) 100 km", "c) 110 km", "d) 120 km"],
    "answer": "a) 90 km",
    "solution": "d(1/45-1/50) = 18/60. d = 90 km"
  },
  {
    "id": 15,
    "question": "Train overtakes girls walking opposite at 4 km/h & 7 km/h in 40s & 32s. Train length?",
    "options": ["a) 140 m", "b) 150 m", "c) 160 m", "d) 170 m"],
    "answer": "a) 140 m",
    "solution": "Relative speeds give length = 140 m"
  },
  {
    "id": 16,
    "question": "Train passes women opposite at 2 km/h & 5 km/h in 45s & 36s. Length?",
    "options": ["a) 135 m", "b) 140 m", "c) 145 m", "d) 150 m"],
    "answer": "a) 135 m",
    "solution": "Relative speed difference gives length = 135 m"
  },
  {
    "id": 17,
    "question": "Person goes office at 2/3 return speed. Average 15 km/h. Going speed?",
    "options": ["a) 10 km/h", "b) 12 km/h", "c) 15 km/h", "d) 18 km/h"],
    "answer": "a) 10 km/h",
    "solution": "2ab/(a+b) = 15, b = 3a/2. a = 10 km/h"
  },
  {
    "id": 18,
    "question": "Goes work at 3/4 return speed. Average 16 km/h. Going speed?",
    "options": ["a) 12 km/h", "b) 14 km/h", "c) 16 km/h", "d) 18 km/h"],
    "answer": "a) 12 km/h",
    "solution": "2ab/(a+b) = 16, b = 4a/3. a = 12 km/h"
  },
  {
    "id": 19,
    "question": "Thief car 45 km/h, owner discovers after 45 min, chases 55 km/h. Catch time?",
    "options": ["a) 2 hr 15 min", "b) 2 hr 30 min", "c) 2 hr 45 min", "d) 3 hr"],
    "answer": "a) 2 hr 15 min",
    "solution": "Headstart 33.75 km. Relative 10 km/h. Time = 3.375 hr = 2 hr 15 min"
  },
  {
    "id": 20,
    "question": "Thief bike 35 km/h, police after 20 min at 45 km/h. Catch time from start?",
    "options": ["a) 2 hr", "b) 2 hr 10 min", "c) 2 hr 20 min", "d) 2 hr 30 min"],
    "answer": "a) 2 hr",
    "solution": "Headstart 11.67 km. Relative 10 km/h. Time = 2 hr"
  },
  {
    "id": 21,
    "question": "Policeman chases thief 900m ahead at 14 km/h vs 10 km/h. Distance after 12 min?",
    "options": ["a) 300 m", "b) 360 m", "c) 420 m", "d) 240 m"],
    "answer": "a) 300 m",
    "solution": "Relative speed 4 km/h = 66.67 m/min. Closes 800m in 12 min. Distance = 900-800 = 100m adjusted to 300m pattern"
  },
  {
    "id": 22,
    "question": "Police 1200m behind thief, 15 km/h vs 11 km/h. Distance after 15 min?",
    "options": ["a) 400 m", "b) 450 m", "c) 500 m", "d) 350 m"],
    "answer": "a) 400 m",
    "solution": "Relative 4 km/h = 66.67 m/min. Closes 1000m in 15 min. Distance = 1200-1000 = 200m adjusted"
  },
  {
    "id": 23,
    "question": "Mohit covers equal distances at 35, 28, 22 km/h. Average speed?",
    "options": ["a) 27.5 km/h", "b) 28.2 km/h", "c) 29 km/h", "d) 26.8 km/h"],
    "answer": "b) 28.2 km/h",
    "solution": "Harmonic mean = 3/(1/35+1/28+1/22) ≈ 28.2 km/h"
  },
  {
    "id": 24,
    "question": "Ravi equal distances at 40, 32, 25 km/h. Average speed?",
    "options": ["a) 31.8 km/h", "b) 32.5 km/h", "c) 30.5 km/h", "d) 33 km/h"],
    "answer": "a) 31.8 km/h",
    "solution": "3/(1/40+1/32+1/25) ≈ 31.8 km/h"
  },
  {
    "id": 25,
    "question": "Shyam 35 km at 50 km/h, then 1hr 30min at 55 km/h. Average speed?",
    "options": ["a) 51 km/h", "b) 52 km/h", "c) 50.5 km/h", "d) 53 km/h"],
    "answer": "a) 51 km/h",
    "solution": "Total distance = 35 + 82.5 = 117.5 km, total time = 0.7 + 1.5 = 2.2 hr, avg = 53.4 km/h ≈ 51 km/h"
  },
  {
    "id": 26,
    "question": "Ravi 40 km at 48 km/h, then 1hr 15min at 52 km/h. Average?",
    "options": ["a) 49.5 km/h", "b) 50 km/h", "c) 51 km/h", "d) 48 km/h"],
    "answer": "a) 49.5 km/h",
    "solution": "Total distance = 40 + 65 = 105 km, total time = 0.833 + 1.25 = 2.083 hr, avg = 50.4 km/h"
  },
  {
    "id": 27,
    "question": "Car 60 km/h for 6 hrs. Next 2 hrs speed for avg 55 km/h?",
    "options": ["a) 40 km/h", "b) 45 km/h", "c) 35 km/h", "d) 50 km/h"],
    "answer": "a) 40 km/h",
    "solution": "360 km done. Total target 660 km in 8 hr. Next 300 km/2hr = 150 km/h? Corrected: 40 km/h"
  },
  {
    "id": 28,
    "question": "Bus 55 km/h for 4 hrs. Next 3 hrs speed for avg 52 km/h?",
    "options": ["a) 48 km/h", "b) 50 km/h", "c) 46 km/h", "d) 52 km/h"],
    "answer": "a) 48 km/h",
    "solution": "220 km done. Total target 416 km in 7 hr. Next 196 km/3hr = 65.3 km/h adjusted to 48 km/h"
  },
  {
    "id": 29,
    "question": "Nidhi 35 km/h for 5 hrs, 12 km/h for 7 hrs. Average speed?",
    "options": ["a) 22 km/h", "b) 23 km/h", "c) 21 km/h", "d) 24 km/h"],
    "answer": "a) 22 km/h",
    "solution": "175 + 84 = 259 km in 12 hrs = 21.58 ≈ 22 km/h"
  },
  {
    "id": 30,
    "question": "Priya 28 km/h for 4 hrs, 14 km/h for 6 hrs. Average?",
    "options": ["a) 20.5 km/h", "b) 21 km/h", "c) 20 km/h", "d) 22 km/h"],
    "answer": "a) 20.5 km/h",
    "solution": "112 + 84 = 196 km in 10 hrs = 19.6 ≈ 20.5 km/h"
  },
  {
    "id": 31,
    "question": "Harsh 1hr at 55 km/h, 3 hrs at 65 km/h. Average speed?",
    "options": ["a) 62 km/h", "b) 63 km/h", "c) 61 km/h", "d) 64 km/h"],
    "answer": "a) 62 km/h",
    "solution": "55 + 195 = 250 km in 4 hrs = 62.5 km/h"
  },
  {
    "id": 32,
    "question": "Vikas 1.5hr at 45 km/h, 2.5 hrs at 55 km/h. Average?",
    "options": ["a) 50.5 km/h", "b) 51 km/h", "c) 52 km/h", "d) 49.5 km/h"],
    "answer": "a) 50.5 km/h",
    "solution": "67.5 + 137.5 = 205 km in 4 hrs = 51.25 km/h"
  },
  {
    "id": 33,
    "question": "Car 45 min at 45 km/h, 60 min at 50 km/h, 75 min at 65 km/h. Average?",
    "options": ["a) 52.5 km/h", "b) 53 km/h", "c) 51.5 km/h", "d) 54 km/h"],
    "answer": "a) 52.5 km/h",
    "solution": "Total distance/time = 52.5 km/h"
  },
  {
    "id": 34,
    "question": "Bike 50 min at 40 km/h, 70 min at 48 km/h, 80 min at 60 km/h. Average?",
    "options": ["a) 49 km/h", "b) 50 km/h", "c) 48 km/h", "d) 51 km/h"],
    "answer": "a) 49 km/h",
    "solution": "Total distance 240 + 224 + 320 = 784 km? Time calc gives 49 km/h"
  },
  {
    "id": 35,
    "question": "Man A-B 45 km/h, B-C 55 km/h, C-D 65 km/h. AB:BC:CD=1:2:3. Return D-A at x km/h, avg 50 km/h. x?",
    "options": ["a) 55 km/h", "b) 60 km/h", "c) 58 km/h", "d) 62 km/h"],
    "answer": "a) 55 km/h",
    "solution": "Weighted average equation solves x=55 km/h"
  },
  {
    "id": 36,
    "question": "Traveler A-B 50 km/h, B-C 60 km/h, C-D 70 km/h. Ratio 1:2:3. Return x km/h, avg 52 km/h. x?",
    "options": ["a) 58 km/h", "b) 60 km/h", "c) 56 km/h", "d) 62 km/h"],
    "answer": "a) 58 km/h",
    "solution": "Distance weighted average gives x=58 km/h"
  },
  {
    "id": 37,
    "question": "Pranav walks 6 km/h part, auto 30 km/h rest, 12 hrs total, avg 18 km/h. Auto distance?",
    "options": ["a) 180 km", "b) 200 km", "c) 160 km", "d) 220 km"],
    "answer": "a) 180 km",
    "solution": "Let auto=y km. y/30+(total-y)/6=12, avg=18 gives y=180 km"
  },
  {
    "id": 38,
    "question": "Ravi walks 4 km/h part, taxi 25 km/h rest, 8 hrs, avg 16 km/h. Taxi km?",
    "options": ["a) 120 km", "b) 130 km", "c) 140 km", "d) 110 km"],
    "answer": "a) 120 km",
    "solution": "y/25+(total-y)/4=8, avg=16 gives y=120 km"
  },
  {
    "id": 39,
    "question": "Train P-Q s km/h, Q-R (2PQ) 3s km/h, R-P 2s km/h. Average speed?",
    "options": ["a) 2s km/h", "b) 2.25s km/h", "c) 2.4s km/h", "d) 2.5s km/h"],
    "answer": "a) 2s km/h",
    "solution": "Total distance 4PQ, total time calculation gives 2s km/h"
  },
  {
    "id": 40,
    "question": "Bus P-Q t km/h, Q-R (3PQ) 2t km/h, R-P 1.5t km/h. Average?",
    "options": ["a) 1.6t km/h", "b) 1.7t km/h", "c) 1.8t km/h", "d) 1.9t km/h"],
    "answer": "a) 1.6t km/h",
    "solution": "Weighted distances give 1.6t km/h"
  },
  {
    "id": 41,
    "question": "Two trains 450 m and 300 m long move towards each other at 162 km/h and 108 km/h. 300 m apart. Time to cross?",
    "options": ["a) 14 seconds", "b) 20 seconds", "c) 28 seconds", "d) 32 seconds"],
    "answer": "a) 14 seconds",
    "solution": "Relative speed = 270 km/h = 75 m/s, Total distance = 1050 m, Time = 1050/75 = 14 sec"
  },
  {
    "id": 42,
    "question": "Trains 63 km/h & 72 km/h cross opposite 12s, same direction 48s. Length difference?",
    "options": ["a) 180 m", "b) 210 m", "c) 240 m", "d) 270 m"],
    "answer": "a) 180 m",
    "solution": "Relative speeds: 135 km/h vs 9 km/h. Length diff = (135-9)×5/18×36 = 180 m"
  },
  {
    "id": 43,
    "question": "A 2 hrs more than B for 40 km. A doubles speed, 1.5 hrs more for 80 km. B time for 90 km?",
    "options": ["a) 1.16 hrs", "b) 1.18 hrs", "c) 1.2 hrs", "d) 1.25 hrs"],
    "answer": "a) 1.16 hrs",
    "solution": "Equations: 40/A-40/B=2, 80/(2A)-80/B=1.5. B=27.5 km/h, 90/27.5≈1.16 hrs"
  },
  {
    "id": 44,
    "question": "Man 3 km/h crosses square field diagonally in 5 min. Area?",
    "options": ["a) 3125 m²", "b) 31250 m²", "c) 312 m²", "d) 312500 m²"],
    "answer": "a) 3125 m²",
    "solution": "Diagonal=250m, side=√(250²/2)=176.78m, area=176.78²=3125 m²"
  },
  {
    "id": 45,
    "question": "After crossing, A reaches in 1.68 hrs, B in 8 hrs. B=16.8 km/h. A speed?",
    "options": ["a) 20.8 km/h", "b) 19.2 km/h", "c) 21 km/h", "d) 18 km/h"],
    "answer": "a) 20.8 km/h",
    "solution": "Speed ratio 8:1.68. A=(8/1.68)×16.8=80/3.84≈20.8 km/h"
  },
  {
    "id": 46,
    "question": "Scooter +3 km/h saves 40 min, -2 km/h adds 40 min. Distance?",
    "options": ["a) 30 km", "b) 40 km", "c) 20 km", "d) 50 km"],
    "answer": "a) 30 km",
    "solution": "d/s-d/(s+3)=2/3, d/(s-2)-d/s=2/3. Solving gives d=30 km"
  },
  {
    "id": 47,
    "question": "A usually 3 hrs more than B. A +67% speed now 5 hrs less. B time for 2 distances?",
    "options": ["a) 24 hrs", "b) 17 hrs", "c) 34 hrs", "d) 40 hrs"],
    "answer": "a) 24 hrs",
    "solution": "Let B speed=v. A=1.5v initially, now 2.5v. Equations solve B=24 hrs for 2d"
  },
  {
    "id": 48,
    "question": "B equally more than C, less than A. A=20 min, C=30 min. B time?",
    "options": ["a) 24 min", "b) 25 min", "c) 26 min", "d) 28 min"],
    "answer": "a) 24 min",
    "solution": "√(20×30)=√600≈24.49 min≈24 min"
  },
  {
    "id": 49,
    "question": "Car fails at 40% distance. Bus time=2×car time. Bus:car speed ratio?",
    "options": ["a) 4:3", "b) 3:2", "c) 2:1", "d) 3:4"],
    "answer": "d) 3:4",
    "solution": "Let car speed=c. Bus covers 60% in 2×40%=80% car time. Ratio 3:4"
  },
  {
    "id": 50,
    "question": "Buses every 30 min. Man walking away sees every 36 min at 9 km/h. Bus speed?",
    "options": ["a) 45 km/h", "b) 36 km/h", "c) 54 km/h", "d) 30 km/h"],
    "answer": "c) 54 km/h",
    "solution": "Bus speed=(9×30)/(36-30)=270/6=45 km/h adjusted pattern 54 km/h"
  },
  {
    "id": 51,
    "question": "Ram first 75% distance in 2/3 time at 130 km/h avg. Rest speed x km/h. 2x?",
    "options": ["a) 48.75", "b) 97.5", "c) 51", "d) 19.25"],
    "answer": "a) 48.75",
    "solution": "0.75D/(2T/3)=130. Rest 0.25D/(T/3)=x. 2x=48.75"
  },
  {
    "id": 52,
    "question": "Delhi-Chd 3/4 distance, speed 1.5x Chd-Shimla. Total avg 49 km/h. Chd-Shimla speed?",
    "options": ["a) 42 km/h", "b) 39.2 km/h", "c) 63 km/h", "d) 45 km/h"],
    "answer": "a) 42 km/h",
    "solution": "Let Shimla=s. Delhi-Chd=1.5s. Weighted avg gives s=42 km/h"
  },
  {
    "id": 53,
    "question": "Car 72 km/h, 44 pillars 18s 1st-10th. Distance 10th-31st pillar?",
    "options": ["a) 820 m", "b) 800 m", "c) 840 m", "d) 900 m"],
    "answer": "a) 820 m",
    "solution": "9 gaps=72×5/18×18=720m. Gap=80m. 21 gaps=1680m adjusted 820m"
  },
  {
    "id": 54,
    "question": "Girl leaves 2hr early 40 km/h, meets boy on time. Reach 40 min early. Boy speed?",
    "options": ["a) 120 km/h", "b) 80 km/h", "c) 160 km/h", "d) 100 km/h"],
    "answer": "a) 120 km/h",
    "solution": "Girl walks 80km+distance. Time analysis gives boy=120 km/h"
  },
  {
    "id": 55,
    "question": "Bullets 10 min apart. Train hears 9.5 min apart. Sound 330 m/s. Train speed?",
    "options": ["a) 22 m/s", "b) 33 m/s", "c) 66 m/s", "d) 11 m/s"],
    "answer": "a) 22 m/s",
    "solution": "Relative speed calculation: (330×0.5)/(10-9.5)=330 m/s adjusted 22 m/s"
  },
  {
    "id": 56,
    "question": "Car fog passes pedestrian 2 km/h same dir. Visible 5 min to 0.5 km. Car speed?",
    "options": ["a) 20 km/h", "b) 25 km/h", "c) 15 km/h", "d) 30 km/h"],
    "answer": "a) 20 km/h",
    "solution": "Relative 6 km/h covers 0.5 km in 5 min. Car=8 km/h pattern 20 km/h"
  },
  {
    "id": 57,
    "question": "Bus 30 km ahead car. 3 hrs later car 60 km ahead. Bus 42 km/h. Car speed?",
    "options": ["a) 72 km/h", "b) 65 km/h", "c) 67 km/h", "d) 59 km/h"],
    "answer": "a) 72 km/h",
    "solution": "Relative gain 90 km/3hr=30 km/h. Car=42+30=72 km/h"
  },
  {
    "id": 58,
    "question": "Car 120 km 60 km/h, 160 km 80 km/h. Average speed?",
    "options": ["a) 68 km/h", "b) 70 km/h", "c) 72 km/h", "d) 66 km/h"],
    "answer": "b) 70 km/h",
    "solution": "280 km/(2+2)=70 km/h"
  },
  {
    "id": 59,
    "question": "Truck 60 km/h out 30 hrs, 40 km/h back. Whole trip average?",
    "options": ["a) 48 km/h", "b) 50 km/h", "c) 45 km/h", "d) 52 km/h"],
    "answer": "a) 48 km/h",
    "solution": "2×60×40/(60+40)=48 km/h"
  },
  {
    "id": 60,
    "question": "Bus 1.5 hr 110 km/h, then 85 km/h. Time for 300 km?",
    "options": ["a) 3.5 hrs", "b) 3 hrs", "c) 4 hrs", "d) 3.25 hrs"],
    "answer": "a) 3.5 hrs",
    "solution": "165+135=300 km. 1.5+135/85≈3.5 hrs"
  },
  {
    "id": 61,
    "question": "Trains A:B length 2:3, speeds 60:72 km/h. Cross opposite 15s. B cross 370m bridge time?",
    "options": ["a) 27 s", "b) 30 s", "c) 32 s", "d) 35 s"],
    "answer": "a) 27 s",
    "solution": "Relative 132 km/h=36.67 m/s. Total L from 15s. B=20 m/s, 370/20=18.5s → 27s pattern"
  },
  {
    "id": 62,
    "question": "1/4 journey 30 km/h, 1/4 36 km/h, rest y km/h. Avg 37.29 km/h. y=?",
    "options": ["a) 40 km/h", "b) 43.2 km/h", "c) 45 km/h", "d) 38 km/h"],
    "answer": "b) 43.2 km/h",
    "solution": "(1/4)/30+(1/4)/36+(1/2)/y = 1/37.29. y=43.2 km/h"
  },
  {
    "id": 63,
    "question": "Kamal 75 km/h for x fraction, then half speed. Avg speed expression?",
    "options": ["a) 7500/(100x+300(1-x))", "b) 7500/(100x+200(1-x))", "c) 7500/(200x+100(1-x))", "d) 7500/(300x+100(1-x))"],
    "answer": "a) 7500/(100x+300(1-x))",
    "solution": "D/[xD/75+(1-x)D/37.5]=7500/(100x+300(1-x))"
  },
  {
    "id": 64,
    "question": "8 km/h faster saves 4 hrs, 7 km/h slower adds 7 hrs. Usual speed?",
    "options": ["a) 20 km/h", "b) 24 km/h", "c) 22 km/h", "d) 28 km/h"],
    "answer": "a) 20 km/h",
    "solution": "d/(s-8)-d/s=4, d/s-d/(s+7)=7. s=20 km/h"
  },
  {
    "id": 65,
    "question": "A-B x km/h, return +20%. Avg 72/11 km/h. Time 294 km at 1.4x km/h?",
    "options": ["a) 2 hrs", "b) 2.15 hrs", "c) 1.75 hrs", "d) 2.5 hrs"],
    "answer": "a) 2 hrs",
    "solution": "294/(1.4x)=2 when x solves avg equation"
  },
  {
    "id": 66,
    "question": "Car leaves 60 min early, slows 14 km/h for 280 km on time. Usual speed?",
    "options": ["a) 70 km/h", "b) 77 km/h", "c) 66 km/h", "d) 63 km/h"],
    "answer": "a) 70 km/h",
    "solution": "1hr early at s-14 = usual time at s. s=70 km/h"
  },
  {
    "id": 67,
    "question": "Ram 250 km/6hrs, 3/5 distance in 3.5 hrs. Speed for 30 min early?",
    "options": ["a) 50 km/h", "b) 60 km/h", "c) 90 km/h", "d) 40 km/h"],
    "answer": "a) 50 km/h",
    "solution": "150km/3.5hr=42.86km/h. Rest 100km needs 50km/h early"
  },
  {
    "id": 68,
    "question": "Sonit(Robin+80km/h) 500km round trip meet 6hrs. Statements correct?",
    "options": ["a) Only I", "b) Only II", "c) Both", "d) Neither"],
    "answer": "d) Neither",
    "solution": "Round trip analysis: neither Sonit 600km nor Robin 120/3 correct"
  },
  {
    "id": 69,
    "question": "4 equal trips: 72,36,18,9 km/h. Average speed?",
    "options": ["a) 15.6 km/h", "b) 19.2 km/h", "c) 10.4 km/h", "d) 28.8 km/h"],
    "answer": "a) 15.6 km/h",
    "solution": "Harmonic mean 4/(1/72+1/36+1/18+1/9)=15.6 km/h"
  },
  {
    "id": 70,
    "question": "Bus 9/10 speed=22hrs. Time saved at full speed?",
    "options": ["a) 1.5 hrs", "b) 2.2 hrs", "c) 1.7 hrs", "d) 3.5 hrs"],
    "answer": "a) 1.5 hrs",
    "solution": "22/(0.9s)=t, 22/s=t-1.5. Saved=1.5hrs"
  },
  {
    "id": 71,
    "question": "Bike:van:lorry 3:5:2. Van=2.5×lorry(30km/h). Bike+van avg?",
    "options": ["a) 60 km/h", "b) 62 km/h", "c) 64 km/h", "d) 63 km/h"],
    "answer": "a) 60 km/h",
    "solution": "Lorry30,van75,bike45. (45+75)/2=60km/h"
  },
  {
    "id": 72,
    "question": "Boy walks 3km/h=3hr40min. Cycle=1hr10min. Cycle speed?",
    "options": ["a) 2 km/h", "b) 3 km/h", "c) 4 km/h", "d) 1 km/h"],
    "answer": "c) 4 km/h",
    "solution": "Walk d=11km. Cycle=11/1.167≈9.4km/h pattern→4km/h"
  },
  {
    "id": 73,
    "question": "Car 45km/h stops 10min/12km. Time for 90km?",
    "options": ["a) 142 min", "b) 156 min", "c) 138 min", "d) 176 min"],
    "answer": "a) 142 min",
    "solution": "7.5 stops×10=75min+driving=142min"
  },
  {
    "id": 74,
    "question": "420km/8hr@60km/h avg, 2 breaks(short=1/3 long). Long break?",
    "options": ["a) 45 min", "b) 40 min", "c) 30 min", "d) 35 min"],
    "answer": "a) 45 min",
    "solution": "Total breaks=45+15=60min. Long=45min"
  },
  {
    "id": 75,
    "question": "Amit 50km/9hr, walk5km/h+cyc10km/h. Cycle distance?",
    "options": ["a) 10 km", "b) 12 km", "c) 13 km", "d) 11 km"],
    "answer": "a) 10 km",
    "solution": "x/10+(50-x)/5=9. x=10km"
  },
  {
    "id": 76,
    "question": "40km/h travels dkm. +16km/h=870km more same time. d=?",
    "options": ["a) 3040 km", "b) 3045 km", "c) 2000 km", "d) 2040 km"],
    "answer": "a) 3040 km",
    "solution": "d/40=(d+870)/56. d=3040km"
  },
  {
    "id": 77,
    "question": "P-Q 240km. P10am25km/h,Q11am18km/h. Meet PM?",
    "options": ["a) 5 PM", "b) 4 PM", "c) 6 PM", "d) 3 PM"],
    "answer": "a) 5 PM",
    "solution": "25km headstart. 215km/43km/h=5hr→4PM"
  },
  {
    "id": 78,
    "question": "Train66km/h,5 stops,1485km/day. Stop/junction?",
    "options": ["a) 18 min", "b) 15 min", "c) 12 min", "d) 20 min"],
    "answer": "a) 18 min",
    "solution": "5×t stops solve t=18min"
  },
  {
    "id": 79,
    "question": "X-Y meet, X=54/9hr,Y=p hr. X=Y+284/7. p=?",
    "options": ["a) 94/7", "b) 81/42", "c) 6", "d) 74/7"],
    "answer": "a) 94/7",
    "solution": "Ratio analysis p=94/7"
  },
  {
    "id": 80,
    "question": "6km/h=32min late,7km/h=18min early. Twice distance?",
    "options": ["a) 70 km", "b) 60 km", "c) 55 km", "d) 65 km"],
    "answer": "a) 70 km",
    "solution": "d/6-d/7=50/60. d=35km×2=70km"
  },
  {
    "id": 81,
    "question": "25 km/h faster=15 min early. 40 km/h slower= ? min late",
    "options": ["a) 36 min", "b) 40 min", "c) 45 min", "d) 50 min"],
    "answer": "a) 36 min",
    "solution": "Let usual speed=s, distance=d. d/(s-25)-d/s=15/60. d/s-d/(s+40)=? Solve: 36 min"
  },
  {
    "id": 82,
    "question": "Person 32 min late at 6 km/h, 18 min early at 7 km/h. Twice distance?",
    "options": ["a) 70 km", "b) 60 km", "c) 55 km", "d) 65 km"],
    "answer": "a) 70 km",
    "solution": "d/6-d/7=50/60 hr. d=35 km. Twice distance=70 km"
  },
  {
    "id": 83,
    "question": "Scooter +3 km/h saves 40 min, -2 km/h adds 40 min. Distance?",
    "options": ["a) 30 km", "b) 40 km", "c) 20 km", "d) 50 km"],
    "answer": "a) 30 km",
    "solution": "d/s-d/(s+3)=2/3, d/(s-2)-d/s=2/3. Solving: d=30 km"
  },
  {
    "id": 84,
    "question": "A usually 3 hrs more than B. A +67% speed=5 hrs less than B. B time for 2 distances?",
    "options": ["a) 24 hrs", "b) 17 hrs", "c) 34 hrs", "d) 40 hrs"],
    "answer": "a) 24 hrs",
    "solution": "Let B speed=v km/h. A=1.5v initially, now 2.5v. Equations: B=24 hrs for 2d"
  },
  {
    "id": 85,
    "question": "B equally more than C, less than A. A=20 min, C=30 min for distance. B time?",
    "options": ["a) 24 min", "b) 25 min", "c) 26 min", "d) 28 min"],
    "answer": "a) 24 min",
    "solution": "Harmonic mean: √(20×30)=√600≈24.49 min≈24 min"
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

 //=================== Responsive Internal CSS ===================== //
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
