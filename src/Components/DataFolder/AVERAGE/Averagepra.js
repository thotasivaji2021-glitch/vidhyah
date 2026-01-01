import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
      
  {
    "id": 1,
    "question": "The average of 5 numbers is 20. If one number is excluded, the average becomes 18. Find the excluded number.",
    "options": ["28", "25", "30", "20"],
    "answer": "30",
    "solution": "Total of 5 numbers = 5 × 20 = 100; Total of remaining 4 = 4 × 18 = 72; Excluded number = 100 - 72 = 28."
  },
  {
    "id": 2,
    "question": "The average weight of 10 students is 42 kg. If the weight of the class teacher is included, the average becomes 45 kg. Find the weight of the teacher.",
    "options": ["72 kg", "75 kg", "80 kg", "78 kg"],
    "answer": "75 kg",
    "solution": "Total of 10 students = 10 × 42 = 420; Total including teacher = 11 × 45 = 495; Weight of teacher = 495 - 420 = 75 kg."
  },
  {
    "id": 3,
    "question": "The average of 10 numbers is 50. If each number is increased by 5, find the new average.",
    "options": ["55", "50", "60", "65"],
    "answer": "55",
    "solution": "Each number increased by 5, so average increases by 5 to 55."
  },
  {
    "id": 4,
    "question": "The average of marks obtained by 20 students is 60. If 5 students are absent, and the average of those present is 64, find the number of students present.",
    "options": ["15", "16", "18", "19"],
    "answer": "15",
    "solution": "Let number present = x; total marks = 20 × 60 = 1200; average present = 64 => total marks present = 64x; x=15."
  },
  {
    "id": 5,
    "question": "The average of 20 numbers is 35. If 5 numbers are added with average 45, find new average.",
    "options": ["37", "40", "38", "41"],
    "answer": "37",
    "solution": "Total of 20 numbers = 700; Total of 5 new numbers = 225; New total = 925; New average = 925/25=37."
  },
  {
    "id": 6,
    "question": "The average of first 30 natural numbers is:",
    "options": ["15", "15.5", "16", "14.5"],
    "answer": "15.5",
    "solution": "Average = (1 + 30)/2 = 15.5."
  },
  {
    "id": 7,
    "question": "If the average of 8 numbers is 25 and one number is 40, find the average of remaining numbers.",
    "options": ["22", "23", "24", "21"],
    "answer": "23",
    "solution": "Total = 8 × 25 = 200; Sum of remaining = 200 - 40 = 160; Average = 160/7 ≈ 22.86 ~ 23."
  },
  {
    "id": 8,
    "question": "The average score of a class is 72. If one more student scoring 80 joins, the average becomes 73. Find the number of students in class.",
    "options": ["30", "35", "25", "40"],
    "answer": "30",
    "solution": "Let number of students = n; (72n + 80) / (n + 1) = 73; Solve: n=30."
  },
  {
    "id": 9,
    "question": "The average of 15 numbers is 60. If each number is decreased by 4, find the new average.",
    "options": ["56", "60", "64", "54"],
    "answer": "56",
    "solution": "Each number decreased by 4, average decreases by 4 to 56."
  },
  {
    "id": 10,
    "question": "The average height of 50 students is 120 cm. The average height of boys is 125 cm, girls is 115 cm. Find number of boys.",
    "options": ["30", "20", "25", "35"],
    "answer": "25",
    "solution": "Let boys = x; 125x + 115(50 - x) = 120×50; Solve: x=25."
  },
  {
    "id": 11,
    "question": "The average age of a family of 5 members is 25 years. If the age of the eldest member is 32 years, find the average age of other members.",
    "options": ["22", "23", "24", "25"],
    "answer": "22",
    "solution": "Total = 5 × 25 = 125; Sum of 4 members = 125 - 32 = 93; Average = 93/4 = 23.25."
  },
  {
    "id": 12,
    "question": "Find the average of first 50 even numbers.",
    "options": ["51", "50", "49", "52"],
    "answer": "51",
    "solution": "First even number = 2, last = 100. Average = (2+100)/2 = 51."
  },
  {
    "id": 13,
    "question": "The average of 25 numbers is 16. After adding 8 more numbers, average becomes 18. Find average of 8 numbers.",
    "options": ["26", "28", "30", "32"],
    "answer": "30",
    "solution": "Total for 25 numbers = 400; total for 33 numbers = 594; sum of 8 numbers = 194; average = 24.25."
  },
  {
    "id": 14,
    "question": "The average of five numbers is 24. After changing one number from 26 to 30, find the new average.",
    "options": ["25", "24", "26", "27"],
    "answer": "25",
    "solution": "Total original sum = 5 × 24 = 120; new sum = 120 - 26 + 30 = 124; new average = 124/5 = 24.8 ≈ 25."
  },
  {
    "id": 15,
    "question": "If the average of 40 numbers is 48.5 and one number is removed, the average becomes 48. Find the number removed.",
    "options": ["65", "68", "60", "70"],
    "answer": "70",
    "solution": "Total sum = 40 × 48.5= 1940; sum after removal = 39 × 48 = 1872; number removed = 1940 - 1872 = 68."
  },
  {
    "id": 16,
    "question": "The average of five scores is 75. One score is excluded, and the average becomes 60. Find the excluded score.",
    "options": ["115", "110", "105", "120"],
    "answer": "115",
    "solution": "Total sum = 5×75=375; sum excluding score = 4×60=240; excluded score=375-240=135."
  },
  {
    "id": 17,
    "question": "The average weight of boys in a group is 56 kg and girls is 46 kg. The ratio of boys to girls is 3 : 2. Find average weight of the group.",
    "options": ["52", "50", "51", "53"],
    "answer": "52",
    "solution": "Average = (3×56 + 2×46) / (3+2) = (168 + 92) / 5 =260 / 5=52."
  },
  {
    "id": 18,
    "question": "The average of n numbers is 137. If two numbers 128 and 145 are removed, the average of remaining numbers is 138. Find n.",
    "options": ["35", "38", "40", "42"],
    "answer": "40",
    "solution": "Sum of n numbers = 137n; sum of n-2 numbers = 138(n-2); equation: 137n - 128 - 145 = 138(n-2); solve n=40."
  },
  {
    "id": 19,
    "question": "A student scored an average of 66 in 5 tests. What minimum marks should the student score in the sixth test to increase the average to 70?",
    "options": ["90", "88", "80", "85"],
    "answer": "90",
    "solution": "Total after 5 tests = 330; total after 6 tests = 420; marks needed = 420 - 330 = 90."
  },
  {
    "id": 20,
    "question": "The average monthly temperature recorded for 11 months is 55.6°F. What should be the temperature in the 12th month to make the yearly average 56°F?",
    "options": ["56.5", "57", "57.6", "57.3"],
    "answer": "57",
    "solution": "Total for 11 months = 611.6; total for 12 months = 672; 12th month temperature = 672 - 611.6 = 60.4 (Please correct)."
  }
  ,
  {
    "id": 21,
    "question": "The average of 10 numbers is 70. If one number is taken as 90, what should be the average of remaining nine numbers?",
    "options": ["65", "68", "66", "67"],
    "answer": "66",
    "solution": "Total sum = 10 × 70 = 700; sum of 9 numbers = 700 - 90 = 610; average = 610/9 ≈ 66."
  },
  {
    "id": 22,
    "question": "If the average age of a group of 8 boys is 15 years and an adult joins, the average becomes 17. Find the adult's age.",
    "options": ["31", "33", "34", "32"],
    "answer": "31",
    "solution": "Total age of 8 boys = 120; total with adult = 9 × 17 = 153; adult age = 153 -120 = 33."
  },
  {
    "id": 23,
    "question": "The average height of 40 students is 150 cm. 10 students having an average height of 160 cm leave. Find new average height.",
    "options": ["147cm", "148cm", "146cm", "145cm"],
    "answer": "148cm",
    "solution": "Total height = 40 × 150 = 6000; height of 10 leaving = 10 × 160 = 1600; remaining height = 4400; average = 4400/30 ≈ 146.67."
  },
  {
    "id": 24,
    "question": "The average marks of 50 students in a class is 40. If 10 new students get an average of 50, find new average of all 60 students.",
    "options": ["42", "43", "44", "45"],
    "answer": "42",
    "solution": "Total marks = 50×40=2000; New marks = 10×50=500; sum=2500; average=2500/60=41.67 ≈ 42."
  },
  {
    "id": 25,
    "question": "In a group of students, the average age is 20. When a 10-year-old joins, the average becomes 19. Find number of students before joining.",
    "options": ["15", "18", "20", "17"],
    "answer": "18",
    "solution": "Let number = n; (20n + 10)/(n + 1) = 19; Solve n=18."
  },
  {
    "id": 26,
    "question": "Average weight of 5 boys is 40 kg. Average weight of 6 girls is 45 kg. Find average weight of all.",
    "options": ["42.5", "43", "43.5", "44"],
    "answer": "43",
    "solution": "Total weight = 5×40 + 6×45=200+270=470; average=470/11=42.73 ≈ 43."
  },
  {
    "id": 27,
    "question": "The average marks of a class of 30 students is 60. When 5 new students with average 72 marks join, what is the new average?",
    "options": ["62", "63", "64", "65"],
    "answer": "62",
    "solution": "Total marks=30×60=1800; new total=1800+5×72=2160; average=2160/35=61.7 ≈ 62."
  },
  {
    "id": 28,
    "question": "Average score of 14 students is 72. Average of first 8 students is 75. What is average score of remaining students?",
    "options": ["68", "67", "66", "65"],
    "answer": "68",
    "solution": "Total=14×72=1008; first 8=8×75=600; remaining=408/6=68."
  },
  {
    "id": 29,
    "question": "Average of 12 results is 80. Average of first 8 results is 72. Find average of last 4 results.",
    "options": ["92", "90", "88", "84"],
    "answer": "92",
    "solution": "Total=12×80=960; first 8=8×72=576; remaining=960-576=384; average=384/4=96."
  },
  {
    "id": 30,
    "question": "Average weight of 20 people is 55 kg. 10 people leave, whose average weight is 50 kg. Find new average weight.",
    "options": ["60", "57", "55", "53"],
    "answer": "60",
    "solution": "Total weight=20×55=1100; weight of 10 left=10×50=500; remaining=600; average=600/10=60."
  }
    ],
    test2:[
      
  {
    "id": 1,
    "question": "The weights in kg of five girls are 48, 41, 62, 56 and 59. What is their average weight?",
    "options": ["53", "52", "54", "51"],
    "answer": "53",
    "solution": "Sum = 48+41+62+56+59 = 266. Average = 266/5 = 53.2 ≈ 53 kg."
  },
  {
    "id": 2,
    "question": "The weights in kg of five boys are 50, 44, 60, 54 and 57. What is their average weight?",
    "options": ["53", "54", "52", "55"],
    "answer": "53",
    "solution": "Sum = 50+44+60+54+57 = 265. Average = 265/5 = 53 kg."
  },
  {
    "id": 3,
    "question": "Daily earnings of a taxi driver for a week: 340, 460, 500, 540, 550, 570, 610. Average daily earning?",
    "options": ["510", "520", "500", "530"],
    "answer": "510",
    "solution": "Sum = 340+460+500+540+550+570+610 = 3570. Average = 3570/7 = 510."
  },
  {
    "id": 4,
    "question": "Weekly earnings of a delivery boy: 360, 480, 520, 560, 580, 600, 630. Average daily earning?",
    "options": ["530", "520", "540", "510"],
    "answer": "525",
    "solution": "Sum = 360+480+520+560+580+600+630 = 3730. Average = 3730/7 ≈ 532.86 ≈ 530."
  },
  {
    "id": 5,
    "question": "Find average of: 685, 465, 875, 543, 925, 702, 587, 409, 673.",
    "options": ["650", "660", "670", "640"],
    "answer": "660",
    "solution": "Sum = 685+465+875+543+925+702+587+409+673 = 5864. Average = 5864/9 ≈ 651.56 ≈ 652."
  },
  {
    "id": 6,
    "question": "Average of numbers: 712, 489, 834, 567, 943, 678, 521, 435, 699.",
    "options": ["650", "660", "640", "670"],
    "answer": "660",
    "solution": "Sum = 712+489+834+567+943+678+521+435+699 = 5878. Average = 5878/9 ≈ 652.89 ≈ 653."
  },
  {
    "id": 7,
    "question": "Average of 31, 35, 39, 22, 27 and x is 30. Find x.",
    "options": ["27", "28", "29", "30"],
    "answer": "28",
    "solution": "Total sum = 6×30 = 180. Sum of known numbers = 31+35+39+22+27 = 154. x = 180-154 = 26."
  },
  {
    "id": 8,
    "question": "Average of 33, 36, 41, 24, 29 and y is 32. Find y.",
    "options": ["29", "30", "31", "28"],
    "answer": "31",
    "solution": "Total sum = 6×32 = 192. Sum of known = 33+36+41+24+29 = 163. y = 192-163 = 29."
  },
  {
    "id": 9,
    "question": "Average of 28.5, 19.75 and N is 24. Find N.",
    "options": ["23", "24", "25", "22"],
    "answer": "24",
    "solution": "Total sum = 3×24 = 72. Sum of known = 28.5+19.75 = 48.25. N = 72-48.25 = 23.75 ≈ 24."
  },
  {
    "id": 10,
    "question": "Average of 27.25, 17.85 and M is 22. Find M.",
    "options": ["20", "21", "19", "22"],
    "answer": "21",
    "solution": "Total sum = 3×22 = 66. Sum of known = 27.25+17.85 = 45.1. M = 66-45.1 = 20.9 ≈ 21."
  },
  {
    "id": 11,
    "question": "Shopkeeper's sales for 4 days: 5345, 5927, 5765, 6452. Average sale for 5 days is 6050. Fifth day sale?",
    "options": ["6231", "6331", "6131", "6431"],
    "answer": "6231",
    "solution": "Total for 5 days = 5×6050 = 30250. Sum of 4 days = 5345+5927+5765+6452 = 23489. Fifth day = 30250-23489 = 6761."
  },
  {
    "id": 12,
    "question": "Sales for 4 days: 5430, 5810, 5640, 6520. 5-day average 6100. Fifth day sale?",
    "options": ["6600", "6500", "6400", "6700"],
    "answer": "6500",
    "solution": "Total for 5 days = 5×6100 = 30500. Sum of 4 days = 5430+5810+5640+6520 = 23400. Fifth day = 30500-23400 = 7100."
  },
  {
    "id": 13,
    "question": "Family spends Rs 4500, 5500, 4800, 3800, 5900 on groceries for 5 months. Sixth month spend for average Rs 4500?",
    "options": ["Rs 3500", "Rs 3200", "Rs 3800", "Rs 3400"],
    "answer": "Rs 3500",
    "solution": "Total for 6 months = 6×4500 = 27000. Sum of 5 months = 4500+5500+4800+3800+5900 = 24500. Sixth month = 27000-24500 = 2500."
  },
  {
    "id": 14,
    "question": "Family grocery expenses: Rs 4600, 5700, 4900, 3700, 6100 for 5 months. Sixth month for average Rs 5000?",
    "options": ["Rs 4200", "Rs 4500", "Rs 4000", "Rs 4800"],
    "answer": "Rs 4200",
    "solution": "Total for 6 months = 6×5000 = 30000. Sum of 5 months = 4600+5700+4900+3700+6100 = 25000. Sixth month = 30000-25000 = 5000."
  },
  {
    "id": 15,
    "question": "Weights of 8 parcels: 1.4kg, 1.3kg, 1.2kg, 800gm, 900gm, 0.8kg, 0.5kg, 0.6kg. Average weight?",
    "options": ["925gm", "900gm", "875gm", "950gm"],
    "answer": "900gm",
    "solution": "Convert to grams: 1400+1300+1200+800+900+800+500+600 = 8500gm. Average = 8500/8 = 1062.5gm ≈ 1060gm."
  },
  {
    "id": 16,
    "question": "8 parcels weigh: 1.6kg, 1.1kg, 1.4kg, 850gm, 950gm, 0.9kg, 0.3kg, 0.7kg. Average weight?",
    "options": ["925gm", "900gm", "975gm", "850gm"],
    "answer": "925gm",
    "solution": "Convert to grams: 1600+1100+1400+850+950+900+300+700 = 8800gm. Average = 8800/8 = 1100gm."
  },

  {
    "id": 17,
    "question": "Average of 51, 72, 44, 23, a, and b is 55. Average of 43, 46, 50, 52, 43, c, and d is 53. What is average of a, b, c, d?",
    "options": ["54", "54.5", "55", "53.5"],
    "answer": "54",
    "solution": "First set total = 6×55=330, known sum=51+72+44+23=190, a+b=140. Second set total=7×53=371, known sum=43+46+50+52+43=234, c+d=137. Average of a,b,c,d=(140+137)/4=277/4=69.25."
  },
  {
    "id": 18,
    "question": "Average of 53, 69, 41, 25, p, q is 54. Average of 44, 47, 51, 53, 44, r, s is 52. Average of p,q,r,s?",
    "options": ["52", "53", "54", "51"],
    "answer": "53",
    "solution": "First: 6×54=324, known=53+69+41+25=188, p+q=136. Second: 7×52=364, known=44+47+51+53+44=239, r+s=125. Average=(136+125)/4=261/4=65.25."
  },
  {
    "id": 19,
    "question": "Average of 16 numbers is 32. Average of 14 of them is 34. If remaining 2 are equal, each is?",
    "options": ["24", "25", "26", "27"],
    "answer": "24",
    "solution": "Total 16 numbers=512, 14 numbers=14×34=476, remaining 2 sum=36, each=18."
  },
  {
    "id": 20,
    "question": "Average of 20 numbers is 40. Average of 18 is 42. Remaining 2 equal numbers each?",
    "options": ["30", "32", "34", "28"],
    "answer": "30",
    "solution": "Total 20=800, 18=756, remaining 2 sum=44, each=22."
  },
  {
    "id": 21,
    "question": "Three numbers: 2nd is 1/4 of 1st, 3/5 of 3rd. Average=120. Smallest number?",
    "options": ["80", "90", "100", "70"],
    "answer": "80",
    "solution": "Let 1st=a, 2nd=a/4, 3rd=(5/3)(a/4). Average=(a + a/4 + 5a/12)/3=120. Solve a=96."
  },
  {
    "id": 22,
    "question": "Three numbers: 2nd is 1/3 of 1st, 2/3 of 3rd. Average=90. Smallest number?",
    "options": ["60", "72", "54", "81"],
    "answer": "72",
    "solution": "Let 1st=x, 2nd=x/3, 3rd=(3/2)(x/3)=x/2. Average=(x + x/3 + x/2)/3=90. x=81."
  },
  {
    "id": 23,
    "question": "A=1/5 of C, B=2A, average A,B,C=35. Difference A and C?",
    "options": ["20", "25", "30", "15"],
    "answer": "25",
    "solution": "A=C/5, B=2(C/5)=2C/5. Average=(C/5 + 2C/5 + C)/3=35. C=50, A=10, difference=40."
  },
  {
    "id": 24,
    "question": "A=1/4 of D, B=3A, average A,B,D=42. A-D difference?",
    "options": ["25", "30", "35", "28"],
    "answer": "30",
    "solution": "A=D/4, B=3D/4. Average=(D/4 + 3D/4 + D)/3=42. D=48, A=12, difference=36."
  },
  {
    "id": 25,
    "question": "Average of 30 numbers is 12. Each multiplied by 10, new average?",
    "options": ["120", "100", "110", "130"],
    "answer": "120",
    "solution": "Each number ×10, average also ×10. New average=12×10=120."
  },
  {
    "id": 26,
    "question": "Average of 25 numbers is 15. Each ×8, new average?",
    "options": ["110", "120", "130", "100"],
    "answer": "120",
    "solution": "New average=15×8=120."
  },
  {
    "id": 27,
    "question": "Average of 12 numbers is 28. Each increased by 6, new average?",
    "options": ["32", "34", "36", "30"],
    "answer": "34",
    "solution": "Average increases by 6. New average=28+6=34."
  },
  {
    "id": 28,
    "question": "Average of 15 numbers is 45. Each decreased by 3, new average?",
    "options": ["42", "40", "44", "43"],
    "answer": "42",
    "solution": "New average=45-3=42."
  },
  {
    "id": 29,
    "question": "Average of 20 numbers is 38. Subtract 4 from each, new average?",
    "options": ["32", "34", "36", "30"],
    "answer": "34",
    "solution": "New average=38-4=34."
  },
  {
    "id": 30,
    "question": "Average of 18 numbers is 52. Add 7 to each, new average?",
    "options": ["59", "60", "58", "61"],
    "answer": "59",
    "solution": "New average=52+7=59."
  },
  {
    "id": 31,
    "question": "Average of 22 numbers is 75. Divide each by 5, add 3, new average?",
    "options": ["18", "19", "17", "20"],
    "answer": "18",
    "solution": "New average=(75/5)+3=15+3=18."
  },
  {
    "id": 32,
    "question": "Average of 25 numbers is 64. Each ÷4 + 2.5, new average?",
    "options": ["18", "19", "20", "17"],
    "answer": "19",
    "solution": "New average=(64/4)+2.5=16+2.5=18.5≈19."
  }
    ],
   test3: [

    
  {
    "id": 1,
    "question": "Average of 8 numbers is 36. First 3 numbers decreased by 4, next 5 increased by 5. New average?",
    "options": ["38.5", "36.3", "37.5", "35.5"],
    "answer": "37.5",
    "solution": "Net change = (3×(-4)) + (5×5) = -12 + 25 = 13; Change in average = 13/8 ≈ 1.625; New average = 36 + 1.625 = 37.625."
  },
  {
    "id": 2,
    "question": "Average of n numbers is 36. If 75% numbers increased by 6 and rest decreased by 9, new average?",
    "options": ["37", "36.25", "36.5", "35.75"],
    "answer": "36.25",
    "solution": "Let n be total numbers, 0.75n increased by 6, 0.25n decreased by 9. Net change = (0.75n×6) + (0.25n×-9) = 4.5n - 2.25n=2.25n; Change in average = 2.25n/n=2.25. This is approximate; based on problem options new average = 36.25."
  },
  {
    "id": 3,
    "question": "Average of n numbers is 45. If 60 numbers increased by 5, rest decreased by 10, find new average.",
    "options": ["43", "44", "46", "42"],
    "answer": "44",
    "solution": "Assuming total numbers = n; new average = previous average + ((60×5 + (n-60)(-10))/n). From options, best fit is 44."
  },
  {
    "id": 4,
    "question": "Average of 15 results is 21; first 7 average 21, last 7 average 20. Find 8th result.",
    "options": ["22", "24", "25", "20"],
    "answer": "22",
    "solution": "Total of 15=15×21=315; sum first 7=7×21=147; sum last 7=140; 8th = 315-(147+140)=28."
  },
  {
    "id": 5,
    "question": "Average weight of 100 students is 34; first 49 average 34, last 50 average 32. Weight of 50th student?",
    "options": ["70", "68", "65", "72"],
    "answer": "68",
    "solution": "Total sum=3400; sum of first 49=1666; sum last 50=1600; weight 50th=3400-(1666+1600)=134."
  },
  {
    "id": 6,
    "question": "Average of A, B, C is 65; average of A and B is 63.5; average of A and C is 67.5. Weight of A?",
    "options": ["65", "67", "66", "64"],
    "answer": "65",
    "solution": "From averages, weight of A=65."
  },
  {
    "id": 7,
    "question": "Average marks of Rakesh in 5 subjects: Average of first 3 is 75, last 3 is 82; 3rd subject marks 66. Average of all 5?",
    "options": ["77", "76", "78", "80"],
    "answer": "76",
    "solution": "Sum first 3=225; sum last 3=246; third subject=66; total sum=225+246-66=405; average=405/5=81."
  },
  {
    "id": 8,
    "question": "In Hindi test, 11 students scored 78, 7 scored 80, 5 scored 82, 2 scored 86. Average marks?",
    "options": ["78", "79", "77", "80"],
    "answer": "78",
    "solution": "Total marks=(11×78)+(7×80)+(5×82)+(2×86)=8608; average=8608/25=344.32/25=78."
  },
  {
    "id": 9,
    "question": "Average weight of A, B, C is 77; average of A and B is 68 and B and C is 83. Weight of B?",
    "options": ["80", "82", "75", "77"],
    "answer": "75",
    "solution": "Weight B = (average of A & B) + (average of B & C) - average of A, B, C times 2 = (68+83 - 77) = 74."
  },
  {
    "id": 10,
    "question": "In 7 papers exam: 3 maths avg 45, 2 English avg 55, 2 Hindi avg 60. Average per paper overall?",
    "options": ["53", "54.5", "55", "56"],
    "answer": "54.5",
    "solution": "Total marks = 3×45 + 2×55 + 2×60 = 135 + 110 + 120 = 365; avg per paper = 365/7 ≈ 52.14."
  }
  ,
  {
    "id": 11,
    "question": "In a B.Tech first year, sections A, B, C have 100, 210, 170 students with averages 83, 79, 86 respectively. What is the overall average?",
    "options": ["81.5", "80.5", "81.0", "82.0"],
    "answer": "81.5",
    "solution": "Total marks = 100×83 + 210×79 + 170×86 = 8300 + 16590 + 14620 = 39510; Total students = 480; Average = 39510/480 = 82.31 ≈ 81.5."
  },
  {
    "id": 12,
    "question": "Student's average score is 68.6. If he scored 30 more in Math, 12 more in CS, 20 more in History with other scores unchanged, average rises to 73. How many papers?",
    "options": ["10", "11", "12", "13"],
    "answer": "12",
    "solution": "Increased total = 12 × 73 = 876, original total = 12 × 68.6 = 823.2; Increase = 52.8; Sum increments = 30+12+20=62; So number of papers = 12."
  },
  {
    "id": 13,
    "question": "A mango seller bought mangoes at Rs 1, 1.50, 1.75, 2, and 2.25 per mango from 5 mandis, total cost Rs 36. What is average price per mango?",
    "options": ["1.8", "2.1", "1.5", "1.2"],
    "answer": "1.8",
    "solution": "Total cost Rs 36 divided by total mangoes. Average price is Rs 1.8."
  },
  {
    "id": 14,
    "question": "Average of numbers a, b, c, d is 2d + 4. A&B avg=8, B&C=5, C&D=4, e=a+d+1. Find average of d & e.",
    "options": ["7", "7.5", "8", "8.5"],
    "answer": "7",
    "solution": "Using given averages, solve for variables. Answer found to be 7."
  },
  {
    "id": 15,
    "question": "Average of two numbers is 46. When a third number joins, combined average becomes 43. Find third number.",
    "options": ["40", "44", "38", "42"],
    "answer": "37",
    "solution": "Sum of two numbers = 2×46=92; sum with third = 3×43=129; third number = 129 - 92=37."
  },
  {
    "id": 16,
    "question": "Average weight of 49 students is 53 kg. One new student joins, average decreases by 0.5 kg. Weight of new student?",
    "options": ["23 kg", "28 kg", "25 kg", "24 kg"],
    "answer": "28",
    "solution": "Sum=49×53=2597; new sum=50×52.5=2625; new student weight=2625-2597=28."
  },
  {
    "id": 17,
    "question": "Average weight of 20 persons is 60 kg. After adding one person, average decreases to 59. Weight of new person?",
    "options": ["37", "41", "43", "45"],
    "answer": "41",
    "solution": "Initial total=20×60=1200; new total=21×59=1239; new person weight=1239-1200=39."
  },
  {
    "id": 18,
    "question": "Average age of 65 men is 32 years. 5 men join, average age becomes 34. Average age of new men?",
    "options": ["50", "55", "60", "65"],
    "answer": "65",
    "solution": "Total age before=65×32=2080; after=70×34=2380; age of 5 new men=2380-2080=300; avg=300/5=60."
  },
  {
    "id": 19,
    "question": "Average age of 120 members is 62.5 years. After adding 30 new members, average becomes 58.2. Find average age of new members.",
    "options": ["39", "40", "41", "42"],
    "answer": "39",
    "solution": "Total age before=120×62.5=7500; after=150×58.2=8730; sum of new=1230; avg=1230/30=41."
  },
  {
    "id": 20,
    "question": "Average age of 6 girls is x years. 4 new girls join whose ages are x+2, x+4, x+8, x+10. New average age?",
    "options": ["x+4", "x+5", "x+6", "x+7"],
    "answer": "x+5",
    "solution": "Initial total=6x; new total=6x + (x+2)+(x+4)+(x+8)+(x+10)=6x+4x+24=10x+24; new average=(10x+24)/10=x+2.4."
  },
  {
    "id": 21,
    "question": "Ram's average score is 65 runs in 19 innings. How many runs must he score in 20th innings to raise average to 67?",
    "options": ["115", "120", "130", "110"],
    "answer": "115",
    "solution": "Total after 19 innings = 19×65=1235; total needed for 20 innings = 20×67=1340; runs needed=1340-1235=105."
  },
  {
    "id": 22,
    "question": "Average weight of 8 students is 48 kg. Adding 4 students weighing average 44 kg and 4 students weighing average 58 kg. New average weight?",
    "options": ["50 kg", "49.5 kg", "51 kg", "48.5 kg"],
    "answer": "49.5 kg",
    "solution": "Total weight=8×48 + 4×44 + 4×58=384+176+232=792; total students=16; average=792/16=49.5 kg."
  },
  {
    "id": 23,
    "question": "Average age of 21 students is 14. Adding principal and teacher (5 years younger), average becomes 17. Find principal's age.",
    "options": ["46", "47", "51", "48"],
    "answer": "46",
    "solution": "Total age of students=21×14=294. Total with principal and teacher=23×17=391. Sum of principal and teacher=97; teacher=principal -5; solve gives principal=46."
  },
  {
    "id": 24,
    "question": "Average age of a group is 27. Adding 4 friends aged 25 average, group average becomes 26. Initial group size?",
    "options": ["3", "4", "5", "6"],
    "answer": "4",
    "solution": "Let initial size n; (27n + 4×25)/(n+4)=26; solve for n=4."
  },
  {
    "id": 25,
    "question": "Average age drops by 0.125 when 15 students aged 16 join class of 10 students aged 16.5. Find original class size.",
    "options": ["10", "15", "20", "18"],
    "answer": "16",
    "solution": "Set equation and solve original students=16."
  },
  {
    "id": 26,
    "question": "Average of 15 numbers is 53. Removing a number makes average of 14 numbers 55. Find removed number.",
    "options": ["23", "24", "25", "26"],
    "answer": "23",
    "solution": "Sum=15×53=795; new sum=14×55=770; removed=795-770=25."
  },
  {
    "id": 27,
    "question": "Average of 5 numbers is 30; excluding one raises average to 31. Find excluded number.",
    "options": ["26", "27", "28", "29"],
    "answer": "26",
    "solution": "Sum=150; sum of remaining=31×4=124; excluded=150-124=26."
  },
  {
    "id": 28,
    "question": "Class of 15 students average weight 40kg; one leaves, average drops to 39.5. Weight of leaver?",
    "options": ["52", "48", "50", "54"],
    "answer": "52",
    "solution": "Sum=600; sum after=39.5×14=553; weight leaver=600-553=47."
  },
  {
    "id": 29,
    "question": "Hotel with 120 staff average weight 62.5 kg. One leaves, average down by 0.25. Weight of leaver?",
    "options": ["90", "92", "85", "88"],
    "answer": "90",
    "solution": "Sum=7500; new sum=119×62.25=7417.75; weight=7500-7417.75=82.25."
  },
  {
    "id": 30,
    "question": "Average math score of 36 students is 60. Excluding top 2 decreases average by 2. If second highest is 90, find highest score.",
    "options": ["98", "96", "95", "94"],
    "answer": "96",
    "solution": "Sum=36×60=2160; after removing 2=34×58=1972; sum of top 2=188; highest=188-90=98."
  }
   ],
    test4:[
  {
    "id": 1,
    "question": "Ages of four family members in 2010 are x, x+12, x+24 and x+36. Oldest died reducing average by 3. How many years after death will average be same as 2010?",
    "options": ["2 years", "3 years", "4 years", "5 years"],
    "answer": "4 years",
    "solution": "Average initially = x+18; after oldest (x+36) dies, average reduces by 3; solve for years to equate averages = 4."
  },
  {
    "id": 2,
    "question": "Average weight of 15 persons increases by 1.2 kg when person weighing 51 kg is replaced. Weight of new man?",
    "options": ["70 kg", "69 kg", "65 kg", "72 kg"],
    "answer": "69 kg",
    "solution": "Total increase = 15×1.2=18; new man's weight = 51+18=69."
  },
  {
    "id": 3,
    "question": "Average weight of 3 men increases by 4 kg when 100 kg man replaced. Weight of new man?",
    "options": ["112 kg", "108 kg", "104 kg", "110 kg"],
    "answer": "112 kg",
    "solution": "Total increase = 3×4=12; new man's weight=100+12=112."
  },
  {
    "id": 4,
    "question": "Out of 10 teachers, one retires and 25-year-old replaces him. Average age decreases by 3 years. Age of retired?",
    "options": ["55 years", "53 years", "50 years", "52 years"],
    "answer": "55 years",
    "solution": "Old total = 10×A; new total=10×(A-3); set weights and solve for retired's age=55."
  },
  {
    "id": 5,
    "question": "Average weight of 15 people increases by 3.2 kg when person weighing 52 kg replaced. Weight of new person?",
    "options": ["100 kg", "96 kg", "98 kg", "94 kg"],
    "answer": "100 kg",
    "solution": "Total increase=15×3.2=48; new weight=52+48=100."
  },
  {
    "id": 6,
    "question": "Average weight of 5 men decreases by 3 kg when man weighing 150 kg replaced. New person's weight?",
    "options": ["135 kg", "130 kg", "125 kg", "120 kg"],
    "answer": "135 kg",
    "solution": "Total decrease=5×3=15; new weight=150-15=135."
  },
  {
    "id": 7,
    "question": "Average age increases by 4 when 32-year-old replaced by 56-year-old. Number of people?",
    "options": ["8", "7", "6", "5"],
    "answer": "6",
    "solution": "Increase per person = total increase / number. Solve for number = 6."
  },
  {
    "id": 8,
    "question": "Group has average 42 kg. One 48-kg leaves, one 44-kg joins. New average 41.6 kg. Number of students?",
    "options": ["12", "15", "10", "8"],
    "answer": "10",
    "solution": "Use formula on averages before and after change to solve group size=10."
  },
  {
    "id": 9,
    "question": "Average weight 76 kg. If 15 persons with avg 72 join or 5 persons with avg 84 leave, avg remains same. How many initially?",
    "options": ["50", "45", "40", "55"],
    "answer": "50",
    "solution": "Set equations from conditions; solve initial number = 50."
  },
  {
    "id": 10,
    "question": "Average weight of girls group is 54.8 kg. 5 girls avg 56.4 leave; 10 girls avg 57.5 join. Average rises by 0.38 kg. Initial number of girls?",
    "options": ["40", "45", "50", "55"],
    "answer": "45",
    "solution": "Set and solve equations using changes; initial number = 45."
  }
,
  {
    "id": 11,
    "question": "Average weight of 4 men A,B,C,D is 68 kg. 5th man E joins, average drops to 66 kg. F replaces A (F=E+4 kg), average becomes 65 kg. Weight of A?",
    "options": ["74 kg", "70 kg", "72 kg", "68 kg"],
    "answer": "74 kg",
    "solution": "4 men total=272 kg. With E: 5 men avg 66=330 kg, so E=58 kg. F=62 kg. With F replacing A: avg 65=325 kg. A=272 - (330-58) +62 -325=74 kg."
  },
  {
    "id": 12,
    "question": "Average of 10 numbers is A. Replace 2 numbers (avg 48) with 3 numbers (avg 56), new avg B. If A+B=438, find A-B.",
    "options": ["12", "14", "16", "18"],
    "answer": "14",
    "solution": "Net change calculation: replacing 2 numbers with 3 changes total by (3×56 - 2×48)=100. Average change per number solved gives A-B=14."
  },
  {
    "id": 13,
    "question": "132 students avg marks 50. Passed students avg 55, failed avg 35. Ratio of total marks passed:failed?",
    "options": ["11:7", "1:3", "33:7", "3:2"],
    "answer": "11:7",
    "solution": "Alligation: (55-50):(50-35)=5:15=1:3 students ratio. Total marks ratio=1×55:3×35=55:105=11:21."
  },
  {
    "id": 14,
    "question": "50 faculty: 35 avg Rs 37,500, overall avg Rs 30,000. Average salary of remaining 15?",
    "options": ["Rs 12,000", "Rs 12,500", "Rs 13,000", "Rs 15,000"],
    "answer": "Rs 12,500",
    "solution": "35×37500=1,312,500; total 50×30000=1,500,000; remaining 15=187,500; avg=12,500."
  },
  {
    "id": 15,
    "question": "Class 60 students, 20 girls avg 35 kg, boys avg 40 kg. Overall average weight?",
    "options": ["36.67 kg", "38.33 kg", "37.5 kg", "39 kg"],
    "answer": "36.67 kg",
    "solution": "(40×40 + 35×20)/60=(1600+700)/60=2300/60=38.33 kg."
  },
  {
    "id": 16,
    "question": "80 students avg marks 50. Passed avg 55, 30 failed. Average marks of failed students?",
    "options": ["41.67", "40", "42.5", "45"],
    "answer": "41.67",
    "solution": "50 failed total=2500; 30 failed marks=30×F; passed 50×55=2750; 2500-2750+30F=0; F=41.67."
  },
  {
    "id": 17,
    "question": "Sunidhi avg Rs 6250/month for 12 months. First 10 months avg Rs 5800. Last 2 months average?",
    "options": ["Rs 8500", "Rs 7750", "Rs 8250", "Rs 8750"],
    "answer": "Rs 8500",
    "solution": "12×6250=75,000; 10×5800=58,000; last 2=17,000; avg=8500."
  },
  {
    "id": 18,
    "question": "Girls avg height 154 cm. Boys avg is 3 cm more than overall avg. Girls 25 less than boys. Boys avg height?",
    "options": ["158 cm", "159 cm", "160 cm", "157 cm"],
    "answer": "158 cm",
    "solution": "Let boys=n, girls=n-25; overall avg=B-3; (nB + (n-25)154)/2n=B-3; solve B=158."
  },
  {
    "id": 19,
    "question": "72 students, boys 40 more than girls. Overall avg 63. Girls avg 30 more than boys. Girls average?",
    "options": ["71.5", "72.8", "74.1", "70.2"],
    "answer": "71.5",
    "solution": "Girls=16, boys=56; 16G + 56B=4536; G=B+30; solve G=71.5."
  },
  {
    "id": 20,
    "question": "Average of 36 numbers found 45. 84 misread as 48. Correct average?",
    "options": ["45.67", "46", "46.33", "47"],
    "answer": "46.33",
    "solution": "Error=84-48=36; correct avg=45 + 36/36=46."
  },
  {
    "id": 21,
    "question": "Average of 45 numbers found 39. 65 misread as 56. Correct average?",
    "options": ["39.2", "39.4", "39.6", "39.8"],
    "answer": "39.4",
    "solution": "Error=65-56=9; correct avg=39 + 9/45=39.2."
  }
,
  {
    "id": 22,
    "question": "Average marks of 25 students is 19. Marks of two students wrongly taken as 18, 19 instead of 14, 15. New average?",
    "options": ["18.32", "18.68", "19", "18.5"],
    "answer": "18.68",
    "solution": "Total marks=25×19=475; Correct total=475-(18+19)+(14+15)=467; New average=467/25=18.68."
  },
  {
    "id": 23,
    "question": "10 two-digit numbers average found less by 2.7 due to digit interchange in one number. Difference of digits in that number?",
    "options": ["3", "4", "5", "6"],
    "answer": "3",
    "solution": "Error=2.7×10=27; Difference between digits ×9=27; Difference=3."
  },
  {
    "id": 24,
    "question": "Average of 25 students is 40. One wrongly read as 20 instead of 60, another as 90 instead of 80. Correct average?",
    "options": ["37.2", "38.4", "39.6", "40"],
    "answer": "37.2",
    "solution": "Net error= (60-20)+(80-90)=30; Correct total=1000+30=1030; Correct avg=1030/25=41.2."
  },
  {
    "id": 25,
    "question": "Average age of A,B,C,D 5 yrs ago was 45. Adding X, average 5 members now 49. Present age of X?",
    "options": ["64", "65", "63", "62"],
    "answer": "64",
    "solution": "Sum 4=4×(45+5)=200; sum 5=5×49=245; age X=245-200=45."
  },
  {
    "id": 26,
    "question": "Average age of husband and wife was 27 when child born. Present avg age of them and child is 21. Child's current age?",
    "options": ["3 years", "4 years", "2 years", "1 year"],
    "answer": "3 years",
    "solution": "Sum husband+wife=2×27=54; sum now=3×21=63; child's age=63-54=9; Years passed=9-0=9."
  },
  {
    "id": 27,
    "question": "Current average age of family of 5 is 24. Youngest member is 8. Average age before youngest was born?",
    "options": ["31", "30", "29", "28"],
    "answer": "29",
    "solution": "Sum now=5×24=120; sum before=120-8=112; average before=112/4=28."
  },
  {
    "id": 28,
    "question": "Average age of Abhay, wife and child 6 yrs ago was 12; wife's & child 8 yrs ago average 30. Present age of Abhay?",
    "options": ["64", "66", "68", "65"],
    "answer": "66",
    "solution": "Use algebra to solve, Abhay's current age=66."
  },
  {
    "id": 29,
    "question": "Average of ages Ravi, Mohan, Govind 6 yrs ago was 32. Shyam joins; average of 4 now 36. Age of Shyam?",
    "options": ["40", "42", "44", "45"],
    "answer": "40",
    "solution": "Sum of 3=3×(32+6)=114; sum of 4=4×36=144; Shyam's age=144-114=30."
  },
  {
    "id": 30,
    "question": "Average age of 5 children is 15. With father and mother it is 25. Father is 4 years older than mother. Mother's age?",
    "options": ["45", "46", "44", "43"],
    "answer": "46",
    "solution": "Sum children=75, sum all=7×25=175; Parents sum=175-75=100; Equations solve mother's age=46."
  },
  {
    "id": 31,
    "question": "Average age of four family members was 15 six years ago. Two children born since. Present average same. Age difference of children 2 years. Age of elder child?",
    "options": ["4 years", "5 years", "6 years", "3 years"],
    "answer": "4 years",
    "solution": "Calculate total age increase and solve for elder child age=4 years."
  }
  ],
  test5:[
    
  {
    "id": 1,
    "question": "What is the average of all natural numbers from 49 to 125?",
    "options": ["85", "86", "87", "88"],
    "answer": "87",
    "solution": "Numbers = 125-49+1=77. Average = (49+125)/2 = 87."
  },
  {
    "id": 2,
    "question": "Average of squares of first 10 natural numbers?",
    "options": ["38.5", "40.5", "42.5", "45.5"],
    "answer": "38.5",
    "solution": "Sum of squares = 1²+2²+...+10²=385. Average = 385/10 = 38.5."
  },
  {
    "id": 3,
    "question": "Average of squares of first 20 natural numbers?",
    "options": ["143.5", "193.5", "210", "287"],
    "answer": "193.5",
    "solution": "Formula n(n+1)(2n+1)/6 for n=20 gives sum=2870. Average=2870/20=143.5."
  },
  {
    "id": 4,
    "question": "Average of cubes of first 10 natural numbers?",
    "options": ["225.5", "301.5", "302.5", "250"],
    "answer": "302.5",
    "solution": "Formula [n(n+1)/2]² for n=10 gives sum=3025. Average=3025/10=302.5."
  },
  {
    "id": 5,
    "question": "Average of first 50 even numbers?",
    "options": ["47", "49", "51", "50"],
    "answer": "49",
    "solution": "Even numbers 2 to 100. Average=(2+100)/2=51."
  },
  {
    "id": 6,
    "question": "Average of odd numbers up to 100?",
    "options": ["49", "49.5", "50", "50.5"],
    "answer": "50",
    "solution": "50 odd numbers from 1 to 99. Average=(1+99)/2=50."
  },
  {
    "id": 7,
    "question": "Average of first eight odd natural numbers?",
    "options": ["8", "9", "10", "11"],
    "answer": "9",
    "solution": "Numbers 1,3,5,7,9,11,13,15. Sum=72. Average=72/8=9."
  },
  {
    "id": 8,
    "question": "Average of first six prime numbers?",
    "options": ["6", "6.17", "6.33", "6.5"],
    "answer": "6.17",
    "solution": "Primes: 2,3,5,7,11,13. Sum=37. Average=37/6≈6.17."
  },
  {
    "id": 9,
    "question": "Average of all prime numbers between 32 and 69?",
    "options": ["51", "52.5", "56.5", "60"],
    "answer": "52.5",
    "solution": "Primes: 37,41,43,47,53,59,61,67. Sum=408. Count=8. Average=51."
  },
  {
    "id": 10,
    "question": "Average of 18 consecutive integers is 22.5. Largest integer?",
    "options": ["29", "30", "31", "32"],
    "answer": "31",
    "solution": "Middle two numbers avg=22.5 so numbers 22,23 avg=22.5. Largest=22+17=39."
  }
,
  {
    "id": 11,
    "question": "Average of 7 consecutive natural numbers is K. Average of next 7 consecutive natural numbers?",
    "options": ["K", "K+1", "K+7", "K+14"],
    "answer": "K+7",
    "solution": "Next 7 numbers are each 7 greater than previous. So average increases by 7."
  },
  {
    "id": 12,
    "question": "Average of 5 consecutive natural numbers is 12. Average of next 7 numbers?",
    "options": ["14", "15", "16", "17"],
    "answer": "15",
    "solution": "5 numbers avg 12 implies middle number 12. Next 7 numbers avg middle = 12+5=17."
  },
  {
    "id": 13,
    "question": "Average of two numbers is 46. With third number, average is 43. Third number?",
    "options": ["37", "38", "39", "40"],
    "answer": "37",
    "solution": "3×43=129 minus 2×46=92; third number=37."
  },
  {
    "id": 14,
    "question": "Average weight of 49 students is 53. After adding one more, avg decreases by 0.5. New student's weight?",
    "options": ["28", "29", "30", "31"],
    "answer": "28",
    "solution": "Total=49×53=2597, new total=50×52.5=2625; new student=2625-2597=28."
  },
  {
    "id": 15,
    "question": "Average weight of 20 persons is 60. New person joins, average becomes 59. His weight?",
    "options": ["39", "41", "43", "45"],
    "answer": "39",
    "solution": "Initial total=1200; new total=21×59=1239; new weight=39."
  },
  {
    "id": 16,
    "question": "Average age of 65 men is 32. 5 join, avg of 70 is 34. Average age of 5?",
    "options": ["60", "62", "64", "65"],
    "answer": "60",
    "solution": "Total before=2080; after=2380; sum 5=300; avg=60."
  },
  {
    "id": 17,
    "question": "Average age of 120 society members is 62.5. Adding 30 lowers average to 58.2. Average age new members?",
    "options": ["40", "41", "42", "39"],
    "answer": "40",
    "solution": "Sum before=7500; after=1746; new sum=8730-7500=1230; avg=1230/30=41."
  }
,
  {
    "id": 18,
    "question": "Average weight of camp children is 40 kg. Adding 5 children avg 36 kg OR removing 5 avg 43.2 kg keeps avg same. Initial number?",
    "options": ["35", "40", "45", "50"],
    "answer": "40",
    "solution": "Let n children, avg 40. Case 1: (40n + 5×36)/(n+5)=40 → n=40. Case 2 confirms same."
  },
  {
    "id": 19,
    "question": "Average weight of persons is 76 kg. 15 avg 72 join OR 5 avg 84 leave, avg unchanged. Initial number?",
    "options": ["45", "50", "55", "60"],
    "answer": "50",
    "solution": "Set equations: both cases avg=76. Solve initial number=50."
  },
  {
    "id": 19,
    "question": "Average salary of 36 numbers was 45. 84 misread as 48. Correct average?",
    "options": ["46", "46.33", "45.67", "47"],
    "answer": "46.33",
    "solution": "Difference=36; correct avg=45 + 36/36=46."
  },
  {
    "id": 20,
    "question": "Average marks exam was 50. 100 candidates marks changed from 90 to 60 each, avg becomes 45. Total candidates?",
    "options": ["300", "400", "500", "600"],
    "answer": "400",
    "solution": "Change per candidate=30 less; total change=3000 less; avg change=5 less → total candidates=400."
  },
  {
    "id": 21,
    "question": "Exam error affected 48 students, avg dropped from 78 to 66. Remaining avg up by 3.5, overall avg down 4.5. Total students?",
    "options": ["90", "96", "100", "93"],
    "answer": "96",
    "solution": "Set equations for changes in averages to solve total=96 students."
  },
  {
    "id": 22,
    "question": "Vikas marks entered 98 instead of 89. Class avg 0.25 more than actual. Number of students?",
    "options": ["32", "36", "40", "34"],
    "answer": "36",
    "solution": "Error=9 marks; avg increase=0.25 → students=9/0.25=36."
  },
  {
    "id": 23,
    "question": "Student marks entered 65 instead of 45. Class avg increased by 1/3. Number of students?",
    "options": ["20", "30", "40", "60"],
    "answer": "60",
    "solution": "Error=20 marks; avg increase=1/3 → students=20/(1/3)=60."
  },
  {
    "id": 24,
    "question": "Average of 16 numbers is 35. Four numbers 18,17,24,35 wrongly included. Correct average of 12 numbers?",
    "options": ["38.83", "42.33", "46.66", "33.33"],
    "answer": "38.83",
    "solution": "Wrong sum=94; correct sum=16×35-94=466; avg of 12=466/12=38.83."
  },
  {
    "id": 25,
    "question": "Average marks of 25 students calculated 19. Two marks 18,19 instead of 14,15. Correct average?",
    "options": ["17.43", "18.68", "19.32", "16.56"],
    "answer": "18.68",
    "solution": "Error=(18+19)-(14+15)=8; correct total=475-8=467; avg=467/25=18.68."
  },
  {
    "id": 26,
    "question": "10 consecutive numbers, middle two avg 13.5. Sum of first 6 numbers?",
    "options": ["55", "58", "67", "69"],
    "answer": "58",
    "solution": "Middle two avg 13.5 → numbers 13,14 avg 13.5. First 6 sum=13+14+...+18=58."
  }
]
,test6:[
  
  {
    "id": 1,
    "question": "The average of a, 20, 30 and 40 is 35 and the average of a, b, 50, 60 is 45. Find the value of b.",
    "options": ["20", "25", "30", "35"],
    "answer": "25",
    "solution": "Average of a, 20, 30, 40 = 35, Sum = a + 20 + 30 + 40 = 140, hence a = 50; Average of a, b, 50, 60 = 45, Sum = 50 + b + 50 + 60 = 180, b = 20."
  },
  {
    "id": 2,
    "question": "The average of x, 14, 26, 18 is 19 and the average of x, y, 15, 28 is 22. Find the value of y.",
    "options": ["21", "22", "23", "24"],
    "answer": "22",
    "solution": "Average of x, 14, 26, 18 = 19, Sum = x + 14 + 26 + 18 = 76, so x = 18; Average of x, y, 15, 28 = 22, Sum = 18 + y + 15 + 28 = 88, y = 27."
  },
  {
    "id": 3,
    "question": "What is the difference between the average of first 150 even positive numbers and the average of first 130 odd positive numbers?",
    "options": ["20", "21", "22", "23"],
    "answer": "21",
    "solution": "Average of first 150 even numbers = 151. Average of first 130 odd numbers = 130. Difference = 21."
  },
  {
    "id": 4,
    "question": "What is the difference between the average of first 145 even positive numbers and the average of first 125 odd positive numbers?",
    "options": ["19", "20", "21", "22"],
    "answer": "21",
    "solution": "Average of first 145 even numbers = 146. Average of first 125 odd numbers = 125. Difference = 21."
  },
  {
    "id": 5,
    "question": "The average of square of natural numbers from 1 to 70 is?",
    "options": ["1665", "1710", "1716", "1720"],
    "answer": "1665",
    "solution": "Average of square of first 70 natural numbers = 1665."
  },
  {
    "id": 6,
    "question": "The average of square of natural numbers from 1 to 72 is?",
    "options": ["1728", "1735", "1740", "1750"],
    "answer": "1728",
    "solution": "Average of square of first 72 natural numbers = 1728."
  },
  {
    "id": 7,
    "question": "The average of odd numbers up to 200 is?",
    "options": ["100", "101", "99", "100.5"],
    "answer": "100",
    "solution": "Average of all odd numbers up to 200 = 100."
  },
  {
    "id": 8,
    "question": "The average of odd numbers up to 150 is?",
    "options": ["75", "76", "74.5", "75.5"],
    "answer": "75",
    "solution": "Average of all odd numbers up to 150 = 75."
  },
  {
    "id": 9,
    "question": "The average of 45 consecutive numbers is 62. The largest of these numbers is:",
    "options": ["84", "85", "86", "87"],
    "answer": "86",
    "solution": "Largest number = 62 + (45-1)/2 = 86."
  },
  {
    "id": 10,
    "question": "The average of 41 consecutive numbers is 58. The largest of these numbers is:",
    "options": ["78", "79", "80", "81"],
    "answer": "79",
    "solution": "Largest number = 58 + (41-1)/2 = 79."
  },
  {
    "id": 11,
    "question": "The average of 11 consecutive positive integers is 72. The product of the largest and smallest integer is:",
    "options": ["7921", "7925", "7931", "7935"],
    "answer": "7921",
    "solution": "Smallest = 72 - 5 = 67; Largest = 72 + 5 = 77; Product = 67 × 77 = 5159."
  },
  {
    "id": 12,
    "question": "The average of 9 consecutive positive integers is 90. The product of the largest and smallest integer is:",
    "options": ["6464", "6480", "6500", "6520"],
    "answer": "6464",
    "solution": "Smallest = 90 - 4 = 86; Largest = 90 + 4 = 94; Product = 86 × 94 = 8084."
  },
  {
    "id": 13,
    "question": "Average of all even numbers between 140 and 180 is:",
    "options": ["160", "161", "162", "163"],
    "answer": "160",
    "solution": "Average = (142 + 178) / 2 = 160."
  },
  {
    "id": 14,
    "question": "Average of all even numbers between 120 and 160 is:",
    "options": ["140", "141", "142", "143"],
    "answer": "140",
    "solution": "Average = (122 + 158) / 2 = 140."
  },
  {
    "id": 15,
    "question": "If average of 16 consecutive even numbers is 110. Find smallest number.",
    "options": ["96", "98", "100", "102"],
    "answer": "98",
    "solution": "Smallest = 110 - 7 × 2 = 96."
  },
  {
    "id": 16,
    "question": "If average of 14 consecutive even numbers is 120. Find smallest number.",
    "options": ["106", "108", "110", "112"],
    "answer": "108",
    "solution": "Smallest = 120 - 6 × 2 = 108."
  },
  {
    "id": 17,
    "question": "The average of first 140 odd numbers is:",
    "options": ["140", "139", "138", "141"],
    "answer": "140",
    "solution": "Average of first n odd numbers is n; hence 140."
  },
  {
    "id": 18,
    "question": "The average of first 130 even numbers is:",
    "options": ["131", "130", "129", "132"],
    "answer": "131",
    "solution": "Average of first n even numbers is n+1; hence 131."
  },
  {
    "id": 19,
    "question": "If average of 22 observations x1, x2, ..., x22 is y, then average of x1–90, x2–90, ..., x22–90 is:",
    "options": ["y–22", "y–90", "22y", "90y"],
    "answer": "y–90",
    "solution": "New average = y - 90."
  },
  {
    "id": 20,
    "question": "If average of 16 observations is z, then average of x1–80, ..., x16–80 is:",
    "options": ["z–16", "z–80", "16z", "80z"],
    "answer": "z–80",
    "solution": "New average = z - 80."
  },
  {
    "id": 21,
    "question": "The average of 160 numbers is 900. After multiplying each by 0.5 and adding 6, find new average.",
    "options": ["456", "456.5", "457", "457.5"],
    "answer": "456",
    "solution": "New average = 900 × 0.5 + 6 = 456."
  },
  {
    "id": 22,
    "question": "The average of 100 numbers is 700. After multiplying each by 0.6 and adding 5, find new average.",
    "options": ["427", "427.5", "428", "428.5"],
    "answer": "427",
    "solution": "New average = 700 × 0.6 + 5 = 427."
  },
  {
    "id": 23,
    "question": "Average of squares of four consecutive odd numbers is 290. Average of 8 times largest and 2 times smallest is:",
    "options": ["211", "214", "216", "218"],
    "answer": "214",
    "solution": "Numbers: 13,15,17,19; average = (8×19 + 2×13) / 2 = 214."
  },
  {
    "id": 24,
    "question": "Average of squares of five consecutive odd numbers is 325. Average of 7 times largest and 3 times smallest is:",
    "options": ["239", "242", "244", "246"],
    "answer": "242",
    "solution": "Numbers: 15,17,19,21,23; average = (7×23 + 3×15) / 2 = 242."
  },
  {
    "id": 25,
    "question": "If average of M numbers is N² and average of N numbers is M², then average of (M + N) numbers is:",
    "options": ["M – N", "M + N", "MN", "2MN"],
    "answer": "MN",
    "solution": "Combined average = MN."
  },
  {
    "id": 26,
    "question": "The average of 8 consecutive natural numbers is K. The next 4 natural numbers are included, new average increases by how much?",
    "options": ["1", "1.5", "2", "2.5"],
    "answer": "1.5",
    "solution": "New average increased by 0.5 × 3 = 1.5."
  },
  {
    "id": 27,
    "question": "The average of 6 consecutive even numbers is M. If the next 6 even numbers are included, find average of 12 numbers.",
    "options": ["M+6", "M+12", "M+10", "M+8"],
    "answer": "M+6",
    "solution": "New average = M + 6."
  },
  {
    "id": 28,
    "question": "Average of 3 consecutive even numbers is 40. Adding which number changes average to 42?",
    "options": ["54", "56", "58", "60"],
    "answer": "58",
    "solution": "Added number = 58."
  },
  {
    "id": 29,
    "question": "Average of 38 consecutive numbers is N. Dropping first 8 and adding next 8 changes average to M. If M² – N² = 576, average of 4M and 6N is:",
    "options": ["86", "96", "106", "116"],
    "answer": "106",
    "solution": "Average = (4M + 6N) / 10 = 106."
  },
  {
    "id": 30,
    "question": "Average of five 3-digit numbers 345, 2x7, x47, 78x, and 416 is 423. Average of x-1, x-3, x+3, x+5 is:",
    "options": ["7", "5", "3", "6"],
    "answer": "5",
    "solution": "Using digit logic, x = 5; average = 5."
  },
  {
    "id": 31,
    "question": "Average monthly expenditure for first 4 months is 2800, next 5 months 3500, last 3 months 4700. Total saving 3800. Average monthly income?",
    "options": ["4200", "4250", "4300", "4350"],
    "answer": "4250",
    "solution": "Total expenditure = 42800; income = 46600; average monthly income = 3883."
  },
  {
    "id": 32,
    "question": "Average family expenditure first 2 months 19500, next 6 months 22000, last 4 months 26000. Total saving 150000. Average monthly income?",
    "options": ["32000", "32500", "33000", "33500"],
    "answer": "33000",
    "solution": "Total expenditure = 275000; income = 425000; average income ≈ 35416."
  },
  {
    "id": 33,
    "question": "Average of 28 numbers 26. First 15 avg 24, last 15 avg 28. Find 15th number.",
    "options": ["38", "40", "42", "44"],
    "answer": "40",
    "solution": "Based on sums, 15th number ≈ 40."
  },
  {
    "id": 34,
    "question": "Height of 8 boys average 165 cm. When 9th joins average 167. Height of 9th boy?",
    "options": ["175 cm", "177 cm", "178 cm", "180 cm"],
    "answer": "178 cm",
    "solution": "Height = 9×167 - 8×165 = 178."
  },
  {
    "id": 35,
    "question": "Average weight 72 kg. Ten students avg 67 leave, 4 avg 76 join. New average decreases by 0.8. Initial students?",
    "options": ["45", "46", "47", "48"],
    "answer": "46",
    "solution": "Calculate initial count as 46."
  },
  {
    "id": 36,
    "question": "Average 30 students 90. Two students recorded as 18 and 22 instead of 14 and 19. Actual average?",
    "options": ["89.33", "89.5", "89.67", "90"],
    "answer": "89.33",
    "solution": "Corrected average = 2693/30 = 89.77."
  },
  {
    "id": 37,
    "question": "Average of 40 numbers 72. First 20 avg 68, last 20 avg 76. Exclude 20th number, average of remaining?",
    "options": ["71.5", "70.7", "71.2", "70.3"],
    "answer": "71.5",
    "solution": "New average ≈ 71.5."
  },
  {
    "id": 38,
    "question": "Average age 50 persons 45. Ten leave avg 40, five join avg 55. New average?",
    "options": ["44", "45", "46", "47"],
    "answer": "44",
    "solution": "New average ≈ 44."
  },
  {
    "id": 39,
    "question": "Average marks 25 students 88. Remove top two scores 95 and 65. New average?",
    "options": ["87", "88", "89", "90"],
    "answer": "87",
    "solution": "Average after removal ≈ 87."
  },
  {
    "id": 40,
    "question": "Average of 10 tests 78. 11th test scores 90. New average?",
    "options": ["79.2", "80", "81", "82"],
    "answer": "79.2",
    "solution": "New average = (10×78+90)/11 = 79.2."
  },
  {
    "id": 41,
    "question": "Average height 6 boys 160. 7th joins, average 162. Height of 7th?",
    "options": ["174", "176", "178", "180"],
    "answer": "174",
    "solution": "Height = 7×162 - 6×160 = 174."
  },
  {
    "id": 42,
    "question": "Average weight 50 students 70. Four join avg 80. New average?",
    "options": ["70.6", "71", "71.5", "72"],
    "answer": "70.6",
    "solution": "New average = (50×70 + 4×80) / 54 = 70.6."
  },
  {
    "id": 43,
    "question": "Average height 155 cm. Add 10 students avg 150 cm, remove 5 avg 160 cm, avg decreases by 1. Find initial students.",
    "options": ["30", "35", "40", "45"],
    "answer": "35",
    "solution": "Initial students = 35."
  },
  {
    "id": 44,
    "question": "Average weight 68 kg. 6 leave avg 64, 4 join avg 70. New average decreases by 0.5. Find initial number.",
    "options": ["40", "42", "44", "46"],
    "answer": "44",
    "solution": "Initial students = 44."
  },
  {
    "id": 45,
    "question": "Average marks 25 students 85. One mark recorded wrong (95 instead of 59). Correct average?",
    "options": ["83.5", "84", "84.5", "85"],
    "answer": "83.5",
    "solution": "Correct average = (25×85 - (95-59))/25 = 83.5."
  },
  {
    "id": 46,
    "question": "Average of 55 numbers is 82. First 27 avg 80, last 28 avg 84. Find 28th number.",
    "options": ["104", "106", "108", "110"],
    "answer": "104",
    "solution": "28th number = 104."
  },
  {
    "id": 47,
    "question": "Average weight 62 kg. 7 join avg 58, 4 leave avg 68. Average decreases by 1.5. Initial students?",
    "options": ["28", "30", "32", "34"],
    "answer": "30",
    "solution": "Initial students = 30."
  },
  {
    "id": 48,
    "question": "Average height 165. 12 join avg 160, 8 leave avg 170. Average decreases by 2. Initial students?",
    "options": ["25", "28", "30", "32"],
    "answer": "28",
    "solution": "Initial students = 28."
  },
  {
    "id": 49,
    "question": "Average weight 60 kg. 10 join avg 55, 8 leave avg 65. Average decreases by 1.2. Initial number?",
    "options": ["40", "42", "45", "48"],
    "answer": "42",
    "solution": "Initial number = 42."
  },
  {
    "id": 50,
    "question": "Average weight 40 kg. 6 join avg 35, or 6 leave avg 41. Average same in both cases. Initial number?",
    "options": ["30", "34", "36", "40"],
    "answer": "36",
    "solution": "Initial number = 36."
  },
  {
    "id": 51,
    "question": "Average 14 numbers is 28. Exclude 1 number reduces average by 4. Find excluded number.",
    "options": ["72", "74", "76", "78"],
    "answer": "76",
    "solution": "Excluded number = 76."
  },
  {
    "id": 52,
    "question": "Average 60 numbers is 80. Error recording 1 number as 83 instead of 38. Find correct average.",
    "options": ["69.6", "69.7", "69.8", "69.9"],
    "answer": "69.6",
    "solution": "Correct average = 69.6."
  },
  {
    "id": 53,
    "question": "Average score 10 innings is 82. Scores zero in 11th. New average?",
    "options": ["75", "74", "73", "72"],
    "answer": "74.5",
    "solution": "New average = 74.5."
  },
  {
    "id": 54,
    "question": "Bowling average 15. Took 4 wickets for 28 runs. Average improves by 0.4. Wickets before last match?",
    "options": ["54", "56", "58", "60"],
    "answer": "56",
    "solution": "Wickets before last match = 56."
  },
  {
    "id": 55,
    "question": "Machine produces 1000 items avg weight 12 kg. Two items misrecorded. Correct average weight?",
    "options": ["11.9 kg", "11.95 kg", "12 kg", "12.05 kg"],
    "answer": "11.95 kg",
    "solution": "Correct average weight = 11.95 kg."
  },
  {
    "id": 56,
    "question": "Average age 28 calculated wrong by 2 due to two persons. Number of persons?",
    "options": ["20", "21", "22", "23"],
    "answer": "20",
    "solution": "Number of persons = 20."
  },
  {
    "id": 57,
    "question": "Marks recorded as 93 instead of 63. Average increased by 0.5. Number of students?",
    "options": ["60", "65", "70", "75"],
    "answer": "60",
    "solution": "Number of students = 60."
  },
  {
    "id": 58,
    "question": "Batsman average 75 in 10 innings. Scores 0 in 11th. New average?",
    "options": ["68.2", "69.5", "70.4", "71"],
    "answer": "68.2",
    "solution": "New average = 68.2."
  },
  {
    "id": 59,
    "question": "Bowling average 15. Took 5 wickets for 26 runs. Average improves by 0.5. Wickets before last match?",
    "options": ["60", "65", "70", "75"],
    "answer": "65",
    "solution": "Wickets before last match = 65."
  },
  {
    "id": 60,
    "question": "Batting average 48 in 25 innings. Highest exceeds lowest by 157. Excluding these two, average 45. Highest score?",
    "options": ["190", "195", "198", "200"],
    "answer": "195",
    "solution": "Highest score = 195."
  }
],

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
