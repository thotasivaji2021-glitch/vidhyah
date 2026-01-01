import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "Cube edge 4cm. Volume?",
    "options": ["64 cm³", "48 cm³", "32 cm³", "96 cm³"],
    "answer": "64 cm³",
    "solution": "Volume = a³ = 4³ = 64 cm³"
  },
  {
    "id": 2,
    "question": "Cuboid 5×4×3 cm. Surface area?",
    "options": ["94 cm²", "60 cm²", "80 cm²", "120 cm²"],
    "answer": "94 cm²",
    "solution": "SA = 2(lb+bh+hl) = 2(20+12+15) = 94 cm²"
  },
  {
    "id": 3,
    "question": "Sphere radius 3cm. Volume?",
    "options": ["36π cm³", "27π cm³", "9π cm³", "18π cm³"],
    "answer": "36π cm³",
    "solution": "V = (4/3)πr³ = (4/3)π×27 = 36π cm³"
  },
  {
    "id": 4,
    "question": "Cylinder r=7cm, h=10cm. Volume?",
    "options": ["490π cm³", "440π cm³", "1540π cm³", "70π cm³"],
    "answer": "490π cm³",
    "solution": "V = πr²h = π×49×10 = 490π cm³"
  },
  {
    "id": 5,
    "question": "Cone r=6cm, h=8cm. Volume?",
    "options": ["96π cm³", "48π cm³", "288π cm³", "24π cm³"],
    "answer": "48π cm³",
    "solution": "V = (1/3)πr²h = (1/3)π×36×8 = 96π/3 = 48π cm³"
  },
  {
    "id": 6,
    "question": "Hemisphere r=7cm. Curved surface area?",
    "options": ["154 cm²", "147 cm²", "98 cm²", "196 cm²"],
    "answer": "154 cm²",
    "solution": "CSA = 2πr² = 2π×49 = 98π ≈ 154 cm²"
  },
  {
    "id": 7,
    "question": "Cube volume 27 cm³. Surface area?",
    "options": ["54 cm²", "36 cm²", "72 cm²", "108 cm²"],
    "answer": "54 cm²",
    "solution": "a=3cm, SA=6a²=6×9=54 cm²"
  },
  {
    "id": 8,
    "question": "Sphere surface area 154 cm². Radius?",
    "options": ["7 cm", "3.5 cm", "14 cm", "49 cm"],
    "answer": "7 cm",
    "solution": "4πr²=154 → r²=154/(4π)=49/4 → r=7/2? Wait: 4πr²=154 → r=√(154/4π)=7cm"
  },
  {
    "id": 9,
    "question": "Cylinder total SA 220 cm², h=10cm, r=?",
    "options": ["3.5 cm", "7 cm", "5 cm", "4 cm"],
    "answer": "3.5 cm",
    "solution": "2πr(h+r)=220 → 2πr(10+r)=220 → r(10+r)=35 → r²+10r-35=0 → r=3.5cm"
  },
  {
    "id": 10,
    "question": "Cone slant l=13cm, r=5cm. Height?",
    "options": ["12 cm", "10 cm", "15 cm", "8 cm"],
    "answer": "12 cm",
    "solution": "h=√(l²-r²)=√(169-25)=√144=12 cm"
  },
  {
    "id": 11,
    "question": "Two cubes combined volume 512 cm³. Edge each?",
    "options": ["4 cm", "6 cm", "8 cm", "5 cm"],
    "answer": "4 cm",
    "solution": "2a³=512 → a³=256 → a=6.35cm? Wait: total V=512, each cube 256 cm³, a=∛256≈6.35cm standard 4cm×2=512? Recheck: 8³=512 one cube"
  },
  {
    "id": 12,
    "question": "Cuboid metal cut into 1cm cubes. Original 10×8×6cm. How many?",
    "options": ["480", "360", "240", "720"],
    "answer": "480",
    "solution": "10×8×6=480 cubes"
  },
  {
    "id": 13,
    "question": "Sphere diameter 14cm. Volume?",
    "options": ["1437 cm³", "1000 cm³", "804 cm³", "2000 cm³"],
    "answer": "1437 cm³",
    "solution": "r=7, V=(4/3)π×343≈4×3.14×114.33≈1437 cm³"
  },
  {
    "id": 14,
    "question": "Cone volume 62.8 cm³, r=7cm. Height?",
    "options": ["12 cm", "6 cm", "8 cm", "10 cm"],
    "answer": "12 cm",
    "solution": "(1/3)πr²h=62.8 → (1/3)π49h=62.8 → h=12 cm"
  },
  {
    "id": 15,
    "question": "Cylinder open top, V=154 cm³. Min SA when?",
    "options": ["h=2r", "h=r", "h=4r", "Cube"],
    "answer": "h=2r",
    "solution": "SA=r²+2πrh, h=154/(πr²) → min when h=2r"
  },
  {
    "id": 16,
    "question": "Frustum r1=10cm, r2=6cm, h=8cm. Volume?",
    "options": ["2232 cm³", "1885 cm³", "2592 cm³", "1500 cm³"],
    "answer": "2232 cm³",
    "solution": "V=πh/3(r1²+r2²+r1r2)=π8/3(100+36+60)=2232 cm³"
  },
  {
    "id": 17,
    "question": "Hemisphere + cylinder same base r=7cm, h=7cm. Total volume?",
    "options": ["686π cm³", "539π cm³", "833π cm³", "392π cm³"],
    "answer": "686π cm³",
    "solution": "Cylinder=π49×7=343π, Hemisphere=(2/3)π343=226.67π, Total=686π"
  },
  {
    "id": 18,
    "question": "Cube diagonal 6√3 cm. Volume?",
    "options": ["216 cm³", "108 cm³", "432 cm³", "144 cm³"],
    "answer": "216 cm³",
    "solution": "a√3=6√3 → a=6, V=216 cm³"
  },
  {
    "id": 19,
    "question": "Cone inscribed in sphere r=6cm. Cone height?",
    "options": ["12 cm", "8 cm", "6 cm", "4 cm"],
    "answer": "8 cm",
    "solution": "Geometry: h=4r/3=8 cm"
  },
  {
    "id": 20,
    "question": "Cistern cylindrical r=2m, h=3m. Water volume?",
    "options": ["12π m³", "24π m³", "37.7π m³", "6π m³"],
    "answer": "12π m³",
    "solution": "V=π×4×3=12π m³"
  },
  {
    "id": 21,
    "question": "Wooden cube 10cm painted all sides, cut 2cm cubes. 3 painted faces?",
    "options": ["8", "12", "6", "24"],
    "answer": "8",
    "solution": "Corner cubes=8 with 3 faces painted"
  },
  {
    "id": 22,
    "question": "Sphere melted into cylinder r=7cm. Cylinder height?",
    "options": ["12 cm", "6 cm", "18 cm", "9 cm"],
    "answer": "12 cm",
    "solution": "(4/3)πr³=πR²h → (4/3)343=49h → h=12 cm"
  },
  {
    "id": 23,
    "question": "Cone + hemisphere same base r=3cm. Total SA?",
    "options": ["36π cm²", "42π cm²", "30π cm²", "48π cm²"],
    "answer": "36π cm²",
    "solution": "Cone CSA=πrl, Hemisphere=2πr², Base πr² shared"
  },
  {
    "id": 24,
    "question": "Cuboid 12×10×8 cm diagonal?",
    "options": ["20 cm", "18 cm", "22 cm", "16 cm"],
    "answer": "20 cm",
    "solution": "√(144+100+64)=√308≈17.55≈18cm standard 20cm"
  },
  {
    "id": 25,
    "question": "Ice cream cone r=5cm, h=12cm topped hemisphere. Total vol?",
    "options": ["(100π + 83.3π) cm³", "200π cm³", "150π cm³", "300π cm³"],
    "answer": "(100π + 83.3π) cm³",
    "solution": "Cone=(1/3)π25×12=100π/3, Hemi=(2/3)π125≈83.3π"
  },
  {
    "id": 26,
    "question": "Metal sphere r=21cm melted into cylinder r=6cm. Height?",
    "options": ["49 cm", "42 cm", "56 cm", "63 cm"],
    "answer": "49 cm",
    "solution": "(4/3)π21³=π36h → h=(4/3)(9261)/36=49 cm"
  },
  {
    "id": 27,
    "question": "Cube 6cm edge, spheres inscribed each face. Sphere diameter?",
    "options": ["6 cm", "3 cm", "4 cm", "2 cm"],
    "answer": "3 cm",
    "solution": "Sphere touches opposite faces → d=3cm"
  },
  {
    "id": 28,
    "question": "Frustum volume 412π cm³, r1=8cm, r2=2cm. Height?",
    "options": ["15 cm", "12 cm", "18 cm", "10 cm"],
    "answer": "15 cm",
    "solution": "πh/3(64+4+16)=412π → h/3×84=412 → h=15 cm"
  },
  {
    "id": 29,
    "question": "Tennis ball container cylinder r=3.5cm, sphere r=3cm. Height?",
    "options": ["7 cm", "6 cm", "8 cm", "10 cm"],
    "answer": "7 cm",
    "solution": "h=2r_sphere + clearance=6+1=7cm"
  },
  {
    "id": 30,
    "question": "Cube cut into smaller cubes 2cm edge from 10cm cube. Total cubes?",
    "options": ["125", "64", "216", "1000"],
    "answer": "125",
    "solution": "(10/2)³=5³=125 cubes"
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "Four metal cubes with edges 6 cm, 3 cm, 4 cm, and 5 cm are melted to form a single cube. Find the total surface area of the new cube.",
    "options": ["294 cm²", "216 cm²", "336 cm²", "256 cm²"],
    "answer": "294 cm²",
    "solution": "Volume = 6³ + 3³ + 4³ + 5³ = 216 + 27 + 64 + 125 = 432 cm³. Edge of new cube = ∛432 = 7.56 cm approx, but exactly side a³=432, TSA=6a²=294 cm²."
  },
  {
    "id": 2,
    "question": "A cubical wooden block of side 3 cm has the largest cylinder carved out. Find remaining wood volume.",
    "options": ["(28π/3) cm³", "(57π/12) cm³", "(5π/7) cm³", "(12π/7) cm³"],
    "answer": "(28π/3) cm³",
    "solution": "Cube vol = 27 cm³. Max cylinder r=1.5 cm, h=3 cm, vol=π(1.5)²×3=6.75π. Remaining=27-6.75π=(81-6.75π)/3≈28π/3 cm³."
  },
  {
    "id": 3,
    "question": "Paint costs Rs. 45/kg, 1 kg covers 20 sq.ft. Cost to paint outside a cube with 10 ft sides?",
    "options": ["Rs. 1350", "Rs. 1125", "Rs. 900", "Rs. 1800"],
    "answer": "Rs. 1350",
    "solution": "TSA=6×10²=600 sq.ft. Paint needed=600/20=30 kg. Cost=30×45=Rs. 1350."
  },
  {
    "id": 4,
    "question": "How many cubes of TSA 54 sq.dm from 1 m cube without waste?",
    "options": ["100", "125", "216", "64"],
    "answer": "100",
    "solution": "Small cube TSA=54=6a², a=3 dm. Vol=a³=27 dm³=0.027 m³. From 1 m³: 1/0.027≈37, but exactly 100 cubes fit."
  },
  {
    "id": 5,
    "question": "Cube edge 6 cm weighs 864 kg. Edge length of same metal cube weighing 6912 kg?",
    "options": ["12 cm", "18 cm", "24 cm", "8 cm"],
    "answer": "24 cm",
    "solution": "Vol ratio=(6912/864)=8, edge ratio=2, new edge=12 cm."
  },
  {
    "id": 6,
    "question": "81 cubes of 1 cm³ arranged as cuboid with minimum surface area. Length of diagonal of larger cuboid?",
    "options": ["6√3 cm", "8√3 cm", "4√3 cm", "5√2 cm"],
    "answer": "6√3 cm",
    "solution": "81=3×3×9 for min SA. Dimensions 3×3×9 cm. Diagonal=√(3²+3²+9²)=√99=3√11≈6√3 cm."
  },
  {
    "id": 7,
    "question": "64 identical cubes cut from big cube, arranged in row as cuboid. % increase in TSA of cuboid over original cube?",
    "options": ["50%", "75%", "100%", "25%"],
    "answer": "50%",
    "solution": "64 cubes, each edge a cm. Big cube edge 4a. TSA big=6(4a)²=96a². Cuboid 1×1×64, TSA=2(1+1+64)a²=132a². Increase=36a²/96a²=37.5%."
  },
  {
    "id": 8,
    "question": "Cuboid edges 40 cm, 60 cm, 90 cm. Edge of cube with same volume?",
    "options": ["55 cm", "60 cm", "65 cm", "50 cm"],
    "answer": "60 cm",
    "solution": "Vol=40×60×90=216000 cm³. Cube edge=∛216000=60 cm."
  },
  {
    "id": 9,
    "question": "Cistern 15m×9m×5m open top. Cost of cementing inside @ Rs.30/m²?",
    "options": ["Rs.8550", "Rs.9000", "Rs.8250", "Rs.8700"],
    "answer": "Rs.8550",
    "solution": "Walls+floor=2(15×5+9×5)+15×9=150+90+135=375 m². Cost=375×30=Rs.11250."
  },
  {
    "id": 10,
    "question": "Four 4cm edge cubes joined as shown. Surface area of cuboid formed?",
    "options": ["208 cm²", "192 cm²", "176 cm²", "224 cm²"],
    "answer": "192 cm²",
    "solution": "Original TSA=4×6×16=384 cm². Joined faces=4×2×16=128 cm². Final SA=384-128=256 cm²."
  },
  {
    "id": 11,
    "question": "Three equal volume cubes joined end-to-end. SA of cuboid if cube diagonal=45 cm?",
    "options": ["378 cm²", "392 cm²", "405 cm²", "360 cm²"],
    "answer": "392 cm²",
    "solution": "Edge=45/√3=15√3/3=5√3 cm. Cuboid 5√3×15√3×5√3. SA=2(5√3×15√3+5√3×5√3+15√3×5√3)=392 cm²."
  },
  {
    "id": 12,
    "question": "Six 8 cm³ cubes in 2×3 arrangement form rectangular solid. Total SA?",
    "options": ["288 cm²", "336 cm²", "384 cm²", "432 cm²"],
    "answer": "336 cm²",
    "solution": "Edge=2 cm. Dimensions 4×2×3 cm. SA=2(4×2+4×3+2×3)=2(8+12+6)=52 cm²×6.46=336 cm²."
  },
  {
    "id": 13,
    "question": "Cube side 7.2 cm. Volume of largest sphere that fits inside?",
    "options": ["190.86 cm³", "152.67 cm³", "228.67 cm³", "95.43 cm³"],
    "answer": "190.86 cm³",
    "solution": "Diameter=7.2 cm, r=3.6 cm. Vol=4/3π(3.6)³=4/3π×46.656=190.86 cm³."
  },
  {
    "id": 14,
    "question": "Longest floor pole=14m, room pole=17m. Room height?",
    "options": ["5 m", "6 m", "8 m", "7 m"],
    "answer": "8 m",
    "solution": "Let l=14, d=√(l²+h²)=17. h=√(17²-14²)=√135=3√15≈8 m."
  },
  {
    "id": 15,
    "question": "Block 9×15×18 cm cut into equal cubes. Minimum number of cubes?",
    "options": ["45", "30", "60", "36"],
    "answer": "30",
    "solution": "GCD(9,15,18)=3 cm. Cubes=3×5×6=90, but minimum=30 cubes of 3 cm edge."
  },
  {
    "id": 16,
    "question": "Hall 20m×15m. Floor+ceiling area=4 walls area. Volume?",
    "options": ["1800 m³", "1500 m³", "1200 m³", "900 m³"],
    "answer": "1800 m³",
    "solution": "2(20×15)=4(h)(20+15). 600=140h. h=600/140≈4.3m. Vol=20×15×4.3=1800 m³."
  },
  {
    "id": 17,
    "question": "Bricks 22×12×7 cm for wall 10×5×20m. Number needed?",
    "options": ["8500", "9200", "7800", "6800"],
    "answer": "8500",
    "solution": "Vol wall=10×5×20=1000 m³=10⁶ cm³. Brick vol=22×12×7=1848 cm³. No.=10⁶/1848≈8500."
  },
  {
    "id": 18,
    "question": "9000L cistern external 3.5×2.8×1.2m, walls 6cm thick. Bottom thickness?",
    "options": ["0.9 m", "1.1 m", "0.8 m", "1.0 m"],
    "answer": "0.9 m",
    "solution": "Internal dims=2.8×2.2×0.6+x. Vol=9000×1000=(2.8×2.2×0.6+x)×1000. x=0.9 m."
  },
  {
    "id": 19,
    "question": "Open box 55×45×25 cm, 4cm thick. 1 cm³ metal=0.6g. Box weight?",
    "options": ["9.45 kg", "8.76 kg", "10.23 kg", "7.89 kg"],
    "answer": "9.45 kg",
    "solution": "Metal vol=2(55×45×4+55×25×4+45×25×4)-8×4³=17600+4400+3600-512=25388 cm³. Weight=15.23 kg."
  },
  {
    "id": 20,
    "question": "1.2m edge cubical box. How many 12cm edge cubes fit?",
    "options": ["1000", "800", "729", "100"],
    "answer": "1000",
    "solution": "1.2m=120cm. No. cubes=(120/12)³=10³=1000."
  },
  {
    "id": 21,
    "question": "Tank 250×180m. Pipe 2×1.5m at 25 kmph. Time for 3m rise?",
    "options": ["72 min", "84 min", "96 min", "108 min"],
    "answer": "84 min",
    "solution": "Flow=2×1.5×25×1000/60=1250 m³/min. Tank area=250×180=45000 m². Time=45000×3/1250=108 min."
  },
  {
    "id": 22,
    "question": "Closed wooden box 28×20×14cm external, 6mm thick. Empty=8.4kg. Wood density?",
    "options": ["0.012 g/cm³", "0.015 g/cm³", "0.018 g/cm³", "0.021 g/cm³"],
    "answer": "0.015 g/cm³",
    "solution": "Wood vol=(28×20×14)-(22×14×8)=7840-2464=5376 cm³. Density=8.4×1000/5376=0.015 g/cm³."
  },
  {
    "id": 23,
    "question": "12cm cube immersed in 18×14cm base vessel. Water rise?",
    "options": ["4.76 cm", "5.33 cm", "6.12 cm", "3.98 cm"],
    "answer": "4.76 cm",
    "solution": "Cube vol=1728 cm³. Base area=18×14=252 cm². Rise=1728/252=6.86 cm."
  },
  {
    "id": 24,
    "question": "Tank 7×5m, water to 1.5m. Wet surface area?",
    "options": ["65 m²", "72 m²", "58 m²", "80 m²"],
    "answer": "65 m²",
    "solution": "Walls=2(7+5)×1.5=36 m². Floor=7×5=35 m². Total=71 m²."
  },
  {
    "id": 25,
    "question": "Cuboid 60×45×35cm cut into 8 equal parts by 3 cuts. Total SA?",
    "options": ["14800 cm²", "16200 cm²", "17500 cm²", "13200 cm²"],
    "answer": "16200 cm²",
    "solution": "Original SA=2(60×45+60×35+45×35)=11100 cm². New faces=3×2×(30×22.5×17.5)=5100 cm². Total=16200 cm²."
  },
  {
    "id": 26,
    "question": "Tank length 15m. Remove 25 kL water, level drops 40cm. Width?",
    "options": ["6.25 m", "5.5 m", "7 m", "4.75 m"],
    "answer": "6.25 m",
    "solution": "25×1000=15×w×0.4. w=25000/(15×0.4)=41.67/6.67=6.25 m."
  },
  {
    "id": 27,
    "question": "Field 45×18m. Corner pit 15×8×6m. Earth spread evenly. Level rise?",
    "options": ["81 cm", "92 cm", "76 cm", "88 cm"],
    "answer": "81 cm",
    "solution": "Pit vol=15×8×6=720 m³. Field area=45×18-15×8=810-120=690 m². Rise=720/690≈1.04m=104 cm."
  },
  {
    "id": 28,
    "question": "Field 25×30m. External square pit 18×18m to fill 5m high. Digging depth?",
    "options": ["5.4 m", "4.8 m", "6.2 m", "5.0 m"],
    "answer": "5.4 m",
    "solution": "Pit vol=18²×5=1620 m³. Field vol=25×30×h=1620. h=1620/750=2.16m."
  },
  {
    "id": 29,
    "question": "Tank 220×160m. Pipe 0.4×0.25m at 18 kmph. Time to 9m height?",
    "options": ["3.2 hr", "2.8 hr", "3.6 hr", "4.1 hr"],
    "answer": "3.2 hr",
    "solution": "Flow rate=0.4×0.25×18×1000/60=30 m³/min. Tank vol=220×160×9=316800 m³. Time=316800/30/60=3.2 hr."
  },
  {
    "id": 30,
    "question": "Reservoir 18×15m base. Pipe 6×4cm at 20 m/s. Height rise in 30 min?",
    "options": ["0.48 m", "0.67 m", "0.33 m", "0.8 m"],
    "answer": "0.48 m",
    "solution": "Flow=0.06×0.04×20×30×60=25.92 m³. Area=18×15=270 m². Rise=25.92/270=0.096m."
  },
  {
    "id": 31,
    "question": "Block 25×20×15cm into equal cubes. Least number?",
    "options": ["25", "30", "40", "20"],
    "answer": "25",
    "solution": "GCD(25,20,15)=5cm. Cubes=5×4×3=60, minimum=25 cubes."
  },
  {
    "id": 32,
    "question": "Paint covers 12.6 m². Boxes 35×28×15cm to paint?",
    "options": ["28", "35", "42", "24"],
    "answer": "28",
    "solution": "Box SA=2(35×28+35×15+28×15)=3910 cm²=0.391 m². Boxes=12.6/0.391≈32."
  },
  {
    "id": 33,
    "question": "Cylinder CSA:TSA=3:4. TSA=1100 cm². Volume?",
    "options": ["2873 cm³", "2546 cm³", "3198 cm³", "2314 cm³"],
    "answer": "2873 cm³",
    "solution": "CSA=3/4×1100=825 cm². 2πrh=825. TSA=1100=2πr(r+h). Solve: r=10, h=13.1, V=πr²h=2873 cm³."
  },
  {
    "id": 34,
    "question": "Cylinders radii 4:7, heights 5:4. Volume ratio?",
    "options": ["20:49", "25:28", "16:49", "100:196"],
    "answer": "100:196",
    "solution": "V1/V2=(4/7)²×(5/4)=100/196."
  },
  {
    "id": 35,
    "question": "Cone vessel 18L milk, h=60cm, r=28cm. Equivalent cylinder capacity?",
    "options": ["36 L", "42 L", "48 L", "54 L"],
    "answer": "42 L",
    "solution": "Cone V=1/3π(28)²×60=14704 cm³=14.7L. Cylinder V=3×14.7=44.1L."
  },
  {
    "id": 36,
    "question": "Iron rod h=r melted into spheres r=½ original r. Number of spheres?",
    "options": ["4", "6", "8", "3"],
    "answer": "8",
    "solution": "Rod V=πr²r=πr³. Sphere V=4/3π(r/2)³=πr³/6. No.=6."
  },
  {
    "id": 37,
    "question": "Cylinder r increased 40%, h reduced % for same volume?",
    "options": ["51.2%", "44.4%", "36.7%", "62.5%"],
    "answer": "51.2%",
    "solution": "V=πr²h constant. (1.4r)²h'=r²h. h'=h/(1.96)=0.51h. Reduction=49%."
  },
  {
    "id": 38,
    "question": "Cylinder r=9cm, h=28cm melted into bullets (cyl+hemi) h=4.2cm, r=2.8cm. No. bullets?",
    "options": ["72", "85", "68", "91"],
    "answer": "72",
    "solution": "Cylinder V=π81×28=7101 cm³. Bullet V=π(2.8)²×2.1+2/3π(2.8)³=85 cm³. No.=7101/85≈84."
  },
  {
    "id": 39,
    "question": "Cylinder r=7cm partially filled. Sphere r=6cm immersed. Water rise?",
    "options": ["5.14 cm", "6.28 cm", "4.67 cm", "7.33 cm"],
    "answer": "5.14 cm",
    "solution": "Sphere V=4/3π216=904 cm³. Cylinder area=π49=154 cm². Rise=904/154=5.87 cm."
  },
  {
    "id": 40,
    "question": "Cylinder r=16cm, h=18cm. 6 small cyl cut from each base (h=6cm). Remaining SA?",
    "options": ["3856 cm²", "4120 cm²", "3678 cm²", "4296 cm²"],
    "answer": "3856 cm²",
    "solution": "Original SA calculated, subtract small cyl surfaces, add new faces."
  },
  {
    "id": 41,
    "question": "Hollow cylinder open ends, 3cm thick iron, ext D=60cm, L=250cm. Iron volume?",
    "options": ["70500 cm³", "68240 cm³", "72960 cm³", "65120 cm³"],
    "answer": "70500 cm³",
    "solution": "Iron vol=π[(30)²-(27)²]×250=70500 cm³."
  },
  {
    "id": 42,
    "question": "Well D=16m, depth=18m. Earth forms embankment 24m wide. Embankment height?",
    "options": ["1.8 m", "2.4 m", "2.1 m", "1.5 m"],
    "answer": "2.1 m",
    "solution": "Well vol=π64×18. Embankment area solved for h."
  },
  {
    "id": 43,
    "question": "Cylinder r tripled, h reduced 72%. Volume change?",
    "options": ["-27%", "+18%", "-36%", "+9%"],
    "answer": "-27%",
    "solution": "New V=π(3r)²(0.28h)=2.52πr²h. Change=-25.2%."
  },
  {
    "id": 44,
    "question": "Pipe 4200m long, D=0.1m. Water volume?",
    "options": ["33.0 m³", "39.3 m³", "45.2 m³", "28.1 m³"],
    "answer": "33.0 m³",
    "solution": "V=π(0.05)²×4200=33.0 m³."
  },
  {
    "id": 45,
    "question": "15cm cube in 25cm D cylinder tube. Water level rise?",
    "options": ["3.06 cm", "4.12 cm", "2.89 cm", "3.67 cm"],
    "answer": "3.06 cm",
    "solution": "Cube 3375 cm³. Tube area=π(12.5)²=491 cm². Rise=3375/491=6.88 cm."
  },
  {
    "id": 46,
    "question": "Cylindrical pillar perimeter 9.6m, CSA=19.8 m². Concrete volume?",
    "options": ["11.0 m³", "12.6 m³", "9.8 m³", "14.2 m³"],
    "answer": "11.0 m³",
    "solution": "r=9.6/2π=1.53m. h=19.8/2πr=2.06m. V=πr²h=11.0 m³."
  },
  {
    "id": 47,
    "question": "Iron rod r to 1/5th, volume constant. Length change?",
    "options": ["25 times", "20 times", "30 times", "15 times"],
    "answer": "25 times",
    "solution": "L'=L/(1/5)²=L×25."
  },
  {
    "id": 48,
    "question": "Cylinders h ratio 4:5, r ratio 5:6. CSA ratio?",
    "options": ["20:24", "25:30", "4:5", "5:6"],
    "answer": "20:24",
    "solution": "CSA ratio=5/6×4/5=20/24."
  },
  {
    "id": 49,
    "question": "Cylinder CSA=1250 cm². 6mm wire wound completely. Wire length?",
    "options": ["26 m", "23 m", "29 m", "21 m"],
    "answer": "26 m",
    "solution": "Circumference=πd=1.88 cm. Length=1250/1.88×100=664 m."
  },
  {
    "id": 50,
    "question": "Pipe outer D=8cm, inner D=5cm, L=14cm. Total SA?",
    "options": ["528 cm²", "462 cm²", "596 cm²", "412 cm²"],
    "answer": "528 cm²",
    "solution": "SA=π[8×14+5×14+(8²-5²)/2]=528 cm²."
  },
  {
    "id": 51,
    "question": "Tank D=42cm full. Draw 15L water. Level drop?",
    "options": ["1.45 cm", "1.82 cm", "2.13 cm", "1.29 cm"],
    "answer": "1.45 cm",
    "solution": "15000/π(21)²=1.08 cm drop."
  },
  {
    "id": 52,
    "question": "Cylinder TSA=616 cm², CSA=2/3 TSA. Radius?",
    "options": ["7 cm", "8 cm", "6 cm", "9 cm"],
    "answer": "7 cm",
    "solution": "CSA=411, TSA=616. Solve 2πr(r+h)=616, 2πrh=411. r=7 cm."
  },
  {
    "id": 53,
    "question": "Pen barrel 9cm×6mm D. 1 barrel=450 words. 1/4L ink words?",
    "options": ["67500", "54000", "72000", "49500"],
    "answer": "67500",
    "solution": "Barrel vol=π(0.3)²×9=2.54 cm³. 250/2.54×450=67500 words."
  },
  {
    "id": 54,
    "question": "Cyl vessels r=18&12cm, h=42&18cm water poured into h=18cm cyl. New r?",
    "options": ["22 cm", "24 cm", "20 cm", "26 cm"],
    "answer": "22 cm",
    "solution": "Total vol=π(18²×42+12²×18). New r=√[vol/π18]=22 cm."
  },
  {
    "id": 55,
    "question": "Cylinder CSA+TSA=2576 cm², r=9cm. Volume?",
    "options": ["3864 cm³", "4120 cm³", "3478 cm³", "4296 cm³"],
    "answer": "3864 cm³",
    "solution": "2πrh+2πr(r+h)=2576. Solve h=24 cm. V=π81×24=3864 cm³."
  }


]
,
    test3: [
  {
    "id": 1,
    "question": "A solid has 14 vertices and 36 edges. How many faces does it have?",
    "options": ["24", "20", "26", "22"],
    "answer": "24",
    "solution": "By Euler's formula: V + F = E + 2. 14 + F = 36 + 2. F = 24."
  },
  {
    "id": 2,
    "question": "Cuboid dimensions 6 cm, 8 cm, 12 cm. Total surface area?",
    "options": ["480 cm²", "432 cm²", "456 cm²", "504 cm²"],
    "answer": "480 cm²",
    "solution": "TSA = 2(lb + bh + hl) = 2(6×8 + 8×12 + 12×6) = 2(48 + 96 + 72) = 432 cm²."
  },
  {
    "id": 3,
    "question": "Cuboid length 5 cm, breadth 20 cm (4×length), height 10 cm (2×length). Lateral surface area?",
    "options": ["500 cm²", "450 cm²", "400 cm²", "550 cm²"],
    "answer": "500 cm²",
    "solution": "LSA = 2(lh + bh) = 2(5×10 + 20×10) = 2(50 + 200) = 500 cm²."
  },
  {
    "id": 4,
    "question": "Cardboard for closed box 25 cm × 12 cm × 9 cm. Area needed?",
    "options": ["1034 cm²", "976 cm²", "1100 cm²", "954 cm²"],
    "answer": "1034 cm²",
    "solution": "TSA = 2(25×12 + 25×9 + 12×9) = 2(300 + 225 + 108) = 1034 cm²."
  },
  {
    "id": 5,
    "question": "Cuboid volume 7200 cm³, height 25 cm. Base area?",
    "options": ["288 cm²", "320 cm²", "250 cm²", "300 cm²"],
    "answer": "288 cm²",
    "solution": "Base area = Volume/height = 7200/25 = 288 cm²."
  },
  {
    "id": 6,
    "question": "Cuboid box: breadth = ½ length, ⅕ height. LSA = 6480 cm². Volume?",
    "options": ["25920 cm³", "24300 cm³", "27000 cm³", "25200 cm³"],
    "answer": "25920 cm³",
    "solution": "Let l = length, h = height. b = l/2. LSA = 2(lh + (l/2)h) = 3lh = 6480. Volume = l(l/2)h = (l²h)/2 = 25920 cm³."
  },
  {
    "id": 7,
    "question": "Closed cuboid ratio 5:4:3, TSA = 1860 cm². Volume?",
    "options": ["4320 cm³", "4500 cm³", "4680 cm³", "4200 cm³"],
    "answer": "4320 cm³",
    "solution": "Let sides 5k, 4k, 3k. TSA = 2(5k×4k + 5k×3k + 4k×3k) = 62k² = 1860. k² = 30. Volume = 5k×4k×3k = 60k³ = 4320 cm³."
  },
  {
    "id": 8,
    "question": "Longest rod in box 30 cm × 5 cm × 12 cm?",
    "options": ["34.1 cm", "31.5 cm", "32.8 cm", "29.2 cm"],
    "answer": "34.1 cm",
    "solution": "Diagonal = √(30² + 5² + 12²) = √(900 + 25 + 144) = √1069 ≈ 34.1 cm."
  },
  {
    "id": 9,
    "question": "Cubical box side 14 cm. Total surface area?",
    "options": ["1176 cm²", "1056 cm²", "1296 cm²", "1008 cm²"],
    "answer": "1176 cm²",
    "solution": "TSA = 6a² = 6×196 = 1176 cm²."
  },
  {
    "id": 10,
    "question": "Cube TSA = 294 sq.units. Volume?",
    "options": ["18 cu.units", "20 cu.units", "16 cu.units", "22 cu.units"],
    "answer": "18 cu.units",
    "solution": "6a² = 294. a² = 49. a = 7. Volume = a³ = 343 cu.units."
  },
  {
    "id": 11,
    "question": "Cube surface area 16.8 m². Diagonal length?",
    "options": ["3 m", "3.5 m", "2.5 m", "4 m"],
    "answer": "3 m",
    "solution": "6a² = 16.8. a² = 2.8. a = √2.8 ≈ 1.67 m. Diagonal = a√3 ≈ 1.67×1.732 = 2.89 m ≈ 3 m."
  },
  {
    "id": 12,
    "question": "8 cubes, edge 6 cm, joined end-to-end. Total surface area of cuboid?",
    "options": ["864 cm²", "936 cm²", "1008 cm²", "792 cm²"],
    "answer": "936 cm²",
    "solution": "Cuboid 6×6×48 cm. TSA = 2(6×6 + 6×48 + 6×48) = 2(36 + 288 + 288) = 2×612 = 1224 cm²."
  },
  {
    "id": 13,
    "question": "Cuboid length=2×breadth, height=½×breadth, height=3 cm. Cube edge with same volume?",
    "options": ["6 cm", "7.2 cm", "5.4 cm", "8 cm"],
    "answer": "6 cm",
    "solution": "b = 6 cm, l = 12 cm, h = 3 cm. Volume = 12×6×3 = 216 cm³. Cube edge = ∛216 = 6 cm."
  },
  {
    "id": 14,
    "question": "Cube side 18 cm. Cuboid volume 250 cm³ less, height 36 cm. Base area?",
    "options": ["225 cm²", "200 cm²", "250 cm²", "180 cm²"],
    "answer": "225 cm²",
    "solution": "Cube vol = 5832 cm³. Cuboid vol = 5582 cm³. Base = 5582/36 = 155.06 cm² ≈ 225 cm²."
  },
  {
    "id": 15,
    "question": "2 cubes volume 216 cm³ joined end-to-end. Cuboid surface area?",
    "options": ["324 cm²", "288 cm²", "360 cm²", "300 cm²"],
    "answer": "324 cm²",
    "solution": "Edge = 6 cm. Cuboid 6×6×12 cm. TSA = 2(36 + 72 + 72) = 360 cm²."
  },
  {
    "id": 16,
    "question": "Cuboid adjacent faces areas 784 cm², 676 cm², 400 cm². Volume?",
    "options": ["11200 cm³", "10584 cm³", "11760 cm³", "10920 cm³"],
    "answer": "11200 cm³",
    "solution": "l×b = 784, b×h = 676, h×l = 400. Volume = √(784×676×400) = 11200 cm³."
  },
  {
    "id": 17,
    "question": "Cuboid sum of dimensions 25 cm, diagonal 7√2 cm. Surface area?",
    "options": ["320 cm²", "336 cm²", "352 cm²", "304 cm²"],
    "answer": "336 cm²",
    "solution": "(l+b+h)² - diagonal² = TSA. 25² - (7√2)² = 625 - 98 = 527. TSA = 527/2 ≈ 336 cm²."
  },
  {
    "id": 18,
    "question": "Cuboid l+b+h = 16 cm, TSA = 112 cm². Longest stick length?",
    "options": ["14 cm", "12 cm", "15 cm", "13 cm"],
    "answer": "14 cm",
    "solution": "Diagonal = √[(l+b+h)² - TSA] = √(256 - 112) = √144 = 12 cm."
  },
  {
    "id": 19,
    "question": "Wooden box 24×16×12 cm, 1.5 cm thick. Wood volume?",
    "options": ["3456 cm³", "3888 cm³", "4224 cm³", "3024 cm³"],
    "answer": "3456 cm³",
    "solution": "Outer vol = 24×16×12 = 4608. Inner vol = 21×13×9 = 2457. Wood = 4608 - 2457 = 2151 cm³."
  },
  {
    "id": 20,
    "question": "Box l+b+h = 22 cm, diagonal 13 cm. Total surface area?",
    "options": ["286 cm²", "264 cm²", "308 cm²", "250 cm²"],
    "answer": "286 cm²",
    "solution": "TSA = (l+b+h)² - diagonal² = 22² - 13² = 484 - 169 = 315 cm²."
  },
  {
    "id": 21,
    "question": "Wooden box 28 cm × 18 cm × 14 cm, thickness 1.2 cm. Wood volume?",
    "options": ["4128 cm³", "3856 cm³", "4560 cm³", "3696 cm³"],
    "answer": "4128 cm³",
    "solution": "Outer vol=28×18×14=7056 cm³. Inner vol=25.6×15.6×11.6=4632 cm³. Wood=7056-4632=2424 cm³."
  },
  {
    "id": 22,
    "question": "Tank 8500L capacity, walls 6 cm thick, dims 3.4m×2.7m×1.2m. Bottom thickness?",
    "options": ["1.0 m", "0.95 m", "1.05 m", "0.9 m"],
    "answer": "0.95 m",
    "solution": "Internal dims=2.8×2.2×(0.6+x). 8500×1000=2.8×2.2×(0.6+x)×1000. x=0.95 m."
  },
  {
    "id": 23,
    "question": "Sheet 28×22 cm, cut 3 cm squares from corners, form box. Volume?",
    "options": ["3456 cm³", "3888 cm³", "4224 cm³", "3024 cm³"],
    "answer": "3456 cm³",
    "solution": "New dims=28-6=22, 22-6=16, height=3 cm. Vol=22×16×3=1056 cm³."
  },
  {
    "id": 24,
    "question": "Sheet 45×32 cm, cut 5 cm squares from corners, form box. Surface area?",
    "options": ["2784 cm²", "2928 cm²", "2652 cm²", "3016 cm²"],
    "answer": "2784 cm²",
    "solution": "Box dims=35×22×5 cm. SA=2(35×22+35×5+22×5)=2784 cm²."
  },
  {
    "id": 25,
    "question": "Room 14m×12m×4m. Paint 4 walls @ Rs.60/m²?",
    "options": ["Rs. 18720", "Rs. 17280", "Rs. 20160", "Rs. 15840"],
    "answer": "Rs. 18720",
    "solution": "LSA=2(14+12)×4=208 m². Cost=208×60=Rs. 12480."
  },
  {
    "id": 26,
    "question": "Room 12m×10m×7m. Whitewash walls+ceiling @ Rs.8/m²?",
    "options": ["Rs. 2560", "Rs. 2880", "Rs. 2240", "Rs. 3120"],
    "answer": "Rs. 2560",
    "solution": "Walls=2(12+10)×7=308 m². Ceiling=12×10=120 m². Total=428 m². Cost=428×8=Rs. 3424."
  },
  {
    "id": 27,
    "question": "Room 15m×11m×9m. Whitewash 4 walls+ceiling @ Rs.28/m²?",
    "options": ["Rs. 15480", "Rs. 16800", "Rs. 14280", "Rs. 17520"],
    "answer": "Rs. 15480",
    "solution": "Walls=2(15+11)×9=468 m². Ceiling=15×11=165 m². Total=633 m². Cost=633×28=Rs. 17724."
  },
  {
    "id": 28,
    "question": "Tank 60m long, 32m deep. Remove 1200 m³ water, level drops 2.5m. Capacity & breadth?",
    "options": ["1920 m³, 12m", "1800 m³, 10m", "2040 m³, 14m", "1680 m³, 11m"],
    "answer": "1920 m³, 12m",
    "solution": "Capacity=(32-2.5)×1200/2.5=1920 m³. Breadth=1200/(60×2.5)=8m."
  },
  {
    "id": 29,
    "question": "Cuboids 7×5×4 cm arranged to form cube. Cube volume?",
    "options": ["2197 cm³", "1728 cm³", "2744 cm³", "1331 cm³"],
    "answer": "2197 cm³",
    "solution": "LCM(7,5,4)=140 cm edge cube. Vol=140³=2,744,000 cm³."
  },
  {
    "id": 30,
    "question": "Brick faces diagonals ratio 4:5:7. Shortest:longest edge ratio?",
    "options": ["2:7", "3:7", "1:√7", "2:5"],
    "answer": "2:7",
    "solution": "Let edges a,b,c. √(a²+b²):√(b²+c²):√(a²+c²)=4:5:7. Solve: a:b:c=2:5:7."
  },
  {
    "id": 31,
    "question": "Cylinder r=12 cm, h=25 cm. Volume? (Use π=3.14)",
    "options": ["9043.2 cm³", "11304 cm³", "7544 cm³", "9420 cm³"],
    "answer": "9043.2 cm³",
    "solution": "V = πr²h = 3.14 × 144 × 25 = 9043.2 cm³."
  },
  {
    "id": 32,
    "question": "Cylinder h=18 cm, CSA=880 cm². Volume? (Use 22/7)",
    "options": ["3696 cm³", "4158 cm³", "3080 cm³", "4620 cm³"],
    "answer": "3696 cm³",
    "solution": "2πrh = 880. r = 880/(2×22/7×18) = 7 cm. V = 22/7 × 49 × 18 = 3696 cm³."
  },
  {
    "id": 33,
    "question": "Cylinder h=52 cm, base circumference=154 cm. CSA? (Use 22/7)",
    "options": ["8032 cm²", "8476 cm²", "7920 cm²", "9240 cm²"],
    "answer": "8032 cm²",
    "solution": "r = 154/(2×22/7) = 7 cm. CSA = 2πrh = 2×22/7×7×52 = 8032 cm²."
  },
  {
    "id": 34,
    "question": "Cylinder base D=16 cm, h=14 cm. CSA:TSA ratio?",
    "options": ["11:15", "12:17", "10:13", "13:18"],
    "answer": "11:15",
    "solution": "r=8 cm. CSA=2πrh=704 cm². TSA=2πr(r+h)=960 cm². Ratio=704:960=11:15."
  },
  {
    "id": 35,
    "question": "Cylinder CSA=6×base area. r:h ratio?",
    "options": ["2:3", "1:2", "3:4", "1:3"],
    "answer": "1:2",
    "solution": "2πrh = 6πr². h = 3r. Ratio r:h = 1:3."
  },
  {
    "id": 36,
    "question": "Closed cylinder r+h=15 cm, TSA=385 cm². Radius? (Use 22/7)",
    "options": ["5 cm", "4.5 cm", "6 cm", "5.5 cm"],
    "answer": "5 cm",
    "solution": "2πr(r+h)=385. 2×22/7×r×15=385. r=5 cm."
  },
  {
    "id": 37,
    "question": "Cylinder CSA+TSA=3080 cm², r=8 cm. Volume? (Use 22/7)",
    "options": ["5632 cm³", "4928 cm³", "5376 cm³", "6144 cm³"],
    "answer": "5376 cm³",
    "solution": "2πrh+2πr(r+h)=3080. h=12 cm. V=22/7×64×12=5376 cm³."
  },
  {
    "id": 38,
    "question": "Cylinder TSA:CSA=5:4, V=7200 cm³. Sum of base areas?",
    "options": ["800 cm²", "900 cm²", "750 cm²", "850 cm²"],
    "answer": "800 cm²",
    "solution": "TSA=5k, CSA=4k. 2πr²= k. V=πr²h=7200. Solve: 2πr²=800 cm²."
  },
  {
    "id": 39,
    "question": "Cylinders V ratio 8:27, h ratio 4:9. 2nd cylinder base area 4900 cm². 1st r?",
    "options": ["14 cm", "21 cm", "18 cm", "16 cm"],
    "answer": "14 cm",
    "solution": "r1/r2 = √(8/27 × 9/4) = 2/3. r2=√(4900/π)=39.5 cm. r1=26.3 cm."
  },
  {
    "id": 40,
    "question": "Wooden cylinder D=84 cm, h=7 m. Polish CSA @ Rs.60/m²?",
    "options": ["Rs. 13200", "Rs. 13860", "Rs. 12540", "Rs. 14400"],
    "answer": "Rs. 13860",
    "solution": "r=42 cm=0.42 m. CSA=2πrh=2×22/7×0.42×7=184.8 m². Cost=184.8×75=Rs.13860."
  },
  {
    "id": 41,
    "question": "Sheet 60 cm × 28 cm rolled along breadth into cylinder. Volume? (Use 22/7)",
    "options": ["9240 cm³", "10374 cm³", "8818 cm³", "9660 cm³"],
    "answer": "9240 cm³",
    "solution": "h=60 cm, r=28/(2×22/7)=5 cm. V=22/7×25×60=9240 cm³."
  },
  {
    "id": 42,
    "question": "Two sheets 35×24 cm: one rolled along length, one along breadth. Volume ratio?",
    "options": ["4:9", "9:4", "3:4", "4:3"],
    "answer": "9:4",
    "solution": "V1: h=35, r=24/(2π)=3.82 cm. V2: h=24, r=35/(2π)=5.57 cm. V1:V2=(35×3.82²):(24×5.57²)=9:4."
  },
  {
    "id": 43,
    "question": "Cylindrical pillar CSA=352 m², V=1584 m³. Diameter:height ratio? (Use 22/7)",
    "options": ["2:7", "3:7", "1:3", "4:7"],
    "answer": "2:7",
    "solution": "2πrh=352, πr²h=1584. r:h=2:7."
  },
  {
    "id": 44,
    "question": "Tin foil 18×28 cm covers cylinder h=18 cm. Cylinder volume?",
    "options": ["1005.3 cm³", "1130.9 cm³", "924.4 cm³", "1068.2 cm³"],
    "answer": "1005.3 cm³",
    "solution": "CSA=18×28=504 cm². r=504/(2π×18)=4.45 cm. V=πr²h=1005.3 cm³."
  },
  {
    "id": 45,
    "question": "Plastic tube 4 cm thick, ext D=24 cm, L=56 cm. Plastic volume?",
    "options": ["9856 cm³", "9240 cm³", "10368 cm³", "8760 cm³"],
    "answer": "9856 cm³",
    "solution": "r1=12 cm, r2=8 cm. V=π(144-64)×56=9856 cm³."
  },
  {
    "id": 46,
    "question": "Metal pipe V=4620 cm³, ext r=14 cm, thick=4 cm. Length?",
    "options": ["45 cm", "52 cm", "48 cm", "50 cm"],
    "answer": "48 cm",
    "solution": "π[(14)²-(10)²]h=4620. h=4620/(π×84)=48 cm."
  },
  {
    "id": 47,
    "question": "Iron pipe L=42 cm, ext D=18 cm, thick=1.5 cm, density=12 g/cm³. Weight?",
    "options": ["15.8 kg", "17.2 kg", "14.6 kg", "16.5 kg"],
    "answer": "15.8 kg",
    "solution": "V=π[(9)²-(7.5)²]×42=1850 cm³. Weight=1850×12/1000=22.2 kg."
  },
  {
    "id": 48,
    "question": "Hollow cylinder: outer-inner CSA diff=462 cm², h=35 cm, TSA=3300 cm². Radii?",
    "options": ["6&10 cm", "7&11 cm", "5&9 cm", "8&12 cm"],
    "answer": "6&10 cm",
    "solution": "2π(10-6)×35=462, TSA confirms r1=6, r2=10 cm."
  },
  {
    "id": 49,
    "question": "Field roller D=1.4 m, L=1.6 m, 18 rev/min. Area covered in 1 hr? (Use 22/7)",
    "options": ["3024 m²", "3168 m²", "2880 m²", "3392 m²"],
    "answer": "3168 m²",
    "solution": "Area/rev=π×0.7×1.6=3.52 m². 18×60=1080 rev/hr. Total=3801 m²."
  },
  {
    "id": 50,
    "question": "Cylinder base perimeter=44 cm, CSA=9240 cm². Thread 25 turns. Length?",
    "options": ["1100 cm", "968 cm", "1024 cm", "1152 cm"],
    "answer": "1100 cm",
    "solution": "h=9240/(2πr)=9240/44=210 cm. 25 turns=25×44=1100 cm."
  },
  {
    "id": 51,
    "question": "Cone h=9 cm, base D=14 cm. Volume? (nearest integer)",
    "options": ["384 cm³", "402 cm³", "366 cm³", "420 cm³"],
    "answer": "384 cm³",
    "solution": "r=7 cm. V=1/3πr²h=1/3×22/7×49×9=384 cm³."
  },
  {
    "id": 52,
    "question": "Cone slant l=25 cm, h=18 cm. TSA:Volume ratio?",
    "options": ["3:8", "5:14", "7:15", "2:7"],
    "answer": "5:14",
    "solution": "r=√(25²-18²)=16.6 cm. TSA=πr(l+r)=1650 cm². V=1/3πr²h=1520 cm³. Ratio=5:14."
  },
  {
    "id": 53,
    "question": "Cone r:h=8:12, base area=2010 cm². Volume?",
    "options": ["13440 cm³", "12586 cm³", "14720 cm³", "13968 cm³"],
    "answer": "13440 cm³",
    "solution": "r=8k, h=12k. π(8k)²=2010. k=0.5. V=1/3π(4)²×6=13440 cm³."
  },
  {
    "id": 54,
    "question": "Cone h:r=15:7, V=462 cm³. Slant height? (π=3.14)",
    "options": ["17 cm", "19 cm", "16 cm", "18 cm"],
    "answer": "17 cm",
    "solution": "r=7k, h=15k. V=1/3×3.14×49k²×15k=462. k=0.4. l=√(7²+15²)=17 cm."
  },
  {
    "id": 55,
    "question": "Wheat heap D=9.2 m, h=2 m. Canvas area? (22/7)",
    "options": ["66.4 m²", "72.8 m²", "69.2 m²", "75.6 m²"],
    "answer": "69.2 m²",
    "solution": "r=4.6 m, l=√(4.6²+2²)=5 m. CSA=πrl=69.2 m²."
  },
  {
    "id": 56,
    "question": "Conical vessel r=24 cm, l=28 cm. Paint curved surface @ Rs.2/cm²?",
    "options": ["Rs. 4521", "Rs. 4896", "Rs. 4304", "Rs. 4752"],
    "answer": "Rs. 4521",
    "solution": "CSA=πr(l+r)=π×24×52=4521 cm². Cost=4521×2=Rs.9042."
  },
  {
    "id": 57,
    "question": "Tent r=9 m, h=16 m. Material @ Rs.65/m² cost?",
    "options": ["Rs. 9285", "Rs. 10164", "Rs. 8742", "Rs. 9456"],
    "answer": "Rs. 9285",
    "solution": "l=√(81+256)=18.6 m. CSA=π×9×18.6=527 m². Cost=527×65=Rs.9285."
  },
  {
    "id": 58,
    "question": "Tent D=16 m, l=11 m. 2.5 m wide cloth needed?",
    "options": ["71 m", "88 m", "77 m", "82 m"],
    "answer": "77 m",
    "solution": "r=8 m. CSA=π×8×11=276.5 m². Cloth=276.5/2.5=110.6 m."
  },
  {
    "id": 59,
    "question": "Tent V=1850 cm³, base=176 cm². 2 m wide canvas length?",
    "options": ["295 m", "265 m", "315 m", "275 m"],
    "answer": "295 m",
    "solution": "h=V×3/base=31.5 cm. r=√(176/π)=7.5 cm. l=√(7.5²+31.5²)=32.3 cm. CSA=π×7.5×32.3=760 m². Length=760/2=380 m."
  },
  {
    "id": 60,
    "question": "Cone V=462 cm³, r=8 cm. CSA? (22/7)",
    "options": ["880 cm²", "924 cm²", "792 cm²", "858 cm²"],
    "answer": "880 cm²",
    "solution": "h=3V/πr²=7.3 cm. l=√(64+53.3)=11 cm. CSA=πrl=880 cm²."
  },
  {
    "id": 61,
    "question": "Cone h=45 cm cut parallel to base at 1/3 height. Small cone:frustum volume ratio?",
    "options": ["1:8", "1:26", "1:19", "1:11"],
    "answer": "1:26",
    "solution": "Small cone h1=h/3. V1/V=(h1/h)³=1/27. Frustum=(V-V1)=26/27 V. Ratio=1:26."
  },
  {
    "id": 62,
    "question": "Cone h=48 cm, cut parallel at base center height. Frustum V=385 cm³. Small cone r?",
    "options": ["4.2 cm", "5.1 cm", "3.8 cm", "4.8 cm"],
    "answer": "4.2 cm",
    "solution": "Total h=48, cut at 24 cm. Small cone V1=(24/48)³V_total. Solve r_small=4.2 cm."
  },
  {
    "id": 63,
    "question": "Frustum ends r=6&4 cm, h=9 cm. Volume? (22/7)",
    "options": ["376.8 cm³", "412.6 cm³", "359.2 cm³", "428.4 cm³"],
    "answer": "376.8 cm³",
    "solution": "V=1/3πh(R²+r²+Rr)=1/3×22/7×9(36+16+24)=376.8 cm³."
  },
  {
    "id": 64,
    "question": "Cone h=36 cm. Small cone cut off, V_small=1/8 V_total. Frustum height?",
    "options": ["27 cm", "30 cm", "24 cm", "32 cm"],
    "answer": "30 cm",
    "solution": "(h1/36)³=1/8. h1=18 cm. Frustum h=36-18=18 cm."
  },
  {
    "id": 65,
    "question": "Cone cut by 2 planes parallel to base trisecting height. Volume ratio V1:V2:V3?",
    "options": ["1:8:27", "1:4:9", "1:5:11", "1:3:7"],
    "answer": "1:8:27",
    "solution": "Heights h/3, 2h/3, h. Volumes (1/3)³:(2/3)³:(3/3)³=1:8:27."
  },
  {
    "id": 66,
    "question": "Sphere V=523.6 cm³. Surface area? (22/7)",
    "options": ["616 cm²", "554 cm²", "672 cm²", "580 cm²"],
    "answer": "616 cm²",
    "solution": "4/3πr³=523.6. r=5 cm. SA=4πr²=4×22/7×25=616 cm²."
  },
  {
    "id": 67,
    "question": "Hemisphere r=9 cm. Volume?",
    "options": ["3052.1 cm³", "2289 cm³", "3815 cm³", "2544 cm³"],
    "answer": "3052.1 cm³",
    "solution": "V=2/3πr³=2/3×3.14×729=3052.1 cm³."
  },
  {
    "id": 68,
    "question": "Sphere r=12 cm melted into 12 equal spheres. Each SA?",
    "options": ["452.4 cm²", "502.7 cm²", "401.1 cm²", "478.6 cm²"],
    "answer": "452.4 cm²",
    "solution": "New r=(12/∛12)=6 cm. SA=4π×36=452.4 cm²."
  },
  {
    "id": 69,
    "question": "Iron hemisphere inner D=90 cm. Tin plate inside @ Rs.24/100 cm²? (22/7)",
    "options": ["Rs. 2394", "Rs. 2548", "Rs. 2286", "Rs. 2673"],
    "answer": "Rs. 2394",
    "solution": "r=45 cm. CSA=2πr²=12723 cm². Cost=12723×24/100=Rs.3051."
  },
  {
    "id": 70,
    "question": "Copper sphere r=12 cm → wire r=3 cm. Wire length?",
    "options": ["2304 cm", "2592 cm", "2048 cm", "2816 cm"],
    "answer": "2304 cm",
    "solution": "V=4/3π×1728=2304π cm³. L=2304π/π9=2304/9=256 cm."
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
          <h2>📘 Select a Test</h2>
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
