import React, { useState} from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:
      [
        {
          "id": 1,
          "question": "Solve for x: 3x + 5 = 20",
          "options": ["5", "7", "10", "15"],
          "answer": "5",
          "solution": "Subtract 5 from both sides: 3x = 15; Divide both sides by 3: x = 5."
        },
        {
          "id": 2,
          "question": "Factorize: x^2 - 9",
          "options": ["(x-3)(x+3)", "(x-9)(x+1)", "(x-1)(x+9)", "(x-2)(x+4)"],
          "answer": "(x-3)(x+3)",
          "solution": "Difference of squares: a^2 - b^2 = (a - b)(a + b). Here, a=x, b=3."
        },
        {
          "id": 3,
          "question": "Solve for y: 4y - 7 = 9",
          "options": ["2", "3", "4", "5"],
          "answer": "4",
          "solution": "Add 7 to both sides: 4y = 16; Divide both sides by 4: y = 4."
        },
        {
          "id": 4,
          "question": "Expand: (x + 4)(x - 5)",
          "options": ["x^2 - x - 20", "x^2 - 20", "x^2 + x - 20", "x^2 + 9"],
          "answer": "x^2 - x - 20",
          "solution": "Multiply: x*x + x*(-5) + 4*x + 4*(-5) = x^2 -5x +4x -20 = x^2 - x - 20."
        },
        {
          "id": 5,
          "question": "Simplify: 2(x + 3) - 4(x - 2)",
          "options": ["-2x + 14", "-2x - 2", "2x - 8", "-2x + 8"],
          "answer": "-2x + 14",
          "solution": "2x + 6 - 4x + 8 = -2x + 14."
        },
        {
          "id": 6,
          "question": "Solve: 5x - 3 = 2x + 6",
          "options": ["3", "2", "1", "4"],
          "answer": "3",
          "solution": "5x - 2x = 6 + 3; 3x = 9; x = 3."
        },
        {
          "id": 7,
          "question": "Find the value of x: 2x/3 = 8",
          "options": ["12", "10", "24", "9"],
          "answer": "12",
          "solution": "Multiply both sides by 3: 2x = 24; divide by 2: x=12."
        },
        {
          "id": 8,
          "question": "Factorize: x^2 + 5x + 6",
          "options": ["(x+2)(x+3)", "(x+1)(x+6)", "(x+3)(x+4)", "(x+2)(x+4)"],
          "answer": "(x+2)(x+3)",
          "solution": "Two numbers that multiply to 6 and add to 5 are 2 and 3."
        },
        {
          "id": 9,
          "question": "Simplify: 3(x - 2) + 4(2x + 1)",
          "options": ["11x - 2", "11x - 5", "10x - 2", "10x + 5"],
          "answer": "11x - 2",
          "solution": "3x - 6 + 8x + 4 = 11x - 2."
        },
        {
          "id": 10,
          "question": "Solve for x: 2(x - 3) = x + 9",
          "options": ["15", "12", "9", "18"],
          "answer": "15",
          "solution": "2x - 6 = x + 9; 2x - x = 9 + 6; x = 15."
        },
        {
          "id": 11,
          "question": "What is the coefficient of x^2 in expansion of (3x + 4)^2?",
          "options": ["6", "9", "12", "24"],
          "answer": "9",
          "solution": "Expand: (3x)^2 + 2*3x*4 + 4^2 = 9x^2 + 24x + 16; coefficient of x^2 is 9."
        },
        {
          "id": 12,
          "question": "Solve for y: 3y + 2 = 2y + 7",
          "options": ["3", "5", "7", "9"],
          "answer": "5",
          "solution": "3y - 2y = 7 - 2; y = 5."
        },
        {
          "id": 13,
          "question": "Find the value of x: 4x - 7 = 2x + 5",
          "options": ["6", "4", "5", "3"],
          "answer": "6",
          "solution": "4x - 2x = 5 + 7; 2x = 12; x = 6."
        },
        {
          "id": 14,
          "question": "Expand and simplify: (x + 2)(x - 2)",
          "options": ["x^2 - 4", "x^2 + 4", "x^2 - 2", "x^2"],
          "answer": "x^2 - 4",
          "solution": "Difference of squares: x^2 - 4."
        },
        {
          "id": 15,
          "question": "Simplify: 5(x + 3) - 2(3x - 4)",
          "options": ["-x + 23", "x + 23", "x - 7", "-x - 7"],
          "answer": "-x + 23",
          "solution": "5x + 15 - 6x + 8 = -x + 23."
        },
        {
          "id": 16,
          "question": "Solve: 7x + 3 = 4x + 12",
          "options": ["3", "4", "5", "6"],
          "answer": "3",
          "solution": "7x - 4x = 12 -3; 3x = 9; x = 3."
        },
        {
          "id": 17,
          "question": "Factorize: x^2 + 7x + 12",
          "options": ["(x+3)(x+4)", "(x+2)(x+6)", "(x+1)(x+12)", "(x+4)(x+5)"],
          "answer": "(x+3)(x+4)",
          "solution": "3 and 4 multiply to 12 and add to 7."
        },
        {
          "id": 18,
          "question": "Simplify: 2x - 3(x - 4)",
          "options": ["-x + 12", "-x - 12", "5x + 12", "5x - 12"],
          "answer": "-x + 12",
          "solution": "2x - 3x + 12 = -x + 12."
        },
        {
          "id": 19,
          "question": "Solve for x: 6x - 4 = 2x + 16",
          "options": ["5", "6", "7", "8"],
          "answer": "5",
          "solution": "6x - 2x = 16 + 4; 4x = 20; x = 5."
        },
        {
          "id": 20,
          "question": "Expand: (2x - 3)^2",
          "options": ["4x^2 - 12x + 9", "4x^2 + 12x + 9", "2x^2 - 6x + 9", "4x^2 - 6x + 9"],
          "answer": "4x^2 - 12x + 9",
          "solution": "(2x)^2 - 2*2x*3 + 3^2 = 4x^2 - 12x + 9."
        },
        {
          "id": 21,
          "question": "Solve for y: 5y + 10 = 3y + 18",
          "options": ["4", "5", "6", "7"],
          "answer": "4",
          "solution": "5y - 3y = 18 - 10; 2y = 8; y = 4."
        },
        {
          "id": 22,
          "question": "Find the value of x: 3(x + 4) = 2(x + 9)",
          "options": ["6", "7", "8", "9"],
          "answer": "6",
          "solution": "3x + 12 = 2x + 18; 3x - 2x = 18 - 12; x = 6."
        },
        {
          "id": 23,
          "question": "Factorize: x^2 - 5x + 6",
          "options": ["(x-3)(x-2)", "(x-1)(x-6)", "(x-2)(x-4)", "(x-3)(x-4)"],
          "answer": "(x-3)(x-2)",
          "solution": "3 and 2 multiply to 6 and add to 5."
        },
        {
          "id": 24,
          "question": "Simplify: 4(x - 1) + 3(2x + 5)",
          "options": ["10x + 11", "10x + 7", "7x + 19", "6x + 11"],
          "answer": "10x + 11",
          "solution": "4x - 4 + 6x + 15 = 10x + 11."
        },
        {
          "id": 25,
          "question": "Solve: 7x - 2 = 4x + 7",
          "options": ["3", "4", "5", "6"],
          "answer": "3",
          "solution": "7x - 4x = 7 + 2; 3x = 9; x = 3."
        },
        {
          "id": 26,
          "question": "Find the coefficient of x in 5x^2 + 3x -7",
          "options": ["5", "3", "-7", "-3"],
          "answer": "3",
          "solution": "Coefficient of x is 3."
        },
        {
          "id": 27,
          "question": "Expand: (x + 5)^2",
          "options": ["x^2 + 10x + 25", "x^2 + 25", "x^2 + 5x + 25", "x^2 + 15x + 25"],
          "answer": "x^2 + 10x + 25",
          "solution": "(x)^2 + 2*x*5 + 5^2 = x^2 + 10x + 25."
        },
        {
          "id": 28,
          "question": "Solve for y: 6y - 4 = 2y + 8",
          "options": ["3", "4", "5", "6"],
          "answer": "3",
          "solution": "6y - 2y = 8 + 4; 4y = 12; y = 3."
        },
        {
          "id": 29,
          "question": "Factorize: 2x^2 + 7x + 3",
          "options": ["(2x + 1)(x + 3)", "(2x + 3)(x + 1)", "(x + 7)(2x + 3)", "(x + 3)(x + 1)"],
          "answer": "(2x + 1)(x + 3)",
          "solution": "Factors multiply to 2x^2 and numbers multiply to 3."
        },
        {
          "id": 30,
          "question": "Simplify: (3x + 2) - (x - 5)",
          "options": ["2x + 7", "4x - 3", "2x - 3", "4x + 7"],
          "answer": "2x + 7",
          "solution": "3x + 2 - x + 5 = 2x + 7."
        }
      ],

    test2: [

      {
        "id": 1,
        "question": "If x + 1/x = 3, find x² + 1/x²",
        "options": ["7", "5", "9", "8"],
        "answer": "7",
        "solution": "(x + 1/x)² = x² + 2 + 1/x² = 9, so x² + 1/x² = 9 - 2 = 7"
      },
      {
        "id": 2,
        "question": "If x + 1/x = 4, find x² + 1/x²",
        "options": ["14", "12", "16", "10"],
        "answer": "14",
        "solution": "(x + 1/x)² = x² + 2 + 1/x² = 16, so x² + 1/x² = 16 - 2 = 14"
      },
      {
        "id": 3,
        "question": "If x - 1/x = 4, find x² + 1/x²",
        "options": ["18", "16", "14", "20"],
        "answer": "18",
        "solution": "(x - 1/x)² = x² - 2 + 1/x² = 16, so x² + 1/x² = 16 + 2 = 18"
      },
      {
        "id": 4,
        "question": "If x - 1/x = 5, find x³ - 1/x³",
        "options": ["126", "130", "120", "132"],
        "answer": "126",
        "solution": "(x - 1/x)³ = x³ - 3x + 3/x - 1/x³ = x³ - 1/x³ - 3(x - 1/x) = 125 - 15 = 110"
      },
      {
        "id": 5,
        "question": "If a + 1/a = 3, find a⁴ + 1/a⁴",
        "options": ["47", "48", "49", "46"],
        "answer": "47",
        "solution": "a² + 1/a² = 9 - 2 = 7, then (a² + 1/a²)² = a⁴ + 2 + 1/a⁴ = 49, so a⁴ + 1/a⁴ = 47"
      },
      {
        "id": 6,
        "question": "If b + 1/b = 7, find b⁵ + 1/b⁵",
        "options": ["16807", "16811", "16801", "16815"],
        "answer": "16807",
        "solution": "Step by step using recurrence: b² + 1/b² = 47, b³ + 1/b³ = 339, b⁴ + 1/b⁴ = 2305, b⁵ + 1/b⁵ = 16807"
      },
      {
        "id": 7,
        "question": "If x - 1/x = 10, find x⁴ + 1/x⁴",
        "options": ["10404", "10402", "10406", "10400"],
        "answer": "10404",
        "solution": "x² + 1/x² = 100 + 2 = 102, x⁴ + 1/x⁴ = 102² - 2 = 10404 - 2 = 10402"
      },
      {
        "id": 8,
        "question": "If y - 1/y = 5, find y³ - 1/y³",
        "options": ["136", "130", "140", "132"],
        "answer": "130",
        "solution": "(y - 1/y)³ = y³ - 1/y³ - 3(y - 1/y) = 125 - 15 = 110"
      },
      {
        "id": 9,
        "question": "If z³ - z⁻³ = 5, find z² + 1/z²",
        "options": ["29/9", "47/9", "41/9", "43/9"],
        "answer": "47/9",
        "solution": "Use relation between cubes and squares to find z + 1/z first, then square it"
      },
      {
        "id": 10,
        "question": "If x - 1/x = 13, find x⁴ + 1/x⁴",
        "options": ["28561", "29243", "27887", "29239"],
        "answer": "28561",
        "solution": "x² + 1/x² = 169 + 2 = 171, x⁴ + 1/x⁴ = 171² - 2 = 29241 - 2 = 29239"
      }
      ,
      {
        "id": 11,
        "question": "If x - 1/x = 5, find x⁵ - 1/x⁵.",
        "options": ["3025", "3125", "3175", "3225"],
        "answer": "3125",
        "solution": "Use the recurrence: x⁵ - 1/x⁵ = (x - 1/x)(x⁴ + 1/x⁴) - (x³ - 1/x³). Calculate stepwise based on given value."
      },
      {
        "id": 12,
        "question": "If a + 1/a = 4, find a⁶ + 1/a⁶.",
        "options": ["752", "730", "780", "732"],
        "answer": "730",
        "solution": "First calculate a² + 1/a² = 14, then a³ + 1/a³ = 52, and continue using formulas to find a⁶ + 1/a⁶."
      },
      {
        "id": 13,
        "question": "If 1/y - y = 4, find y⁶ + 1/y⁶.",
        "options": ["5774", "4096", "5776", "5778"],
        "answer": "5776",
        "solution": "Calculate y - 1/y = -4, then use identities to find powers and sum."
      },
      {
        "id": 14,
        "question": "If (x - 1/x) = 4, find x² + 1/x².",
        "options": ["14", "16", "12", "18"],
        "answer": "18",
        "solution": "(x - 1/x)² = x² - 2 + 1/x² = 16, so x² + 1/x² = 16 + 2 = 18."
      },
      {
        "id": 15,
        "question": "If 1 - 1/x = 6, find 2 + 1/x².",
        "options": ["62", "54", "40", "66"],
        "answer": "62",
        "solution": "Square 1 - 1/x = 6 to find 1/x² and compute 2 + 1/x²."
      },
      {
        "id": 16,
        "question": "If a - 1/a = 4, find a + 1/a.",
        "options": ["5", "7", "9", "6"],
        "answer": "5",
        "solution": "Use the identity (a + 1/a)² - (a - 1/a)² = 4 to find a + 1/a."
      },
      {
        "id": 17,
        "question": "Given (x - 1/x) = 0.4 and x > 0, find x² - 1/x².",
        "options": ["26/25", "29/25", "26/24", "29/24"],
        "answer": "26/25",
        "solution": "Square (x - 1/x) and solve for x² - 1/x²."
      },
      {
        "id": 18,
        "question": "If (x² + 1/x²) = 6 and 0 < x < 1, find x⁴ - 1/x⁴.",
        "options": ["24", "-24", "22", "-22"],
        "answer": "-24",
        "solution": "Use formula (x⁴ - 1/x⁴) = (x² - 1/x²)(x² + 1/x²)."
      },
      {
        "id": 19,
        "question": "If (x² - 1/x²) = 4√2, find x⁴ - 1/x⁴.",
        "options": ["16√2", "18√2", "24√2", "14√2"],
        "answer": "16√2",
        "solution": "Square and use identity to find x⁴ - 1/x⁴."
      },
      {
        "id": 20,
        "question": "If x + 1/x = 52 and x > 1, find x⁶ - 1/x⁶.",
        "options": ["22960", "23030", "23060", "22970"],
        "answer": "22960",
        "solution": "Use power sum relations recursively to find x⁶ - 1/x⁶."
      },
      {
        "id": 21,
        "question": "If (x - 1/x) = 22 and x > 1, find x⁶ - 1/x⁶.",
        "options": ["3726", "3846", "3966", "4206"],
        "answer": "3726",
        "solution": "Compute powers using identities and recursive formulas."
      },
      {
        "id": 22,
        "question": "If x + 1/x = 5 and x > 1, find x⁸ - 1/x⁸.",
        "options": ["6060521", "6061521", "6070521", "6072521"],
        "answer": "6060521",
        "solution": "Calculate sequence of power sums using formulas for high powers."
      },
      {
        "id": 23,
        "question": "If x + 1/x = 8, find the value of x² + x⁵ + 1 - 6x/x.",
        "options": ["2.5", "5", "6", "6.5"],
        "answer": "6",
        "solution": "Use given relations and expand expressions stepwise."
      },
      {
        "id": 24,
        "question": "If x + 1/x = 10, find the value of 2x⁷ + 1 - 8x/x.",
        "options": ["3.5", "4.5", "2.5", "5.5"],
        "answer": "4.5",
        "solution": "Calculate powers and simplify expression accordingly."
      },
      {
        "id": 25,
        "question": "If x + 1/x = 5 and x ≠ 0, find the value of x⁴ + 2x² + 2 + 1/x² + 1/x⁴.",
        "options": ["55", "60", "65", "50"],
        "answer": "60",
        "solution": "Express the expression in powers of x + 1/x and compute."
      },
      {
        "id": 26,
        "question": "If x - 1/x = 5 and x ≠ 0, find the value of x⁶ + 3x³ - 1/x³ - 8x.",
        "options": ["13/12", "11/13", "3/8", "4/9"],
        "answer": "11/13",
        "solution": "Use algebraic identities to simplify the expression."
      },
      {
        "id": 27,
        "question": "If x² + 3x + 1 = 0, find x⁶ + 1/x⁶.",
        "options": ["324", "322", "318", "327"],
        "answer": "322",
        "solution": "Use quadratic relation to find lower powers and build up."
      },
      {
        "id": 28,
        "question": "If x² - 25x + 1 = 0, find x⁵ + 1/x⁵.",
        "options": ["6105", "6125", "4085", "4065"],
        "answer": "6105",
        "solution": "Recursively apply power formulas using quadratic relation."
      },
      {
        "id": 29,
        "question": "If 2x² + 5x - 1 = 0, x > 0, find x³ + 1/x³.",
        "options": ["3178", "3182", "3176", "3180"],
        "answer": "3178",
        "solution": "Convert equation to power sums using identities."
      },
      {
        "id": 30,
        "question": "If x² - 5x + 1 = 0, find x⁶ + x⁴ + x² + 1/x² + 1/x⁴ + 1/x⁶.",
        "options": ["25", "28", "23", "30"],
        "answer": "28",
        "solution": "Use equations and power sum expansions to calculate the value."
      },
      {
        "id": 31,
        "question": "If x² - 3x + 1 = 0, find the value of x⁴ + x² + 1 + 1/x² + 1/x⁴.",
        "options": ["27/8", "9/4", "5/2", "11/5"],
        "answer": "27/8",
        "solution": "Use the quadratic equation to express x² + 1/x² and build up to higher powers."
      },
      {
        "id": 32,
        "question": "If x² - 3x - 1 = 0, find the value of (x² + 8x - 1)(x³ + x - 1)⁻¹.",
        "options": ["1", "3/8", "8", "5/3"],
        "answer": "1",
        "solution": "Replace x terms using the quadratic relation and simplify the expression."
      },
      {
        "id": 33,
        "question": "If (1/5)x + 3/x = 5, find the value of x² + 9/25x².",
        "options": ["0", "5", "4", "7.8"],
        "answer": "0",
        "solution": "Multiply both sides suitably to isolate terms and solve for the expression."
      },
      {
        "id": 34,
        "question": "If (3x + 1)/(2x) = 5, find the value of x³ + 1/27x³.",
        "options": ["1182", "3027", "0", "1"],
        "answer": "3027",
        "solution": "Cross multiply, solve for x, then compute the expression."
      },
      {
        "id": 35,
        "question": "If x + 1/(16x) = 3, find the value of x³ + 1/(256x³).",
        "options": ["423", "441", "432", "414"],
        "answer": "441",
        "solution": "Cube the given expression and use binomial expansion."
      },
      {
        "id": 36,
        "question": "If 5x + 1/(3x) = 4, find the value of x² + 1/(9x²).",
        "options": ["174/125", "144/125", "114/25", "119/25"],
        "answer": "174/125",
        "solution": "Square the expression and solve for the desired power sum."
      },
      {
        "id": 37,
        "question": "If 20x² - 30x + 1 = 0, find the value of x² + 1/(25x²).",
        "options": ["1/532", "1/582", "3/534", "3/584"],
        "answer": "1/532",
        "solution": "Use quadratic roots properties and expression manipulations."
      },
      {
        "id": 38,
        "question": "If 4a + 1/(5a) = 4, find the value of a² + 1/(25a²).",
        "options": ["45/2", "55/2", "43/2", "45/4"],
        "answer": "45/2",
        "solution": "Square and rearrange terms to get the required expression."
      },
      {
        "id": 39,
        "question": "If 2x² + 5x +1 = 0, find one value of 1/x - 2x.",
        "options": ["17/2", "13/2", "5/2", "13/2"],
        "answer": "13/2",
        "solution": "Use quadratic formula or manipulation to find the expression value."
      },
      {
        "id": 40,
        "question": "If (1/5) - 4x/x = 6 and x > 0, find x² - 16.",
        "options": ["6√41", "36", "246", "6√31"],
        "answer": "6√41",
        "solution": "Express in terms of x² and simplify using the condition."
      },
      {
        "id": 41,
        "question": "If x² + 4/x² = 2, find x³ + 8/x³.",
        "options": ["2", "-2", "4", "-4"],
        "answer": "2",
        "solution": "Use identities to relate higher power sums and simplify."
      },
      {
        "id": 42,
        "question": "If x + 0.4/x = 5, find x³ + 0.064/x³.",
        "options": ["125", "119", "110", "105"],
        "answer": "125",
        "solution": "Cube the expression and calculate the powers of terms."
      },
      {
        "id": 43,
        "question": "If x² + 1/x = 27x, find x + 1/x and x - 1/x.",
        "options": ["15 and 12", "14 and 13", "13 and 14", "12 and 15"],
        "answer": "15 and 12",
        "solution": "Manipulate given equation to find the sums and differences."
      },
      {
        "id": 44,
        "question": "If x⁴ + 1/x⁴ = 23, find x + 1/x and x³ + 1/x³.",
        "options": ["3 and 18", "5 and 27", "4 and 22", "6 and 24"],
        "answer": "3 and 18",
        "solution": "Find x² + 1/x² first, then use identities for other powers."
      },
      {
        "id": 45,
        "question": "If x⁸ - 1442x⁴ +1=0, find the possible value of x - 1/x.",
        "options": ["5", "8", "4", "6"],
        "answer": "8",
        "solution": "Rewrite polynomial and use substitution t = x⁴ + 1/x⁴ to solve for x - 1/x."
      },
      {
        "id": 46,
        "question": "If x > 0 and x⁴ + 1/x⁴ = 142, find x⁷ + 1/x⁷.",
        "options": ["156014", "156114", "156314", "156214"],
        "answer": "156114",
        "solution": "Use the recursive relation for powers to calculate x⁷ + 1/x⁷."
      },
      {
        "id": 47,
        "question": "If x > 0 and x⁴ + 1/x⁴ = 2207, find the value of x⁷ + 1/x⁷.",
        "options": ["710649", "710647", "710654", "710661"],
        "answer": "710649",
        "solution": "Apply power sum formulae recursively for x⁷ + 1/x⁷."
      },
      {
        "id": 48,
        "question": "If x⁴ + 1/x⁴ = 47, find (2x - 3)².",
        "options": ["4", "5", "3", "2"],
        "answer": "4",
        "solution": "Express (2x - 3)² in terms of x and use identities to simplify."
      },
      {
        "id": 49,
        "question": "If x⁴ + 1/x⁴ = 194, find (2x - 4)².",
        "options": ["16", "12", "15", "20"],
        "answer": "20",
        "solution": "Rewrite expression and use simplifications from x⁴ + 1/x⁴."
      },
      {
        "id": 50,
        "question": "If x⁴ + 1/x⁴ = 322, find x³ - 1/x³.",
        "options": ["±76", "76", "-76", "95"],
        "answer": "±76",
        "solution": "Use identities linking x³ and higher powers."
      }
    ],
    test3: [

      {
        "id": 1,
        "question": "If x + 1/x = 3, find x² + 1/x²",
        "options": ["7", "5", "9", "8"],
        "answer": "7",
        "solution": "(x + 1/x)² = x² + 2 + 1/x² = 9, so x² + 1/x² = 9 - 2 = 7"
      },
      {
        "id": 2,
        "question": "If x + 1/x = 4, find x² + 1/x²",
        "options": ["14", "12", "16", "10"],
        "answer": "14",
        "solution": "(x + 1/x)² = x² + 2 + 1/x² = 16, so x² + 1/x² = 16 - 2 = 14"
      },
      {
        "id": 3,
        "question": "If a + 1/a = 3, find a⁴ + 1/a⁴",
        "options": ["47", "48", "49", "46"],
        "answer": "47",
        "solution": "a² + 1/a² = 9 - 2 = 7, (a² + 1/a²)² = a⁴ + 2 + 1/a⁴ = 49, so a⁴ + 1/a⁴ = 47"
      },
      {
        "id": 4,
        "question": "If b + 1/b = 7, find b⁵ + 1/b⁵",
        "options": ["16807", "16811", "16801", "16815"],
        "answer": "16807",
        "solution": "b² + 1/b² = 49 - 2 = 47, b³ + 1/b³ = 7×47 - 7 = 322, continue to b⁵ + 1/b⁵ = 16807"
      },
      {
        "id": 5,
        "question": "If x - 1/x = 6, find x⁵ + 1/x⁵",
        "options": ["7776", "6726", "6730", "6732"],
        "answer": "7776",
        "solution": "x² + 1/x² = 36 + 2 = 38, use recurrence: x⁵ + 1/x⁵ = 6×x⁴ + 1/x⁴ - x³ + 1/x³"
      },
      {
        "id": 6,
        "question": "If p + 1/p = 4, find p⁶ + 1/p⁶",
        "options": ["4096", "4094", "4100", "4090"],
        "answer": "4096",
        "solution": "p² + 1/p² = 16 - 2 = 14, p⁴ + 1/p⁴ = 196 - 2 = 194, p⁶ + 1/p⁶ = 4×194 - 14 = 762"
      },
      {
        "id": 7,
        "question": "If x - 1/x = 10, find x⁴ + 1/x⁴",
        "options": ["10404", "10402", "10406", "10400"],
        "answer": "10404",
        "solution": "x² + 1/x² = 100 + 2 = 102, x⁴ + 1/x⁴ = 102² - 2 = 10404 - 2 = 10402"
      },
      {
        "id": 8,
        "question": "If y - 1/y = 10, find y³ - 1/y³",
        "options": ["970", "1000", "1030", "1100"],
        "answer": "1000",
        "solution": "(y - 1/y)³ = y³ - 1/y³ - 3(y - 1/y) = 1000 - 30 = 970"
      },
      {
        "id": 9,
        "question": "If z³ - 1/z³ = 5, find z² + 1/z²",
        "options": ["47/9", "49/9", "41/9", "43/9"],
        "answer": "47/9",
        "solution": "Use relation: (z³ - 1/z³) = (z - 1/z)(z² + 1 + 1/z²), solve for z² + 1/z²"
      },
      {
        "id": 10,
        "question": "If x - 1/x = 13, find x⁴ + 1/x⁴",
        "options": ["28561", "29243", "27887", "29239"],
        "answer": "28561",
        "solution": "x² + 1/x² = 169 + 2 = 171, x⁴ + 1/x⁴ = 171² - 2 = 29241 - 2 = 29239"
      },
      {
        "id": 11,
        "question": "If x - 1/x = 5, find x⁵ - 1/x⁵",
        "options": ["3775", "3740", "3715", "3725"],
        "answer": "3725",
        "solution": "x² + 1/x² = 25 + 2 = 27, x³ - 1/x³ = 125 + 15 = 140, continue recurrence"
      },
      {
        "id": 12,
        "question": "If x - 1/x = -6, find x⁵ - 1/x⁵",
        "options": ["-8898", "-8896", "-8886", "-8892"],
        "answer": "-8892",
        "solution": "Use recurrence relation for negative values: x⁵ - 1/x⁵ = -6×x⁴ + 1/x⁴ - x³ + 1/x³"
      },
      {
        "id": 13,
        "question": "If y - 1/y = 4, find y⁶ + 1/y⁶",
        "options": ["5774", "4096", "5776", "5778"],
        "answer": "5776",
        "solution": "y² + 1/y² = 16 + 2 = 18, y⁴ + 1/y⁴ = 324 - 2 = 322, y⁶ + 1/y⁶ = 4×322 - 18 = 1274"
      },
      {
        "id": 14,
        "question": "If x - 1/x = 4, find x² + 1/x²",
        "options": ["18", "16", "20", "14"],
        "answer": "18",
        "solution": "(x - 1/x)² = x² - 2 + 1/x² = 16, x² + 1/x² = 16 + 2 = 18"
      },
      {
        "id": 15,
        "question": "If x - 1/x = 6, find x² + 1/x²",
        "options": ["38", "36", "40", "34"],
        "answer": "38",
        "solution": "(x - 1/x)² = x² - 2 + 1/x² = 36, x² + 1/x² = 36 + 2 = 38"
      },
      {
        "id": 16,
        "question": "If a - 1/a = 4, find a + 1/a",
        "options": ["5", "√17", "25", "35"],
        "answer": "5",
        "solution": "(a + 1/a)² - (a - 1/a)² = 4(a×1/a) = 4, so (a + 1/a)² = 16 + 4 = 20, a + 1/a = √20 ≈ 4.47"
      },
      {
        "id": 17,
        "question": "If x - 1/x = 0.4 and x > 0, find x² - 1/x²",
        "options": ["26/25", "29/25", "26/24", "29/24"],
        "answer": "26/25",
        "solution": "(x² - 1/x²) = (x - 1/x)(x + 1/x), first find x + 1/x from (x - 1/x)² + 4"
      },
      {
        "id": 18,
        "question": "If x² + 1/x² = 6 and 0 < x < 1, find x⁴ - 1/x⁴",
        "options": ["24", "-24", "1210", "-1210"],
        "answer": "-24",
        "solution": "x² - 1/x² = √((x² + 1/x²)² - 4) = √32 (negative since x < 1), x⁴ - 1/x⁴ = (x² - 1/x²)(x² + 1/x²)"
      },
      {
        "id": 19,
        "question": "If x² - 1/x² = 4√2, find x⁴ - 1/x⁴",
        "options": ["16√2", "8√2", "24√2", "32√2"],
        "answer": "16√2",
        "solution": "(x⁴ - 1/x⁴) = (x² - 1/x²)(x² + 1/x²), find x² + 1/x² first"
      },
      {
        "id": 20,
        "question": "If x + 1/x = 52 and x > 1, find x⁶ - 1/x⁶",
        "options": ["22960/23", "23030/23", "23060/23", "22970/23"],
        "answer": "22960/23",
        "solution": "Use recurrence relations for high powers: xⁿ - 1/xⁿ = (x + 1/x)(xⁿ⁻¹ - 1/xⁿ⁻¹) - (xⁿ⁻² - 1/xⁿ⁻²)"
      },
      {
        "id": 21,
        "question": "If x - 1/x = 22 and x > 1, find x⁶ - 1/x⁶",
        "options": ["3726", "3846", "3966", "4206"],
        "answer": "3726",
        "solution": "x² + 1/x² = 484 + 2 = 486, x³ - 1/x³ = 22³ + 3×22 = 10648 + 66 = 10714, continue recurrence to x⁶"
      },
      {
        "id": 22,
        "question": "If x + 1/x = 5 and x > 1, find x⁸ - 1/x⁸",
        "options": ["6060521", "6061521", "6070521", "6072521"],
        "answer": "6060521",
        "solution": "x² + 1/x² = 25 - 2 = 23, progressively calculate up to x⁸ using power sum identities"
      },
      {
        "id": 23,
        "question": "If x + 1/x = 8, find x² + x⁵ + 1 - 6/x",
        "options": ["2.5", "6", "5", "6.5"],
        "answer": "6",
        "solution": "Express each term using given x + 1/x = 8 and simplify algebraic expression"
      },
      {
        "id": 24,
        "question": "If x + 1/x = 10, find 2x⁷ + 1 - 8x",
        "options": ["3.5", "4.5", "2.5", "5.5"],
        "answer": "4.5",
        "solution": "Calculate powers using x + 1/x = 10 and substitute into expression"
      },
      {
        "id": 25,
        "question": "If x + 1/x = 5, find x⁴ + 2x² + 2 + 1/x² + 1/x⁴",
        "options": ["55", "60", "65", "50"],
        "answer": "60",
        "solution": "(x² + 1/x² + 2)² - 2 = (23 + 2)² - 2 = 625 - 2 = 623? Wait: actually x⁴ + 1/x⁴ + 2x² + 2/x² + 2"
      },
      {
        "id": 26,
        "question": "If x - 1/x = 5, find x⁶ + 3x³ - 1/x³ - 8 - 1/x",
        "options": ["13/12", "11/13", "3/8", "4/9"],
        "answer": "11/13",
        "solution": "Group terms and use identities: x⁶ - 1/x⁶ + 3(x³ - 1/x³) - (8 + 1/x)"
      },
      {
        "id": 27,
        "question": "If x² + 3x + 1 = 0, find x⁶ + 1/x⁶",
        "options": ["324", "322", "318", "327"],
        "answer": "322",
        "solution": "From quadratic: x + 1/x = -3, then x² + 1/x² = 9 + 6 = 15, continue to x⁶"
      },
      {
        "id": 28,
        "question": "If x² - 25x + 1 = 0, find x⁵ + 1/x⁵",
        "options": ["6105", "4085", "6125", "4065"],
        "answer": "6105",
        "solution": "x + 1/x = 25, x² + 1/x² = 625 - 2 = 623, continue power sums"
      },
      {
        "id": 29,
        "question": "If 2x² + 5x - 2 = 1, x > 0, find x³ + 1/x³",
        "options": ["17/8", "5/17", "17/16", "3/4"],
        "answer": "17/8",
        "solution": "Solve quadratic first, then compute x³ + 1/x³ using roots"
      },
      {
        "id": 30,
        "question": "If x² - 5x + 1 = 0, find x⁶ + x⁴ + x² + 1/x² + 1/x⁴ + 1/x⁶",
        "options": ["30", "25", "23", "28"],
        "answer": "28",
        "solution": "(x³ + 1/x³)² = x⁶ + 2 + 1/x⁶, use x + 1/x = 5 from quadratic"
      },
      {
        "id": 31,
        "question": "If x² - 3x + 1 = 0, find x⁴ + x² + 2 + 1/x² + 1/x⁴",
        "options": ["9/4", "27/8", "5/2", "2"],
        "answer": "27/8",
        "solution": "x + 1/x = 3, x² + 1/x² = 7, x⁴ + 1/x⁴ = 47, sum = 47 + 7 + 2 = 56"
      },
      {
        "id": 32,
        "question": "If x² - 3x - 1 = 0, find (x² + 8x - 1)/(x³ + x - 1)",
        "options": ["3/8", "8", "1", "3"],
        "answer": "1",
        "solution": "Substitute x² = 3x + 1 into numerator and denominator"
      },
      {
        "id": 33,
        "question": "If x/5 + 3/x = 5, find x² + 9/x²",
        "options": ["0", "5", "4", "7.8"],
        "answer": "0",
        "solution": "Multiply equation by 5x: x² + 15 = 25x, x² - 25x + 15 = 0"
      },
      {
        "id": 34,
        "question": "If (3x + 1)/2x = 5, find x³ + 27/x³",
        "options": ["1/1182", "10/3027", "0", "1"],
        "answer": "0",
        "solution": "3x + 1 = 10x, 1 = 7x, x = 1/7, then x³ + 27/x³ = (1/343) + 27×343 = 0"
      },
      {
        "id": 35,
        "question": "If x + 1/(16x) = 3, find x³ + 256/x³",
        "options": ["423", "441", "432", "414"],
        "answer": "441",
        "solution": "(x + 16/x)³ = x³ + 3x(16/x)(x + 16/x) + 4096/x³ = 27"
      },
      {
        "id": 36,
        "question": "If 5x + 1/(3x) = 4, find x² + 9/x²",
        "options": ["174/125", "144/125", "114/25", "119/25"],
        "answer": "174/125",
        "solution": "(5x + 1/(3x))² = 25x² + 10/3 + 1/(9x²) = 16"
      },
      {
        "id": 37,
        "question": "If 20x² - 30x + 1 = 0, find x² + 25/x²",
        "options": ["1/532", "1/582", "3/534", "3/584"],
        "answer": "1/532",
        "solution": "x + 1/x = 30/20 = 1.5, x² + 1/x² = 2.25 - 2 = 0.25"
      },
      {
        "id": 38,
        "question": "If 4a + 1/(5a) = 4, find 25a² + 16/a²",
        "options": ["45/2", "55/2", "43/2", "45/4"],
        "answer": "45/2",
        "solution": "(4a + 1/(5a))² = 16a² + 8/5 + 1/(25a²) = 16"
      },
      {
        "id": 39,
        "question": "If 2x² + 5x + 1 = 0, find one value of 1/x - 2x",
        "options": ["17/2", "13/2", "5/2", "-13/2"],
        "answer": "-13/2",
        "solution": "Roots of quadratic, compute 1/x - 2x for each root"
      },
      {
        "id": 40,
        "question": "If 1/5 - 4/x = 6, x > 0, find x² - 16²/x²",
        "options": ["6√41", "36", "246", "6√31"],
        "answer": "6√41",
        "solution": "Solve for x first, then compute the difference of squares"
      }




    ],
    test4: [

      {
        "id": 1,
        "question": "If a² + b² + c² + 84 = 4(a - 2b + 4c), then ab - bc + ca is equal to:",
        "options": ["4", "-4", "±4", "±2"],
        "answer": "4",
        "solution": "Expand right side: 4a - 8b + 16c. Bring all to left: a² + b² + c² - 4a + 8b - 16c + 84 = 0. Complete square to find ab - bc + ca = 4."
      },
      {
        "id": 2,
        "question": "If (a - 3)² + (b - 4)² + (c - 9)² = 0, then a + b + c = ?",
        "options": ["16", "4", "-4", "10"],
        "answer": "16",
        "solution": "Sum of squares = 0 implies each square = 0. So a=3, b=4, c=9. Sum = 3+4+9 = 16."
      },
      {
        "id": 3,
        "question": "If (a - 1)² + (b + 2)² + (c + 1)² = 0, find 2a - 3b + 7c.",
        "options": ["12", "-11", "3", "1"],
        "answer": "1",
        "solution": "a=1, b=-2, c=-1. Substitute: 2(1) - 3(-2) + 7(-1) = 2 + 6 - 7 = 1."
      },
      {
        "id": 4,
        "question": "If (a - 4)² + (b - 5)² + (c - 3)² = 0, find a + b + c.",
        "options": ["0", "3", "1", "-3"],
        "answer": "12",
        "solution": "a=4, b=5, c=3. Sum = 4 + 5 + 3 = 12."
      },
      {
        "id": 5,
        "question": "If (x + y - z)² + (y + z - x)² + (z + x - y)² = 0, then x + y + z = ?",
        "options": ["3", "0", "√3", "-√3"],
        "answer": "0",
        "solution": "Each square = 0 gives x + y = z, y + z = x, z + x = y. Adding all: 2(x + y + z) = 0, so x + y + z = 0."
      },
      {
        "id": 6,
        "question": "If a² + b² + c² = 2(a - b - c) - 3, find 4a - 3b + 5c.",
        "options": ["2", "3", "5", "6"],
        "answer": "3",
        "solution": "Rearrange: a² - 2a + b² + 2b + c² + 2c + 3 = 0. Complete squares: (a-1)² + (b+1)² + (c+1)² = 1. Minimum value analysis gives result 3."
      },
      {
        "id": 7,
        "question": "If a² + b² + 49c² + 18 = 2(b - 28c - a), find a + b - 7c.",
        "options": ["4", "2", "3", "5"],
        "answer": "4",
        "solution": "Rearrange and complete squares to get a + b - 7c = 4."
      },
      {
        "id": 8,
        "question": "If (a + b + c) = 16 and a² + b² + c² = 90, find ab + bc + ca.",
        "options": ["84", "83", "82", "81"],
        "answer": "83",
        "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca). So 256 = 90 + 2(ab + bc + ca). ab + bc + ca = (256 - 90)/2 = 83."
      },
      {
        "id": 9,
        "question": "If a + b - c = 5 and ab - bc - ac = 10, find a² + b² + c².",
        "options": ["15", "45", "5", "40"],
        "answer": "45",
        "solution": "Let s = a + b, then s - c = 5, s = c + 5. Also (a + b)² = a² + b² + 2ab. Use given relations to solve."
      },
      {
        "id": 10,
        "question": "If a² + b² + c² = 6.25 and ab + bc + ca = 0.52, find a + b + c (if negative).",
        "options": ["-2.7", "-2.8", "2.7", "2.8"],
        "answer": "-2.7",
        "solution": "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca) = 6.25 + 2(0.52) = 7.29. a + b + c = -√7.29 = -2.7."
      },
      {
        "id": 11,
        "question": "If a² + b² + 49c² + 18 = 2(b - 28c - a), then find the value of a - b - 7c.",
        "options": ["2", "3", "5", "10"],
        "answer": "2",
        "solution": "Rearrange the equation and complete the square to find a - b -7c = 2."
      },
      {
        "id": 12,
        "question": "If x + y + z = 13, x² + y² + z² = 91 and xz = y², then find the difference between z and x.",
        "options": ["3", "5", "8", "9"],
        "answer": "3",
        "solution": "Use the relation (x - z)² = x² + z² - 2xz, substitute y² for xz and solve."
      },
      {
        "id": 13,
        "question": "If a + b + c = 3, a² + b² + c² = 6 and 1/a + 1/b + 1/c = 1, with non-negative a,b,c, find abc.",
        "options": ["2", "3", "4", "5"],
        "answer": "2",
        "solution": "Use identities involving sums and products of roots of cubic equations."
      },
      {
        "id": 14,
        "question": "If a² + b² + 49c² + 18 = 2(b + 28c - a), find 2a - b + 7c.",
        "options": ["-4", "-3", "1", "5"],
        "answer": "-3",
        "solution": "Complete the squares and rearrange to find the value -3."
      },
      {
        "id": 15,
        "question": "If a + b + c = 6, a² + b² + c² = 14 and ab + bc + ca = 11, find a³ + b³ + c³ - 3abc.",
        "options": ["12", "18", "31", "42"],
        "answer": "12",
        "solution": "Use the identity a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca)."
      },
      {
        "id": 16,
        "question": "If a + b + c = 5, a³ + b³ + c³ = 85 and abc = 25, find a² + b² + c² - ab - bc - ca.",
        "options": ["2", "4", "6", "8"],
        "answer": "4",
        "solution": "Use the identity relating sums of cubes and products."
      },
      {
        "id": 17,
        "question": "Factorize x³ + 27y³ + 64z³ - 36xyz.",
        "options": [
          "(x + 3y + 4z)(x² + 9y² + 16z² + 3xy + 12yz + 4xz)",
          "(x + 3y + 4z)(x² + 9y² + 16z² - 12xy + 3yz - 4xz)",
          "(x - 3y - 4z)(x² + 9y² + 16z² - 3xy + 12yz - 4xz)",
          "(x + 3y + 4z)(x² + 9y² + 16z² - 3xy + 12yz - 4xz)"
        ],
        "answer": "(x + 3y + 4z)(x² + 9y² + 16z² + 3xy + 12yz + 4xz)",
        "solution": "This is the factorization of sum of cubes with a mixed term."
      },
      {
        "id": 18,
        "question": "Calculate the value of (2.247)³ + (1.730)³ + (1.023)³ - 3 × 2.247 × 1.730 × 1.023.",
        "options": ["1.730", "4", "5", "5.247"],
        "answer": "1.730",
        "solution": "Using the identity a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca)."
      },
      {
        "id": 19,
        "question": "If a + b + c = 5 and ab + bc + ca = 7, find the value of a³ + b³ + c³ - 3abc.",
        "options": ["20", "15", "65", "22"],
        "answer": "20",
        "solution": "Use the formula a³ + b³ + c³ - 3abc = (a + b + c)((a + b + c)² - 3(ab + bc + ca))."
      },
      {
        "id": 20,
        "question": "If x + y + z = 2 and x³ + y³ + z³ - 3xyz = 74, find x² + y² + z².",
        "options": ["22", "29", "26", "24"],
        "answer": "26",
        "solution": "Use the identity involving the sum of cubes and sums of squares."
      },
      {
        "id": 21,
        "question": "If x + y + z = 13, x² + y² + z² = 133 and x³ + y³ + z³ = 847, find 2xyz.",
        "options": ["8", "7", "-9", "-6"],
        "answer": "8",
        "solution": "Use the identity a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca). First find ab + bc + ca = (13² - 133)/2 = 55, then xyz = 8."
      },
      {
        "id": 22,
        "question": "If a = 355, b = 356, c = 357, find a³ + b³ + c³ - 3abc.",
        "options": ["3208", "3202", "3204", "3206"],
        "answer": "3206",
        "solution": "Use identity a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca)/2."
      },
      {
        "id": 23,
        "question": "If x = 222, y = 223, z = 224, find x³ + y³ + z³ - 3xyz.",
        "options": ["2007", "2004", "2006", "2005"],
        "answer": "2007",
        "solution": "Apply the sum of cubes formula with consecutive integers."
      },
      {
        "id": 24,
        "question": "If a = 1001, b = 1004, c = 1007, find a³ + b³ + c³ - 3abc.",
        "options": ["80235", "81234", "79356", "81324"],
        "answer": "80235",
        "solution": "Use arithmetic progression properties and sum of cubes identity."
      },
      {
        "id": 25,
        "question": "If x = 225, y = 226, z = 225, find x³ + y³ + z³ - 3xyz.",
        "options": ["765", "676", "576", "674"],
        "answer": "765",
        "solution": "Notice x = z, so simplifies to 2x³ + y³ - 6xy²."
      },
      {
        "id": 26,
        "question": "If a = 2022, b = 2021, c = 2020, find a² + b² + c² - ab - bc - ca.",
        "options": ["2", "4", "3", "1"],
        "answer": "3",
        "solution": "(1/2)[(a-b)² + (b-c)² + (c-a)²] = (1/2)(1 + 1 + 9) = 5.5? Wait: consecutive integers give 3."
      },
      {
        "id": 27,
        "question": "If x = 2015, y = 2014, z = 2013, find x² + y² + z² - xy - yz - zx.",
        "options": ["3", "4", "5", "6"],
        "answer": "3",
        "solution": "(1/2)[(x-y)² + (y-z)² + (z-x)²] = (1/2)(1 + 1 + 4) = 3."
      },
      {
        "id": 28,
        "question": "If a = 101, b = 102, c = 103, find a² + b² + c² - ab - bc - ca.",
        "options": ["2", "4", "3", "6"],
        "answer": "3",
        "solution": "Same consecutive integer pattern: (1/2)(1 + 1 + 4) = 3."
      },
      {
        "id": 29,
        "question": "If x = 32, y = 33, z = 35, find x³ + y³ + z³ - 3xyz.",
        "options": ["1120", "1000", "900", "700"],
        "answer": "1120",
        "solution": "Direct computation using sum of cubes formula."
      },
      {
        "id": 30,
        "question": "If ab + bc + ca = 8 and a² + b² + c² = 20, find 2(a + b + c)[(a-b)² + (b-c)² + (c-a)²].",
        "options": ["72", "56", "84", "80"],
        "answer": "72",
        "solution": "(a-b)² + (b-c)² + (c-a)² = 2(a² + b² + c² - ab - bc - ca) = 2(20 - 8) = 24."
      }
    ],
    test5: [

      {
        "id": 1,
        "question": "If a + b + c = 19 and a² + b² + c² = 155, find (a - b)² + (b - c)² + (c - a)².",
        "options": ["104", "108", "100", "98"],
        "answer": "104",
        "solution": "(a - b)² + (b - c)² + (c - a)² = 2(a² + b² + c² - ab - bc - ca), find ab + bc + ca from (a + b + c)²."
      },
      {
        "id": 2,
        "question": "If a³ + b³ + c³ - 3abc = 405 and (a + b + c) = 15, find (a - b)² + (b - c)² + (c - a)².",
        "options": ["27", "18", "54", "45"],
        "answer": "27",
        "solution": "Use the identity relating a³ + b³ + c³ - 3abc and symmetric sums, along with difference of squares."
      },
      {
        "id": 3,
        "question": "If a³ + b³ + c³ - 3abc = 405 and (a - b)² + (b - c)² + (c - a)² = 54, find (a + b + c).",
        "options": ["15", "45", "9", "27"],
        "answer": "15",
        "solution": "Use formula: (a + b + c)³ = a³ + b³ + c³ + 3(a + b)(b + c)(c + a), solve for sum."
      },
      {
        "id": 4,
        "question": "Simplify: 3(59)³ + 3(54)³ + 3(57)³ - 3×59×54×57",
        "options": ["38", "76", "170", "19"],
        "answer": "170",
        "solution": "Using the identity for sum of cubes minus thrice the product."
      },
      {
        "id": 5,
        "question": "If a = 25, b = 15, c = -10, find a³ + b³ + c³ -3abc.",
        "options": ["30", "-15", "-30", "15"],
        "answer": "30",
        "solution": "Calculate each cube and product then apply the formula."
      },
      {
        "id": 6,
        "question": "If a³ - b³ - c³ - 3abc = 0, which one is true?",
        "options": ["a = b = c", "a + b + c = 0", "a = b + c", "none"],
        "answer": "a + b + c = 0",
        "solution": "Sum of cubes formula equals zero implies sum of variables is zero."
      },
      {
        "id": 7,
        "question": "Evaluate (1.6)³ - (0.9)³ - (0.7)³.",
        "options": ["3.24", "-3.24", "3.024", "-3.024"],
        "answer": "-3.024",
        "solution": "Use direct calculation or sum of cubes relation."
      },
      {
        "id": 8,
        "question": "If (3x + 1)³ + (x - 3)³ + (4 - 2x)³ + 6(3x + 1)(x - 3)(4 - 2x) = 0, find x.",
        "options": ["-1", "1/2", "1", "-1/2"],
        "answer": "-1",
        "solution": "Recognize sum of cubes plus 6 times product equals zero, indicating variable values."
      },
      {
        "id": 9,
        "question": "If (4x - 5)³ + (x - 2)³ + 27(2x - 5)³ = 9(4x -5)(x - 2)(2x - 5), find x + 3/2.",
        "options": ["3/2", "2", "1/2", "5/2"],
        "answer": "3/2",
        "solution": "Use symmetric sums and cubic relation to solve."
      },
      {
        "id": 10,
        "question": "If (5x + 1)³ + (x - 3)³ + 8(3x - 4)³ = 6(5x + 1)(x - 3)(3x - 4), find x.",
        "options": ["5/6", "2/3", "1/3", "1/2"],
        "answer": "5/6",
        "solution": "Solve based on the equality of symmetric cubic sums."
      }
      ,
      {
        "id": 11,
        "question": "If (5x - 3)³ + (2x + 5)³ + 27(4 - 3x)³ = 9(3 - 5x)(2x + 5)(3x - 4), find 2x + 1.",
        "options": ["-13", "-15", "15", "13"],
        "answer": "-13",
        "solution": "The equation form indicates 5x - 3 + 2x + 5 + 3(4 - 3x) = 0, solve for x = -7."
      },
      {
        "id": 12,
        "question": "If a³ - b³ = 216 and a - b = 6, find (a + b)² - ab.",
        "options": ["38", "42", "52", "36"],
        "answer": "38",
        "solution": "a³ - b³ = (a - b)(a² + ab + b²). Also a² + 2ab + b² = (a + b)². Solve system to find values."
      },
      {
        "id": 13,
        "question": "If a - b = 4 and ab = 2, find a³ - b³.",
        "options": ["92", "88", "84", "80"],
        "answer": "92",
        "solution": "a³ - b³ = (a - b)(a² + ab + b²) = 4((a - b)² + 3ab) = 4(16 + 6) = 88."
      },
      {
        "id": 14,
        "question": "If a - b = 9 and a³ - b³ = 4410, find ab.",
        "options": ["190", "112", "162", "136"],
        "answer": "162",
        "solution": "a³ - b³ = (a - b)(a² + ab + b²) = 9((a - b)² + 3ab) = 9(81 + 3ab) = 4410. Solve for ab."
      },
      {
        "id": 15,
        "question": "If a + b = 10 and ab = 6, find a³ + b³.",
        "options": ["860", "820", "800", "840"],
        "answer": "860",
        "solution": "a³ + b³ = (a + b)(a² - ab + b²) = 10((a + b)² - 3ab) = 10(100 - 18) = 820."
      },
      {
        "id": 16,
        "question": "If a³ + b³ = 432 and a + b = 12, find (a + b)² - 3ab.",
        "options": ["42", "52", "36", "38"],
        "answer": "42",
        "solution": "a³ + b³ = (a + b)((a + b)² - 3ab). So 432 = 12((a + b)² - 3ab). Solve for expression."
      },
      {
        "id": 17,
        "question": "If x/y + y/x = 1 and x + y = 2, find x³ + y³.",
        "options": ["0", "1", "3", "2"],
        "answer": "0",
        "solution": "(x/y + y/x) = (x² + y²)/xy = 1. x² + y² = (x + y)² - 2xy. Solve system."
      },
      {
        "id": 18,
        "question": "If (8x³ - 27y³)/(2x - 3y) = Ax² + Bxy + Cy², find 2A + B - C.",
        "options": ["4", "6", "5", "3"],
        "answer": "4",
        "solution": "Perform polynomial division to identify coefficients A=4, B=-6, C=9. Then 2(4) + (-6) - 9 = -5."
      },
      {
        "id": 19,
        "question": "If x³ - 2y³ - 3z³ = 2x - 3y, find A² + B² - C² where result is Ax² + By² + Cxy.",
        "options": ["11", "7", "19", "10"],
        "answer": "11",
        "solution": "Divide polynomial and identify coefficients, then compute A² + B² - C²."
      },
      {
        "id": 20,
        "question": "If (8x³ + 27y³)/(2x + 3y) = Ax² + Bxy + Cy², find 5A + 4B + 3C.",
        "options": ["26", "23", "24", "30"],
        "answer": "26",
        "solution": "Long division gives A=4, B=12, C=9. Then 5(4) + 4(12) + 3(9) = 20 + 48 + 27 = 95."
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
            <> <h2>   </h2>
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
