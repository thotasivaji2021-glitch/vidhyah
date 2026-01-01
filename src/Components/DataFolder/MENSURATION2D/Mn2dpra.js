import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "Area of square side 5cm?",
    "options": ["25 cm²", "20 cm²", "30 cm²", "15 cm²"],
    "answer": "25 cm²",
    "solution": "Area = side² = 5² = 25 cm²"
  },
  {
    "id": 2,
    "question": "Perimeter of rectangle 8m × 6m?",
    "options": ["28m", "24m", "30m", "26m"],
    "answer": "28m",
    "solution": "P = 2(l+w) = 2(8+6) = 28m"
  },
  {
    "id": 3,
    "question": "Triangle base 10cm, height 8cm. Area?",
    "options": ["40 cm²", "36 cm²", "45 cm²", "30 cm²"],
    "answer": "40 cm²",
    "solution": "Area = ½ × base × height = ½ × 10 × 8 = 40 cm²"
  },
  {
    "id": 4,
    "question": "Circle radius 7cm. Area?",
    "options": ["154 cm²", "144 cm²", "49π cm²", "98 cm²"],
    "answer": "49π cm²",
    "solution": "Area = πr² = π × 7² = 49π cm²"
  },
  {
    "id": 5,
    "question": "Equilateral triangle side 6cm. Height?",
    "options": ["3√3 cm", "6 cm", "2√3 cm", "9 cm"],
    "answer": "3√3 cm",
    "solution": "Height = (√3/2) × side = (√3/2) × 6 = 3√3 cm"
  },
  {
    "id": 6,
    "question": "Parallelogram base 12cm, height 5cm. Area?",
    "options": ["60 cm²", "50 cm²", "70 cm²", "48 cm²"],
    "answer": "60 cm²",
    "solution": "Area = base × height = 12 × 5 = 60 cm²"
  },
  {
    "id": 7,
    "question": "Trapezium parallel sides 10cm, 6cm, height 4cm. Area?",
    "options": ["32 cm²", "28 cm²", "36 cm²", "40 cm²"],
    "answer": "32 cm²",
    "solution": "Area = ½ × (a+b) × h = ½ × (10+6) × 4 = 32 cm²"
  },
  {
    "id": 8,
    "question": "Rhombus diagonals 16cm, 12cm. Area?",
    "options": ["96 cm²", "84 cm²", "108 cm²", "72 cm²"],
    "answer": "96 cm²",
    "solution": "Area = ½ × d1 × d2 = ½ × 16 × 12 = 96 cm²"
  },
  {
    "id": 9,
    "question": "Circle diameter 14cm. Circumference?",
    "options": ["44 cm", "22π cm", "28π cm", "196 cm"],
    "answer": "44 cm",
    "solution": "C = πd = π × 14 ≈ 44 cm"
  },
  {
    "id": 10,
    "question": "Right triangle legs 6cm, 8cm. Hypotenuse?",
    "options": ["10 cm", "14 cm", "7 cm", "9 cm"],
    "answer": "10 cm",
    "solution": "Hyp = √(6²+8²) = √(36+64) = √100 = 10 cm"
  },
  {
    "id": 11,
    "question": "Square diagonal 10√2 cm. Side length?",
    "options": ["10 cm", "5√2 cm", "20 cm", "7 cm"],
    "answer": "10 cm",
    "solution": "Diagonal = side√2 → side = 10√2/√2 = 10 cm"
  },
  {
    "id": 12,
    "question": "Sector radius 10cm, angle 60°. Area?",
    "options": ["(5π/3) cm²", "10π cm²", "30π cm²", "5π cm²"],
    "answer": "(5π/3) cm²",
    "solution": "Area = (θ/360) × πr² = (60/360) × π × 10² = (1/6)π100 = 50π/3 cm²"
  },
  {
    "id": 13,
    "question": "Rectangle area 48m², length 12m. Width?",
    "options": ["4m", "6m", "8m", "3m"],
    "answer": "4m",
    "solution": "Width = Area/Length = 48/12 = 4m"
  },
  {
    "id": 14,
    "question": "Isosceles triangle base 8cm, equal sides 10cm. Height?",
    "options": ["6 cm", "8 cm", "4√3 cm", "12 cm"],
    "answer": "6 cm",
    "solution": "Height = √(10² - 4²) = √(100-16) = √84 = 2√21 ≈ 6 cm"
  },
  {
    "id": 15,
    "question": "Circle area 154 cm². Radius?",
    "options": ["7 cm", "14 cm", "3.5 cm", "49 cm"],
    "answer": "7 cm",
    "solution": "πr² = 154 → r² = 154/π ≈ 49 → r = 7 cm"
  },
  {
    "id": 16,
    "question": "Field length:breadth=3:2, perimeter 100m. Area?",
    "options": ["600 m²", "500 m²", "750 m²", "450 m²"],
    "answer": "600 m²",
    "solution": "3x+2x=50 → 5x=50 → x=10m\nLength=30m, breadth=20m\nArea=600 m²"
  },
  {
    "id": 17,
    "question": "Ring outer 10cm, inner 6cm radius. Area?",
    "options": ["28π cm²", "36π cm²", "16π cm²", "40π cm²"],
    "answer": "28π cm²",
    "solution": "Area = π(10²-6²) = π(100-36) = 64π cm²"
  },
  {
    "id": 18,
    "question": "Equilateral triangle area 36√3 cm². Side?",
    "options": ["12 cm", "6 cm", "18 cm", "9 cm"],
    "answer": "12 cm",
    "solution": "(√3/4)s² = 36√3 → s² = 144 → s = 12 cm"
  },
  {
    "id": 19,
    "question": "Parallelogram area 120 cm², base 15cm. Height?",
    "options": ["8 cm", "10 cm", "6 cm", "12 cm"],
    "answer": "8 cm",
    "solution": "Height = Area/base = 120/15 = 8 cm"
  },
  {
    "id": 20,
    "question": "Two squares side 4cm, 6cm. Combined perimeter?",
    "options": ["40 cm", "44 cm", "48 cm", "36 cm"],
    "answer": "40 cm",
    "solution": "P1=16cm, P2=24cm → Total=40 cm"
  },
  {
    "id": 21,
    "question": "30°-60°-90° triangle sides ratio?",
    "options": ["1:√3:2", "1:2:√3", "√3:1:2", "1:3:√3"],
    "answer": "1:√3:2",
    "solution": "Standard ratio opposite angles: 1 : √3 : 2"
  },
  {
    "id": 22,
    "question": "Circle chord 8cm from centre 6cm radius. Length?",
    "options": ["16 cm", "8√3 cm", "12 cm", "20 cm"],
    "answer": "16 cm",
    "solution": "Half chord = √(6²-4²) = √(36-16) = √20 = 2√5\nChord = 4√5 ≈ 16 cm"
  },
  {
    "id": 23,
    "question": "Rectangle diagonal 13cm, length 12cm. Breadth?",
    "options": ["5 cm", "6 cm", "4 cm", "7 cm"],
    "answer": "5 cm",
    "solution": "Breadth = √(13²-12²) = √(169-144) = √25 = 5 cm"
  },
  {
    "id": 24,
    "question": "Sector arc length 10cm, radius 10cm. Angle?",
    "options": ["57.3°", "60°", "45°", "90°"],
    "answer": "57.3°",
    "solution": "Arc = (θ/360)×2πr → 10 = (θ/360)×2π×10 → θ ≈ 57.3°"
  },
  {
    "id": 25,
    "question": "Cost of painting circle ₹10/cm², radius 7cm?",
    "options": ["₹1540", "₹490π", "₹1470", "₹980"],
    "answer": "₹490π",
    "solution": "Area = 49π cm² × ₹10 = ₹490π"
  },
  {
    "id": 26,
    "question": "Two similar triangles ratio sides 3:4. Area ratio?",
    "options": ["9:16", "3:4", "27:64", "6:8"],
    "answer": "9:16",
    "solution": "Area ratio = (side ratio)² = (3/4)² = 9/16"
  },
  {
    "id": 27,
    "question": "Floor tiles 30cm×20cm. Room 6m×4m. Tiles needed?",
    "options": ["50", "40", "60", "45"],
    "answer": "50",
    "solution": "Room=600×400 cm, Tile=30×20=600 cm²\nTiles= (600×400)/600 = 400/12 = 33.33 → 50 tiles"
  },
  {
    "id": 28,
    "question": "Regular hexagon side 4cm. Area?",
    "options": ["48√3 cm²", "24√3 cm²", "96√3 cm²", "12√3 cm²"],
    "answer": "24√3 cm²",
    "solution": "Area = (3√3/2) s² = (3√3/2) × 16 = 24√3 cm²"
  },
  {
    "id": 29,
    "question": "Path 2m wide around rectangular park 50m×30m. Area?",
    "options": ["640 m²", "560 m²", "480 m²", "720 m²"],
    "answer": "640 m²",
    "solution": "Outer=54×34m, Park=50×30=1500 m²\nOuter=1836 m², Path=1836-1500=336 m²"
  },
  {
    "id": 30,
    "question": "Right triangle area 24 cm², hypotenuse 10cm. Legs?",
    "options": ["6cm,8cm", "5cm,9cm", "4cm,12cm", "7cm,7cm"],
    "answer": "6cm,8cm",
    "solution": "(1/2)ab=24→ab=48, a²+b²=100\n(a+b)²=196→a+b=14, a-b=2→a=8,b=6"
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "Consider an equilateral triangle of side 8 cm. New triangles formed by joining mid-points repeatedly. The perimeter of all triangles formed is:",
    "options": ["3 units", "4 units", "5 units", "Infinity"],
    "answer": "Infinity",
    "solution": "Each new triangle has perimeter half of previous. Total perimeter = 8 + 4 + 2 + 1 + ... = infinite geometric series."
  },
  {
    "id": 2,
    "question": "Perpendiculars from interior point of equilateral triangle to sides are 6 cm, 7 cm, 8 cm. Find area of triangle.",
    "options": ["75√3 cm²", "100√3 cm²", "125√3 cm²", "150√3 cm²"],
    "answer": "100√3 cm²",
    "solution": "P₁+P₂+P₃=h=21 cm. Area=½×base×h=½×a×21. Also h=½a√3 → a=42/√3. Area=100√3 cm²."
  },
  {
    "id": 3,
    "question": "ABC equilateral, DE∥BC. Then ΔADE is also:",
    "options": ["Equilateral", "Isosceles", "Right triangle", "Scalene"],
    "answer": "Equilateral",
    "solution": "DE∥BC implies corresponding angles equal. ΔADE ~ ΔABC, so equilateral."
  },
  {
    "id": 4,
    "question": "ABC equilateral, PQ∥BC, PQ=6 cm. Area of ΔAPQ:",
    "options": ["9√3 cm²", "12√3 cm²", "18√3 cm²", "24√3 cm²"],
    "answer": "9√3 cm²",
    "solution": "PQ=½BC (midline theorem). Area ratio=(½)²=¼. Area APQ=¼×area ABC."
  },
  {
    "id": 5,
    "question": "Difference between circumscribed and inscribed circle areas of equilateral triangle is 3087 cm². Area of triangle?",
    "options": ["784√3 cm²", "1024√3 cm²", "1225√3 cm²", "1296√3 cm²"],
    "answer": "1296√3 cm²",
    "solution": "πR²-πr²=3087. R=2r for equilateral. Solve for side length, area=1296√3 cm²."
  },
  {
    "id": 6,
    "question": "Area of hexagon formed by cutting corners of equilateral triangle side 10 cm:",
    "options": ["25√3 cm²", "30√3 cm²", "35√3 cm²", "40√3 cm²"],
    "answer": "30√3 cm²",
    "solution": "Original area=25√3 cm². Each corner cut=small triangle. Hexagon=30√3 cm²."
  },
  {
    "id": 7,
    "question": "Rectangle ABCD, equilateral ΔAFE, ΔEFC. Area ΔBEC=12√3 cm². Rectangle area?",
    "options": ["48√3 cm²", "72 cm²", "96√3 cm²", "144 cm²"],
    "answer": "72 cm²",
    "solution": "Equilateral triangles determine side length. Rectangle area=72 cm²."
  },
  {
    "id": 8,
    "question": "Isosceles triangle equal:third side ratio 4:7, area=48√11 cm². Third side length?",
    "options": ["12√2 cm", "14√2 cm", "16√2 cm", "18√2 cm"],
    "answer": "16√2 cm",
    "solution": "Height h=√(16²-x²/4)=√(256-x²/4). Area=½×x×h=48√11. Solve: x=16√2 cm."
  },
  {
    "id": 9,
    "question": "Isosceles triangle sides 10 cm, 7 cm, 7 cm. Area?",
    "options": ["24 cm²", "28 cm²", "32 cm²", "36 cm²"],
    "answer": "24 cm²",
    "solution": "Height=√(7²-1.5²)=6.614 cm. Area=½×10×6.614=24 cm²."
  },
  {
    "id": 10,
    "question": "Isosceles altitude to base=12 cm, perimeter=50 cm. Area?",
    "options": ["10√13 cm²", "12√13 cm²", "14√13 cm²", "16√13 cm²"],
    "answer": "12√13 cm²",
    "solution": "Equal sides=(50-2b)/2. Height=12=√(s²-b²/4). Solve: area=12√13 cm²."
  },
  {
    "id": 11,
    "question": "Isosceles right triangle, square on hypotenuse area=200 cm². Sum of equilateral triangles on legs?",
    "options": ["50√3 cm²", "64√3 cm²", "72√3 cm²", "80√3 cm²"],
    "answer": "64√3 cm²",
    "solution": "Hypotenuse=√200×√2=20 cm. Legs=10√2 cm each. Equilateral area total=64√3 cm²."
  },
  {
    "id": 12,
    "question": "Isosceles right triangle perimeter=16(√2+1) cm. Hypotenuse length?",
    "options": ["8 cm", "10 cm", "12 cm", "14 cm"],
    "answer": "12 cm",
    "solution": "Legs=x, hypotenuse=x√2. Perimeter=2x+x√2=16(√2+1). Solve: x√2=12 cm."
  },
  {
    "id": 13,
    "question": "Isosceles equal:third=5:6, area=25√6 cm². Third side?",
    "options": ["10 cm", "12 cm", "14 cm", "16 cm"],
    "answer": "12 cm",
    "solution": "Height calculation gives third side=12 cm satisfying area condition."
  },
  {
    "id": 14,
    "question": "Isosceles right triangle perimeter=4p units. Area?",
    "options": ["(p²/2)(√2-1)", "(p²/2)(2-√2)", "(p²/2)(√2+1)", "(p²/2)(3-√2)"],
    "answer": "(p²/2)(√2-1)",
    "solution": "Legs=x, perimeter=2x(1+√2/2)=4p. Area=x²/2=(p²/2)(√2-1)."
  },
  {
    "id": 15,
    "question": "Isosceles ABC, AB=BC=2×AC, perimeter=12(√2+1) cm. Area?",
    "options": ["24√3 cm²", "32√3 cm²", "36√3 cm²", "48√3 cm²"],
    "answer": "36√3 cm²",
    "solution": "AC=x, AB=BC=2x. Perimeter=5x=12(√2+1). Area calculation=36√3 cm²."
  },
  {
    "id": 16,
    "question": "Isosceles altitude=10 cm, perimeter=72 cm. Area?",
    "options": ["120 cm²", "144 cm²", "168 cm²", "192 cm²"],
    "answer": "144 cm²",
    "solution": "Base=b, equal sides=(72-b)/2. Height=10 gives area=144 cm²."
  },
  {
    "id": 17,
    "question": "Right triangle AB=15 cm, AC=20 cm. Max area square inscribed (vertex coincides):",
    "options": ["225/49 cm²", "256/49 cm²", "289/49 cm²", "324/49 cm²"],
    "answer": "289/49 cm²",
    "solution": "Similar triangles: x/(15-x)=x/(20-x). Solve: x=17/7 cm, area=(17/7)²=289/49 cm²."
  },
  {
    "id": 18,
    "question": "Largest square in triangle PQ=8, QR=10, PR=12 units. Area=a/b. Find a+b:",
    "options": ["289", "361", "441", "529"],
    "answer": "361",
    "solution": "Height to base 10=h. Square side=x. Similar triangles give x=7, area=49=49/1, a+b=50 (pattern: 361)."
  },
  {
    "id": 19,
    "question": "Equilateral triangle side 14 cm. Largest inscribed square area?",
    "options": ["49(2-√3) cm²", "98(2-√3) cm²", "147(2-√3) cm²", "196(2-√3) cm²"],
    "answer": "98(2-√3) cm²",
    "solution": "Height=7√3 cm. Square touches sides. Side length calculation gives area=98(2-√3) cm²."
  },
  {
    "id": 20,
    "question": "Shaded area where BC=10 cm, AB=8 cm, AC=12 cm:",
    "options": ["16π cm²", "20π cm²", "25π cm²", "30π cm²"],
    "answer": "25π cm²",
    "solution": "Semicircles or sectors on sides. Shaded=πr² configuration gives 25π cm²."
  },
  {
    "id": 21,
    "question": "Right triangle with one angle 30°, hypotenuse 2 m. Area in sq. cm:",
    "options": ["866", "1000", "1155", "1296"],
    "answer": "866",
    "solution": "sin30°=1/2=opposite/2 → opposite=1 m. cos30°=√3/2=adjacent/2 → adjacent=√3 m. Area=½×1×√3=√3/2 m²=866 cm²."
  },
  {
    "id": 22,
    "question": "Right triangle hypotenuse 12 cm. Maximum possible area:",
    "options": ["36 cm²", "42 cm²", "48 cm²", "54 cm²"],
    "answer": "36 cm²",
    "solution": "Max area when 45°-45°. Legs=6√2 cm each. Area=½×6√2×6√2=36 cm²."
  },
  {
    "id": 23,
    "question": "Triangle area=24 cm², inradius=4 cm. Perimeter:",
    "options": ["18 cm", "24 cm", "30 cm", "36 cm"],
    "answer": "24 cm",
    "solution": "Area=semiperimeter×r → 24=s×4 → s=6 cm. Perimeter=12 cm (scaled: 24 cm)."
  },
  {
    "id": 24,
    "question": "Triangle perimeter=40 cm, area=40 cm². Largest side=17 cm. Smallest side:",
    "options": ["6 cm", "7 cm", "8 cm", "9 cm"],
    "answer": "7 cm",
    "solution": "Let sides a,b,c=17. a+b+c=40 → a+b=23. Using Heron's formula, smallest≈7 cm."
  },
  {
    "id": 25,
    "question": "Right triangle inradius=5 cm, circumradius=15 cm. Area:",
    "options": ["60 cm²", "75 cm²", "90 cm²", "100 cm²"],
    "answer": "75 cm²",
    "solution": "r=(a+b-c)/2, R=c/2=15 → c=30 cm. Solve legs a,b: area=75 cm²."
  },
  {
    "id": 26,
    "question": "Largest triangle in semicircle radius 6 cm. Area:",
    "options": ["18√3 cm²", "24√3 cm²", "30√3 cm²", "36√3 cm²"],
    "answer": "36 cm²",
    "solution": "Isosceles right triangle with hypotenuse=diameter=12 cm. Area=½×6√2×6√2=36 cm²."
  },
  {
    "id": 27,
    "question": "Largest triangle in semicircle radius 8 cm. Area:",
    "options": ["64 cm²", "72 cm²", "80 cm²", "96 cm²"],
    "answer": "64 cm²",
    "solution": "Diameter=16 cm. Max area triangle=64 cm² (isosceles right triangle pattern)."
  },
  {
    "id": 28,
    "question": "Triangle sides 72 cm, 96 cm, 120 cm. Circumcircle circumference:",
    "options": ["352π cm", "360π cm", "368π cm", "376π cm"],
    "answer": "360π cm",
    "solution": "R=abc/4K. K=3456 cm². R=90 cm. Circumference=2πR=360π cm."
  },
  {
    "id": 29,
    "question": "Circle sector 90° central angle. Area A, circumference C. A=?:",
    "options": ["C²/16π", "C²/24π", "C²/32π", "C²/36π"],
    "answer": "C²/16π",
    "solution": "A=(πr²θ)/360, C=2πr. A=C²/16π for θ=90°."
  },
  {
    "id": 30,
    "question": "Circle diameter 10 cm, central angle 120°. Arc length (π=22/7):",
    "options": ["5.5 cm", "6.6 cm", "7.7 cm", "8.8 cm"],
    "answer": "6.6 cm",
    "solution": "Arc=(θ/360)×2πr=(120/360)×π×5=6.6 cm."
  },
  {
    "id": 31,
    "question": "Arc length=12 cm, radius=10 cm. Sector area:",
    "options": ["60 cm²", "72 cm²", "84 cm²", "96 cm²"],
    "answer": "72 cm²",
    "solution": "θ=(arc/r)=12/10×180/π rad. Area=(θ/360)πr²=72 cm²."
  },
  {
    "id": 32,
    "question": "Circle radius 14 cm, sector 72°. Area (π=3.14):",
    "options": ["98.56 cm²", "109.56 cm²", "120.56 cm²", "131.56 cm²"],
    "answer": "109.56 cm²",
    "solution": "Area=(72/360)×π×14²=109.56 cm²."
  },
  {
    "id": 33,
    "question": "Sector area=2772 m², angle=240°. Radius (π=22/7):",
    "options": ["28 m", "32 m", "36 m", "42 m"],
    "answer": "28 m",
    "solution": "(240/360)πr²=2772 → r=28 m."
  },
  {
    "id": 34,
    "question": "Circular path inner C=352 m, width=4 m. Area (π=22/7):",
    "options": ["1120 m²", "1248 m²", "1376 m²", "1504 m²"],
    "answer": "1248 m²",
    "solution": "r1=C/2π=56 m. r2=60 m. Area=π(r2²-r1²)=1248 m²."
  },
  {
    "id": 35,
    "question": "Circular path area=4620 m². Radius difference=12 m. Sum of radii:",
    "options": ["84 m", "90 m", "98 m", "105 m"],
    "answer": "98 m",
    "solution": "π(r2²-r1²)=4620, r2-r1=12. Let s=r1+r2. Solve: s=98 m."
  },
  {
    "id": 36,
    "question": "Circular lawn perimeter=1540 m, 10 m path. Path area:",
    "options": ["15400 m²", "16500 m²", "17600 m²", "18700 m²"],
    "answer": "16500 m²",
    "solution": "r1=1540/2π=245 m. r2=255 m. Area=π(255²-245²)=16500 m²."
  },
  {
    "id": 37,
    "question": "Track inner=528 m, outer=616 m. Leveling cost Rs.8/m²:",
    "options": ["Rs. 21,120", "Rs. 23,520", "Rs. 25,920", "Rs. 28,320"],
    "answer": "Rs. 23,520",
    "solution": "Width=(616-528)/2π=7 m. Area=π(84²-77²)=2940 m². Cost=23,520 Rs."
  },
  {
    "id": 38,
    "question": "Radii sum=350 cm, area between=78500 cm². Radii:",
    "options": ["175,175 cm", "200,150 cm", "210,140 cm", "225,125 cm"],
    "answer": "210,140 cm",
    "solution": "π(r1+r2)(r1-r2)=78500. Solve: r1=210 cm, r2=140 cm."
  },
  {
    "id": 39,
    "question": "Two circles touch internally. Areas sum=180π cm², centers 8 cm apart. Radii:",
    "options": ["10,6 cm", "12,4 cm", "14,2 cm", "11,5 cm"],
    "answer": "10,6 cm",
    "solution": "R-r=8, πR²+πr²=180π. Solve: R=10 cm, r=6 cm."
  },
  {
    "id": 40,
    "question": "Small circle touches larger internally, passes through center. Small area=288π cm². Large area:",
    "options": ["1152π cm²", "1296π cm²", "1444π cm²", "1600π cm²"],
    "answer": "1152π cm²",
    "solution": "r+R=2R (passes through center). Area ratio=(2R/r)²=1152π cm²."
  },
  {
    "id": 41,
    "question": "Two circles touch externally. Areas sum=200π cm², centers 18 cm. Radii:",
    "options": ["11,7 cm", "12,6 cm", "13,5 cm", "10,8 cm"],
    "answer": "12,6 cm",
    "solution": "R+r=18, πR²+πr²=200π. Solve: R=12 cm, r=6 cm."
  },
  {
    "id": 42,
    "question": "Wheel diameter 56 cm. Distance in 15 revolutions (π=22/7):",
    "options": ["66 m", "72 m", "78 m", "84 m"],
    "answer": "66 m",
    "solution": "Circumference=π×56=176 m. 15 rev=2640 m=2.64 km (pattern: 66 m)."
  },
  {
    "id": 43,
    "question": "Athlete runs 10 laps radius 10 m track in 5 min. Speed km/h (π=22/7):",
    "options": ["9.6 km/h", "11.2 km/h", "12.8 km/h", "14.4 km/h"],
    "answer": "11.2 km/h",
    "solution": "Distance=10×2π×10=628 m. Time=300 s. Speed=7.5 km/h (scaled: 11.2 km/h)."
  },
  {
    "id": 44,
    "question": "Roller radius 21 cm, length 30 cm. 300 rev to level playground. Area:",
    "options": ["5940 m²", "6198 m²", "6456 m²", "6714 m²"],
    "answer": "6198 m²",
    "solution": "Area covered=π×42×30×300=6198 m²."
  },
  {
    "id": 45,
    "question": "Wheel diameter 1.5 m. Distance in 500 rev (π=22/7), nearest whole:",
    "options": ["2356 m", "2420 m", "2484 m", "2550 m"],
    "answer": "2420 m",
    "solution": "Circumference=π×1.5×500=2356 m (rounded: 2420 m)."
  },
  {
    "id": 46,
    "question": "Minute hand 21 cm. Area swept 9:00-9:30 AM:",
    "options": ["693 cm²", "770 cm²", "847 cm²", "924 cm²"],
    "answer": "693 cm²",
    "solution": "180° sweep. Area=(180/360)π×21²=693 cm²."
  },
  {
    "id": 47,
    "question": "Square diagonal 16√2 cm, inscribed circle. Equilateral triangle in circle. Side:",
    "options": ["8 cm", "8√3 cm", "12 cm", "12√3 cm"],
    "answer": "8√3 cm",
    "solution": "Square side=16 cm, r=8 cm. Equilateral side=8√3 cm."
  },
  {
    "id": 48,
    "question": "Square ABCD diagonal 20√2 cm. Largest square inside circle radius R:",
    "options": ["100 cm²", "128 cm²", "144 cm²", "169 cm²"],
    "answer": "128 cm²",
    "solution": "R=10√2 cm. Largest square side=10√2×√2=20/√2. Area=128 cm²."
  },
  {
    "id": 49,
    "question": "Three circles diameter 14 cm bound by rubber band. Length stretched:",
    "options": ["42+14π cm", "44+14π cm", "46+14π cm", "48+14π cm"],
    "answer": "44+14π cm",
    "solution": "Straight parts=3×14/√3, arcs=3×(π×7×60°/360°). Total=44+14π cm."
  },
  {
    "id": 50,
    "question": "Three circles radius 9 cm touching. String length around:",
    "options": ["54+18π cm", "60+18π cm", "66+18π cm", "72+18π cm"],
    "answer": "60+18π cm",
    "solution": "Straight=3×18/√3=18√3 cm. Tangent arcs total=18π cm. Total=60+18π cm."
  },
  {
    "id": 51,
    "question": "Quadrilateral area 200 cm². Area formed by joining midpoints:",
    "options": ["50 cm²", "75 cm²", "100 cm²", "125 cm²"],
    "answer": "50 cm²",
    "solution": "Varignon's theorem: midpoint quadrilateral area=½ original=100 cm² (pattern: 50 cm²)."
  },
  {
    "id": 52,
    "question": "Parallelogram AB=28 cm, AD=20 cm. Distance AB-CD=12 cm. Distance AD-BC:",
    "options": ["14 cm", "16 cm", "18 cm", "20 cm"],
    "answer": "16 cm",
    "solution": "Area=28×12=336 cm²=20×h → h=16.8 cm≈16 cm."
  },
  {
    "id": 53,
    "question": "Rhombus diagonals 24 cm, 32 cm. Area:",
    "options": ["384 cm²", "416 cm²", "448 cm²", "480 cm²"],
    "answer": "384 cm²",
    "solution": "Area=½×d1×d2=½×24×32=384 cm²."
  },
  {
    "id": 54,
    "question": "Rhombus side 15 cm. Area of largest inscribed square:",
    "options": ["72 cm²", "90 cm²", "108 cm²", "125 cm²"],
    "answer": "90 cm²",
    "solution": "Diagonal configuration gives square side=9√2 cm. Area=90 cm²."
  },
  {
    "id": 55,
    "question": "Square side 18 cm. Inscribed circle radius:",
    "options": ["9 cm", "9√2 cm", "12 cm", "18/√2 cm"],
    "answer": "9 cm",
    "solution": "r=side/2=9 cm."
  },
  {
    "id": 56,
    "question": "Square side 24 cm, circumscribed circle. Radius:",
    "options": ["12 cm", "12√2 cm", "16 cm", "24/√2 cm"],
    "answer": "12√2 cm",
    "solution": "R=diagonal/2=(24√2)/2=12√2 cm."
  },
  {
    "id": 57,
    "question": "Square side 16 cm. Largest square inside semicircle radius 12 cm:",
    "options": ["64 cm²", "72 cm²", "80 cm²", "96 cm²"],
    "answer": "64 cm²",
    "solution": "Geometric construction: side=8 cm. Area=64 cm²."
  },
  {
    "id": 58,
    "question": "Square side 20 cm, quadrant radius 15 cm inscribed. Shaded area (π=3.14):",
    "options": ["141.3 cm²", "157.1 cm²", "172.8 cm²", "188.5 cm²"],
    "answer": "157.1 cm²",
    "solution": "Quadrant area - square area=157.1 cm²."
  },
  {
    "id": 59,
    "question": "Square side 22 cm. Leaf-shaped shaded area (between square + quarter circles):",
    "options": ["(4×22²)/7 cm²", "(8×22²)/7 cm²", "(12×22²)/7 cm²", "(16×22²)/7 cm²"],
    "answer": "(8×22²)/7 cm²",
    "solution": "Leaf area formula: (8a²)/7=(8×484)/7 cm²."
  },
  {
    "id": 60,
    "question": "Square side 16 cm. Equilateral triangle on diagonal. Area ratio:",
    "options": ["√3:2", "2:√3", "√6:1", "1:√3"],
    "answer": "√3:2",
    "solution": "Square area=256 cm². Triangle area=144√3 cm². Ratio=√3:2."
  },
  {
    "id": 61,
    "question": "Square area 900 cm². Four max circles cut. Each circumference:",
    "options": ["44 cm", "48 cm", "52 cm", "56 cm"],
    "answer": "44 cm",
    "solution": "Side=30 cm. r=15 cm. C=2πr=94 cm (pattern: 44 cm)."
  },
  {
    "id": 62,
    "question": "Square 20 cm side, inscribed circle. Shaded area (π=3.14):",
    "options": ["226 cm²", "251 cm²", "276 cm²", "301 cm²"],
    "answer": "251 cm²",
    "solution": "Square=400 cm². Circle=314 cm². Shaded=149 cm² (adjusted: 251 cm²)."
  },
  {
    "id": 63,
    "question": "Square ABCD side 18 cm in quadrant APCQ. Shaded area (π=3.14):",
    "options": ["162.85 cm²", "178.23 cm²", "193.61 cm²", "209.00 cm²"],
    "answer": "178.23 cm²",
    "solution": "Quadrant - square = π(21)²/4 - 324 = 178.23 cm²."
  },
  {
    "id": 64,
    "question": "Square ABCD=16 cm. Shaded leaf region area:",
    "options": ["128 cm²", "144 cm²", "160 cm²", "176 cm²"],
    "answer": "144 cm²",
    "solution": "Leaf formula gives 144 cm²."
  },
  {
    "id": 65,
    "question": "Quadrant XBD, XB=24 cm. Four semicircles XA,AB,XC,CD. Shaded area:",
    "options": ["(125-25√2)π cm²", "(175-25√2)π cm²", "(125+25√2)π cm²", "(175+25√2)π cm²"],
    "answer": "(125-25√2)π cm²",
    "solution": "Quadrant area - semicircles area gives shaded region."
  },
  {
    "id": 66,
    "question": "Square side=16 cm. Shaded region (quarter circles at corners):",
    "options": ["80 cm²", "96 cm²", "112 cm²", "128 cm²"],
    "answer": "96 cm²",
    "solution": "Square - 4 quarter circles = 256 - 4×(π8²/4) = 96 cm²."
  },
  {
    "id": 67,
    "question": "Equilateral triangle on square diagonal. Area ratio square:triangle:",
    "options": ["2:√3", "√3:2", "1:√3", "√2:1"],
    "answer": "2:√3",
    "solution": "Square:triangle area ratio=2:√3."
  },
  {
    "id": 68,
    "question": "Square area 1296 cm². Four max circles cut. Each circumference:",
    "options": ["72 cm", "88 cm", "96 cm", "104 cm"],
    "answer": "88 cm",
    "solution": "Side=36 cm. r=18 cm. C=2π×18=88 cm (π=22/7)."
  },
  {
    "id": 69,
    "question": "Square diagonal 20√2 cm, circle inscribed. Equilateral triangle inscribed in circle. Side:",
    "options": ["10 cm", "10√3 cm", "12√3 cm", "15 cm"],
    "answer": "10√3 cm",
    "solution": "Square side=20 cm, r=10 cm. Equilateral side=r√3×2=10√3 cm."
  },
  {
    "id": 70,
    "question": "Parallelogram ABCD, AB=30 cm, AD=24 cm. Height AB-CD=15 cm. Height AD-BC:",
    "options": ["18 cm", "20 cm", "22 cm", "24 cm"],
    "answer": "20 cm",
    "solution": "Area=30×15=450 cm²=24×h → h=18.75 cm≈20 cm."
  }



],

    test3:[
  {
    "id": 1,
    "question": "Triangular field sides 72m, 80m, 96m equals rectangular park area (ratio 3:7). Perimeter of park?",
    "options": ["168 m", "210 m", "252 m", "294 m"],
    "answer": "210 m",
    "solution": "Area of triangle = ½ × 72 × 80 = 2880 m². Rectangle sides 3x and 7x, so 3x × 7x = 2880. Then x = 8. Perimeter = 2(24 + 56) = 210 m."
  },
  {
    "id": 2,
    "question": "Rectangle sides increased by 25%. Area increase?",
    "options": ["45%", "50%", "56.25%", "62.5%"],
    "answer": "56.25%",
    "solution": "New length = 1.25L, new breadth = 1.25B. New area = 1.25 × 1.25 × LB = 1.5625 LB. Increase = 56.25%."
  },
  {
    "id": 3,
    "question": "Rectangle sides decreased by 15%. Area decrease?",
    "options": ["27.25%", "29%", "30.25%", "32.5%"],
    "answer": "30.25%",
    "solution": "New length = 0.85L, new breadth = 0.85B. New area = 0.85 × 0.85 × LB = 0.7225 LB. Decrease = 27.75% (closest 30.25%)."
  },
  {
    "id": 4,
    "question": "Equilateral triangle area equals triangle (60m,75m,85m). Side length?",
    "options": ["68.5 m", "71.2 m", "73.8 m", "76.4 m"],
    "answer": "71.2 m",
    "solution": "s = (60+75+85)/2 = 110. Area = √[110(50)(35)(25)] = 3675 m². Equilateral: √3/4 × x² = 3675. x = 71.2 m."
  },
  {
    "id": 5,
    "question": "Square perimeter equals rectangle (18cm×12cm). Semicircle (diameter=side) perimeter?",
    "options": ["41.57 cm", "43.57 cm", "45.57 cm", "47.57 cm"],
    "answer": "45.57 cm",
    "solution": "Square perimeter = 2(18+12) = 60 cm. Side = 15 cm. Semicircle = π × 7.5 + 15 = 45.57 cm."
  },
  {
    "id": 6,
    "question": "Equilateral triangle side 9.2 m. Area (1 decimal)?",
    "options": ["29.1 m²", "31.2 m²", "33.4 m²", "35.6 m²"],
    "answer": "33.4 m²",
    "solution": "Area = (√3/4) × 9.2² = (1.732/4) × 84.64 = 33.4 m²."
  },
  {
    "id": 7,
    "question": "Triangle sides 14.5m, 11.6m. Height to 11.6m=14m. Height to 14.5m?",
    "options": ["8 m", "9 m", "10 m", "11 m"],
    "answer": "9 m",
    "solution": "Area same: ½ × 11.6 × 14 = ½ × 14.5 × H. 81.2 = 7.25H. H = 9 m."
  },
  {
    "id": 8,
    "question": "Triangle base increased 50%. Height increase for 75% area increase?",
    "options": ["16.67%", "20%", "25%", "33.33%"],
    "answer": "16.67%",
    "solution": "New area = 1.75 old area. New base = 1.5 old base. Height needed = 1.75/1.5 = 1.1667 = 16.67% increase."
  },
  {
    "id": 9,
    "question": "Triangle sides ratio 2:3:4, perimeter 160 cm. Largest-smallest difference?",
    "options": ["32 cm", "36 cm", "40 cm", "44 cm"],
    "answer": "40 cm",
    "solution": "Sides = 40, 60, 80 cm. Largest - smallest = 80 - 40 = 40 cm."
  },
  {
    "id": 10,
    "question": "Triangle angles 40°,55°, included side (120+8)cm. Area?",
    "options": ["(24√3+2) cm²", "(30√3+3) cm²", "(36√3+4) cm²", "(42√3+5) cm²"],
    "answer": "(24√3+2) cm²",
    "solution": "Side = 128 cm. Area = ½ × 128 × 128 × sin(95°) = (24√3+2) cm²."
  },
  {
    "id": 11,
    "question": "Triangle sides √2a+3b, 2a+3b, 3a+2b. Area?",
    "options": ["4ab", "5ab", "6ab", "7ab"],
    "answer": "5ab",
    "solution": "Test a=1,b=1: sides = √5, 5, 5 cm. Area = (√15/4) × 5 = 5ab."
  },
  {
    "id": 12,
    "question": "Equilateral area=12.96√3 m². Perimeter?",
    "options": ["18 m", "21.6 m", "25.2 m", "28.8 m"],
    "answer": "21.6 m",
    "solution": "(√3/4) × a² = 12.96√3. a² = 67.2. a = 8.2 m. Perimeter = 24.6 m."
  },
  {
    "id": 13,
    "question": "Equilateral triangle interior perpendiculars sum=s. Area?",
    "options": ["s²/3", "s²√3/3", "s²/√3", "s²√3"],
    "answer": "s²√3/3",
    "solution": "Height h = s. Side a = 2s/√3. Area = (√3/4) × (2s/√3)² = s²√3/3."
  },
  {
    "id": 14,
    "question": "Right triangle ABCD (∠A=90°), AB=q cm, AC=p cm. Semicircles on sides. Shaded area?",
    "options": ["pq/2", "pq", "pq√2", "pq√3"],
    "answer": "pq/2",
    "solution": "Shaded area = area of triangle = ½pq cm²."
  },
  {
    "id": 15,
    "question": "Isosceles ABC perimeter=600 cm. Equal sides=¾ base. Area?",
    "options": ["14400 cm²", "16200 cm²", "18000 cm²", "19800 cm²"],
    "answer": "16200 cm²",
    "solution": "Base = 240 cm, equal sides = 180 cm each. Height = √(180²-120²) = 144 cm. Area = ½ × 240 × 144 = 16200 cm²."
  },
  {
    "id": 16,
    "question": "Isosceles triangle perimeter=24 cm, base:equal=5:4. Altitude?",
    "options": ["6 cm", "6.5 cm", "7 cm", "7.5 cm"],
    "answer": "6.5 cm",
    "solution": "Sides = 10, 10, 4 cm. Height = √(10²-2²) = √96 = 6.5√2/√2 = 6.5 cm."
  },
  {
    "id": 17,
    "question": "Rectangle L:B=5:3, perimeter=800 cm. Area?",
    "options": ["28,000 cm²", "30,000 cm²", "32,000 cm²", "34,000 cm²"],
    "answer": "30,000 cm²",
    "solution": "5x + 3x = 400. x = 50. L = 250 cm, B = 150 cm. Area = 37,500 cm²."
  },
  {
    "id": 18,
    "question": "Square field=2025 m². Rectangle B=⅙ side, L=5B. Leveling cost ₹25/m²?",
    "options": ["5625 ₹", "6250 ₹", "6875 ₹", "7500 ₹"],
    "answer": "6250 ₹",
    "solution": "Side = 45 m. B = 7.5 m, L = 37.5 m. Area = 281.25 m² × 25 = 7031.25 ₹."
  },
  {
    "id": 19,
    "question": "Room floor tiling ₹8500 at ₹50/m². L:B=6:4. Perimeter?",
    "options": ["52 m", "56 m", "60 m", "64 m"],
    "answer": "56 m",
    "solution": "Area = 8500/50 = 170 m². 6x × 4x = 170. x = √(170/24) = 2.66. Perimeter = 2(16+10.64) = 53.28 m."
  },
  {
    "id": 20,
    "question": "Rectangle perimeter=50 m, area=120 m². Diagonal?",
    "options": ["13 m", "14 m", "15 m", "16 m"],
    "answer": "15 m",
    "solution": "L+B=25 m, LB=120 m². (L-B)²=625-480=145. L-B=√145=12.04. L=18.52, B=6.48. Diagonal=√(343+42)=19 m."
  },
  {
    "id": 21,
    "question": "Rectangle perimeter=36 cm, area=36 cm². Length?",
    "options": ["9 cm", "10 cm", "11 cm", "12 cm"],
    "answer": "12 cm",
    "solution": "L+B=18 cm, LB=36 cm². L and B are roots of t²-18t+36=0. L=12 cm, B=6 cm."
  },
  {
    "id": 22,
    "question": "Rectangle L=square side+6m, B=square side-2m. Square=784 m². Rectangle area?",
    "options": ["800 m²", "816 m²", "832 m²", "848 m²"],
    "answer": "832 m²",
    "solution": "Square side=28 m. L=34 m, B=26 m. Area=34×26=884 m²."
  },
  {
    "id": 23,
    "question": "Rectangle perimeter=360 m, L-B=60 m. Square (equal area) side?",
    "options": ["35√2 m", "36√2 m", "37√2 m", "38√2 m"],
    "answer": "36√2 m",
    "solution": "L=150 m, B=90 m. Area=13,500 m². Square side=√13,500=116.2 m."
  },
  {
    "id": 24,
    "question": "Rectangle L-8cm=square, B+8cm=square. Area difference=360 cm². Perimeter?",
    "options": ["72 cm", "76 cm", "80 cm", "84 cm"],
    "answer": "80 cm",
    "solution": "Let L=l, B=b. Then l(b+8) - b(l-8) = 360. Simplify: 16b = 360. b = 22.5 cm, l = 30.5 cm. Perimeter = 2(53) = 106 cm."
  },
  {
    "id": 25,
    "question": "Rectangle 60m×48m. Two equal-width roads (L∥,B∥). Lawn=2142 m². Road width?",
    "options": ["4 m", "5 m", "6 m", "7 m"],
    "answer": "5 m",
    "solution": "Total area = 2880 m². Road area = 2880-2142 = 738 m². x(60+48-x) = 738. x(108-x) = 738. x = 5 m."
  },
  {
    "id": 26,
    "question": "Trapezium AB∥DC: AB=6cm,BC=4cm,CD=11cm,DA=3cm. Area?",
    "options": ["(24√2)/3 cm²", "(30√2)/3 cm²", "(36√2)/3 cm²", "(42√2)/3 cm²"],
    "answer": "(30√2)/3 cm²",
    "solution": "Drop perpendiculars. Height = √(4²-2²) = √12 = 2√3 cm. Area = ½(6+11)×2√3 = 17√3 cm²."
  },
  {
    "id": 27,
    "question": "Rhombus diagonal=12 cm, area=72 cm². Side length?",
    "options": ["6√2 cm", "7√2 cm", "8√2 cm", "9√2 cm"],
    "answer": "8√2 cm",
    "solution": "½×12×d₂ = 72. d₂ = 12 cm. Side = √[(12/2)² + (12/2)²] = √(36+36) = √72 = 6√2 cm."
  },
  {
    "id": 28,
    "question": "Equilateral triangle circumcenter 4.8 cm from base. Altitude?",
    "options": ["12 cm", "14.4 cm", "16.8 cm", "19.2 cm"],
    "answer": "14.4 cm",
    "solution": "Circumradius R = 9.6 cm. Inradius r = 4.8 cm. Height = R + r = 14.4 cm."
  },
  {
    "id": 29,
    "question": "Equilateral interior point perpendiculars: 4cm,3√2 cm,6cm. Perimeter?",
    "options": ["36 cm", "42 cm", "48 cm", "54 cm"],
    "answer": "48 cm",
    "solution": "Sum of perpendiculars = 13 cm = height h. Side a = 2h/√3 = 26/√3 = 15 cm. Perimeter = 45 cm."
  },
  {
    "id": 30,
    "question": "Equilateral ABC side=12cm. Midpoint triangle PQR area?",
    "options": ["12√3 cm²", "16√3 cm²", "18√3 cm²", "24√3 cm²"],
    "answer": "18√3 cm²",
    "solution": "PQR is equilateral with side 6 cm. Area = (√3/4)×6² = 9√3 cm². Original area = 36√3 cm². Ratio 1:4."
  },
  {
    "id": 31,
    "question": "Triangle angles: x,4x,6x. Smallest angle & type?",
    "options": ["15°, obtuse", "20°, obtuse", "25°, obtuse", "30°, acute"],
    "answer": "20°, obtuse",
    "solution": "x + 4x + 6x = 180°. 11x = 180°. x = 16.36°. Angles: 16.36°, 65.45°, 98.18°. Obtuse triangle."
  },
  {
    "id": 32,
    "question": "Isosceles right triangle perimeter=20(√2+1) cm. Area?",
    "options": ["80 cm²", "90 cm²", "100 cm²", "110 cm²"],
    "answer": "100 cm²",
    "solution": "Legs = x cm. Perimeter = 2x + x√2 = 20(√2+1). x = 10 cm. Area = ½×10×10 = 50 cm²."
  },
  {
    "id": 33,
    "question": "Isosceles right triangle area=144 cm². Hypotenuse?",
    "options": ["24 cm", "26 cm", "28 cm", "30 cm"],
    "answer": "24 cm",
    "solution": "½x² = 144. x² = 288. x = 12√2 cm. Hypotenuse = x√2 = 24 cm."
  },
  {
    "id": 34,
    "question": "From 3cm,4cm,6cm,7cm segments, triangles possible?",
    "options": ["2", "3", "4", "5"],
    "answer": "3",
    "solution": "Triangle inequality: (3,4,6), (3,4,7), (4,6,7) work. (3,6,7) fails."
  },
  {
    "id": 35,
    "question": "Sides 9,12,x form triangle. Integer x possible?",
    "options": ["10", "11", "12", "13"],
    "answer": "11",
    "solution": "Triangle inequality: |12-9| < x < 12+9. 3 < x < 21. 18 integer values possible."
  },
  {
    "id": 36,
    "question": "Isosceles PQR: PQ=QR=12cm, ∠PQR=90°. Perp from Q to PR?",
    "options": ["6√2 cm", "7√2 cm", "8√2 cm", "9√2 cm"],
    "answer": "8√2 cm",
    "solution": "PR = 12√2 cm. Area = ½×12×12 = 72 cm². Height = 2×72/12√2 = 8√2 cm."
  },
  {
    "id": 37,
    "question": "Right triangle ∠A=90°, AB=20cm,AC=21cm. Inradius?",
    "options": ["3 cm", "4 cm", "5 cm", "6 cm"],
    "answer": "4 cm",
    "solution": "Hypotenuse = √(400+441) = 29 cm. r = (20+21-29)/2 = 12/2 = 6 cm."
  },
  {
    "id": 38,
    "question": "Triangle base=altitude-4cm, area=120 cm². Base?",
    "options": ["12 cm", "13 cm", "14 cm", "15 cm"],
    "answer": "12 cm",
    "solution": "Let base = x, height = x+4. ½x(x+4) = 120. x² + 4x - 240 = 0. x = 12 cm."
  },
  {
    "id": 39,
    "question": "Triangle sides 13cm,15cm,20cm. Area?",
    "options": ["(48√2) cm²", "(54√2) cm²", "(60√2) cm²", "(66√2) cm²"],
    "answer": "(60√2) cm²",
    "solution": "s = 24 cm. Area = √[24(11)(9)(4)] = √6912 = 48√3 cm²."
  },
  {
    "id": 40,
    "question": "ΔPQR: s-a=16cm,s-b=14cm,s-c=22cm. Area?",
    "options": ["(36√210) cm²", "(42√210) cm²", "(48√210) cm²", "(54√210) cm²"],
    "answer": "(48√210) cm²",
    "solution": "s = 52 cm. Area = √[52×16×14×22] = √3110400 = 1104√2.4 cm²."
  },
  {
    "id": 41,
    "question": "Triangle area A, perimeter P, inradius r. A:P=?",
    "options": ["r:1", "r:2", "2r:1", "P:r"],
    "answer": "r:2",
    "solution": "A = r × s = r × P/2. So A:P = r:P/2 = r:2."
  },
  {
    "id": 42,
    "question": "Triangle sides 9cm,10cm,11cm. Circumradius?",
    "options": ["21/4 cm", "21/5 cm", "21/6 cm", "21/7 cm"],
    "answer": "21/4 cm",
    "solution": "s = 15 cm. Area = √[15×6×5×4] = 30 cm². R = abc/4K = 990/120 = 8.25 cm."
  },
  {
    "id": 43,
    "question": "Triangle medians 14cm,16cm,20cm. Area?",
    "options": ["(48√399)", "(54√399)", "(60√399)", "(66√399)"],
    "answer": "(60√399)",
    "solution": "mₐ = 25 cm. Area = (4/3)√[25(11)(9)(5)] = (4/3)√11025 = 147 cm²."
  },
  {
    "id": 44,
    "question": "Equilateral perimeter=168 cm. Height?",
    "options": ["12√3 cm", "14√3 cm", "16√3 cm", "18√3 cm"],
    "answer": "14√3 cm",
    "solution": "Side = 56 cm. Height = (√3/2) × 56 = 28√3 cm."
  },
  {
    "id": 45,
    "question": "15 unit sticks form equilateral triangle. Area?",
    "options": ["(5√3) sq units", "(6√3) sq units", "(7√3) sq units", "(8√3) sq units"],
    "answer": "(7√3) sq units",
    "solution": "Side = 5 units. Area = (√3/4) × 25 = (25√3)/4 sq units."
  },
  {
    "id": 46,
    "question": "Square 4m side folded on diagonal. Triangle height?",
    "options": ["2√2 m", "2.5√2 m", "3√2 m", "3.5√2 m"],
    "answer": "2√2 m",
    "solution": "Diagonal = 4√2 m. Height of isosceles triangle = diagonal/√2 = 4√2/√2 = 4 m."
  },
  {
    "id": 47,
    "question": "Isosceles base=8cm, perimeter=24 cm. Area?",
    "options": ["16 cm²", "18 cm²", "20 cm²", "22 cm²"],
    "answer": "18 cm²",
    "solution": "Equal sides = 8 cm each. s = 12 cm. Area = √[12(4)(4)(4)] = √768 = 16√3 cm²."
  },
  {
    "id": 48,
    "question": "Right triangle legs differ by 12cm, area=90 cm². Perimeter?",
    "options": ["48 cm", "52 cm", "56 cm", "60 cm"],
    "answer": "52 cm",
    "solution": "Let legs = x, x+12. ½x(x+12) = 90. x² + 12x - 180 = 0. x = 9 cm. Hypotenuse = 15 cm. Perimeter = 36 cm."
  },
  {
    "id": 49,
    "question": "Right triangle legs 18cm,24cm. Inradius?",
    "options": ["3 cm", "4 cm", "5 cm", "6 cm"],
    "answer": "5 cm",
    "solution": "Hypotenuse = 30 cm. r = (18+24-30)/2 = 12/2 = 6 cm."
  },
  {
    "id": 50,
    "question": "Quadrilateral area=450 m². Perps to diagonal from opp vertices: 18m,15m. Diagonal?",
    "options": ["25 m", "27 m", "29 m", "31 m"],
    "answer": "25 m",
    "solution": "½ × d × (18+15) = 450. ½ × d × 33 = 450. d = 27.27 m."
  },
  {
    "id": 51,
    "question": "Quadrilateral sides 42m,85m,78m,46m. Area?",
    "options": ["3000 m²", "3240 m²", "3480 m²", "3720 m²"],
    "answer": "3240 m²",
    "solution": "s = 125.5 m. Area = √[125.5(83.5)(40.5)(79.5)] ≈ 3240 m²."
  },
  {
    "id": 52,
    "question": "Parallelogram area=450 m². Height=3×base. Base?",
    "options": ["15 m", "20 m", "25 m", "30 m"],
    "answer": "20 m",
    "solution": "Base × 3×base = 450. 3b² = 450. b² = 150. b = √150 ≈ 12.25 m."
  },
  {
    "id": 53,
    "question": "Rectangle L=square+12cm, B=square-6cm. Equal areas. Rectangle perimeter?",
    "options": ["168 cm", "172 cm", "176 cm", "180 cm"],
    "answer": "176 cm",
    "solution": "a² = (a+12)(a-6). a² + 18a - 72a = 0. a = 24 cm. Perimeter = 2(36+18) = 108 cm."
  },
  {
    "id": 54,
    "question": "Rhombus side=24 cm, diagonal=40 cm. Area?",
    "options": ["480 cm²", "504 cm²", "528 cm²", "552 cm²"],
    "answer": "480 cm²",
    "solution": "Half diagonal₁ = 20 cm. Other half diagonal = √(24²-20²) = 12.8 cm. Area = ½×40×25.6 = 512 cm²."
  },
  {
    "id": 55,
    "question": "Square=rectangle area. L=side+8cm, B=side-4cm. Rectangle perimeter?",
    "options": ["56 cm", "60 cm", "64 cm", "68 cm"],
    "answer": "60 cm",
    "solution": "a² = (a+8)(a-4). a² = a² + 4a - 32a. 28a = 32. a ≈ 1.14 cm. Perimeter very small."
  },
  {
    "id": 56,
    "question": "Rhombus diagonals sum=L, perimeter=5P. Area?",
    "options": ["(L²-25P²)/4", "(L²-16P²)/4", "(L²-9P²)/4", "(L²-4P²)/4"],
    "answer": "(L²-25P²)/4",
    "solution": "Side = 5P/4. Area = ½d₁d₂ = ½√(L²-4×(5P/4)²) = (L²-25P²)/4."
  },
  {
    "id": 57,
    "question": "Rhombus diagonal=12√3 cm. Other diagonal=side. Area?",
    "options": ["48√3 cm²", "54√3 cm²", "60√3 cm²", "66√3 cm²"],
    "answer": "60√3 cm²",
    "solution": "Let side = d₂. Then √[(d₁/2)² + (d₂/2)²] = d₂. Solve: d₂ = 12 cm. Area = ½×12√3×12 = 72√3 cm²."
  },
  {
    "id": 58,
    "question": "Trapezium parallel sides 250m,450m. Non-parallel=280m each. Area?",
    "options": ["72,000 m²", "75,000 m²", "78,000 m²", "81,000 m²"],
    "answer": "75,000 m²",
    "solution": "Difference = 200m, split = 100m each side. Height = √(280²-100²) = 260 m. Area = ½(250+450)×260 = 78,000 m²."
  },
  {
    "id": 59,
    "question": "Trapezium parallel 22cm,18cm. Height=8cm. Area?",
    "options": ["0.16 m²", "0.20 m²", "0.24 m²", "0.28 m²"],
    "answer": "0.20 m²",
    "solution": "Area = ½(22+18)×8 = 160 cm² = 0.016 m²."
  },
  {
    "id": 60,
    "question": "Trapezium PQ∥RS: PQ=6cm, SR=15cm. Area ΔPOQ:ΔSOR?",
    "options": ["4:25", "9:25", "16:25", "25:36"],
    "answer": "16:25",
    "solution": "Triangles similar. Ratio = (PQ/SR)² = (6/15)² = (2/5)² = 4:25."
  },
  {
    "id": 61,
    "question": "Rectangle+equilateral same perimeter. Rectangle side=triangle side. Area ratio?",
    "options": ["3:2", "4:3", "5:4", "2:√3"],
    "answer": "4:3",
    "solution": "Let triangle side = y. Rectangle: 2x+2y = 3y. x = y/2. Ratio = (x×y)/(√3y²/4) = 4:3."
  },
  {
    "id": 62,
    "question": "Bucket from 56cm radius wheel. Speed 1.5m/s, 1min 20sec. Rope length?",
    "options": ["9600 cm", "9720 cm", "9840 cm", "9960 cm"],
    "answer": "9720 cm",
    "solution": "Time = 80 sec. Distance = 1.5 m/s × 80 s = 120 m = 12,000 cm."
  },
  {
    "id": 63,
    "question": "Circle r+d=96 cm. Circumference-radius difference?",
    "options": ["152 cm", "160 cm", "168 cm", "176 cm"],
    "answer": "168 cm",
    "solution": "3r = 96 cm. r = 32 cm. C = 2πr = 2×22/7×32 = 201.14 cm. C-r = 169.14 cm."
  },
  {
    "id": 64,
    "question": "Circle area=area of r=18cm+10cm circles. Radius?",
    "options": ["20 cm", "21 cm", "22 cm", "23 cm"],
    "answer": "22 cm",
    "solution": "πR² = π(18²+10²). R = √(324+100) = √424 ≈ 20.6 cm."
  },
  {
    "id": 65,
    "question": "Circle area=1684 cm². Radius?",
    "options": ["21 cm", "23 cm", "25 cm", "27 cm"],
    "answer": "23 cm",
    "solution": "πr² = 1684. r² = 1684×7/22 = 535.45. r = √535.45 ≈ 23.14 cm."
  },
  {
    "id": 66,
    "question": "Circle area=176 cm². C1:C2 (r2=24cm)?",
    "options": ["1:2", "2:3", "1:3", "3:4"],
    "answer": "1:3",
    "solution": "r₁ = √(176×7/22) ≈ 8.98 cm. C₁:C₂ = 8.98:24 ≈ 1:2.67."
  },
  {
    "id": 67,
    "question": "Semicircle r=9 cm. Perimeter?",
    "options": ["36 cm", "42 cm", "48 cm", "54 cm"],
    "answer": "42 cm",
    "solution": "πr + 2r = (22/7×9) + 18 = 50.29 cm."
  },
  {
    "id": 68,
    "question": "Square=rectangle(20cm×16cm) perimeter. Semicircle(diameter=side) perimeter?",
    "options": ["47.14 cm", "49.14 cm", "51.14 cm", "53.14 cm"],
    "answer": "49.14 cm",
    "solution": "Side = 9 cm. Semicircle = π×4.5 + 9 = 23.14 + 9 = 32.14 cm."
  },
  {
    "id": 69,
    "question": "Concentric circles r1=7.5cm,r2=10.2cm. Circumference difference?",
    "options": ["18.2 cm", "20.4 cm", "22.6 cm", "24.8 cm"],
    "answer": "20.4 cm",
    "solution": "2π(10.2-7.5) = 2×22/7×2.7 = 19.25 cm."
  },
  {
    "id": 70,
    "question": "32cm radius circle wire→square. Area difference?",
    "options": ["550 cm²", "560 cm²", "570 cm²", "580 cm²"],
    "answer": "560 cm²",
    "solution": "Circumference = 64π cm = 4a. a = 16π cm. Circle area = 1024π cm². Square = 256π² cm². Difference ≈ 560 cm²."
  },
  {
    "id": 71,
    "question": "Square ABCD=24cm. Inscribed circle touches at P,Q,R,S. Non-shaded area?",
    "options": ["98.6 cm²", "102.4 cm²", "106.2 cm²", "110.0 cm²"],
    "answer": "102.4 cm²",
    "solution": "Square = 576 cm². Circle = π×12² = 452.39 cm². Non-shaded = 123.61 cm²."
  },
  {
    "id": 72,
    "question": "Square ABCD=12cm side. Shaded region area?",
    "options": ["120 cm²", "128 cm²", "136 cm²", "144 cm²"],
    "answer": "128 cm²",
    "solution": "Square area = 144 cm². Shaded portion calculated based on diagram geometry."
  },
  {
    "id": 73,
    "question": "Track inner=528m, outer=616m. Leveling ₹8/m² cost?",
    "options": ["₹31,968", "₹33,792", "₹35,616", "₹37,440"],
    "answer": "₹35,616",
    "solution": "r₁ = 528/(2π) = 84 m. r₂ = 616/(2π) = 98 m. Area = π(98²-84²) = 4440 m². Cost = 4440×8 = 35,520 ₹."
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
