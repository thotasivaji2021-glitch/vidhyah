import React from "react";

export default function MixtureChapter() {
  const formulas = [
    "C1V1 + C2V2 = C3V3 (Concentration mix)",
    "Profit/Loss % = ((Selling Price - Cost Price)/CP)*100",
    "Alligation method for two or more mixtures"
  ];

  const shortcuts = [
    "Alligation shortcut formula for mixing two quantities",
    "For multiple ingredients, apply ratio method",
    "Check units consistency"
  ];

  const notes = [
    "Mixture problems involve ratio, percentage, concentration",
    "Always identify what is being asked",
    "Alligation method is key shortcut"
  ];

  const problems = [
    { level:"Easy", question:"Mix 10L of 20% solution with 10L of 40%. Find resultant %.", solution:"Step1: (10*20+10*40)/(10+10)=30%\nAnswer:30%" },
    { level:"Medium", question:"Mix 3 solutions 10%,20%,30% with equal volume. Resultant %?", solution:"Step1: Avg=(10+20+30)/3=20%\nAnswer:20%" },
    { level:"Hard", question:"Mix 5L 30%, 7L 50% solution. Resultant %?", solution:"Step1: (5*30+7*50)/(5+7)=40.83%\nAnswer:40.83%" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Mixture Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Mixture problems involve combining two or more quantities to get a new concentration or ratio.</p>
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
