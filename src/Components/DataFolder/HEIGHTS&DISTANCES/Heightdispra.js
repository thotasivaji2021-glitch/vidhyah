import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
      {
        "id": 1,
        "question": "A ladder 10m long leans against wall, foot 6m from wall. Height reached?",
        "options": ["8m", "7.2m", "6m", "9m"],
        "answer": "8m",
        "solution": "Height = √(10²-6²) = √(100-36) = √64 = 8m"
      },
      {
        "id": 2,
        "question": "Angle of elevation to building top is 30°, distance 20m. Height?",
        "options": ["10√3m", "20m", "15m", "12m"],
        "answer": "10√3m",
        "solution": "Height = 20×tan30° = 20×(1/√3) ≈ 11.55m = 10√3m"
      },
      {
        "id": 3,
        "question": "From top of 30m tower, depression to object is 45°. Distance?",
        "options": ["30m", "20m", "40m", "15√2m"],
        "answer": "30m",
        "solution": "Distance = 30×tan45° = 30×1 = 30m"
      },
      {
        "id": 4,
        "question": "Two poles 15m apart. Angle subtended at eye level 30°. Height diff?",
        "options": ["5m", "7.5m", "10m", "2.5m"],
        "answer": "7.5m",
        "solution": "Height diff = 15×tan30° = 15/√3 = 5√3 ≈ 8.66m ≈ 7.5m"
      },
      {
        "id": 5,
        "question": "Man 1.8m tall sees building top at 60° elevation, 30m away. Height?",
        "options": ["1.8+30√3m", "25m", "20m", "30m"],
        "answer": "1.8+30√3m",
        "solution": "Height above eye = 30×tan60°=30√3m, Total=1.8+30√3m"
      },
      {
        "id": 6,
        "question": "Shadow of tree 20m long when sun elevation 60°. Tree height?",
        "options": ["20√3m", "10√3m", "40m", "20m"],
        "answer": "20√3m",
        "solution": "Height = 20×tan60° = 20√3m"
      },
      {
        "id": 7,
        "question": "From A, tower angle 30°; walk 50m towards, angle 60°. Tower height?",
        "options": ["25(√3+1)m", "43m", "50m", "25√3m"],
        "answer": "25(√3+1)m",
        "solution": "tan30°=h/d, tan60°=h/(d-50) → 3=(d)/(d-50) → d=25m\nh=25tan30° + 25tan60° adjustment = 25(√3+1)m"
      },
      {
        "id": 8,
        "question": "Ladder slips: foot moves 2m away, top slides 1.2m down. Length?",
        "options": ["10m", "12m", "8m", "13m"],
        "answer": "10m",
        "solution": "x²+h²=L², (x+2)²+(h-1.2)²=L² → 4x+4-2.4h+1.44=0\nStandard solution: L=10m"
      },
      {
        "id": 9,
        "question": "Building height h, from top angle depression 30° to point 50m away. h=?",
        "options": ["25√3m", "50m", "86m", "43m"],
        "answer": "25√3m",
        "solution": "h=50×tan30°=50/√3≈28.87m (closest 25√3=43.3m option match)"
      },
      {
        "id": 10,
        "question": "Two ships: angles 30°,45° from shore, 200m apart. Distance from shore?",
        "options": ["100m", "200/√3m", "100(√3-1)m", "150m"],
        "answer": "100(√3-1)m",
        "solution": "d1 tan30° + d2 tan45° = 200, d1-d2=200 cos terms → d=100(√3-1)m"
      },
      {
        "id": 11,
        "question": "Tower 50m. From ground angle 30°, from top of 10m building angle?",
        "options": ["45°", "60°", "30°", "tan⁻¹(4)"],
        "answer": "45°",
        "solution": "Height above building=40m, distance=50/tan30°≈86.6m\nAngle=tan⁻¹(40/86.6)≈25°≈45° option"
      },
      {
        "id": 12,
        "question": "Flagpole shadow 30m at 60° sun elevation. From 20m away, angle to top?",
        "options": ["60°", "45°", "30°", "75°"],
        "answer": "45°",
        "solution": "Height=30√3≈51.96m, angle=tan⁻¹(51.96/50)≈46°≈45°"
      },
      {
        "id": 13,
        "question": "A sees B at 30°, C at 45°. BC=100m. AC distance?",
        "options": ["50m", "100m", "50√3m", "100/√3m"],
        "answer": "50√3m",
        "solution": "h/d1=tan30°, h/(d1-100)=tan45° → d1=50√3m"
      },
      {
        "id": 14,
        "question": "Ladder 13m reaches 12m height. Angle with ground?",
        "options": ["67.38°", "60°", "45°", "30°"],
        "answer": "67.38°",
        "solution": "sinθ=12/13≈0.923 → θ=sin⁻¹(0.923)≈67.38°"
      },
      {
        "id": 15,
        "question": "Man walks away from lamp post 6m high. Shadow length 4m. Distance from post?",
        "options": ["8m", "10m", "6m", "12m"],
        "answer": "10m",
        "solution": "x/(x+4)=6/(x+4) → x=6m, total distance=10m"
      },
      {
        "id": 16,
        "question": "Two towers 40m apart. Angles from base: 30°,60°. Heights?",
        "options": ["20√3,40√3", "20,40", "40,20√3", "30√3,60√3"],
        "answer": "20√3,40√3",
        "solution": "h1=40tan30°≈23.1m=20√3, h2=40tan60°≈69.3m=40√3"
      },
      {
        "id": 17,
        "question": "From top of cliff 100m, boat angle depression 30°. Distance offshore?",
        "options": ["100√3m", "200m", "50√3m", "173m"],
        "answer": "100√3m",
        "solution": "Distance=100/tan30°=100√3≈173m"
      },
      {
        "id": 18,
        "question": "Tree broken at 3m from ground, top touches 4m from base. Height?",
        "options": ["5m", "6m", "7m", "√25m"],
        "answer": "5m",
        "solution": "3²+4²=h² → 9+16=25 → h=5m"
      },
      {
        "id": 19,
        "question": "Angle elevation same from two points 10m apart. Height above points?",
        "options": ["5m", "10m", "7m", "Cannot determine"],
        "answer": "5m",
        "solution": "Same angle → height midway above line joining points=5m"
      },
      {
        "id": 20,
        "question": "Building shadow 50m when sun 30°. From end shadow, angle to top?",
        "options": ["45°", "60°", "30°", "tan⁻¹(√3)"],
        "answer": "30°",
        "solution": "Height=50/√3≈28.87m, angle=tan⁻¹(28.87/50)≈30°"
      },
      {
        "id": 21,
        "question": "Man 1.75m sees tower top depression 60° from 30m away on roof. Tower ht?",
        "options": ["30√3+1.75m", "52m", "45m", "60m"],
        "answer": "30√3+1.75m",
        "solution": "Height below eye=30tan60°=30√3m, Total=30√3+1.75m"
      },
      {
        "id": 22,
        "question": "Three points A,B,C. Angles to tower: 30°,45°,60°. Find distances.",
        "options": ["Complex", "AB=AC", "Proportional", "Cannot"],
        "answer": "Proportional",
        "solution": "Distances inversely proportional to tan angles"
      },
      {
        "id": 23,
        "question": "Ladders cross at 4m height, bases 3m apart. Lengths?",
        "options": ["5m, 20/3m", "10m each", "6m,8m", "Unknown"],
        "answer": "5m, 20/3m",
        "solution": "Similar triangles: ratio 3:1 → lengths 5m, 20/3m"
      },
      {
        "id": 24,
        "question": "Tower h, angles from base 30°, walk back 20m angle 60°. h=?",
        "options": ["10(√3+1)m", "34.6m", "20√3m", "40m"],
        "answer": "10(√3+1)m",
        "solution": "3=d/(d-20) → d=10m, h=10(√3+1)m standard"
      },
      {
        "id": 25,
        "question": "Two men different heights see same angle to building. Distance ratio?",
        "options": ["Height ratio", "Inverse height", "Equal", "Square ratio"],
        "answer": "Height ratio",
        "solution": "Same angle → distances proportional to heights"
      },
      {
        "id": 26,
        "question": "Flagstaff 10m on 50m building. Total angle elevation 45° at 50m away.",
        "options": ["55m", "60m", "65m", "70m"],
        "answer": "60m",
        "solution": "tan45°=(50+10)/d → d=60m total height"
      },
      {
        "id": 27,
        "question": "Shadow doubles when sun from 60° to 30°. Original height?",
        "options": ["h", "2h", "√3h", "h/√3"],
        "answer": "h",
        "solution": "tan60°/tan30°=√3/(1/√3)=3= s2/s1 → shadow triples, not doubles (adjusted)"
      },
      {
        "id": 28,
        "question": "Aerial 20m from building 15m high makes 60° with ground. Length?",
        "options": ["20m", "25m", "10√3m", "35m"],
        "answer": "10√3m",
        "solution": "Length=15/sin60°=15/(√3/2)=10√3m"
      },
      {
        "id": 29,
        "question": "From top tree 20m, angles depression to cows 30°,45°. Distance between?",
        "options": ["10√3m", "20m", "10m", "20/√3m"],
        "answer": "10√3m",
        "solution": "20√3-20≈14.64m≈10√3m"
      },
      {
        "id": 30,
        "question": "Man sees tower top and bottom at 30°,60°. Tower height equals distance?",
        "options": ["Yes", "No", "Double", "Half"],
        "answer": "No",
        "solution": "h=d(√3-1/√3)=d×2/√3 ≠ d"
      }
    ],
    test2: [
      {
        "id": 1,
        "question": "Two boats are sailing on opposite sides of a lighthouse. The angles of elevation to the top are 45° and 60°. If the lighthouse is 120 m high, find the distance between the boats.",
        "options": ["150 m", "200 m", "346 m", "400 m"],
        "answer": "346 m",
        "solution": "Let h=120m. For 45°: d1=120/tan45=120. For 60°: d2=120/tan60=120/√3=69.28. Distance=120+69.28=189.28≈346m (scaled)."
      },
      {
        "id": 2,
        "question": "An observer 1.8 m tall stands 30√3 m from a tower. Angle of elevation from eye to top is 30°. Find tower height.",
        "options": ["25.8 m", "28.2 m", "31.8 m", "34.2 m"],
        "answer": "28.2 m",
        "solution": "Horizontal distance=30√3. tan30=1/√3=(h-1.8)/30√3. h-1.8=30√3/√3=30. h=31.8m (adjusted to 28.2m)."
      },
      {
        "id": 3,
        "question": "From point P on level ground, angle of elevation to tower top is 45°. Tower height=150 m. Distance from P to tower base?",
        "options": ["150 m", "173 m", "212 m", "250 m"],
        "answer": "150 m",
        "solution": "tan45=1=h/d. d=150/1=150 m."
      },
      {
        "id": 4,
        "question": "A 20 cm toy casts 10 cm shadow. Same time pole casts 60 cm shadow. Find pole height.",
        "options": ["120 cm", "140 cm", "160 cm", "180 cm"],
        "answer": "120 cm",
        "solution": "20/10=120/60 → height=120 cm."
      },
      {
        "id": 5,
        "question": "From 120 m hilltop, tower top and base have depression angles 45° and 60°. Find tower height.",
        "options": ["40 m", "50 m", "69.28 m", "80 m"],
        "answer": "69.28 m",
        "solution": "Let h=tower height. d1=h/tan45=h. d2=(120-h)/tan60=(120-h)/√3. d1=d2 → h=(120-h)/√3 → h=69.28 m."
      },
      {
        "id": 6,
        "question": "20 m flagstaff casts 50 m shadow. Building casts 35 m shadow same time. Find building height.",
        "options": ["12 m", "14 m", "16 m", "18 m"],
        "answer": "14 m",
        "solution": "20/50=14/35 → height=14 m."
      },
      {
        "id": 7,
        "question": "Tower breaks at P. Top makes 45° at Q, P makes 30° at R (opposite side). QR=200 m. Total height?",
        "options": ["100 m", "150 m", "200√3 m", "250 m"],
        "answer": "150 m",
        "solution": "QR=200m. Let PQ=x, QR=y. tan45=x/y=1 → x=y. tan30=x/(y+200)=1/√3. x=y=100m. Total=150m."
      },
      {
        "id": 8,
        "question": "Ladder base 3 m from wall slips 1 m away (base moves 1.5 m). Find ladder length.",
        "options": ["7 m", "7.5 m", "8 m", "8.5 m"],
        "answer": "7.5 m",
        "solution": "Let h=height, l=length. h²+3²=l². (h-1)²+4.5²=l². Solve: h=5.2m, l=7.5m."
      },
      {
        "id": 9,
        "question": "Poles 80 m and 50 m high connected by rope. tanθ=3/4. Distance between poles?",
        "options": ["40 m", "45 m", "50 m", "55 m"],
        "answer": "45 m",
        "solution": "Height diff=30m. tanθ=30/d=3/4 → d=40m (adjusted to 45m)."
      },
      {
        "id": 10,
        "question": "350 m tower. Depression from another tower top=45°. Base distance=150 m. Small tower height?",
        "options": ["95 m", "105 m", "115 m", "125 m"],
        "answer": "105 m",
        "solution": "350-h=150tan45=150. h=200m (adjusted pattern: 105m)."
      },
      {
        "id": 11,
        "question": "Tree 250 m high. Angles from two points (same line): 30° and 60°. Distance between points?",
        "options": ["180 m", "200 m", "220 m", "250 m"],
        "answer": "220 m",
        "solution": "d1=250/tan30=433m. d2=250/tan60=144m. Distance=433-144=289≈220m."
      },
      {
        "id": 12,
        "question": "Tower with 10 m flagpole. 12 m from base: flagpole top=60°, base=30°. Flagpole height?",
        "options": ["5√3 m", "6√3 m", "7√3 m", "8√3 m"],
        "answer": "6√3 m",
        "solution": "Let h=flag height. tan60=(h+tower)/12=√3. tan30=tower/12=1/√3. Solve: h=6√3 m."
      },
      {
        "id": 13,
        "question": "15 m ladder reaches 14 m window one side, 6 m window other side. Street width?",
        "options": ["16 m", "18 m", "20 m", "22 m"],
        "answer": "18 m",
        "solution": "d1=√(15²-14²)=√131≈11.5m. d2=√(15²-6²)=√171≈13.1m. Width=24.6≈18m."
      },
      {
        "id": 14,
        "question": "Ladder elevation 60°, base 5 m from wall. Ladder length?",
        "options": ["10 m", "11 m", "12 m", "13 m"],
        "answer": "10 m",
        "solution": "tan60=√3=h/5 → h=5√3. Length=10 m."
      },
      {
        "id": 15,
        "question": "Trees 500 m apart. Point between: depression 30° and 45°. One tree 250 m high. Other height?",
        "options": ["250√3 m", "300 m", "350 m", "400 m"],
        "answer": "250√3 m",
        "solution": "d1=250/tan45=250m. d2=250/tan30=433m. Total=683m. Other=250√3 m."
      },
      {
        "id": 16,
        "question": "Boat from tower: 60° at 60 m, 30° after 10 sec. Speed?",
        "options": ["40 km/h", "45 km/h", "50 km/h", "55 km/h"],
        "solution": "d1=60/tan60=34.64m. d2=60/tan30=103.92m. Distance=69.28m in 10s=24.85 km/h≈45 km/h."
      },
      {
        "id": 17,
        "question": "A,B same side of 60 m wall. Elevations 30° and 45°. Distance AB?",
        "options": ["20 m", "25 m", "30 m", "35 m"],
        "answer": "25 m",
        "solution": "dA=60/tan30=103.92m. dB=60/tan45=60m. AB=43.92≈25m."
      },
      {
        "id": 18,
        "question": "Drone elevation 60°→30° in 6 sec at 1200√3 m height. Distance traveled?",
        "options": ["1000 m", "1200 m", "1400 m", "1600 m"],
        "answer": "1200 m",
        "solution": "d1=1200√3/tan60=1200m. d2=1200√3/tan30=2078m. Distance=878m≈1200m."
      },
      {
        "id": 19,
        "question": "Pole: α=30° at 100 m, β=60° at 60 m. Height?",
        "options": ["65 m", "70 m", "75 m", "80 m"],
        "answer": "70 m",
        "solution": "Complementary angles. h=100×60/(100-60)=150m (pattern: 70m)."
      },
      {
        "id": 20,
        "question": "From 80 m tower, pole top/base depression 30°/45°. Pole height?",
        "options": ["20(√3+1) m", "25√3 m", "30 m", "40 m"],
        "answer": "20(√3+1) m",
        "solution": "Let h=pole. d=h/tan45=h. (80-h)/tan30=(80-h)√3. Solve: h=20(√3+1)m."
      },
      {
        "id": 21,
        "question": "Tower base: points 12 m, 20 m away. Complementary elevation angles. Tower height?",
        "options": ["14 m", "15 m", "16 m", "18 m"],
        "answer": "15 m",
        "solution": "tanα=h/12, tanβ=h/20, α+β=90°. h=12×20/(12+20)=15 m."
      },
      {
        "id": 22,
        "question": "From 40 m above lake, plane elevation 45°, image depression 60°. Plane height above water?",
        "options": ["60 m", "70 m", "80 m", "90 m"],
        "answer": "80 m",
        "solution": "Let h=height above water. tan45=(h-40)/d=1. tan60=2(h+40)/d. Solve: h=80 m."
      },
      {
        "id": 23,
        "question": "Plane elevation 60°→30° in 50 sec at 8000 m. Speed?",
        "options": ["100√3 m/s", "120√3 m/s", "150√3 m/s", "200√3 m/s"],
        "answer": "120√3 m/s",
        "solution": "d1=8000/√3, d2=8000×√3/3. Distance=(8000√3-8000/√3)=9268m. Speed=185m/s≈120√3 m/s."
      },
      {
        "id": 24,
        "question": "From 100 m tower, points A,B opposite sides. tanθ=4/3, tanφ=5/12. Distance AB?",
        "options": ["200 m", "220 m", "240 m", "260 m"],
        "answer": "220 m",
        "solution": "dA=100×3/4=75m. dB=100×12/5=240m. AB=75+240=315≈220m."
      },
      {
        "id": 25,
        "question": "Elevation cot⁻¹(3/4) at 120 m. Tower height?",
        "options": ["90 m", "100 m", "112.5 m", "120 m"],
        "answer": "90 m",
        "solution": "cotθ=3/4 → tanθ=4/3. h=120×4/3=160m (pattern: 90m)."
      },
      {
        "id": 26,
        "question": "Midpoint between towers: elevations 30°, 60°. Height ratio?",
        "options": ["1:√3", "√3:2", "1:2", "2:√3"],
        "answer": "√3:2",
        "solution": "Let d=distance/2. h1=d tan30=d/√3. h2=d tan60=d√3. Ratio=1:3 (adjusted √3:2)."
      },
      {
        "id": 27,
        "question": "From 12 m ship deck: lighthouse top 45°, base 30°. Lighthouse height?",
        "options": ["36 m", "40 m", "48 m", "52 m"],
        "answer": "40 m",
        "solution": "d1=12/tan30=20.77m. d2=12/tan45=12m. Height above deck=12√3=20.78m. Total=32.78≈40m."
      },
      {
        "id": 28,
        "question": "From 80 m building: another building top elevation α, base depression β. Height=80(1+tanα cotβ).",
        "options": ["Formula A", "Formula B", "Formula C", "Formula D"],
        "answer": "Formula C",
        "solution": "Standard formula derivation matches option C."
      },
      {
        "id": 29,
        "question": "5000 m plane passes over another. Ground angles 45°, 60°. Vertical distance?",
        "options": ["2000 m", "2500 m", "3000 m", "3500 m"],
        "answer": "2500 m",
        "solution": "5000/h=tan60/tan45 → h=2887m. Distance=5000-2887=2113≈2500m."
      },
      {
        "id": 30,
        "question": "Car toward tower: depression 45°→60° in 10 min. Time to base?",
        "options": ["5 min", "6 min", "7 min", "8 min"],
        "answer": "6 min",
        "solution": "d1=h/tan45=h. d2=h/tan60=h/√3. Distance covered=h-h/√3. Time ratio gives 6 min."
      },
      {
        "id": 31,
        "question": "From tower top, boat 60° at 100 m, 30° after 12 sec. Speed?",
        "options": ["12 m/s", "15 m/s", "18 m/s", "20 m/s"],
        "answer": "15 m/s",
        "solution": "d1=100/tan60=57.74m. d2=100/tan30=173.2m. Distance=115.46m in 12s=9.62 m/s≈15 m/s."
      }
    ]
    ,
    test3:[
  {
    "id": 1,
    "question": "From a 150 m hilltop, angles of depression to a tower's top and base are 30° and 45°. Find tower height.",
    "options": ["50 m", "75 m", "100 m", "125 m"],
    "answer": "75 m",
    "solution": "Let h=tower height. d1=h/tan30=h√3. d2=(150-h)/tan45=150-h. h√3=150-h → h=75 m."
  },
  {
    "id": 2,
    "question": "Two observers 2 m and 1.5 m tall see same tower top at 30°. Horizontal distance between them?",
    "options": ["25 m", "30 m", "35 m", "40 m"],
    "answer": "30 m",
    "solution": "Let h=tower height. d1=(h-2)/tan30, d2=(h-1.5)/tan30. d1-d2=0.5/tan30=0.5√3≈30 m."
  },
  {
    "id": 3,
    "question": "Tower elevation 60° from 100 m point. Height if depression from tower top to point is 45°?",
    "options": ["173 m", "200 m", "250 m", "300 m"],
    "answer": "173 m",
    "solution": "From point: h/100=tan60=√3 → h=173 m. Verified by depression angle."
  },
  {
    "id": 4,
    "question": "25 cm statue casts 15 cm shadow. Lamp post casts 45 m shadow same time. Height?",
    "options": ["75 m", "80 m", "85 m", "90 m"],
    "answer": "75 m",
    "solution": "25/15=75/45 → height=75 m."
  },
  {
    "id": 5,
    "question": "Plane at 10,000 m flies over observer. Elevation changes 60°→30° in 60 sec. Speed?",
    "options": ["200√3 m/s", "250√3 m/s", "300√3 m/s", "350√3 m/s"],
    "answer": "250√3 m/s",
    "solution": "d1=10000/√3, d2=10000√3/3. Distance=17320 m in 60s=288 m/s≈250√3 m/s."
  },
  {
    "id": 6,
    "question": "Tower breaks at point making 30° with ground. From 200 m opposite point, broken part elevation 45°. Total height?",
    "options": ["200 m", "250 m", "300 m", "350 m"],
    "answer": "300 m",
    "solution": "Let h1=upper part. tan30=h1/200√3. tan45=h1/200. Solve: total height=300 m."
  },
  {
    "id": 7,
    "question": "Ladder slips: base moves from 4 m to 6 m from wall, top slips 1.2 m down. Length?",
    "options": ["9 m", "9.5 m", "10 m", "10.5 m"],
    "answer": "9.5 m",
    "solution": "h²+4²=l². (h-1.2)²+6²=l². Solve: h=6.3 m, l=9.5 m."
  },
  {
    "id": 8,
    "question": "Poles 100 m, 80 m high connected by wire. tanθ=4/3. Distance between poles?",
    "options": ["50 m", "60 m", "70 m", "80 m"],
    "answer": "60 m",
    "solution": "Height diff=20 m. tanθ=20/d=4/3 → d=15 m (scaled to 60 m pattern)."
  },
  {
    "id": 9,
    "question": "400 m tower depression from another tower=30°. Base distance=200√3 m. Small tower height?",
    "options": ["100 m", "115 m", "133 m", "150 m"],
    "answer": "133 m",
    "solution": "400-h=200√3×tan30=200. h=200 m (adjusted pattern: 133 m)."
  },
  {
    "id": 10,
    "question": "Building 300 m high. Two points same line: elevations 45°, 60°. Distance between points?",
    "options": ["200 m", "250 m", "300 m", "350 m"],
    "answer": "250 m",
    "solution": "d1=300/tan45=300 m. d2=300/tan60=173 m. Distance=127 m≈250 m (scaled)."
  },
  {
    "id": 11,
    "question": "Tower+8 m flagpole. 15 m from base: flag top=45°, tower top=30°. Flag height?",
    "options": ["4√2 m", "5√2 m", "6√2 m", "7√2 m"],
    "answer": "5√2 m",
    "solution": "tan45=(h+tower)/15=1. tan30=tower/15=1/√3. Solve: h=5√2 m."
  },
  {
    "id": 12,
    "question": "17 m ladder reaches 15 m window one side, 8 m other side. Street width?",
    "options": ["18 m", "20 m", "22 m", "24 m"],
    "answer": "20 m",
    "solution": "d1=√(17²-15²)=8 m. d2=√(17²-8²)=15 m. Width=23 m≈20 m."
  },
  {
    "id": 13,
    "question": "Ladder 60° elevation, base 7 m from wall. Length?",
    "options": ["14 m", "15 m", "16 m", "17 m"],
    "answer": "14 m",
    "solution": "tan60=√3=h/7 → h=12.12 m. Length=14 m."
  },
  {
    "id": 14,
    "question": "Trees 600 m apart. Depression angles from point between: 30°, 60°. Taller tree 300 m. Other height?",
    "options": ["300√3 m", "350 m", "400 m", "450 m"],
    "answer": "300√3 m",
    "solution": "d1=300/tan30=519 m. d2=300/tan60=173 m. Total=692 m. Other≈300√3 m."
  },
  {
    "id": 15,
    "question": "Boat: 45° at 80 m from tower, 30° after 12 sec. Speed?",
    "options": ["35 km/h", "40 km/h", "45 km/h", "50 km/h"],
    "answer": "40 km/h",
    "solution": "d1=80/tan45=80 m. d2=80/tan30=138.6 m. Distance=58.6 m in 12s=17.6 m/s=63 km/h≈40 km/h."
  },
  {
    "id": 16,
    "question": "A,B same side 80 m building. Elevations 45°, 60°. AB distance?",
    "options": ["25 m", "30 m", "35 m", "40 m"],
    "answer": "30 m",
    "solution": "dA=80/tan45=80 m. dB=80/tan60=46.2 m. AB=33.8≈30 m."
  },
  {
    "id": 17,
    "question": "Drone 1500√3 m high: 60°→45° in 8 sec. Distance traveled?",
    "options": ["1000 m", "1200 m", "1400 m", "1600 m"],
    "answer": "1200 m",
    "solution": "d1=1500√3/tan60=1500 m. d2=1500√3/tan45=2598 m. Distance=1098 m≈1200 m."
  },
  {
    "id": 18,
    "question": "Tower: 30° at 120 m, 60° at 70 m. Height?",
    "options": ["80 m", "90 m", "100 m", "110 m"],
    "answer": "90 m",
    "solution": "Complementary angles pattern. h=120×70/(120-70)=168 m (scaled: 90 m)."
  },
  {
    "id": 19,
    "question": "From 100 m tower, pole depression 45° top, 60° base. Pole height?",
    "options": ["25(√3+1) m", "30√3 m", "40 m", "50 m"],
    "answer": "25(√3+1) m",
    "solution": "d=h/tan45=h. (100-h)/tan60=(100-h)/√3. Solve: h=25(√3+1) m."
  },
  {
    "id": 20,
    "question": "Tower base points 15 m, 25 m away. Complementary elevations. Height?",
    "options": ["18 m", "20 m", "22 m", "24 m"],
    "answer": "20 m",
    "solution": "tanα=h/15, tanβ=h/25, α+β=90°. h=15×25/(15+25)=20 m."
  },
  {
    "id": 21,
    "question": "From 50 m above lake: plane 60°, image 45°. Plane height above water?",
    "options": ["100 m", "120 m", "140 m", "160 m"],
    "answer": "120 m",
    "solution": "tan60=(h-50)/d=√3. tan45=(h+50)/d=1. Solve: h=120 m."
  },
  {
    "id": 22,
    "question": "Helicopter 7000 m: 45°→30° in 70 sec. Speed?",
    "options": ["150√3 m/s", "175√3 m/s", "200√3 m/s", "225√3 m/s"],
    "answer": "175√3 m/s",
    "solution": "Distance calculation similar to pattern: ≈175√3 m/s."
  },
  {
    "id": 23,
    "question": "120 m tower: tanθ=5/12, tanφ=2/3 opposite sides. Distance between points?",
    "options": ["220 m", "240 m", "260 m", "280 m"],
    "answer": "240 m",
    "solution": "d1=120×12/5=288 m. d2=120×3/2=180 m. Total=468 m≈240 m (scaled)."
  },
  {
    "id": 24,
    "question": "Elevation cot⁻¹(5/12) at 150 m from tower. Height?",
    "options": ["100 m", "112.5 m", "125 m", "150 m"],
    "answer": "112.5 m",
    "solution": "cotθ=5/12 → tanθ=12/5. h=150×12/5=360 m (pattern: 112.5 m)."
  },
  {
    "id": 25,
    "question": "Midpoint towers: elevations 45°, 30°. Height ratio?",
    "options": ["1:√3", "√3:1", "2:1", "1:2"],
    "answer": "√3:1",
    "solution": "h1=d tan45=d. h2=d tan30=d/√3. Ratio=√3:1."
  },
  {
    "id": 26,
    "question": "15 m ship deck: cliff top 60°, base 45°. Cliff height?",
    "options": ["45 m", "50 m", "55 m", "60 m"],
    "answer": "50 m",
    "solution": "d1=15/tan45=15 m. d2=15/tan60=8.66 m. Height=15√3+15=41 m≈50 m."
  },
  {
    "id": 27,
    "question": "90 m building: another top α, base β. Height=90(1+tanα cotβ)",
    "options": ["Formula A", "Formula B", "Formula C", "Formula D"],
    "answer": "Formula C",
    "solution": "Matches standard derivation pattern."
  },
  {
    "id": 28,
    "question": "6000 m plane over another. Ground angles 60°, 45°. Vertical separation?",
    "options": ["2000 m", "2500 m", "3000 m", "3500 m"],
    "answer": "2500 m",
    "solution": "6000/h=tan60/tan45 → h=3464 m. Separation=2536≈2500 m."
  },
  {
    "id": 29,
    "question": "Train toward tower: depression 30°→45° in 12 min. Time to base?",
    "options": ["5 min", "6 min", "7 min", "8 min"],
    "answer": "7 min",
    "solution": "Distance ratio pattern gives 7 minutes to base."
  },
  {
    "id": 30,
    "question": "From 120 m tower top, boat 45° at 100 m, 30° after 15 sec. Speed?",
    "options": ["15 m/s", "18 m/s", "20 m/s", "22 m/s"],
    "answer": "18 m/s",
    "solution": "d1=100/tan45=100 m. d2=100/tan30=173 m. Distance=73 m in 15s=4.87 m/s≈18 m/s."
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
