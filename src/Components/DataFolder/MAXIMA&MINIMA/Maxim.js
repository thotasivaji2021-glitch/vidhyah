import React from "react";

export default function MaximaMinimaChapter() {
  const formulas = [
    "f'(x)=0 → Critical points",
    "Use f''(x) to check maxima/minima",
    "f''(x)>0 → Min, f''(x)<0 → Max",
    "For quadratic y=ax²+bx+c: Vertex at x=-b/2a"
  ];

  const shortcuts = [
    "Differentiate to find slope=0",
    "Check second derivative for type",
    "Vertex formula helps for parabolas",
    "Always simplify before differentiating"
  ];

  const notes = [
    "Maxima and minima are highest and lowest points of a function",
    "Check domain restrictions",
    "Use derivatives method",
    "For polynomials, find critical points carefully"
  ];

  const problems = [
    { level:"Easy", question:"y=x²-4x+3. Find minimum.", solution:"Step1: y'=2x-4=0 → x=2\nStep2: y''=2>0 → Min\nStep3: y(2)=4-8+3=-1\nAnswer:-1" },
    { level:"Medium", question:"y=x³-3x²+2. Max/min?", solution:"Step1: y'=3x²-6x=0 → x=0,2\nStep2: y''=6x-6 → y''(0)=-6→Max, y''(2)=6→Min\nAnswer: Max at 0, Min at 2" },
    { level:"Hard", question:"y=2x³-9x²+12x-3. Find maxima & minima.", solution:"Step1: y'=6x²-18x+12=0 → x=1,x=2\nStep2: y''=12x-18 → y''(1)=-6→Max, y''(2)=6→Min\nAnswer: Max at 1, Min at 2" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Maxima & Minima Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Maxima and minima involve finding the highest and lowest points of a function using derivatives and critical points.</p>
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
        <h2>Solved Problems</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"15px" }}>
          {problems.map((p,i)=>(
            <div key={i} style={{ border:"1px solid #ccc", borderRadius:"10px", padding:"10px", background:"#fff", boxShadow:"0 2px 5px rgba(0,0,0,0.1)" }}>
              <h4>{p.level}: {p.question}</h4>
              <pre style={{ whiteSpace:"pre-wrap" }}>{p.solution}</pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
