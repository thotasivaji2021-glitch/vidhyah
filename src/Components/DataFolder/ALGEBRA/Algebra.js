import React from "react";

export default function AlgebraChapter() {
  const formulas = [
    "a + b = Sum of two numbers",
    "a - b = Difference of two numbers",
    "ax + b = 0 → Linear equation",
    "(x + a)(x + b) = x² + (a+b)x + ab → Quadratic expansion",
    "a² - b² = (a-b)(a+b) → Difference of squares",
    "a³ + b³ = (a+b)(a²-ab+b²) → Sum of cubes",
    "a³ - b³ = (a-b)(a²+ab+b²) → Difference of cubes",
    "Average = Sum of terms ÷ Number of terms"
  ];

  const shortcuts = [
    "Combine like terms first for simplicity",
    "Use factorization for quadratic equations",
    "Check simple substitutions for small integer solutions",
    "Use ratios and sums for word problems",
    "Solve linear equations step by step"
  ];

  const notes = [
    "Algebra is the backbone for most quantitative problems",
    "Always simplify expressions before solving",
    "Keep equations balanced while adding/subtracting terms",
    "Practice factorization and substitution methods"
  ];

  const problems = [
    { level: "Easy", question: "Solve: x + 5 = 12", solution: "Step 1: Subtract 5 from both sides\nStep 2: x = 12 - 5\nAnswer: x = 7" },
    { level: "Easy", question: "Solve: 2x = 10", solution: "Step 1: Divide both sides by 2\nStep 2: x = 10 / 2\nAnswer: x = 5" },
    { level: "Easy", question: "Solve: 3x - 7 = 8", solution: "Step 1: Add 7 → 3x = 15\nStep 2: x = 15 / 3\nAnswer: x = 5" },
    { level: "Easy", question: "Solve: 5x + 2 = 12", solution: "Step 1: Subtract 2 → 5x = 10\nStep 2: x = 10 / 5\nAnswer: x = 2" },
    { level: "Easy", question: "Solve: x - 7 = 0", solution: "Step 1: Add 7 → x = 7\nAnswer: x = 7" },
    { level: "Medium", question: "Solve: 2x + 3 = 7", solution: "Step 1: Subtract 3 → 2x = 4\nStep 2: Divide 2 → x = 2\nAnswer: x = 2" },
    { level: "Medium", question: "Solve: 3x - 4 = 5", solution: "Step 1: Add 4 → 3x = 9\nStep 2: Divide 3 → x = 3\nAnswer: x = 3" },
    { level: "Medium", question: "Solve: x² - 9 = 0", solution: "Step 1: Factor → (x-3)(x+3)=0\nStep 2: x=3 or x=-3\nAnswer: x=3, -3" },
    { level: "Medium", question: "Factor: x² + 5x + 6", solution: "Step 1: Find factors of 6 that sum 5 → 2,3\nStep 2: x²+2x+3x+6 → (x+2)(x+3)\nAnswer: (x+2)(x+3)" },
    { level: "Medium", question: "Solve: x² - x - 6 = 0", solution: "Step 1: Factor → (x-3)(x+2)=0\nStep 2: x=3 or x=-2\nAnswer: x=3,-2" },
    { level: "Medium", question: "Solve: 2x² - 8 = 0", solution: "Step1: Divide 2 → x²-4=0\nStep2: Factor → (x-2)(x+2)=0\nAnswer: x=2,-2" },
    { level: "Medium", question: "Solve: 4x² + 12x + 9 = 0", solution: "Step1: Factor → (2x+3)²=0\nStep2: x=-3/2\nAnswer: x=-3/2" },
    { level: "Hard", question: "Solve: x² + 7x + 12 = 0", solution: "Step1: Factor → (x+3)(x+4)=0\nStep2: x=-3 or x=-4\nAnswer: x=-3,-4" },
    { level: "Hard", question: "Solve: 3x² - 2x - 8 = 0", solution: "Step1: Factor → (3x+4)(x-2)=0\nStep2: x=-4/3 or x=2\nAnswer: x=-4/3,2" },
    { level: "Hard", question: "Solve: x² - 5x + 6 = 0", solution: "Step1: Factor → (x-2)(x-3)=0\nStep2: x=2,3\nAnswer: x=2,3" },
    { level: "Hard", question: "Factor: x³ - 8", solution: "Step1: x³-2³=(x-2)(x²+2x+4)\nAnswer: (x-2)(x²+2x+4)" },
    { level: "Hard", question: "Factor: x³ + 27", solution: "Step1: x³+3³=(x+3)(x²-3x+9)\nAnswer: (x+3)(x²-3x+9)" },
    { level: "Hard", question: "Solve: 2x² + 5x - 3 = 0", solution: "Step1: Factor → (2x-1)(x+3)=0\nStep2: x=1/2, -3\nAnswer: x=1/2,-3" },
    { level: "Hard", question: "Solve: x² - 4x - 5 = 0", solution: "Step1: Factor → (x-5)(x+1)=0\nStep2: x=5,-1\nAnswer: x=5,-1" }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Algebra Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Algebra deals with variables, equations, factorization, and solving problems systematically using formulas and logic.</p>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Formulas</h2>
        <ul>{formulas.map((f,i)=><li key={i}>{f}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Shortcuts</h2>
        <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>Important Notes</h2>
        <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul>
      </section>

      <section style={{ margin:"20px 0" }}>
        <h2>20 Solved Problems</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"15px" }}>
          {problems.map((p,i)=>(
            <div key={i} style={{ border:"1px solid #ccc", borderRadius:"10px", padding:"10px", background:"#fff", transition:"0.3s", cursor:"pointer", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" }}>
              <h4>{p.level}: {p.question}</h4>
              <pre style={{ whiteSpace:"pre-wrap" }}>{p.solution}</pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
