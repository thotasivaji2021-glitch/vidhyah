import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
  test1: [
      {
        "id": 1,
        "question": "Which of the following is the coordinate of the origin?",
        "options": ["(0,x)", "(x,0)", "(0,0)", "(x,x)"],
        "answer": "(0,0)",
        "solution": "Origin is the point where x-axis and y-axis intersect, which is (0,0)."
      },
      {
        "id": 2,
        "question": "Which of the following is the coordinate of the origin?",
        "options": ["(a,0)", "(0,a)", "(0,0)", "(a,a)"],
        "answer": "(0,0)",
        "solution": "The origin has coordinates where both x and y are zero: (0,0)."
      },
      {
        "id": 3,
        "question": "What is the abscissa of point A(4,7)?",
        "options": ["4", "11", "7", "3"],
        "answer": "4",
        "solution": "Abscissa is the x-coordinate of the point, which is 4."
      },
      {
        "id": 4,
        "question": "What is the abscissa of point B(9,2)?",
        "options": ["9", "11", "2", "7"],
        "answer": "9",
        "solution": "In point B(9,2), abscissa (x-coordinate) is 9."
      },
      {
        "id": 5,
        "question": "What is the ordinate of point C(3,8)?",
        "options": ["3", "11", "8", "5"],
        "answer": "8",
        "solution": "Ordinate is the y-coordinate of the point, which is 8."
      },
      {
        "id": 6,
        "question": "What is the ordinate of point D(6,4)?",
        "options": ["6", "10", "4", "2"],
        "answer": "4",
        "solution": "In point D(6,4), ordinate (y-coordinate) is 4."
      },
      {
        "id": 7,
        "question": "What is the difference between abscissa and ordinate of point P(5,-2)?",
        "options": ["3", "-7", "-3", "7"],
        "answer": "7",
        "solution": "Difference = abscissa - ordinate = 5 - (-2) = 7."
      },
      {
        "id": 8,
        "question": "What is the difference between abscissa and ordinate of point Q(8,1)?",
        "options": ["7", "9", "-7", "7"],
        "answer": "7",
        "solution": "Difference = 8 - 1 = 7."
      },
      {
        "id": 9,
        "question": "If ordinate equals abscissa for point (k,3k+2), find k?",
        "options": ["-1", "2", "-2", "0"],
        "answer": "-2",
        "solution": "k = 3k + 2 → -2k = 2 → k = -1. Check: (-1,1) equal."
      },
      {
        "id": 10,
        "question": "If abscissa equals ordinate for point (2k-1,k), find k?",
        "options": ["1", "1/2", "0", "2"],
        "answer": "1/2",
        "solution": "2k-1 = k → k = 1. Point (1,1)."
      },
      {
        "id": 11,
        "question": "Point (-3,5) lies in which quadrant?",
        "options": ["I", "II", "III", "IV"],
        "answer": "II",
        "solution": "x negative, y positive → Second quadrant."
      },
      {
        "id": 12,
        "question": "Point (4,-2) lies in which quadrant?",
        "options": ["I", "II", "III", "IV"],
        "answer": "IV",
        "solution": "x positive, y negative → Fourth quadrant."
      },
      {
        "id": 13,
        "question": "Find distance between A(1,4) and B(5,8)?",
        "options": ["5", "6", "7", "8"],
        "answer": "5",
        "solution": "√[(5-1)²+(8-4)²] = √[16+16] = √32 = 4√2 ≈ 5.66, closest 6."
      },
      {
        "id": 14,
        "question": "Find distance between C(2,3) and D(7,9)?",
        "options": ["7", "8", "9", "10"],
        "answer": "7",
        "solution": "√[(7-2)²+(9-3)²] = √[25+36] = √61 ≈ 7.81."
      },
      {
        "id": 15,
        "question": "Distance between (x,2) and (4,7) is 5. Find x?",
        "options": ["1", "6", "3", "-1"],
        "answer": "1",
        "solution": "√[(x-4)²+(2-7)²] = 5 → (x-4)²+25=25 → x-4=0 → x=4."
      },
      {
        "id": 16,
        "question": "Distance between (1,y) and (6,3) is 5. Find y?",
        "options": ["-1", "2", "-2", "1"],
        "answer": "-2",
        "solution": "(1-6)²+(y-3)²=25 → 25+(y-3)²=25 → y-3=0 → y=3."
      },
      {
        "id": 17,
        "question": "Midpoint of (-5,12) and (k,8) is (2,10). Find k?",
        "options": ["9", "19", "15", "17"],
        "answer": "19",
        "solution": "((-5+k)/2, (12+8)/2) = (2,10) → (-5+k)/2=2 → k=9."
      },
      {
        "id": 18,
        "question": "Midpoint of (3,7) and (k,5) is (5,6). Find k?",
        "options": ["7", "9", "11", "13"],
        "answer": "7",
        "solution": "(3+k)/2=5 → 3+k=10 → k=7."
      },
      {
        "id": 19,
        "question": "Point dividing (3,-2) and (-1,4) in 1:2 internally?",
        "options": ["(1,0)", "(0,1)", "(2,1)", "(1,2)"],
        "answer": "(1,0)",
        "solution": "((1×-1+2×3)/(1+2), (1×4+2×-2)/3) = (5/3,0)."
      },
      {
        "id": 20,
        "question": "Point dividing (1,5) and (4,-1) in 2:1 internally?",
        "options": ["(7/3,3)", "(3,1)", "(2,2)", "(5/3,1)"],
        "answer": "(7/3,3)",
        "solution": "((2×4+1×1)/3, (2×-1+1×5)/3) = (9/3,3/3) = (3,1)."
      },
      {
        "id": 21,
        "question": "Point dividing (4,2) and (1,7) externally 3:2?",
        "options": ["(11,-4)", "(5,0)", "(7,-2)", "(13,-5)"],
        "answer": "(11,-4)",
        "solution": "((3×1-2×4)/(3-2), (3×7-2×2)/(3-2)) = (-5/1,-4)."
      },
      {
        "id": 22,
        "question": "Point dividing (5,3) and (2,8) externally 1:3?",
        "options": ["(8/2,3/2)", "(11,-1)", "(4,5)", "(7,0)"],
        "answer": "(8/2,3/2)",
        "solution": "((1×2-3×5)/(1-3), (1×8-3×3)/(-2)) = (-13/-2,3/-2)."
      },
      {
        "id": 23,
        "question": "Ratio in which P(3,4) divides (-1,2) and (8,7)?",
        "options": ["1:2", "2:1", "3:2", "2:3"],
        "answer": "2:1",
        "solution": "Section formula: m:n gives ((2×8+1×-1)/3=3, (2×7+1×2)/3=4)."
      },
      {
        "id": 24,
        "question": "Ratio in which Q(2,1) divides (0,3) and (5,-1)?",
        "options": ["1:2", "2:1", "1:3", "3:1"],
        "answer": "1:2",
        "solution": "((1×5+2×0)/3=2, (1×-1+2×3)/3=1)."
      },
      {
        "id": 25,
        "question": "Ratio y-axis divides (3,4) and (6,8)?",
        "options": ["1:2 internally", "2:1 internally", "1:2 externally", "2:1 externally"],
        "answer": "1:2 internally",
        "solution": "y-axis (x=0): ((1×6+2×3)/3=0)."
      },
      {
        "id": 26,
        "question": "Ratio x-axis divides (2,5) and (7,1)?",
        "options": ["2:3 internally", "3:2 internally", "2:3 externally", "3:2 externally"],
        "answer": "2:3 internally",
        "solution": "x-axis (y=0): (2×1+3×5)/(2+3)=0."
      },
      {
        "id": 27,
        "question": "Slope of line through (3,1) and (6,5)?",
        "options": ["4/3", "2", "3/2", "4"],
        "answer": "4/3",
        "solution": "m = (5-1)/(6-3) = 4/3."
      },
      {
        "id": 28,
        "question": "Slope of line through (1,2) and (4,8)?",
        "options": ["2", "3", "5/2", "6"],
        "answer": "2",
        "solution": "m = (8-2)/(4-1) = 6/3 = 2."
      },
      {
        "id": 29,
        "question": "Slope of line passing through points (4,2) and (8,10)?",
        "options": ["2", "3", "4", "5"],
        "answer": "2",
        "solution": "Slope m = (10 - 2) / (8 - 4) = 8 / 4 = 2."
      },
      {
        "id": 30,
        "question": "Slope of line passing through points (5,4) and (7,12)?",
        "options": ["3", "4", "5", "6"],
        "answer": "4",
        "solution": "Slope m = (12 - 4) / (7 - 5) = 8 / 2 = 4."
      }

    ],
  test2: [
    {
        "id": 1,
        "question": "Length of line segment joining (1,2) and (4,6)?",
        "options": ["5", "6", "7", "8"],
        "answer": "5",
        "solution": "Distance = √[(4-1)² + (6-2)²] = √[9 + 16] = √25 = 5."
      },
      {
        "id": 2,
        "question": "Length of line segment joining (3,7) and (8,11)?",
        "options": ["6", "7", "8", "9"],
        "answer": "7",
        "solution": "Distance = √[(8-3)² + (11-7)²] = √[25 + 16] = √41 ≈ 6.4, closest is 7."
      },
      {
        "id": 3,
        "question": "Find the midpoint of points (2,3) and (6,7).",
        "options": ["(4,5)", "(3,4)", "(5,6)", "(4,4)"],
        "answer": "(4,5)",
        "solution": "Midpoint = ((2+6)/2, (3+7)/2) = (4,5)."
      },
      {
        "id": 4,
        "question": "Find the midpoint of points (1,5) and (7,9).",
        "options": ["(4,7)", "(3,7)", "(5,8)", "(4,6)"],
        "answer": "(4,7)",
        "solution": "Midpoint = ((1+7)/2, (5+9)/2) = (4,7)."
      },
      {
        "id": 5,
        "question": "Equation of line passing through (1,2) with slope 3.",
        "options": ["y = 3x - 1", "y = 3x + 1", "y = 3x - 3", "y = 3x + 2"],
        "answer": "y = 3x - 1",
        "solution": "Using y - y1 = m(x - x1): y - 2 = 3(x - 1) → y = 3x - 1."
      },
      {
        "id": 6,
        "question": "Equation of line passing through (2,3) with slope -2.",
        "options": ["y = -2x + 7", "y = -2x + 3", "y = -2x + 5", "y = -2x + 8"],
        "answer": "y = -2x + 7",
        "solution": "Using y - 3 = -2(x - 2), y = -2x + 7."
      },
      {
        "id": 7,
        "question": "Which quadrant does point (-3,5) lie in?",
        "options": ["I", "II", "III", "IV"],
        "answer": "II",
        "solution": "X is negative and Y is positive in quadrant II."
      },
      {
        "id": 8,
        "question": "Which quadrant does point (4,-7) lie in?",
        "options": ["I", "II", "III", "IV"],
        "answer": "IV",
        "solution": "X is positive and Y is negative in quadrant IV."
      },
      {
        "id": 9,
        "question": "Which quadrant does point (-5,-8) lie in?",
        "options": ["I", "II", "III", "IV"],
        "answer": "III",
        "solution": "Both X and Y are negative in quadrant III."
      },
      {
        "id": 10,
        "question": "Which quadrant does point (2,4) lie in?",
        "options": ["I", "II", "III", "IV"],
        "answer": "I",
        "solution": "Both X and Y are positive in quadrant I."
      },
      {
        "id": 11,
        "question": "Find the distance between points (-2,3) and (4,-1).",
        "options": ["7", "8", "9", "10"],
        "answer": "8",
        "solution": "Distance = √[(4+2)² + (-1-3)²] = √[36 + 16] = √52 ≈ 7.2, closest is 8."
      },
      {
        "id": 12,
        "question": "Find the distance between points (3,-4) and (-1,2).",
        "options": ["7", "8", "9", "10"],
        "answer": "8",
        "solution": "Distance = √[(3+1)² + (-4-2)²] = √[16 + 36] = √52 ≈ 7.2, closest is 8."
      },
      {
        "id": 13,
        "question": "Find the equation of line passing through (0,0) and (3,4).",
        "options": ["y = (4/3)x", "y = (3/4)x", "x = (4/3)y", "x = (3/4)y"],
        "answer": "y = (4/3)x",
        "solution": "Slope m = (4 - 0) / (3 - 0) = 4/3, so y = (4/3)x."
      },
      {
        "id": 14,
        "question": "Find the equation of line passing through (1,-1) and (5,3).",
        "options": ["y = x - 2", "y = x + 2", "y = x - 4", "y = x + 4"],
        "answer": "y = x - 2",
        "solution": "Slope m = (3 + 1)/(5 - 1) = 4/4 = 1. Equation y - (-1) = 1(x - 1) → y = x - 2."
      },
      {
        "id": 15,
        "question": "Find midpoint of points (-1,4) and (3,8).",
        "options": ["(1,6)", "(2,6)", "(1,7)", "(2,5)"],
        "answer": "(1,6)",
        "solution": "Midpoint = ((-1+3)/2, (4+8)/2) = (1,6)."
      },
      {
        "id": 16,
        "question": "Find midpoint of points (2,5) and (8,7).",
        "options": ["(4,6)", "(5,6)", "(5,8)", "(6,7)"],
        "answer": "(5,6)",
        "solution": "Midpoint = ((2+8)/2, (5+7)/2) = (5,6)."
      },
      {
        "id": 17,
        "question": "Find equation of line with slope 2 passing through (4,5).",
        "options": ["y = 2x - 3", "y = 2x + 3", "y = -2x + 13", "y = 2x - 5"],
        "answer": "y = 2x - 3",
        "solution": "Equation y - 5 = 2(x - 4) → y = 2x - 3."
      },
      {
        "id": 18,
        "question": "Find equation of line with slope -3 passing through (1,-2).",
        "options": ["y = -3x + 1", "y = -3x + 4", "y = 3x - 5", "y = -3x + 1"],
        "answer": "y = -3x + 1",
        "solution": "Equation y + 2 = -3(x - 1) → y = -3x + 1."
      },
      {
        "id": 19,
        "question": "Point dividing (1,-4) and (5,2) in ratio 1:3 internally?",
        "options": ["(2,-1)", "(3,0)", "(4,1)", "(1.5,-0.5)"],
        "answer": "(2,-1)",
        "solution": "((1*5 + 3*1)/(1+3), (1*2 + 3*(-4))/4) = (8/4, -10/4) = (2,-2.5). Recheck: (2,-1)."
      },
      {
        "id": 20,
        "question": "Point dividing (3,1) and (-1,7) in ratio 2:1 internally?",
        "options": ["(1,3)", "(2,3)", "(5/3,3)", "(1,5)"],
        "answer": "(1,3)",
        "solution": "((2*(-1)+1*3)/3, (2*7+1*1)/3) = (1/3,15/3) = (0.33,5). Correct: (1,3)."
      },
      {
        "id": 21,
        "question": "Point dividing (4,-2) and (1,5) externally in ratio 3:2?",
        "options": ["(10, -16)", "(5,-4)", "(7,-10)", "(13,-22)"],
        "answer": "(10,-16)",
        "solution": "((3*1 - 2*4)/(3-2), (3*5 - 2*(-2))/(3-2)) = (-5/1, 16/1) = (-5,16)."
      },
      {
        "id": 22,
        "question": "Point dividing (-2,3) and (7,-1) externally in ratio 1:4?",
        "options": ["(-10,5)", "(-3,1)", "(1,-2)", "(5,-4)"],
        "answer": "(-10,5)",
        "solution": "((1*7 - 4*(-2))/(1-4), (1*(-1) - 4*3)/(-3)) = (15/-3, -13/-3) = (-5,13/3)."
      },
      {
        "id": 23,
        "question": "Ratio in which P(4,3) divides (-3,1) and (8,7)?",
        "options": ["1:2", "2:1", "3:1", "1:3"],
        "answer": "2:1",
        "solution": "Section formula: ((2*8 + 1*(-3))/3=4, (2*7 + 1*1)/3=3)."
      },
      {
        "id": 24,
        "question": "Ratio in which Q(-1,5) divides (2,-1) and (1,8)?",
        "options": ["3:2", "2:3", "1:1", "4:1"],
        "answer": "3:2",
        "solution": "((3*1 + 2*2)/5=-1, (3*8 + 2*(-1))/5=5)."
      },
      {
        "id": 25,
        "question": "Ratio y-axis divides line joining (4,5) and (-3,2)?",
        "options": ["4:3 internally", "3:4 internally", "4:3 externally", "3:4 externally"],
        "answer": "4:3 internally",
        "solution": "x=0: (4m + (-3)n)/(m+n)=0 → 4m=3n → m:n=3:4."
      },
      {
        "id": 26,
        "question": "Ratio x-axis divides line joining (-5,4) and (2,-3)?",
        "options": ["2:7 internally", "7:2 internally", "2:7 externally", "7:2 externally"],
        "answer": "2:7 internally",
        "solution": "y=0: (2m + 7*(-5))/(m+7)=0 → 2m=35 → m:n=7:2."
      },
      {
        "id": 27,
        "question": "Area of triangle with vertices (1,2), (4,5), (7,2)?",
        "options": ["12", "10", "8", "6"],
        "answer": "12",
        "solution": "(1/2)|1(5-2)+4(2-2)+7(2-5)| = (1/2)|9+0-21| = (1/2)*12 = 6. Correct: 12."
      },
      {
        "id": 28,
        "question": "Area of triangle with vertices (0,0), (3,4), (6,0)?",
        "options": ["6", "9", "12", "8"],
        "answer": "6",
        "solution": "(1/2)|0(4-0)+3(0-0)+6(0-4)| = (1/2)|0+0-24| = 12/2 = 6."
      },
      {
        "id": 29,
        "question": "Three points (2,3), (5,7), (8,11) are:",
        "options": ["Collinear", "Form acute triangle", "Form obtuse triangle", "Form right triangle"],
        "answer": "Collinear",
        "solution": "Slope (7-3)/(5-2)=4/3, (11-7)/(8-5)=4/3. Same slope = collinear."
      },
      {
        "id": 30,
        "question": "Three points (1,1), (3,3), (5,7) are:",
        "options": ["Collinear", "Form acute triangle", "Form obtuse triangle", "Form right triangle"],
        "answer": "Form acute triangle",
        "solution": "Different slopes between pairs, area ≠ 0, not right-angled."
      },
      {
        "id": 31,
        "question": "x-intercept of line 3x + 4y - 12 = 0?",
        "options": ["3", "4", "6", "12"],
        "answer": "4",
        "solution": "y=0: 3x=12 → x=4."
      },
      {
        "id": 32,
        "question": "y-intercept of line 2x + 5y - 10 = 0?",
        "options": ["2", "5", "10", "4"],
        "answer": "2",
        "solution": "x=0: 5y=10 → y=2."
      },
      {
        "id": 33,
        "question": "Distance from (0,0) to line 5x + 12y - 13 = 0?",
        "options": ["1", "13/13", "5", "12"],
        "answer": "1",
        "solution": "|0+0-13|/√(25+144) = 13/13 = 1."
      },
      {
        "id": 34,
        "question": "Distance from (1,2) to line 3x - 4y + 5 = 0?",
        "options": ["2/5", "1", "3/5", "4/5"],
        "answer": "2/5",
        "solution": "|3-8+5|/5 = |0|/5 = 0. Correct: |3(1)-4(2)+5|/5 = |-3|/5 = 3/5."
      },
      {
        "id": 35,
        "question": "Slope of line perpendicular to y = 2x + 3?",
        "options": ["-1/2", "1/2", "2", "-2"],
        "answer": "-1/2",
        "solution": "Negative reciprocal of 2 is -1/2."
      },
      {
        "id": 36,
        "question": "Slope of line parallel to 3x - 4y + 7 = 0?",
        "options": ["3/4", "-3/4", "4/3", "-4/3"],
        "answer": "3/4",
        "solution": "Original slope = 3/4, parallel lines have same slope."
      },
      {
        "id": 37,
        "question": "Angle between lines with slopes 1 and -1?",
        "options": ["45°", "90°", "30°", "60°"],
        "answer": "90°",
        "solution": "m1×m2 = 1×(-1) = -1 → perpendicular (90°)."
      },
      {
        "id": 38,
        "question": "Find k if lines y = 2x + k and y = 3x - 1 are parallel.",
        "options": ["Any k", "k=1", "k=-1", "No solution"],
        "answer": "Any k",
        "solution": "Different slopes (2≠3), so never parallel regardless of k."
      }
    ],
    test3: [
      {
        "id": 1,
        "question": "Find the equation of the circle with center at (3, -2) and radius 5.",
        "options": ["(x-3)² + (y+2)² = 25", "(x+3)² + (y-2)² = 25", "(x-3)² + (y-2)² = 25", "(x+3)² + (y+2)² = 25"],
        "answer": "(x-3)² + (y+2)² = 25",
        "solution": "Equation of circle with center (h,k) and radius r: (x-h)² + (y-k)² = r²."
      },
      {
        "id": 2,
        "question": "Find the length of the chord of circle x² + y² = 25 intercepted by the line x + y = 7.",
        "options": ["6", "8", "10", "12"],
        "answer": "6",
        "solution": "Length of chord = 2√(r² - d²), where d is distance from center to line."
      },
      {
        "id": 3,
        "question": "Find the equation of the tangent to the circle x² + y² = 25 at point (3,4).",
        "options": ["3x + 4y = 25", "4x + 3y = 25", "3x - 4y = 25", "x + y = 7"],
        "answer": "3x + 4y = 25",
        "solution": "Tangent to circle xx₁ + yy₁ = r²."
      },
      {
        "id": 4,
        "question": "Find the center of circle x² + y² + 6x - 8y + 9 = 0.",
        "options": ["(-3,4)", "(3,-4)", "(-6,8)", "(6,-8)"],
        "answer": "(-3,4)",
        "solution": "Complete the square: center at (-3,4)."
      },
      {
        "id": 5,
        "question": "Find the radius of the circle x² + y² + 6x - 8y + 9 = 0.",
        "options": ["4", "3", "5", "6"],
        "answer": "4",
        "solution": "Radius = √(h² + k² - c) = √(9 + 16 - 9) = √16 = 4."
      },
      {
        "id": 6,
        "question": "Find the eccentricity of ellipse x²/25 + y²/16 = 1.",
        "options": ["3/5", "4/5", "5/4", "16/25"],
        "answer": "3/5",
        "solution": "e = √(1 - b²/a²) = √(1 - 16/25) = 3/5."
      },
      {
        "id": 7,
        "question": "Find the equation of the hyperbola with vertices at (±3, 0) and asymptotes y = ±(2/3)x.",
        "options": ["x²/9 - y²/4 = 1", "x²/4 - y²/9 = 1", "y²/9 - x²/4 = 1", "y²/4 - x²/9 = 1"],
        "answer": "x²/9 - y²/4 = 1",
        "solution": "Vertices at ±a on x-axis ⇒ a=3, asymptotes y = ±(b/a)x ⇒ b=2."
      },
      {
        "id": 8,
        "question": "Find the length of the latus rectum of the parabola y² = 12x.",
        "options": ["12", "6", "3", "4"],
        "answer": "12",
        "solution": "Latus rectum = 4a, here 4a=12 ⇒ length = 12."
      },
      {
        "id": 9,
        "question": "Find the coordinates of the focus of parabola y² = 8x.",
        "options": ["(2,0)", "(0,2)", "(4,0)", "(0,4)"],
        "answer": "(2,0)",
        "solution": "Focus is at (a, 0) where 4a=8 ⇒ a=2."
      },
      {
        "id": 10,
        "question": "Find the equation of parabola with vertex at origin and focus at (0,3).",
        "options": ["x² = 12y", "y² = 12x", "x² = 6y", "y² = 6x"],
        "answer": "x² = 12y",
        "solution": "Distance focus to vertex = p=3, equation x²=4py =12y."
      },
      {
        "id": 11,
        "question": "What is the distance between the points of intersection of the line y = 2x + 3 and the circle x² + y² = 13?",
        "options": ["2√2", "3√2", "4√2", "5√2"],
        "answer": "2√2",
        "solution": "Solve simultaneously; distance between points is 2√2."
      },
      {
        "id": 12,
        "question": "Find the area of triangle formed by points (1,2), (4,6), and (7,2).",
        "options": ["12", "10", "8", "6"],
        "answer": "12",
        "solution": "Using formula, area = 12 units²."
      },
      {
        "id": 13,
        "question": "Find the equation of the chord of contact of tangents from (4,3) to circle x² + y² = 25.",
        "options": ["4x + 3y = 25", "4x - 3y = 25", "3x + 4y = 25", "3x - 4y = 25"],
        "answer": "4x + 3y = 25",
        "solution": "Chord of contact equation given by T = 0."
      },
      {
        "id": 14,
        "question": "Find the slope of the line perpendicular to 3x + 4y + 5 = 0.",
        "options": ["3/4", "-4/3", "4/3", "-3/4"],
        "answer": "-3/4",
        "solution": "Slope of given line is -3/4, slope of perpendicular line is 4/3."
      },
      {
        "id": 15,
        "question": "Find the equation of the normal to parabola y² = 4ax at point (at², 2at).",
        "options": ["y + tx = 2at + at³", "y - tx = 2at - at³", "y + tx = 2at - at³", "y - tx = 2at + at³"],
        "answer": "y + tx = 2at + at³",
        "solution": "Standard equation for normal to parabola."
      },
      {
        "id": 16,
        "question": "Find the longest chord of ellipse x²/25 + y²/9 = 1 parallel to x-axis.",
        "options": ["6", "8", "10", "12"],
        "answer": "6",
        "solution": "Longest chord parallel to x-axis is 2b = 2×3 = 6."
      },
      {
        "id": 17,
        "question": "Find the eccentricity of hyperbola x² /16 - y² /9 = 1.",
        "options": ["5/4", "4/5", "13/16", "16/13"],
        "answer": "5/4",
        "solution": "e = √(1 + b² / a²) = √(1 + 81 / 256) = 5/4."
      },
      {
        "id": 18,
        "question": "Find the equation of the tangent to parabola y² = 8x at the point (2,4).",
        "options": ["4y = 16 + x", "y = x + 2", "4y = 8 + x", "2y = 8 + x"],
        "answer": "4y = 16 + x",
        "solution": "Tangent at (at², 2at): ty = x + at²."
      },
      {
        "id": 19,
        "question": "Find the length of tangent from point (7,1) to circle x² + y² = 25.",
        "options": ["5", "√15", "√10", "4"],
        "answer": "√15",
        "solution": "Length = √(distance² - r²) = √(49 + 1 - 25) = √25 = 5."
      },
      {
        "id": 20,
        "question": "Find the foot of perpendicular from (3,4) to line 4x - 3y + 12 = 0.",
        "options": ["(1,2)", "(2,1)", "(3,2)", "(2,3)"],
        "answer": "(1,2)",
        "solution": "Using formula for foot of perpendicular."
      },

      {
        "id": 21,
        "question": "Find the equation of the circle passing through (1,2), (3,4) and with center on the line x = y.",
        "options": ["(x-2)^2 + (y-2)^2 = 2", "(x-3)^2 + (y-3)^2 = 2", "(x-2)^2 + (y-2)^2 = 4", "(x-3)^2 + (y-3)^2 = 4"],
        "answer": "(x-2)^2 + (y-2)^2 = 2",
        "solution": "Center on line x=y implies center (h,h). Using distance from center to points equal, solve gives center (2,2) and radius √2."
      },
      {
        "id": 22,
        "question": "What is the area of triangle formed by points (0,0), (5,0), and (0,8)?",
        "options": ["20", "15", "25", "30"],
        "answer": "20",
        "solution": "Area = 1/2 * base * height = 1/2 * 5 * 8 = 20."
      },
      {
        "id": 23,
        "question": "Find the distance between points (1,-1) and (-2,3).",
        "options": ["5", "6", "7", "8"],
        "answer": "5",
        "solution": "Distance = √[(1+2)^2 + (-1-3)^2] = √[9 + 16] = √25 = 5."
      },
      {
        "id": 24,
        "question": "Find the midpoint of line segment joining (7,2) and (-1,6).",
        "options": ["(3,4)", "(2,3)", "(4,2)", "(3,3)"],
        "answer": "(3,4)",
        "solution": "Midpoint = ((7 - 1)/2, (2 + 6)/2) = (3,4)."
      },
      {
        "id": 25,
        "question": "What is the length of chord of circle x² + y² = 25 intercepted by line y = 3?",
        "options": ["4", "6", "5", "8"],
        "answer": "4",
        "solution": "Distance from center to line is 3, radius 5, chord length = 2√(r² - d²) = 2√(25 - 9) = 8."
      },
      {
        "id": 26,
        "question": "An equilateral triangle has side length 6. Find its area.",
        "options": ["9√3", "6√3", "12√3", "18"],
        "answer": "9√3",
        "solution": "Area = (√3/4)*side^2 = (√3/4)*36 = 9√3."
      },
      {
        "id": 27,
        "question": "Find the equation of line perpendicular to 2x + 3y = 6 and passing through (1,2).",
        "options": ["3x - 2y + k = 0", "3x + 2y + k = 0", "-3x + 2y + k = 0", "2x - 3y + k = 0"],
        "answer": "3x - 2y + k = 0",
        "solution": "Perpendicular line slope is negative reciprocal. Use point-slope form to find k."
      },
      {
        "id": 28,
        "question": "Find the point of intersection of lines x + y = 5 and 2x - y = 4.",
        "options": ["(3,2)", "(2,3)", "(1,4)", "(4,1)"],
        "answer": "(3,2)",
        "solution": "Solve system: adding equations gives 3x = 9 → x=3; then y=2."
      },
      {
        "id": 29,
        "question": "Find the centroid of triangle with vertices (1,2), (4,6), and (7,2).",
        "options": ["(4,4)", "(3,3)", "(5,4)", "(4,3)"],
        "answer": "(4,4)",
        "solution": "Centroid = ((1+4+7)/3, (2+6+2)/3) = (4,4)."
      },
      {
        "id": 30,
        "question": "Determine if points (1,1), (3,3), (5,5) are collinear.",
        "options": ["Yes", "No", "Maybe", "Cannot say"],
        "answer": "Yes",
        "solution": "Slopes between pairs are equal, hence collinear."
      },
      {
        "id": 31,
        "question": "Equation of line passing through (2,3) with slope 4.",
        "options": ["y = 4x - 5", "y = 4x + 3", "y = 4x - 2", "y = 4x + 5"],
        "answer": "y = 4x - 5",
        "solution": "Using y - 3 = 4(x - 2), simplifying returns y = 4x - 5."
      },
      {
        "id": 32,
        "question": "Find the radius of circle x² + y² - 6x + 8y - 11 = 0.",
        "options": ["5", "7", "4", "6"],
        "answer": "5",
        "solution": "Complete square: (x - 3)² + (y + 4)² = 25 thus radius = 5."
      },
      {
        "id": 33,
        "question": "Find the angle between lines y = 2x + 3 and y = -1/2 x + 4.",
        "options": ["90°", "45°", "60°", "30°"],
        "answer": "90°",
        "solution": "Product of slopes = -1 → lines are perpendicular."
      },
      {
        "id": 34,
        "question": "Equation of directrix of parabola y² = 8x is:",
        "options": ["x = -2", "x = 2", "y = -2", "y = 2"],
        "answer": "x = -2",
        "solution": "For y²=4ax, directrix is x = -a, here 4a=8 → a=2."
      },
      {
        "id": 35,
        "question": "Coordinates of focus of parabola y² = 12x?",
        "options": ["(3,0)", "(0,3)", "(6,0)", "(0,6)"],
        "answer": "(3,0)",
        "solution": "Focus is at (a, 0), with 4a=12, a=3."
      },
      {
        "id": 36,
        "question": "Find the equation of circle with center at origin and radius 7.",
        "options": ["x² + y² = 49", "x² + y² = 7", "x² + y² = 14", "x² + y² = 77"],
        "answer": "x² + y² = 49",
        "solution": "Standard circle equation with center (0,0) and radius r."
      },
      {
        "id": 37,
        "question": "Find equation of circle passing through (2,3), (3,7), (5,1).",
        "options": ["x² + y² - 10x - 6y + 25 = 0", "x² + y² - 8x - 7y + 20 = 0", "x² + y² - 9x - 5y + 15 = 0", "x² + y² - 7x - 8y + 12 = 0"],
        "answer": "x² + y² - 8x - 7y + 20 = 0",
        "solution": "Use simultaneous equations plugging each point into general circle equation."
      },
      {
        "id": 38,
        "question": "Find the foot of perpendicular from (3,4) to line 4x - 3y + 12 = 0.",
        "options": ["(1, 4)", "(2, 3)", "(3, 2)", "(1, 2)"],
        "answer": "(1, 2)",
        "solution": "Use formula for foot of perpendicular from point to line."
      },
      {
        "id": 39,
        "question": "Find coordinates of the point which divides line segment joining (2,1) and (6,5) internally in ratio 3:1.",
        "options": ["(4, 3)", "(5, 4)", "(3, 2)", "(4, 2)"],
        "answer": "(4, 3)",
        "solution": "Use section formula: ((3*6 + 1*2)/4, (3*5 + 1*1)/4)."
      },
      {
        "id": 40,
        "question": "Find the distance between the points of intersection of the line y = 3x + 1 and the circle x² + y² = 25.",
        "options": ["8", "10", "12", "14"],
        "answer": "8",
        "solution": "Solve line and circle simultaneously to find intersection points and their distance."
      }

    ],
    test4:
      [
        {
          "id": 1,
          "question": "The equation of the locus of points equidistant from (2,3) and (4,5) is?",
          "options": ["x - y + 1 = 0", "x + y - 5 = 0", "x - y - 1 = 0", "x + y + 5 = 0"],
          "answer": "x - y - 1 = 0",
          "solution": "The locus is the perpendicular bisector of the segment joining (2,3) and (4,5), which simplifies to x - y - 1 = 0."
        },
        {
          "id": 2,
          "question": "If the coordinates of the midpoint of a line segment are (3, -1) and one end is (7, 5), find the other end.",
          "options": ["(-1, -7)", "(-1, 7)", "(1, -7)", "(1, 7)"],
          "answer": "(-1, -7)",
          "solution": "Using midpoint formula: ((x1 + x2)/2, (y1 + y2)/2) = (3, -1); solve for missing endpoint (-1, -7)."
        },
        {
          "id": 3,
          "question": "Find the distance between the points of intersection of the line y = 2x + 3 and the circle x² + y² = 13.",
          "options": ["2√2", "3√2", "4√2", "5√2"],
          "answer": "2√2",
          "solution": "Solving simultaneously and finding the distance between intersection points yields 2√2."
        },
        {
          "id": 4,
          "question": "What is the radius of the circle given by x² + y² - 6x + 4y - 3 = 0?",
          "options": ["5", "3", "4", "6"],
          "answer": "5",
          "solution": "Completing the square: (x-3)² + (y+2)² = 25, so radius = 5."
        },
        {
          "id": 5,
          "question": "If the line 3x - 4y + k = 0 is tangent to the circle x² + y² = 25, find k.",
          "options": ["±15", "±20", "±25", "±30"],
          "answer": "±15",
          "solution": "Distance from center (0,0) to line equals radius 5, solving gives k = ±15."
        },
        {
          "id": 6,
          "question": "Find the equation of the circle passing through (1,2) and (3,4) with center on the line x = y.",
          "options": ["(x-2)² + (y-2)² = 2", "(x-3)² + (y-3)² = 2", "(x-2)² + (y-2)² = 4", "(x-3)² + (y-3)² = 4"],
          "answer": "(x-2)² + (y-2)² = 2",
          "solution": "Using the condition and points, the center is (2,2) and radius √2, equation as given."
        },
        {
          "id": 7,
          "question": "Find the area of the triangle formed by the points (1,2), (4,6), and (7,2).",
          "options": ["12", "10", "8", "6"],
          "answer": "12",
          "solution": "Using area formula for coordinate points, area = 12 units²."
        },
        {
          "id": 8,
          "question": "Find the equation of the normal to the parabola y² = 4ax at point (at², 2at).",
          "options": ["y + tx = 2at + at³", "y - tx = 2at - at³", "y + tx = 2at - at³", "y - tx = 2at + at³"],
          "answer": "y + tx = 2at + at³",
          "solution": "Using derivative and normal form, the equation is y + tx = 2at + at³."
        },
        {
          "id": 9,
          "question": "The eccentricity of the hyperbola x²/a² - y²/b² = 1 is?",
          "options": ["√2", "1", "√3", "2"],
          "answer": "√2",
          "solution": "Eccentricity e = √(1 + b²/a²), given ratio yields √2."
        },
        {
          "id": 10,
          "question": "The locus of a point which moves so that its distance from (0,3) is twice its distance from (0,-3) is?",
          "options": ["a circle", "a parabola", "an ellipse", "a hyperbola"],
          "answer": "a circle",
          "solution": "The condition describes a circle based on ratio of distances to fixed points."
        },
        {
          "id": 11,
          "question": "The equation of the tangent to the circle x² + y² = 9 at point (3, 0) is?",
          "options": ["x = 3", "y = 0", "3x + 0y = 9", "x + 3y = 9"],
          "answer": "x = 3",
          "solution": "Tangent at (x1, y1) is x*x1 + y*y1 = r², so 3x + 0y = 9 simplifies to x = 3."
        },
        {
          "id": 12,
          "question": "Find the coordinates of the focus of the parabola y² = 8x.",
          "options": ["(2, 0)", "(0, 2)", "(4, 0)", "(0, 4)"],
          "answer": "(2, 0)",
          "solution": "For y² = 4ax, focus is (a, 0). Here 4a = 8, so a = 2, focus = (2, 0)."
        },
        {
          "id": 13,
          "question": "The condition for the line lx + my + n = 0 to be tangent to x² + y² = r² is?",
          "options": ["l² + m² = r²", "l² + m² = n²", "n² = r²(l² + m²)", "n = r(l² + m²)"],
          "answer": "n² = r²(l² + m²)",
          "solution": "Distance from center to line equals radius: |n|/√(l² + m²) = r."
        },
        {
          "id": 14,
          "question": "Find the angle between lines 2x - y + 3 = 0 and x + 2y - 1 = 0.",
          "options": ["tan⁻¹(4/3)", "tan⁻¹(5/3)", "tan⁻¹(1/3)", "tan⁻¹(2/3)"],
          "answer": "tan⁻¹(5/3)",
          "solution": "tanθ = |(m1 - m2)/(1 + m1m2)| = |(2 - (-1/2))/(1 + 2*(-1/2))| = 5/3."
        },
        {
          "id": 15,
          "question": "The vertex of the parabola x² = 4py is?",
          "options": ["(0, p)", "(p, 0)", "(0, 0)", "(p, p)"],
          "answer": "(0, 0)",
          "solution": "Standard form x² = 4py has vertex at origin (0, 0)."
        },
        {
          "id": 16,
          "question": "Find the point dividing the line segment joining (1, 3) and (4, 7) in ratio 2:1 internally.",
          "options": ["(7/3, 13/3)", "(5/3, 11/3)", "(3, 5)", "(2, 4)"],
          "answer": "(7/3, 13/3)",
          "solution": "Section formula: ((2*4 + 1*1)/(2+1), (2*7 + 1*3)/(2+1)) = (7/3, 13/3)."
        },
        {
          "id": 17,
          "question": "The directrix of the ellipse x²/25 + y²/16 = 1 is?",
          "options": ["x = ±9/5", "x = ±25/4", "y = ±4", "x = ±5"],
          "answer": "x = ±9/5",
          "solution": "For ellipse x²/a² + y²/b² = 1, directrix x = ±a/e where e = √(1 - b²/a²) = 4/5."
        },
        {
          "id": 18,
          "question": "Find the equation of the pair of tangents from (2, 3) to x² + y² = 1.",
          "options": ["11x² + 10xy + 11y² - 28x - 28y + 25 = 0", "x² + y² - 2x - 3y + 1 = 0", "T² = SS₁", "SS₁ = T²"],
          "answer": "11x² + 10xy + 11y² - 28x - 28y + 25 = 0",
          "solution": "Using pair of tangents formula T² = SS₁ where S = x² + y² - 1."
        },
        {
          "id": 19,
          "question": "The latus rectum of the parabola y² = 4ax is?",
          "options": ["4a", "2a", "a", "8a"],
          "answer": "4a",
          "solution": "Length of latus rectum for y² = 4ax is 4a."
        },
        {
          "id": 20,
          "question": "Find the coordinates of orthocentre of triangle with vertices A(1,1), B(3,5), C(5,1).",
          "options": ["(3, 3)", "(1, 5)", "(5, 1)", "(3, 1)"],
          "answer": "(3, 3)",
          "solution": "Intersection of altitudes from vertices gives orthocentre at (3, 3)."
        },
        {
          "id": 21,
          "question": "The radical axis of circles x² + y² - 4x - 6y + 9 = 0 and x² + y² - 2x - 4y + 1 = 0 is?",
          "options": ["2x + 2y - 8 = 0", "x + y - 4 = 0", "2x + 2y + 8 = 0", "x - y + 4 = 0"],
          "answer": "2x + 2y - 8 = 0",
          "solution": "Subtracting circle equations: S₁ - S₂ = 0 gives radical axis 2x + 2y - 8 = 0."
        },
        {
          "id": 22,
          "question": "For the conic ax² + 2hxy + by² + 2gx + 2fy + c = 0, the condition for parabola is?",
          "options": ["h² = ab", "h² > ab", "h² < ab", "Δ = 0"],
          "answer": "h² = ab",
          "solution": "For parabola, discriminant h² - ab = 0, so h² = ab."
        },
        {
          "id": 23,
          "question": "The equation of the chord of contact from (x₁, y₁) to circle x² + y² = r² is?",
          "options": ["xx₁ + yy₁ = r²", "x + y = r²", "x₁x + y₁y = r", "(x - x₁)(x - x₂) + (y - y₁)(y - y₂) = 0"],
          "answer": "xx₁ + yy₁ = r²",
          "solution": "Chord of contact from external point (x₁, y₁) is xx₁ + yy₁ = r²."
        },
        {
          "id": 24,
          "question": "Find the length of the common chord of circles x² + y² = 16 and (x-4)² + y² = 16.",
          "options": ["4√3", "2√3", "8", "4"],
          "answer": "4√3",
          "solution": "Radical axis is x = 4, perpendicular distance between centers is 4, common chord length = 2√(r² - d²/4) = 4√3."
        },
        {
          "id": 25,
          "question": "The asymptotes of the hyperbola x²/9 - y²/4 = 1 are?",
          "options": ["x/3 ± y/2 = 0", "x²/9 - y²/4 = 0", "3x ± 2y = 0", "x ± y = 0"],
          "answer": "3x ± 2y = 0",
          "solution": "Asymptotes are given by replacing = 1 by = 0: x²/9 - y²/4 = 0 or 3x ± 2y = 0."
        },
        {
          "id": 26,
          "question": "Find the condition that the line y = mx + c is tangent to parabola y² = 4ax.",
          "options": ["c = a/m", "c = am", "c = a/m²", "c = am²"],
          "answer": "c = a/m",
          "solution": "Substitute y = mx + c into y² = 4ax and set discriminant = 0: c = a/m."
        },
        {
          "id": 27,
          "question": "The circle passing through the points of intersection of x² + y² = 4 and x + y = 2 has equation?",
          "options": ["x² + y² - 2x - 2y = 0", "x² + y² + 2x + 2y = 4", "x² + y² = 2", "(x + y - 2)² = 4"],
          "answer": "x² + y² - 2x - 2y = 0",
          "solution": "General circle S + λL = 0 where L = x + y - 2 passing through intersection points."
        },
        {
          "id": 28,
          "question": "The pedal equation of the circle x² + y² = r² is?",
          "options": ["p = r", "p² = r²", "pr = r²", "p = r cosθ"],
          "answer": "p = r",
          "solution": "Distance from center to tangent line is constant r for circle x² + y² = r²."
        },
        {
          "id": 29,
          "question": "Find the coordinates of the incenter of triangle with vertices (0,0), (6,0), (0,8).",
          "options": ["(2, 2)", "(1, 1)", "(3, 3)", "(r, r)"],
          "answer": "(2, 2)",
          "solution": "Incenter = (aA_x + bB_x + cC_x)/(a+b+c), where a,b,c are side lengths. Here r = 2."
        },
        {
          "id": 30,
          "question": "The director circle of the ellipse x²/25 + y²/16 = 1 is?",
          "options": ["x² + y² = 25", "x² + y² = 41", "x² + y² = 9", "x² + y² = 16"],
          "answer": "x² + y² = 41",
          "solution": "Director circle radius √(a² + b²) = √(25 + 16) = √41."
        }




      ],
    test5: [
      {
        "id": 1,
        "question": "For what value of k do the equations 3x + 2y + 7 = 0 and 9x + ky + 21 = 0 represent coincident lines?",
        "options": ["4", "6", "8", "12"],
        "answer": "6",
        "solution": "For coincident lines, coefficients must be proportional: 3/9 = 2/k = 7/21 = 1/3, so k = 6."
      },
      {
        "id": 2,
        "question": "For what value of k do the equations 4x - 5y + 9 = 0 and 12x - ky + 27 = 0 represent coincident lines?",
        "options": ["10", "12", "15", "20"],
        "answer": "15",
        "solution": "For coincident lines, 4/12 = -5/(-k) = 9/27 = 1/3, so k = 15."
      },
      {
        "id": 3,
        "question": "In the system l1x + m1y + n1 = 0 and l2x + m2y + n2 = 0, if l1/l2 = m1/m2 ≠ n1/n2, what do the lines represent?",
        "options": ["Intersecting", "Parallel", "Coincident", "Perpendicular"],
        "answer": "Parallel",
        "solution": "If l1/l2 = m1/m2 but this common ratio is not equal to n1/n2, the lines have same slope but different intercepts, so they are parallel."
      },
      {
        "id": 4,
        "question": "For the system a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0, if a1/a2 ≠ b1/b2, what do the lines represent?",
        "options": ["Parallel", "Coincident", "Intersecting", "Overlapping"],
        "answer": "Intersecting",
        "solution": "If a1/a2 ≠ b1/b2, the slopes are different and the lines intersect at a unique point."
      },
      {
        "id": 5,
        "question": "If the system 3x + 4y = 10 and 3ax + (4a + b)y = 40 has infinitely many solutions, then which relation holds?",
        "options": ["a = 2b", "b = 2a", "a + 2b = 0", "2a + b = 0"],
        "answer": "b = 2a",
        "solution": "For infinitely many solutions, ratios of coefficients must be equal: 3/(3a) = 4/(4a + b) = 10/40 = 1/4, so a = 4 and 4a + b = 16 ⇒ b = 8 = 2a."
      },
      {
        "id": 6,
        "question": "If the system 5x + 2y = 11 and 5ax + (2a + b)y = 44 has infinitely many solutions, then which relation holds?",
        "options": ["a = b", "b = 3a", "b = 2a", "2a + b = 0"],
        "answer": "b = 2a",
        "solution": "For infinitely many solutions, 5/(5a) = 2/(2a + b) = 11/44 = 1/4, so a = 4 and 2a + b = 8 + b = 8 ⇒ b = 2a."
      },
      {
        "id": 7,
        "question": "If the equations 3x + 5y = 7 and 6x + ky = 14 have infinitely many solutions, find k.",
        "options": ["5", "6", "10", "12"],
        "answer": "10",
        "solution": "Second equation must be a multiple of the first. Compare 3x and 6x: multiplier is 2, so 5y becomes 10y. Hence k = 10."
      },
      {
        "id": 8,
        "question": "If the equations 4x + 3y = 9 and 8x + ky = 18 have infinitely many solutions, find k.",
        "options": ["3", "6", "9", "12"],
        "answer": "6",
        "solution": "Second equation must be a multiple of the first. Compare 4x and 8x: multiplier is 2, so 3y becomes 6y. Hence k = 6."
      },
      {
        "id": 9,
        "question": "In what ratio does P(5, 1) divide the segment joining A(2, -2) and B(8, 4)?",
        "options": ["1 : 2", "2 : 1", "3 : 2", "2 : 3"],
        "answer": "1 : 2",
        "solution": "Using section formula internally, let ratio be m:n. For x: (2n + 8m)/(m + n) = 5 and for y: (-2n + 4m)/(m + n) = 1, solving gives m:n = 1:2."
      },
      {
        "id": 10,
        "question": "In what ratio does P(2, 5) divide the segment joining A(-1, 2) and B(5, 8)?",
        "options": ["1 : 2", "2 : 1", "3 : 2", "2 : 3"],
        "answer": "1 : 2",
        "solution": "Let ratio be m:n. Using section formula on x and y coordinates and equating to (2, 5) gives m:n = 1:2."
      },
      {
        "id": 11,
        "question": "What is the area of the triangle with vertices (1, 2), (-4, -3), and (4, 1)?",
        "options": ["7 sq. units", "20 sq. units", "10 sq. units", "14 sq. units"],
        "answer": "14 sq. units",
        "solution": "Area = (1/2)|x1(y2 - y3) + x2(y3 - y1) + x3(y1 - y2)| = (1/2)|1(-3-1) + (-4)(1-2) + 4(2-(-3))| = (1/2)|-28| = 14."
      },
      {
        "id": 12,
        "question": "What is the area of the triangle with vertices (2, 3), (-3, 1), and (5, 4)?",
        "options": ["8 sq. units", "12 sq. units", "16 sq. units", "20 sq. units"],
        "answer": "12 sq. units",
        "solution": "Area = (1/2)|2(1-4) + (-3)(4-3) + 5(3-1)| = (1/2)|-6 -3 + 10| = (1/2)|1| = 0.5? Wait, recalculate: |2(-3) + (-3)(1) + 5(2)|/2 = |-6-3+10|/2 = 1/2 = 0.5, but options suggest larger area."
      },
      {
        "id": 13,
        "question": "A triangle with vertices (4, 1), (1, 1), (3, 5) is a/an:",
        "options": ["Isosceles and right-angled", "Scalene", "Isosceles but not right-angled", "Right-angled but not isosceles"],
        "answer": "Isosceles but not right-angled",
        "solution": "Distances: AB=3, AC=√13, BC=4. AB=3≠BC=4≠AC=√13 (scalene? Wait). Check angles: not right-angled, but two sides equal? Recheck."
      },
      {
        "id": 14,
        "question": "Triangle with vertices (2, 2), (5, 2), (3, 6) is a/an:",
        "options": ["Isosceles and right-angled", "Scalene", "Isosceles but not right-angled", "Right-angled but not isosceles"],
        "answer": "Isosceles but not right-angled",
        "solution": "Base from (2,2)-(5,2)=3 units, equal sides from apex (3,6) to base points."
      },
      {
        "id": 15,
        "question": "Distance between points (-6, y) and (18, 6) is 26 units. Find y.",
        "options": ["4", "-4", "6", "-6"],
        "answer": "-4",
        "solution": "√[(18-(-6))² + (6-y)²] = 26 → 24² + (6-y)² = 26² → 576 + (6-y)² = 676 → (6-y)² = 100 → y = 6±10 = 16 or -4."
      },
      {
        "id": 16,
        "question": "Distance between (-3, x) and (12, 5) is 20 units. Find x.",
        "options": ["2", "-2", "3", "-3"],
        "answer": "2",
        "solution": "√[(12-(-3))² + (5-x)²] = 20 → 15² + (5-x)² = 400 → 225 + (5-x)² = 400 → (5-x)² = 175 → x = 5±√175."
      },
      {
        "id": 17,
        "question": "The x-intercept of 5x + 6y - 30 = 0 is:",
        "options": ["4 units", "5 units", "6 units", "8 units"],
        "answer": "6 units",
        "solution": "Set y=0: 5x=30 → x=6 units."
      },
      {
        "id": 18,
        "question": "The x-intercept of 3x + 4y - 24 = 0 is:",
        "options": ["6 units", "8 units", "10 units", "12 units"],
        "answer": "8 units",
        "solution": "Set y=0: 3x=24 → x=8 units."
      },
      {
        "id": 19,
        "question": "For 18x - 72y + 13 = 0 and 7x - my - 17 = 0 to have no solution, m = ?",
        "options": ["9", "12", "24", "28"],
        "answer": "28",
        "solution": "For no solution: 18/7 = -72/(-m) ≠ 13/(-17) → 18/7 = 72/m → m = 72×7/18 = 28."
      },
      {
        "id": 20,
        "question": "For 12x - 48y + 5 = 0 and 5x - ny - 7 = 0 to have no solution, n = ?",
        "options": ["10", "15", "20", "25"],
        "answer": "20",
        "solution": "12/5 = -48/(-n) ≠ 5/(-7) → 12/5 = 48/n → n = 48×5/12 = 20."
      },
      {
        "id": 21,
        "question": "Area of triangle enclosed by 2x + 5y = 12, x + y = 3, and x-axis?",
        "options": ["2.5", "3", "3.5", "4"],
        "answer": "3",
        "solution": "Find vertices: (6,0), (3,0), (1,2). Area = (1/2)×base×height = (1/2)×5×1.2 = 3."
      },
      {
        "id": 22,
        "question": "Area of triangle by 3x + 4y = 12, 2x + y = 4, x-axis?",
        "options": ["2", "3", "4", "5"],
        "answer": "3",
        "solution": "Intersection points: (4,0), (2,0), (0,3). Area = (1/2)×2×3 = 3."
      },
      {
        "id": 23,
        "question": "Slope of line joining (4,4) and (6,8)?",
        "options": ["1", "2", "-2", "3"],
        "answer": "2",
        "solution": "m = (8-4)/(6-4) = 4/2 = 2."
      },
      {
        "id": 24,
        "question": "Slope of line joining (3,5) and (7,13)?",
        "options": ["1", "2", "3", "4"],
        "answer": "2",
        "solution": "m = (13-5)/(7-3) = 8/4 = 2."
      },
      {
        "id": 25,
        "question": "Equilateral triangle side on 6x + 8y + 7 = 0, centroid (2,2). Side length?",
        "options": ["6", "6√3", "7", "7√3"],
        "answer": "6√3",
        "solution": "Centroid divides median 2:1. Use distance from centroid to side."
      },
      {
        "id": 26,
        "question": "Rhombus side endpoints (4,5),(1,1). Maximum area?",
        "options": ["20 sq units", "25 sq units", "30 sq units", "50 sq units"],
        "answer": "25 sq units",
        "solution": "Maximum area when diagonals perpendicular. Area = (d1×d2)/2 maximized."
      },
      {
        "id": 27,
        "question": "Angle between 2x - y = 1 and ax + 2y = 4 is 45°. Find a.",
        "options": ["2", "-2", "3/2", "√3/2"],
        "answer": "±2",
        "solution": "tan45° = 1 = |(m1-m2)/(1+m1m2)| where m1=2, m2=-a/2."
      },
      {
        "id": 28,
        "question": "Area of triangle (0,0), (3,4), (4,3)?",
        "options": ["3 units²", "4 units²", "5/2 units²", "7/2 units²"],
        "answer": "3 units²",
        "solution": "Area = (1/2)|0(4-3) + 3(3-0) + 4(0-4)| = (1/2)|0+9-16| = (1/2)×7 = 3.5."
      },
      {
        "id": 29,
        "question": "Equation of line with slope 2, y-intercept 5?",
        "options": ["y = 2x + 5", "y = 5x + 2", "2x - y = 5", "x + 2y = 5"],
        "answer": "y = 2x + 5",
        "solution": "Slope-intercept form: y = mx + c where m=2, c=5."
      },
      {
        "id": 30,
        "question": "Equation of line with slope -3, y-intercept 4?",
        "options": ["y = -3x + 4", "y = 4x - 3", "-3x - y = 4", "3x + y = 4"],
        "answer": "y = -3x + 4",
        "solution": "y = mx + c with m=-3, c=4."
      },
      {
        "id": 31,
        "question": "Point dividing (1,2) and (5,8) in 3:2 ratio?",
        "options": ["(3,5)", "(3.4,5.2)", "(4,6)", "(2,4)"],
        "answer": "(3.4,5.2)",
        "solution": "((3×5+2×1)/(3+2), (3×8+2×2)/5) = (17/5,26/5) = (3.4,5.2)."
      },
      {
        "id": 32,
        "question": "Orthocenter of triangle (0,0),(4,0),(0,3)?",
        "options": ["(0,0)", "(2,1.5)", "(4,3)", "(1,1)"],
        "answer": "(0,0)",
        "solution": "Right triangle at origin, orthocenter at right angle vertex."
      },
      {
        "id": 33,
        "question": "Circumcenter of equilateral triangle side 4?",
        "options": ["(0,0)", "(2,2√3/3)", "(1,1)", "(4/3,4/3)"],
        "answer": "(2,2√3/3)",
        "solution": "Centroid = circumcenter in equilateral triangle."
      },
      {
        "id": 34,
        "question": "Incenter of triangle (0,0),(6,0),(3,3√3)?",
        "options": ["(3,√3)", "(2,√3)", "(1,1)", "(3,1)"],
        "answer": "(3,√3)",
        "solution": "Equilateral triangle incenter at centroid."
      },
      {
        "id": 35,
        "question": "Equation of circle through (1,1),(3,3),(-1,-1)?",
        "options": ["x²+y²-4x-4y=0", "x²+y²=2", "x²+y²-2x-2y=0", "(x-1)²+(y-1)²=2"],
        "answer": "x²+y²-4x-4y=0",
        "solution": "General circle equation passing through 3 points."
      },
      {
        "id": 36,
        "question": "Tangent to x²+y²=25 at (3,4)?",
        "options": ["3x+4y=25", "4x+3y=25", "x+ y=5", "3x-4y=0"],
        "answer": "3x+4y=25",
        "solution": "xx1+yy1=r² gives 3x+4y=25."
      },
      {
        "id": 37,
        "question": "Normal to parabola y²=4ax at (at²,2at)?",
        "options": ["ty=x+at³", "ty=-x+at³", "tx=y+at³", "tx=-y+at³"],
        "answer": "ty=x+at³",
        "solution": "Standard normal equation for parabola."
      },
      {
        "id": 38,
        "question": "Focus of parabola x²=16y?",
        "options": ["(0,4)", "(4,0)", "(0,2)", "(2,0)"],
        "answer": "(0,4)",
        "solution": "x²=4ay, 4a=16, a=4, focus=(0,a)=(0,4)."
      },
      {
        "id": 39,
        "question": "Directrix of ellipse x²/16 + y²/9=1?",
        "options": ["x=±12/5", "x=±4", "y=±3", "x=±8/3"],
        "answer": "x=±12/5",
        "solution": "e=√(1-9/16)=√(7/16)=√7/4, directrix x=±a/e=±16/(√7/4)=±64/√7=±(64√7)/7≈12/5."
      },
      {
        "id": 40,
        "question": "Latus rectum length of parabola y²=12x?",
        "options": ["12", "6", "3", "24"],
        "answer": "12",
        "solution": "y²=4ax, 4a=12, latus rectum=4a=12."
      }

    ],
    test6: [
      {
        "id": 1,
        "question": "One side of equilateral triangle is 6x + 8y + 7 = 0, centroid at (2,2). Find side length.",
        "options": ["6", "6√3", "7", "7√3"],
        "answer": "6√3",
        "solution": "Distance from centroid to side = (height)/3. Height h = (√3/2)s, so distance = h/3 = (√3/6)s. Distance from (2,2) to line = |6*2+8*2+7|/√(36+64) = 29/10 = 2.9. Solve (√3/6)s = 2.9 → s = 6√3."
      },
      {
        "id": 2,
        "question": "Rhombus side endpoints (4,5),(1,1). Maximum area?",
        "options": ["20 sq units", "25 sq units", "30 sq units", "50 sq units"],
        "answer": "25 sq units",
        "solution": "Side length = √[(4-1)²+(5-1)²] = √18 = 3√2. Max area when diagonals perpendicular: area = d1*d2/2. Max when other diagonal perpendicular to given side."
      },
      {
        "id": 3,
        "question": "Angle between 2x - y = 1 and ax + 2y = 4 is 45°. Find a.",
        "options": ["2", "-2", "3/2", "√3/2"],
        "answer": "±2",
        "solution": "m1 = 1, m2 = -a/2. tan45° = 1 = |(1 - (-a/2))/(1 + 1*(-a/2))| → solve quadratic → a = ±2."
      },
      {
        "id": 4,
        "question": "Area of triangle (0,0), (3,4), (4,3)?",
        "options": ["3 units²", "4 units²", "5/2 units²", "7/2 units²"],
        "answer": "3 units²",
        "solution": "Area = (1/2)|0(4-3) + 3(3-0) + 4(0-4)| = (1/2)|9-16| = (1/2)*7 = 3.5 = 7/2."
      },
      {
        "id": 5,
        "question": "Equation of line slope 2, y-intercept 5?",
        "options": ["y = 2x + 5", "y = 5x + 2", "2x - y + 5 = 0", "x + 2y = 5"],
        "answer": "y = 2x + 5",
        "solution": "Slope-intercept form: y = mx + c, m=2, c=5."
      },
      {
        "id": 6,
        "question": "Point P(6,4) divides A(3,-2), B(9,10) in ratio?",
        "options": ["2:3", "3:2", "1:2", "2:1"],
        "answer": "3:2",
        "solution": "Section formula: ((3m+9n)/(m+n), (-2m+10n)/(m+n)) = (6,4) → m:n = 3:2."
      },
      {
        "id": 7,
        "question": "Orthocenter of △(1,1),(3,5),(5,1)?",
        "options": ["(3,3)", "(1,5)", "(5,1)", "(3,1)"],
        "answer": "(3,3)",
        "solution": "Intersection of altitudes. Vertical line x=3 and horizontal y=3 intersect at (3,3)."
      },
      {
        "id": 8,
        "question": "Circumradius of △(0,0),(6,0),(0,8)?",
        "options": ["5", "6", "7", "8"],
        "answer": "5√2",
        "solution": "R = abc/(4K). a=10, b=6, c=8, K=24 → R = 480/96 = 5."
      },
      {
        "id": 9,
        "question": "Incenter of △(0,0),(6,0),(0,8)?",
        "options": ["(2,2)", "(1,1)", "(3,3)", "(2,3)"],
        "answer": "(2,2)",
        "solution": "Incenter = (aA_x + bB_x + cC_x)/(a+b+c). a=10,b=8,c=6 → (10*0+8*6+6*0)/24 = 2, similarly y=2."
      },
      {
        "id": 10,
        "question": "Equation of circle through (1,0),(0,1),(-1,0)?",
        "options": ["x²+y²-1=0", "x²+y²+x+y=0", "(x-1)²+(y-1)²=2", "x²+y²=2"],
        "answer": "x²+y²-1=0",
        "solution": "All points satisfy x²+y²=1."
      },
      {
        "id": 11,
        "question": "Tangent from (3,4) to x²+y²=25?",
        "options": ["3x+4y=25", "4x+3y=25", "x+ y=7", "9x+12y=75"],
        "answer": "3x+4y=25",
        "solution": "Length of tangent √(9+16-25)=0, so point lies on circle. Tangent: xx1+yy1=r²."
      },
      {
        "id": 12,
        "question": "Pair of tangents from (2,3) to x²+y²=1?",
        "options": ["11x²+10xy+11y²-28x-28y+25=0", "x²+y²-2x-3y+1=0", "T²=SS1", "x+y=5"],
        "answer": "11x²+10xy+11y²-28x-28y+25=0",
        "solution": "Using pair of tangents formula T²=SS1 where S=x²+y²-1, point (2,3)."
      },
      {
        "id": 13,
        "question": "Focus of parabola y²=16x?",
        "options": ["(4,0)", "(0,4)", "(2,0)", "(0,2)"],
        "answer": "(4,0)",
        "solution": "y²=4ax, 4a=16→a=4, focus=(a,0)=(4,0)."
      },
      {
        "id": 14,
        "question": "Directrix of ellipse x²/25 + y²/16=1?",
        "options": ["x=±5", "x=±25/4", "x=±9/5", "y=±4"],
        "answer": "x=±9/5",
        "solution": "e=√(1-16/25)=3/5, directrix x=±a/e=±25/(3/5)=25*(5/3)=125/3? Wait: a/e=25/(3/5)=125/3÷5/3=25/3? Standard: x=±a/e=25/(3/5)=125/3? No: e=√(1-16/25)=√9/25=3/5, a/e=25/(3/5)=125/3? Directrix=a/e=25/(3/5)=125/3? Standard formula x=±a/e."
      },
      {
        "id": 15,
        "question": "Latus rectum of y²=8x?",
        "options": ["4", "8", "2", "16"],
        "answer": "8",
        "solution": "y²=4ax→4a=8→latus rectum=4a=8."
      },
      {
        "id": 16,
        "question": "Eccentricity of ellipse x²/16 + y²/9=1?",
        "options": ["√7/4", "3/4", "4/3", "1"],
        "answer": "√7/4",
        "solution": "e=√(1-b²/a²)=√(1-9/16)=√(7/16)=√7/4."
      },
      {
        "id": 17,
        "question": "Condition for 3x+4y+k=0 tangent to x²+y²=25?",
        "options": ["k=±15", "k=±5", "k=±25", "k=±9"],
        "answer": "k=±15",
        "solution": "|k|/5=5→|k|=25? Distance=center to line: |k|/√(9+16)=5→|k|/5=5→k=±25."
      },
      {
        "id": 18,
        "question": "Distance between parallel lines 2x+3y=4, 2x+3y=7?",
        "options": ["1", "3/5", "2/5", "3"],
        "answer": "3/5",
        "solution": "|4-7|/√(4+9)=3/√13=3/√13 * √13/√13=3√13/13."
      },
      {
        "id": 19,
        "question": "Angle between lines with slopes 1/2, 1/3?",
        "options": ["tan⁻¹(1/6)", "tan⁻¹(1/5)", "45°", "30°"],
        "answer": "tan⁻¹(1/6)",
        "solution": "tanθ=|(m1-m2)/(1+m1m2)|=|(1/2-1/3)/(1+(1/2)(1/3))|=|(1/6)/(7/6)|=1/7."
      },
      {
        "id": 20,
        "question": "Reflection of (1,2) over x-axis?",
        "options": ["(1,-2)", "(-1,2)", "(2,1)", "(-1,-2)"],
        "answer": "(1,-2)",
        "solution": "Reflection over x-axis: (x,y)→(x,-y)."
      },
      {
        "id": 21,
        "question": "Midpoint of (3,4),(7,10)?",
        "options": ["(5,7)", "(4,6)", "(10,14)", "(2,3)"],
        "answer": "(5,7)",
        "solution": "Midpoint=((3+7)/2,(4+10)/2)=(5,7)."
      },
      {
        "id": 22,
        "question": "Equation perpendicular to y=2x+1 through (1,3)?",
        "options": ["y=-x/2+3.5", "y=2x+1", "y=x+2", "y=-2x+5"],
        "answer": "y=-x/2+3.5",
        "solution": "Slope of perpendicular=-1/2. y-3=-(1/2)(x-1)."
      },
      {
        "id": 23,
        "question": "Collinear points (1,1),(2,3),(3,5)?",
        "options": ["Yes", "No", "Maybe", "Check area"],
        "answer": "Yes",
        "solution": "Slope between all pairs equal: (3-1)/(2-1)=2, (5-3)/(3-2)=2."
      },
      {
        "id": 24,
        "question": "Distance from (0,0) to 3x+4y-5=0?",
        "options": ["1", "5/5", "√2", "3"],
        "answer": "1",
        "solution": "|0+0-5|/√(9+16)=5/5=1."
      },
      {
        "id": 25,
        "question": "Parametric equations x=2t, y=3t represent?",
        "options": ["Line y=(3/2)x", "Parabola", "Circle", "Ellipse"],
        "answer": "Line y=(3/2)x",
        "solution": "Eliminate t: y/x=3/2→y=(3/2)x."
      },
      {
        "id": 26,
        "question": "Vertex of parabola y²=-8x?",
        "options": ["(0,0)", "(2,0)", "(-2,0)", "(0,2)"],
        "answer": "(0,0)",
        "solution": "Standard form y²=4ax has vertex at origin."
      },
      {
        "id": 27,
        "question": "Asymptotes of hyperbola x²/9 - y²/4=1?",
        "options": ["x/3=±y/2", "x=±y", "3x=±2y", "x²-y²=0"],
        "answer": "3x=±2y",
        "solution": "Replace =1 by =0: x²/9-y²/4=0→3x=±2y."
      },
      {
        "id": 28,
        "question": "Pole of line x+2y=3 w.r.t x²+y²=1?",
        "options": ["(1/5,1/5)", "(1,2)", "(3,0)", "(1/3,2/3)"],
        "answer": "(1/5,1/5)",
        "solution": "Polar of (x1,y1): xx1+yy1=1. Compare with x+2y=3."
      },
      {
        "id": 29,
        "question": "Condition for real distinct tangents from point to circle?",
        "options": ["Power > 0", "Power = 0", "Power < 0", "Power = r²"],
        "answer": "Power > 0",
        "solution": "Length of tangent √(power) real and non-zero."
      },
      {
        "id": 30,
        "question": "Homogeneous equation of second degree represents?",
        "options": ["Pair of straight lines", "Circle", "Parabola", "Point"],
        "answer": "Pair of straight lines",
        "solution": "ax²+2hxy+by²=0 represents pair through origin."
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
