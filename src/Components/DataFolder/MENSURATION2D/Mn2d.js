import React from "react";

export default function Mensuration2DChapter() {
  const formulas = [
    "Rectangle: Area = l*b, Perimeter = 2(l+b)",
    "Square: Area = a², Perimeter = 4a",
    "Triangle: Area = 1/2*b*h, Perimeter = sum of sides",
    "Circle: Area = πr², Circumference = 2πr",
    "Trapezium: Area = 1/2*(a+b)*h"
  ];

  const shortcuts = [
    "Convert all units before calculation",
    "Use formulas directly for quick answers",
    "Check if height/perpendicular is given for triangles",
    "Break complex shapes into simple ones"
  ];

  const notes = [
    "2D mensuration deals with plane figures and their areas/perimeters",
    "Always check given dimensions carefully",
    "Use π ≈ 3.14 if not specified",
    "Diagrams help visualize complex shapes"
  ];

  const problems = [
    { level:"Easy", question:"Rectangle l=10, b=5. Area?", solution:"Step1: Area = 10*5=50\nAnswer:50" },
    { level:"Medium", question:"Circle r=7. Area?", solution:"Step1: Area = π*7² ≈ 153.86\nAnswer:153.86" },
    { level:"Hard", question:"Triangle base=6, height=4, other sides 5,5. Perimeter?", solution:"Step1: Perimeter=6+5+5=16\nAnswer:16" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Mensuration 2D Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Mensuration 2D deals with calculating area and perimeter of plane figures like rectangles, squares, triangles, circles, etc.</p>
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
