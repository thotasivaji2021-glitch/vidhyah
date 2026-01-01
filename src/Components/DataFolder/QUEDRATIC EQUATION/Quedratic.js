import React from "react";

export default function QuadraticChapter() {
  const formulas = [
    "Standard form: ax² + bx + c = 0",
    "Roots of ax²+bx+c=0 → x = [-b ± √(b²-4ac)]/(2a)",
    "Sum of roots α+β = -b/a",
    "Product of roots αβ = c/a",
    "Discriminant Δ = b²-4ac → Determines nature of roots",
    "If Δ>0 → two distinct real roots, Δ=0 → equal roots, Δ<0 → complex roots",
    "Factorization: ax²+bx+c = a(x-α)(x-β)"
  ];

  const shortcuts = [
    "Check for factorable quadratics first before using formula",
    "Use sum/product of roots for shortcut problems",
    "For perfect square trinomials, apply (x+p)² formula",
    "For complex roots, real part = -b/2a, imaginary = √|Δ|/2a",
    "Shortcut for b²-4ac=0 → repeated roots α=β"
  ];

  const notes = [
    "Quadratic equations often appear in age, motion, and geometry problems",
    "Always simplify coefficients before applying formula",
    "Check discriminant before solving for roots",
    "Practice factoring to solve quickly",
    "Sum/product of roots helps in forming equations without solving for roots"
  ];

  const problems = [
    { level:"Easy", question:"x² - 5x + 6 = 0. Find roots.", solution:"Step1: Factorize → x²-5x+6=(x-2)(x-3)\nStep2: x=2,3\nAnswer: x=2,3" },
    { level:"Easy", question:"x² + 7x + 10 = 0. Solve.", solution:"Step1: Factor → (x+5)(x+2)=0\nStep2: x=-5,-2\nAnswer: x=-5,-2" },
    { level:"Easy", question:"x² - 9 = 0. Solve.", solution:"Step1: x²-9=0 → x²=9\nStep2: x=±3\nAnswer: x=3,-3" },
    { level:"Easy", question:"2x² - 8x = 0. Solve.", solution:"Step1: 2x(x-4)=0\nStep2: x=0,4\nAnswer: x=0,4" },
    { level:"Easy", question:"x² + 6x + 9 = 0. Solve.", solution:"Step1: (x+3)²=0\nStep2: x=-3\nAnswer: x=-3" },
    { level:"Medium", question:"x² - 4x - 5 = 0. Find roots.", solution:"Step1: Factor → (x-5)(x+1)=0\nStep2: x=5,-1\nAnswer: 5,-1" },
    { level:"Medium", question:"3x² - 2x - 1 = 0. Solve.", solution:"Step1: x=[2±√(4+12)]/6=[2±4]/6\nStep2: x=1, -1/3\nAnswer:1,-1/3" },
    { level:"Medium", question:"2x² + 5x + 2 = 0. Solve.", solution:"Step1: Factor → (2x+1)(x+2)=0\nStep2: x=-1/2,-2\nAnswer:-1/2,-2" },
    { level:"Medium", question:"x² - x - 12 = 0. Solve.", solution:"Step1: Factor → (x-4)(x+3)=0\nStep2: x=4,-3\nAnswer:4,-3" },
    { level:"Medium", question:"x² + x - 6 = 0. Solve.", solution:"Step1: Factor → (x+3)(x-2)=0\nStep2: x=-3,2\nAnswer:-3,2" },
    { level:"Medium", question:"5x² + 11x + 2 = 0. Solve.", solution:"Step1: Factor → (5x+1)(x+2)=0\nStep2: x=-1/5,-2\nAnswer:-1/5,-2" },
    { level:"Medium", question:"x² - 6x + 8 = 0. Solve.", solution:"Step1: Factor → (x-2)(x-4)=0\nStep2: x=2,4\nAnswer:2,4" },
    { level:"Medium", question:"2x² - 7x + 3 = 0. Solve.", solution:"Step1: x=[7±√(49-24)]/4=[7±5]/4\nStep2: x=3,1/2\nAnswer:3,1/2" },
    { level:"Hard", question:"x² + x + 1 = 0. Find roots.", solution:"Step1: Δ=b²-4ac=1-4=-3\nStep2: x=(-1±i√3)/2\nAnswer: (-1+i√3)/2, (-1-i√3)/2" },
    { level:"Hard", question:"3x² - 2x + 1 = 0. Solve.", solution:"Step1: Δ=4-12=-8\nStep2: x=(2±2i√2)/6=x=(1±i√2)/3\nAnswer:(1+i√2)/3,(1-i√2)/3" },
    { level:"Hard", question:"2x² + 3x + 7 = 0. Solve.", solution:"Step1: Δ=9-56=-47\nStep2: x=(-3±i√47)/4\nAnswer:(-3+i√47)/4,(-3-i√47)/4" },
    { level:"Hard", question:"x² - x + 1 = 0. Solve.", solution:"Step1: Δ=1-4=-3\nStep2: x=(1±i√3)/2\nAnswer:(1+i√3)/2,(1-i√3)/2" },
    { level:"Hard", question:"x² + 2x + 5 = 0. Solve.", solution:"Step1: Δ=4-20=-16\nStep2: x=(-2±4i)/2=-1±2i\nAnswer:-1+2i,-1-2i" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Quadratic Equations – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Quadratic equations are of form ax²+bx+c=0. They appear in algebra, motion, and age problems. Solve using factorization, formula, or sum/product of roots.</p>
      </section><br/>

      <h2>📌 Formulas (JSON Style)</h2>
      <ul>{formulas.map((f,i)=><li key={i}>{f}</li>)}</ul><br/>

      <h2>⚡ Shortcuts</h2>
      <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul><br/>

      <h2>🔎 Important Notes</h2>
      <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul><br/>

      <h2>📝 20 Solved Problems</h2>
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(300px,1fr))",
        gap:"18px",
        marginTop:"15px"
      }}>
        {problems.map((p,i)=>(
          <div key={i} style={{
            border:"1px solid #ddd",
            padding:"12px",
            borderRadius:"12px",
            background:"#fff",
            boxShadow:"0 3px 6px rgba(0,0,0,0.1)",
            transition:"transform .3s"
          }}
          onMouseEnter={(e)=>e.currentTarget.style.transform="scale(1.02)"}
          onMouseLeave={(e)=>e.currentTarget.style.transform="scale(1)"}>
            <h4 style={{marginBottom:"8px"}}><b>{p.level}:</b> {p.question}</h4>
            <pre style={{ whiteSpace:"pre-wrap", fontSize:"14px" }}>{p.solution}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
