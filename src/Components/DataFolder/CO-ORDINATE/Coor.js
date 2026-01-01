import React from "react";

export default function CoOrdinateChapter() {
  const formulas = [
    "Distance between points (x1,y1) & (x2,y2) = √[(x2-x1)² + (y2-y1)²]",
    "Midpoint = ((x1+x2)/2 , (y1+y2)/2)",
    "Slope m = (y2-y1)/(x2-x1)",
    "Equation of line: y-y1 = m(x-x1)"
  ];

  const shortcuts = [
    "Use distance formula for coordinates quickly",
    "Midpoint formula is average of x and y",
    "Slope positive → line rising, negative → falling",
    "Substitute points carefully to avoid errors"
  ];

  const notes = [
    "Co-ordinate geometry deals with points, lines, and distances on xy-plane",
    "Always label axes for clarity",
    "Slope and distance are fundamental",
    "Check sign of coordinates"
  ];

  const problems = [
    { level:"Easy", question:"Distance between (0,0) & (3,4)?", solution:"Step1: √[(3-0)²+(4-0)²]=√(9+16)=√25=5\nAnswer:5" },
    { level:"Easy", question:"Midpoint of (2,3) & (4,5)?", solution:"Step1: ((2+4)/2,(3+5)/2)=(3,4)\nAnswer:(3,4)" },
    { level:"Medium", question:"Slope of line (1,2)&(3,6)?", solution:"Step1: m=(6-2)/(3-1)=4/2=2\nAnswer:2" },
    { level:"Medium", question:"Equation of line through (1,2) slope=3?", solution:"Step1: y-2=3(x-1) → y=3x-1\nAnswer:y=3x-1" },
    { level:"Hard", question:"Distance between (-2,-3) & (4,5)?", solution:"Step1: √[(4+2)²+(5+3)²]=√(36+64)=√100=10\nAnswer:10" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Co-ordinate Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Co-ordinate geometry focuses on points, lines, distances, and slopes in the xy-plane. Formulas make solving problems faster.</p>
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
