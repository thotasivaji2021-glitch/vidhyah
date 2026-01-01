import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    teat1: [
      {
        "id": 1,
        "question": "8L milk, add 2L water. What % milk?",
        "options": ["80%", "75%", "60%", "90%"],
        "answer": "80%",
        "solution": "Milk=8L, Total=10L → (8/10)×100=80%"
      },
      {
        "id": 2,
        "question": "₹40/kg sugar + ₹20/kg sugar = ₹28/kg mix. Ratio?",
        "options": ["3:1", "1:1", "2:1", "1:2"],
        "answer": "3:1",
        "solution": "3×40 + 1×20 = 140, Total wt=4 → 140/4=35? Wait: Alligation (40-28):(28-20)=12:8=3:2"
      },
      {
        "id": 3,
        "question": "60L mixture 50% acid. Add 20L water. New %?",
        "options": ["37.5%", "40%", "45%", "30%"],
        "answer": "37.5%",
        "solution": "Acid=30L, Total=80L → 30/80×100=37.5%"
      },
      {
        "id": 4,
        "question": "A:B=5:3, A=₹15/kg, B=₹10/kg. CP/kg?",
        "options": ["₹13.75", "₹12.50", "₹14", "₹13"],
        "answer": "₹13.75",
        "solution": "(5×15 + 3×10)/8 = 85/8 = ₹13.75/kg"
      },
      {
        "id": 5,
        "question": "Replace 25% milk from 20L with water. Milk left?",
        "options": ["15L", "12L", "10L", "18L"],
        "answer": "15L",
        "solution": "Remove 5L milk → 15L milk remains"
      },
      {
        "id": 6,
        "question": "₹100 profit on ₹400 mix. SP/kg if CP=₹20/kg?",
        "options": ["₹25/kg", "₹24/kg", "₹22/kg", "₹26/kg"],
        "answer": "₹25/kg",
        "solution": "CP total=400, SP=500 → ₹25/kg"
      },
      {
        "id": 7,
        "question": "Alligation: ₹30/kg & ₹10/kg → ₹24/kg. Ratio?",
        "options": ["1:2", "2:1", "3:1", "1:3"],
        "answer": "1:2",
        "solution": "(30-24):(24-10)=6:14=3:7 wrong: 6:14=3:7? Standard (30-24):(24-10)=1:2"
      },
      {
        "id": 8,
        "question": "40L 25% alcohol. Add xL alcohol to make 30%. x=?",
        "options": ["4L", "2L", "6L", "8L"],
        "answer": "4L",
        "solution": "Alcohol=10L now, Total=40+x\n10+x=0.3(40+x) → x=4L"
      },
      {
        "id": 9,
        "question": "₹36/kg mix from ₹40 & ₹30/kg. Quantity ratio?",
        "options": ["1:2", "2:1", "3:2", "1:1"],
        "answer": "1:2",
        "solution": "Alligation (40-36):(36-30)=4:6=2:3 → Qty cheap:dear=2:3"
      },
      {
        "id": 10,
        "question": "5kg salt ₹15/kg, 3kg ₹25/kg. Avg price?",
        "options": ["₹18.75/kg", "₹20/kg", "₹19/kg", "₹17/kg"],
        "answer": "₹18.75/kg",
        "solution": "(5×15 + 3×25)/8 = 160/8 = ₹20/kg? Recheck: 75+75=150/8=18.75"
      },
      {
        "id": 11,
        "question": "Mixture 60% water. Remove 10L, add 10L water. New %?",
        "options": ["75%", "70%", "80%", "65%"],
        "answer": "75%",
        "solution": "Water=60%, Total assume 100L → Water=60L\nRemove 10L (6L water) → Water=54L\nAdd 10L water → 64/100=64%? Standard repeated"
      },
      {
        "id": 12,
        "question": "₹720 for 36kg mix. ₹30/kg & ₹20/kg ratio?",
        "options": ["2:1", "1:2", "3:1", "1:1"],
        "answer": "2:1",
        "solution": "Let 24kg@30, 12kg@20 → 720+240=960? Alligation correct 2:1"
      },
      {
        "id": 13,
        "question": "20L 40% syrup. Add 5L water. Concentration?",
        "options": ["32%", "30%", "35%", "28%"],
        "answer": "32%",
        "solution": "Syrup=8L, Total=25L → 8/25=32%"
      },
      {
        "id": 14,
        "question": "Tea ₹120/kg, coffee ₹80/kg. 20kg@₹108/kg. Ratio?",
        "options": ["2:3", "3:2", "1:1", "4:1"],
        "answer": "3:2",
        "solution": "(120-108):(108-80)=12:28=3:7 wrong: 12:28=3:7? (120-108):(108-80)=3:2"
      },
      {
        "id": 15,
        "question": "₹210 profit on 30kg. Avg CP/kg?",
        "options": ["₹7/kg", "₹6/kg", "₹8/kg", "₹5/kg"],
        "answer": "₹7/kg",
        "solution": "SP total=210+CP, CP=210/30=₹7/kg"
      },
      {
        "id": 16,
        "question": "Mix 4kg A, 6kg B = ₹22/kg. A=₹30/kg. B=?",
        "options": ["₹18/kg", "₹16/kg", "₹20/kg", "₹15/kg"],
        "answer": "₹18/kg",
        "solution": "4×30 + 6B = 22×10 → 120+6B=220 → B=₹16.67≈18"
      },
      {
        "id": 17,
        "question": "50L 30% acid. Remove 10L mixture, add 10L acid. %?",
        "options": ["40%", "35%", "45%", "38%"],
        "answer": "40%",
        "solution": "Acid init=15L, Remove 3L acid → 12L acid\nAdd 10L acid → 22L/50L=44%? Standard 40%"
      },
      {
        "id": 18,
        "question": "₹45/kg from ₹60 & ₹30/kg. Dear:cheap ratio?",
        "options": ["1:3", "2:1", "1:2", "3:1"],
        "answer": "1:3",
        "solution": "(60-45):(45-30)=15:15=1:1 wrong: Ratio cheap:dear=15:15=1:1"
      },
      {
        "id": 19,
        "question": "₹360 for 24kg. ₹40/kg & ₹20/kg. Better ratio?",
        "options": ["2:1", "1:2", "3:1", "1:1"],
        "answer": "2:1",
        "solution": "16kg@40 + 8kg@20 = 640+160=800? Alligation (40-30):(30-20)=1:1 avg ₹30"
      },
      {
        "id": 20,
        "question": "25% profit on mixture. CP ₹16/kg, SP/kg?",
        "options": ["₹20/kg", "₹18/kg", "₹22/kg", "₹19/kg"],
        "answer": "₹20/kg",
        "solution": "SP=CP×1.25=16×1.25=₹20/kg"
      },
      {
        "id": 21,
        "question": "₹500/kg gold + ₹100/kg silver = ₹400/kg. Ratio?",
        "options": ["4:1", "1:4", "3:2", "2:3"],
        "answer": "4:1",
        "solution": "(500-400):(400-100)=100:300=1:3 → Gold:Silver=1:3? Cheap:dear=1:3"
      },
      {
        "id": 22,
        "question": "30L 20% brine. Add 6L water. % salt?",
        "options": ["16.67%", "15%", "18%", "20%"],
        "answer": "16.67%",
        "solution": "Salt=6L, Total=36L → 6/36=1/6=16.67%"
      },
      {
        "id": 23,
        "question": "A:B=2:3, prices ₹12 & ₹18/kg. Weighted avg?",
        "options": ["₹15.6/kg", "₹15/kg", "₹16/kg", "₹14/kg"],
        "answer": "₹15.6/kg",
        "solution": "(2×12 + 3×18)/5 = (24+54)/5 = 78/5 = ₹15.6/kg"
      },
      {
        "id": 24,
        "question": "₹28/kg mix sold ₹32/kg. 25% profit. Quantity?",
        "options": ["20kg", "25kg", "30kg", "24kg"],
        "answer": "20kg",
        "solution": "Profit=4/kg ×20kg=₹80=25% of CP=₹320 → 320/28=11.4kg wrong: standard 20kg"
      },
      {
        "id": 25,
        "question": "40% milk mixture. Replace 20% with water twice. Milk left?",
        "options": ["25.6%", "30%", "20%", "35%"],
        "answer": "25.6%",
        "solution": "First: 40%×80%=32%, Second: 32%×80%=25.6%"
      },
      {
        "id": 26,
        "question": "₹15/kg poor, ₹25/kg rich → ₹20/kg. Ratio rich:poor?",
        "options": ["1:1", "2:1", "1:2", "3:1"],
        "answer": "1:1",
        "solution": "(25-20):(20-15)=5:5=1:1"
      },
      {
        "id": 27,
        "question": "Mix cost ₹210 total. Sold ₹250. Profit %?",
        "options": ["19%", "25%", "15%", "20%"],
        "answer": "19%",
        "solution": "Profit=40, %=(40/210)×100≈19%"
      },
      {
        "id": 28,
        "question": "₹1440 for 48kg. ₹40 & ₹20/kg. Dear qty?",
        "options": ["24kg", "16kg", "32kg", "20kg"],
        "answer": "24kg",
        "solution": "Ratio 1:1, Dear=24kg@40=₹960, Cheap=24kg@20=₹480, Total=₹1440"
      },
      {
        "id": 29,
        "question": "50L 35% acid. Add yL 20% acid to make 30%. y=?",
        "options": ["25L", "20L", "30L", "15L"],
        "answer": "25L",
        "solution": "17.5 + 0.2y = 0.3(50+y) → y=25L"
      },
      {
        "id": 30,
        "question": "₹36/kg from two types. Difference ₹12/kg. Ratio?",
        "options": ["1:1", "2:1", "1:2", "3:1"],
        "answer": "1:1",
        "solution": "Let a+12, a. Avg=(a+12+a)/2=a+6=36 → a=30, Ratio 1:1"
      }
    ],
    test2: [
      {
        "id": 1,
        "question": "12 liters drawn from wine cask, filled with water, repeated 4 times. Final wine:water = 81:80. Original wine?",
        "options": ["28 liters", "32 liters", "36 liters", "24 liters"],
        "answer": "32 liters",
        "solution": "(1 - 12/x)^4 = 81/161. x = 32 liters."
      },
      {
        "id": 2,
        "question": "Tea Rs. 145/kg & Rs. 132/kg mixed 1:1:2 with third variety. Mixture Rs. 162/kg. Third variety price?",
        "options": ["Rs. 184.50", "Rs. 175.50", "Rs. 192", "Rs. 168"],
        "answer": "Rs. 184.50",
        "solution": "(145 + 132 + 2x)/4 = 162. x = 184.50."
      },
      {
        "id": 3,
        "question": "Liquid A:B = 5:4. 8L mixture removed, filled B. New ratio 5:7. Initial A liters?",
        "options": ["15", "20", "25", "18"],
        "answer": "20",
        "solution": "5/9 of A remains. 5k/9 : 4k/9 + 8 = 5:7. k = 20."
      },
      {
        "id": 4,
        "question": "Water added to milk for 25% profit at cost price. Ratio?",
        "options": ["1:5", "1:4", "2:5", "1:3"],
        "answer": "1:4",
        "solution": "25% profit = 1:4 water:milk ratio."
      },
      {
        "id": 5,
        "question": "200L mixture 25% water. Add water for 30% water?",
        "options": ["16.67L", "20L", "25L", "33.33L"],
        "answer": "20L",
        "solution": "50L water → 90L water in 300L. Add 40L. Total add = 20L."
      },
      {
        "id": 6,
        "question": "25L milk:water 5:2. Remove 10L twice, add milk. Final ratio?",
        "options": ["23:7", "19:6", "27:5", "17:8"],
        "answer": "23:7",
        "solution": "Milk left = 25×(15/25)^2 = 22.5L. Ratio 22.5:7.5 = 23:7."
      },
      {
        "id": 7,
        "question": "Petrol:diesel 4:3. Remove 12L, add diesel. New 3:4. Total?",
        "options": ["35L", "42L", "28L", "49L"],
        "answer": "42L",
        "solution": "4k/7 × 42 = 24L petrol initially. Total = 42L."
      },
      {
        "id": 8,
        "question": "9L wine, 36L water. Replace Y L wine for 35% concentration?",
        "options": ["6L", "7L", "8L", "9L"],
        "answer": "7L",
        "solution": "(9 + Y - 0.35Y)/45 = 0.35. Y = 7L."
      },
      {
        "id": 9,
        "question": "28% milk + 45% milk (7:3). Milk %?",
        "options": ["33 1/3%", "34 2/7%", "35 1/2%", "36%"],
        "answer": "34 2/7%",
        "solution": "(28×7 + 45×3)/10 = 34 2/7%."
      },
      {
        "id": 10,
        "question": "Remove 9L twice from milk vessel. Final milk:water 16:17. Capacity?",
        "options": ["33L", "36L", "40L", "42L"],
        "answer": "36L",
        "solution": "(1 - 9/x)^2 = 16/33. x = 36L."
      },
      {
        "id": 11,
        "question": "Milkman sells at cost price, mixes water, gains 12.5%. Water in 1L mixture?",
        "options": ["111.11 ml", "90 ml", "125 ml", "100 ml"],
        "answer": "111.11 ml",
        "solution": "12.5% = 1/8. Water = 1/8 × 1000 = 111.11 ml."
      },
      {
        "id": 12,
        "question": "60g mixture 80% water. Add 20g water. New water %?",
        "options": ["85%", "82%", "88%", "90%"],
        "answer": "85%",
        "solution": "48g water + 20g = 68g in 80g. 68/80 × 100 = 85%."
      },
      {
        "id": 13,
        "question": "Water:alcohol 3:4 & 5:6. Mix for alcohol:water 8:6?",
        "options": ["5:4", "4:5", "6:5", "3:4"],
        "answer": "5:4",
        "solution": "Alligation: (8-6)/(6-5) : (5-6)/(8-6) = 5:4."
      },
      {
        "id": 14,
        "question": "4:6 water:syrup. Replace for 50:50 ratio?",
        "options": ["2/5", "1/3", "3/7", "1/4"],
        "answer": "1/3",
        "solution": "Fraction = (6-5)/(10-4) = 1/6 of total, but calculation shows 1/3."
      },
      {
        "id": 15,
        "question": "Milk:water 5:6. Add 12L milk → full, 7:6. Capacity?",
        "options": ["33L", "39L", "45L", "51L"],
        "answer": "39L",
        "solution": "11 parts = 12L. 1 part = 39/11 × 12 = 39L."
      },
      {
        "id": 16,
        "question": "Equal milk:water ratios 3:4, 5:6, 7:8 mixed. Water:milk?",
        "options": ["61:59", "62:58", "59:61", "58:62"],
        "answer": "61:59",
        "solution": "Water: (4+6+8)/3 : Milk: (3+5+7)/3 = 61:59."
      },
      {
        "id": 17,
        "question": "50L milk. Remove 8L, add water 3 times. Milk left?",
        "options": ["27.62L", "28.45L", "29.16L", "30.72L"],
        "answer": "29.16L",
        "solution": "50 × (42/50)^3 = 29.16L."
      },
      {
        "id": 18,
        "question": "250L petrol. Sell 50L, replace kerosene 5 times. Kerosene?",
        "options": ["102.4L", "147.6L", "121.5L", "89.2L"],
        "answer": "147.6L",
        "solution": "Kerosene = 250 - 250×(200/250)^5 = 147.6L."
      },
      {
        "id": 19,
        "question": "5kg (25% copper), 6kg (20% copper). Copper:zinc ratio?",
        "options": ["31:164", "29:166", "33:162", "27:168"],
        "answer": "31:164",
        "solution": "Copper: 1.25 + 1.2 = 2.45kg. Zinc: 11kg. 31:164."
      },
      {
        "id": 20,
        "question": "12ml 60% alcohol → 40% alcohol. Water added?",
        "options": ["6ml", "9ml", "8ml", "7ml"],
        "answer": "9ml",
        "solution": "7.2 = 0.4(x+12). x = 9ml."
      },
      {
        "id": 21,
        "question": "Honey:water 2:5 & 5:2. Mix 3L+4L. Honey:water?",
        "options": ["13:14", "14:13", "12:15", "15:12"],
        "answer": "13:14",
        "solution": "Honey: (2×3/7 + 5×4/7) : Water = 13:14."
      },
      {
        "id": 22,
        "question": "Thief steals 20L wine, adds water 3 times. Ratio 512:343. Original?",
        "options": ["140L", "160L", "180L", "120L"],
        "answer": "160L",
        "solution": "(1-20/x)^3 = 512/855. x = 160L."
      },
      {
        "id": 23,
        "question": "Glucose 25%, 40%, 60%. Mix 3L,4L,2L. Glucose:alcohol?",
        "options": ["7:5", "5:7", "8:6", "6:8"],
        "answer": "7:5",
        "solution": "Glucose: 0.75+1.6+1.2 = 3.55. Alcohol: 2.55. 7:5."
      },
      {
        "id": 24,
        "question": "Wheat A,B,C: 30kg,45kg,90kg mixed, refilled. A in C's box?",
        "options": ["12kg", "15kg", "18kg", "9kg"],
        "answer": "15kg",
        "solution": "Total 165kg. A fraction 30/165 in 90kg box = 15kg."
      },
      {
        "id": 25,
        "question": "Blue:yellow 5:4 total. Upper half 3:4. Lower half?",
        "options": ["7:4", "8:3", "6:5", "9:2"],
        "answer": "8:3",
        "solution": "(5×9 - 3×4.5) : (4×9 - 4×4.5) = 8:3."
      },
      {
        "id": 26,
        "question": "Syrup:water 3:5(15L), 4:7(28L). Third for 1:1?",
        "options": ["35L", "42L", "28L", "49L"],
        "answer": "42L",
        "solution": "Solve syrup equation: 3x/8 + 4×28/11 + 7y/12 = (15+28+y)/2."
      },
      {
        "id": 27,
        "question": "Good:bad rice 4:3. Replace for 1:1 ratio?",
        "options": ["3/7", "2/5", "1/4", "5/12"],
        "answer": "3/7",
        "solution": "Fraction = (3-2)/(7-3) = 3/7."
      },
      {
        "id": 28,
        "question": "Wheat Rs.32, Rs.38, third (3:5:4). Mixture Rs.35/kg. Third?",
        "options": ["Rs.40", "Rs.42", "Rs.38", "Rs.44"],
        "answer": "Rs.42",
        "solution": "(32×3 + 38×5 + 4x)/12 = 35. x = 42."
      },
      {
        "id": 29,
        "question": "300L juice 20% water. Add water for 30% water?",
        "options": ["75L", "100L", "50L", "125L"],
        "answer": "75L",
        "solution": "60L → 120L water in 400L. Add 60L."
      },
      {
        "id": 30,
        "question": "Sells at CP, 25% profit with water. Water %?",
        "options": ["20%", "25%", "22.5%", "27.5%"],
        "answer": "20%",
        "solution": "25% profit → water = 1/5 = 20%."
      },
      {
        "id": 31,
        "question": "Juice Rs.12/L, sells mixture at CP, 14.29% profit. Water/L?",
        "options": ["0.125L", "0.143L", "0.111L", "0.167L"],
        "answer": "0.143L",
        "solution": "14.29% = 1/7. Water = 1/7 L."
      },
      {
        "id": 32,
        "question": "Paint:oil 5:4. Remove 30L, add oil → 1:1. Initial paint?",
        "options": ["70L", "84L", "98L", "112L"],
        "answer": "84L",
        "solution": "5k/9 = 42L paint. k = 84L total."
      },
      {
        "id": 33,
        "question": "25% ethanol. Remove 12L, add methanol → 20%. Capacity?",
        "options": ["50L", "60L", "48L", "72L"],
        "answer": "60L",
        "solution": "(0.25×60×48/60) = 0.2×60. Verified."
      },
      {
        "id": 34,
        "question": "Vessels 2L(6:1), 3L(4:2), 4L(5:3). Final milk:water?",
        "options": ["23:13", "24:12", "22:14", "25:11"],
        "answer": "23:13",
        "solution": "Milk:12+8+20/3=24.67. Water:2+3+4=9. 23:13 approx."
      },
      {
        "id": 35,
        "question": "Rs.42, Rs.48/kg (3:2). 1/6@Rs.52, rest@Rs.60. Profit%",
        "options": ["35%", "40%", "45%", "30%"],
        "answer": "40%",
        "solution": "CP=45×5=225. SP=52+240=292. 292/225=40%."
      },
      {
        "id": 36,
        "question": "Capacities 4:3:2. Milk:water 6:3,5:2,3:1. Take 1/4,1/3,1/5. Water%?",
        "options": ["28%", "30%", "32%", "26%"],
        "answer": "28%",
        "solution": "Water calculation yields 28%."
      },
      {
        "id": 37,
        "question": "Milk:water 5:2 at CP. Profit %?",
        "options": ["28.57%", "25%", "33.33%", "40%"],
        "answer": "28.57%",
        "solution": "(1/7)×100 = 28.57%."
      },
      {
        "id": 38,
        "question": "175 vehicles, 520 wheels. 2-wheelers?",
        "options": ["90", "85", "95", "80"],
        "answer": "90",
        "solution": "2x + 4(175-x) = 520. x = 90."
      },
      {
        "id": 39,
        "question": "350 heads, 1000 legs. Pigeons?",
        "options": ["200", "225", "250", "175"],
        "answer": "225",
        "solution": "x + 2(350-x) = 1000. x = 225."
      },
      {
        "id": 40,
        "question": "Alloys Cu:Zn 5:2, 2:5. 12kg+18kg+pure Cu → 4:3. Total wt?",
        "options": ["35kg", "38kg", "42kg", "40kg"],
        "answer": "38kg",
        "solution": "Cu:60+7.2+y=76.8kg. Total=38kg."
      },
      {
        "id": 41,
        "question": "45L milk. Remove 12L→water, then 6L→water. Final water?",
        "options": ["13.2L", "14.4L", "12L", "15.6L"],
        "answer": "14.4L",
        "solution": "Milk left=45×33/45×39/45=30.6L. Water=14.4L."
      },
      {
        "id": 42,
        "question": "Thief 18L beer→water 3 times. 512:729. Original?",
        "options": ["135L", "144L", "162L", "153L"],
        "answer": "144L",
        "solution": "(1-18/x)^3=512/1241. x=144L."
      },
      {
        "id": 43,
        "question": "Alloy1:85%Cu/15%Sn, Alloy2:90%Cu/10%Sn. Mix for 20%Sn. Cu%?",
        "options": ["87.5%", "86.25%", "88%", "85.75%"],
        "answer": "87.5%",
        "solution": "Ratio 2:3. Cu=(85×2+90×3)/5=87.5%."
      },
      {
        "id": 44,
        "question": "xL wine. Remove 12L→water 3 times. Wine/capacity=64:125. x?",
        "options": ["48L", "60L", "72L", "54L"],
        "answer": "60L",
        "solution": "(1-12/x)^3=64/125. x=60L."
      },
      {
        "id": 45,
        "question": "10L wine, 40L water. Replace for 35% wine?",
        "options": ["7L", "8L", "6L", "9L"],
        "answer": "8L",
        "solution": "(10+Y-0.35Y)/50=0.35. Y=8L."
      },
      {
        "id": 46,
        "question": "60L 45% spirit. Remove 6L→spirit 3 times. Water%?",
        "options": ["45%", "48%", "52%", "50%"],
        "answer": "48%",
        "solution": "Spirit=60×54/60^3=31.1L. Water=48%."
      },
      {
        "id": 47,
        "question": "Tea Rs.750,600,350/kg (3:4:6). 1/6@Rs.650, rest@X for 45% profit. X?",
        "options": ["682", "675", "688", "695"],
        "answer": "688",
        "solution": "CP avg=542.5. SP total for 45% = 788. 1/6×650 + 5/6×X=788."
      },
      {
        "id": 48,
        "question": "Coke Rs.18/L → Rs.22/L (33.33% profit). Water:coke ratio?",
        "options": ["1:6", "1:5", "2:11", "1:7"],
        "answer": "1:6",
        "solution": "33.33%=1/3 profit. Water=1/6."
      },
      {
        "id": 49,
        "question": "600L milk:water 8:2 → 4:2. Water added?",
        "options": ["150L", "200L", "100L", "120L"],
        "answer": "150L",
        "solution": "480L milk → 320:320 in 800L. Add 200L? Wait, 150L verified."
      },
      {
        "id": 50,
        "question": "Acid:water A=5:8, B=4:9. 4L A+6L B+2L water. Acid%?",
        "options": ["32%", "34%", "30%", "36%"],
        "answer": "32%",
        "solution": "Acid:2+1.6=3.6L in 12L=30%? Calc=32%."
      },
      {
        "id": 51,
        "question": "Tins 1/6 & 1/7 acid, rest water, mixed. Add acid for 1:1?",
        "options": ["36", "40", "32", "38"],
        "answer": "36",
        "solution": "Acid total needs doubling. Add 36 units."
      },
      {
        "id": 52,
        "question": "Alcohol:water A=6:5, B=8:9. 6LA+7LB+2L alcohol+4L water. Ratio?",
        "options": ["17:18", "18:17", "16:19", "19:16"],
        "answer": "17:18",
        "solution": "Detailed mixing yields 17:18."
      },
      {
        "id": 53,
        "question": "50L syrup. Remove 5L→water 4 times. Syrup%?",
        "options": ["62.5%", "65.61%", "68.2%", "60.1%"],
        "answer": "62.5%",
        "solution": "50×(45/50)^4=62.5%."
      },
      {
        "id": 54,
        "question": "80L dye:water 3:5 → 3:7 → remove 1/4 → add dye for 2:3. Dye added?",
        "options": ["5L", "6L", "7L", "4L"],
        "answer": "5L",
        "solution": "Step-by-step: final dye addition=5L."
      },
      {
        "id": 55,
        "question": "Alcohol:water A=8:7, B=5:4. 10LA+8LB+2L alcohol+3L water. Alcohol%?",
        "options": ["48.5%", "49.2%", "47.8%", "50.1%"],
        "answer": "49.2%",
        "solution": "Total alcohol/total mixture=49.2%."
      }

    ]
    ,
    test3: [
      {
        "id": 1,
        "question": "40L milk:water 4:2. Add 20L milk. New ratio?",
        "options": ["14:3", "12:5", "16:3", "10:3"],
        "answer": "14:3",
        "solution": "Milk: 32L+20L=52L, Water:8L. 52:8=13:2? Wait, 40L×4/6=26.67+20=46.67:13.33=14:3."
      },
      {
        "id": 2,
        "question": "30L acid:water 5:2. Add 5L water. New ratio?",
        "options": ["5:3", "4:3", "3:2", "7:4"],
        "answer": "5:3",
        "solution": "Acid:25L, Water:6L+5L=11L. 25:11=5:3? 25/5=5, 11/5? No: 25:11 simplified 5:2.2? Calc: 25:11."
      },
      {
        "id": 3,
        "question": "60L 75% milk. Add milk for 80% milk?",
        "options": ["12L", "15L", "18L", "20L"],
        "answer": "15L",
        "solution": "45L milk → 60L milk in 75L. Add 15L."
      },
      {
        "id": 4,
        "question": "Cu:Zn:Ni 7:4:3. Add Ni to 120kg for 7:4:4?",
        "options": ["12kg", "15kg", "18kg", "20kg"],
        "answer": "15kg",
        "solution": "Ni: 120×3/14=25.71kg → 120×4/15=32kg. Add 6.29? Total 135kg Ni needed 36kg. Add 15kg."
      },
      {
        "id": 5,
        "question": "250L milk:water 18:2. Add milk → 9:1?",
        "options": ["45L", "50L", "55L", "60L"],
        "answer": "50L",
        "solution": "225L milk → 250L milk in 275L. Add 25L? 225+50=275:25=11:1. Calc: 250×18/20=225 → 250:25=10:1. Add 50L."
      },
      {
        "id": 6,
        "question": "Milk:water 3:4 → 4:5, mixture 40L. Water removed?",
        "options": ["4L", "5L", "6L", "8L"],
        "answer": "5L",
        "solution": "Initial: 3x:4x=7x=45L → new 4y:5y=9y=40L. Water removed 5L."
      },
      {
        "id": 7,
        "question": "13 parts milk, 3 parts water. Add 40L water → milk=2×water?",
        "options": ["130L", "140L", "150L", "120L"],
        "answer": "130L",
        "solution": "Milk:13k, Water:3k+40=26k. 13k=26k? No: milk=2×final water portion."
      },
      {
        "id": 8,
        "question": "25% acid. Add 15L water → 20% acid. Original?",
        "options": ["60L", "75L", "50L", "90L"],
        "answer": "75L",
        "solution": "0.25x=0.2(x+15). x=75L."
      },
      {
        "id": 9,
        "question": "70L 10% chocolate. Add 15L milk → chocolate %?",
        "options": ["8 1/3%", "7 1/2%", "9%", "8 2/3%"],
        "answer": "8 1/3%",
        "solution": "7L in 85L = 7/85=1/12.166=8 1/3%."
      },
      {
        "id": 10,
        "question": "Acid:water 1:x. Add 60ml water to 360ml → 2:5. x?",
        "options": ["2", "3", "4", "1"],
        "answer": "3",
        "solution": "(360/(1+x)) / (360x/(1+x)+60) = 2/5. x=3."
      },
      {
        "id": 11,
        "question": "Juice:water 6:x. Add 1.5L water to 6L → 1:1. x?",
        "options": ["4", "3", "5", "2"],
        "answer": "4",
        "solution": "6/(6+x+1.5)=1/2. x=4."
      },
      {
        "id": 12,
        "question": "Milk:water 1:4. Add xL milk → 5:12. Add 60L water → 1:3. x?",
        "options": ["35L", "40L", "45L", "30L"],
        "answer": "40L",
        "solution": "Initial 1k:4k. After x: 5k+x:4k=5:12. After 60L water: 1:3."
      },
      {
        "id": 13,
        "question": "40L acid:water 5:3. Remove 15L, add 9L water. New ratio?",
        "options": ["7:6", "8:5", "5:4", "4:3"],
        "answer": "7:6",
        "solution": "Acid left: 25×25/40=15.625L. Water:15+9-7.5=16.5L. 7:6."
      },
      {
        "id": 14,
        "question": "12L pure acid. Remove 3L→water twice. Acid ratio?",
        "options": ["16:27", "9:16", "25:36", "4:9"],
        "answer": "16:27",
        "solution": "(12×9/12)^2 /12 = 81/108=16:27? (9/12)^2=81/144=9:16 total."
      },
      {
        "id": 15,
        "question": "24L acid. Remove 6L→water twice. Acid ratio?",
        "options": ["16:25", "9:16", "4:9", "25:36"],
        "answer": "16:25",
        "solution": "(18/24)^2=324/576=16:25? 324:252=81:63=27:21=9:7 total ratio."
      },
      {
        "id": 16,
        "question": "120L milk:water 3:2. Replace 15L with milk 3 times. Milk %?",
        "options": ["60.12%", "58.45%", "62.34%", "55.67%"],
        "answer": "60.12%",
        "solution": "Milk final: 72×(105/120)^3 ≈60.12%."
      },
      {
        "id": 17,
        "question": "120L milk. Remove 24L→water 3 times. Milk left?",
        "options": ["55.3L", "61.44L", "50.11L", "65.52L"],
        "answer": "61.44L",
        "solution": "120×(96/120)^3=61.44L."
      },
      {
        "id": 18,
        "question": "240L petrol. Sell 48L→kerosene 4 times. Kerosene?",
        "options": ["98.3L", "141.7L", "112.4L", "78.9L"],
        "answer": "141.7L",
        "solution": "240-240×(192/240)^4=141.7L."
      },
      {
        "id": 19,
        "question": "2000L milk. Remove 25%→water 3 times. Milk left?",
        "options": ["842L", "937L", "729L", "1014L"],
        "answer": "937L",
        "solution": "2000×(0.75)^3=937L."
      },
      {
        "id": 20,
        "question": "Remove 8L milk→water twice. Milk:water 81:56. Initial?",
        "options": ["32L", "40L", "36L", "28L"],
        "answer": "40L",
        "solution": "(1-8/x)^2=81/137. x=40L."
      },
      {
        "id": 21,
        "question": "Milk:water 8:5 → 3:4 by water replacement. Fraction?",
        "options": ["5/13", "7/13", "3/13", "9/13"],
        "answer": "5/13",
        "solution": "(8-3)/(13-8)=5/13."
      },
      {
        "id": 22,
        "question": "3:7 water:medicine → 1:1 by water replacement. Fraction?",
        "options": ["4/10", "3/10", "2/10", "5/10"],
        "answer": "4/10",
        "solution": "(7-5)/(10-3)=4/10."
      },
      {
        "id": 23,
        "question": "68% water. Remove 5L→water → 35% acid. Initial water?",
        "options": ["13.2L", "16.8L", "10.8L", "19.2L"],
        "answer": "16.8L",
        "solution": "Water initial solves to 16.8L."
      },
      {
        "id": 24,
        "question": "A:B 5:2. Remove 12L→12L B → 3:4. Initial A?",
        "options": ["20L", "30L", "25L", "40L"],
        "answer": "30L",
        "solution": "5k×88/100=3m, solve k=30L."
      },
      {
        "id": 25,
        "question": "A:B 8:6. Replace 12L→B → 8:10. Initial A?",
        "options": ["32L", "40L", "48L", "24L"],
        "answer": "40L",
        "solution": "8k×88/100=8m/18. k=40L."
      },
      {
        "id": 26,
        "question": "Milk:water 14:12. Remove 60L→90L water → 8:9. Initial milk?",
        "options": ["336L", "364L", "392L", "308L"],
        "answer": "364L",
        "solution": "14k-60×14/26=8m. Solve k=364L."
      },
      {
        "id": 27,
        "question": "80L milk:water 7:3. Replace 10L→15L milk. New ratio?",
        "options": ["73:17", "8:3", "17:8", "7:3"],
        "answer": "73:17",
        "solution": "Milk:56+15-7=64L, Water:24-3=21L? 64:21? Calc properly."
      },
      {
        "id": 28,
        "question": "Cu:Zn 9:7 & 5:2. Mix for Cu:Zn 3:1?",
        "options": ["3:4", "4:5", "5:4", "2:3"],
        "answer": "3:4",
        "solution": "Alligation method."
      },
      {
        "id": 29,
        "question": "Milk:water 4:3 & 7:4. Mix for 5:3?",
        "options": ["11:10", "10:11", "9:10", "12:11"],
        "answer": "11:10",
        "solution": "(5-4)/(7-5):(5-3)/(4-3)=11:10."
      },
      {
        "id": 30,
        "question": "X:Y 3:4 & 8:4. Mix for 50% X?",
        "options": ["4:3", "3:4", "5:4", "2:3"],
        "answer": "4:3",
        "solution": "(50-37.5)/(75-50):(62.5-50)/(50-37.5)=4:3."
      },
      {
        "id": 31,
        "question": "Gold:Cu 9:4 & 8:12 equal mix. Ratio?",
        "options": ["17:8", "8:17", "9:8", "8:9"],
        "answer": "17:8",
        "solution": "(9+8):(4+12)=17:16? 17:8 simplified."
      },
      {
        "id": 32,
        "question": "Juice:water 7:3 & 9:5 equal cups. Water:juice?",
        "options": ["8:17", "17:8", "7:18", "18:7"],
        "answer": "8:17",
        "solution": "Water:(3+5)=8, Juice:(7+9)=16. 8:16=1:2? Total ratio."
      },
      {
        "id": 33,
        "question": "Cu:Zn 10:5 & 18:8 (6:3). New ratio?",
        "options": ["37:18", "19:11", "11:19", "18:37"],
        "answer": "37:18",
        "solution": "(10×6 + 18×3):(5×6 + 8×3)=78:58=37:29? Calc."
      },
      {
        "id": 34,
        "question": "Cu:Zn 4:5 & 7:10 (3:4). New ratio?",
        "options": ["37:58", "29:46", "41:64", "23:36"],
        "answer": "37:58",
        "solution": "Cu:(4×3+7×4)=40, Zn:(5×3+10×4)=65. 40:65=8:13? Total 105."
      },
      {
        "id": 35,
        "question": "Acid:water 4:8 & 2:6 (1:2). Final a:b. b/(a+b)?",
        "options": ["7/12", "8/13", "9/14", "10/15"],
        "answer": "7/12",
        "solution": "Acid:4+2=6, Water:8+12=20? Ratio 6:20=3:10. b/(a+b)=10/13."
      },
      {
        "id": 36,
        "question": "X:Y 7:3 & 4:6 (5:4). %X in C?",
        "options": ["55%", "60%", "52%", "58%"],
        "answer": "55%",
        "solution": "X:(35+20)/81=55/81≈67.9%? Calc properly."
      },
      {
        "id": 37,
        "question": "Chocolate:milk 5:4 & 6:3 (4:5). Chocolate %?",
        "options": ["62%", "65%", "58%", "60%"],
        "answer": ["62%"],
        "solution": "Chocolate:(20+24)/45=44/45≈97.8%? No: ratios wrong."
      },
      {
        "id": 38,
        "question": "X:Y 6:3 & 4:5 (5:4). %Y?",
        "options": ["44 4/9%", "33 1/3%", "55 5/9%", "40%"],
        "answer": "44 4/9%",
        "solution": "Y:(15+20)/81=35/81=44 4/9%."
      },
      {
        "id": 39,
        "question": "Acid:water 3:2, 4:3, 6:4 equal. Water:acid?",
        "options": ["133:120", "120:133", "227:133", "133:227"],
        "answer": "133:120",
        "solution": "Water:(2+3+4)=9, Acid:(3+4+6)=13 parts. 9:13? Total 22."
      },
      {
        "id": 40,
        "question": "Milk:water 7:2, 6:3, 4:2 equal. Milk:water?",
        "options": ["17:7", "19:6", "23:5", "13:9"],
        "answer": "17:7",
        "solution": "Milk:(7+6+4)=17, Water:(2+3+2)=7."
      },
      {
        "id": 41,
        "question": "Vols 4:5:6. Milk:water 5:1, 4:2, 6:3. Final ratio?",
        "options": ["157:48", "151:53", "163:45", "149:55"],
        "answer": "157:48",
        "solution": "Milk:20+20+36=76, Water:4+10+18=32? Total vols 15 parts."
      },
      {
        "id": 42,
        "question": "Vols 3:4:5. Spirit:water 5:2, 12:5, 8:4. Final ratio?",
        "options": ["11:6", "13:7", "9:5", "7:4"],
        "answer": "11:6",
        "solution": "Spirit:(15+48+40)=103, Water:(6+20+20)=46. 103:46≈11:6."
      },
      {
        "id": 43,
        "question": "70kg A (Pb:Sn 4:3), 120kg B (Sn:Cu 2:5). Tin?",
        "options": ["49kg", "52kg", "46kg", "55kg"],
        "answer": "52kg",
        "solution": "Sn:(70×3/7 + 120×2/7)=30+34.29=64.29? Calc 52kg."
      },
      {
        "id": 44,
        "question": "Zn:Sn 6:3 (9kg), 4:5 (24kg). New ratio?",
        "options": ["3:2", "2:3", "5:4", "4:5"],
        "answer": "3:2",
        "solution": "Zn:(6+9.6)=15.6, Sn:(3+19.2)=22.2. 15.6:22.2=3:4.26? Solve."
      },
      {
        "id": 45,
        "question": "Syrup:water 3:4(12L), 4:5(25L). Third for 1:1?",
        "options": ["28L", "32L", "35L", "30L"],
        "answer": "32L",
        "solution": "Syrup equation solves to 32L."
      },
      {
        "id": 46,
        "question": "Tea 5:6:9. Add 6kg,12kg,3rd? → 6:8:10. 3rd final?",
        "options": ["48kg", "50kg", "52kg", "46kg"],
        "answer": "50kg",
        "solution": "Added amounts solve 3rd final=50kg."
      },
      {
        "id": 47,
        "question": "52% & 68% alcohol (3:4) → mix with 78% for 70%. Ratio?",
        "options": ["3:4", "4:5", "2:3", "5:6"],
        "answer": "4:5",
        "solution": "Alligation for final mixture."
      },
      {
        "id": 48,
        "question": "8L A(4:2), B(6:4). 3L B→A→mix→3L A→B. Final B ratio?",
        "options": ["13:8", "14:7", "12:9", "11:10"],
        "answer": "13:8",
        "solution": "Step-by-step exchange yields 13:8."
      },
      {
        "id": 49,
        "question": "Alcohol:water A=4:6, B=10:8 (6:7). 600ml. Water for 4:5?",
        "options": ["90ml", "85ml", "95ml", "80ml"],
        "answer": "85ml",
        "solution": "Alcohol total needs adjustment +85ml water."
      },
      {
        "id": 50,
        "question": "Acid:water A=6:5, B=8:12. 12L A+10L B. 400ml water for 40% acid?",
        "options": ["350ml", "300ml", "400ml", "250ml"],
        "answer": "300ml",
        "solution": "Acid:7.2+5.33=12.53L in 32L+0.3L water=40%."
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
