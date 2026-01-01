import React from "react";

export default function PartnershipChapter() {
  const formulas = [
    "Profit Sharing = (Investment × Time) / Total Investment*Time",
    "If two partners invest different amounts, share = Investment1/Investment2",
    "Capital ratio determines profit ratio if time same"
  ];

  const shortcuts = [
    "Profit ratio = (Capital × Time) of partners",
    "Adjust ratio if duration different",
    "Check total profit division"
  ];

  const notes = [
    "Partnership problems divide profit/loss based on investment and time",
    "Always calculate capital×time product",
    "Check for fractional shares"
  ];

  const problems = [
    { level:"Easy", question:"A invests 1000, B 2000. Profit 300. Share?", solution:"Step1: Ratio=1000:2000=1:2\nStep2: A=100, B=200\nAnswer:A=100,B=200" },
    { level:"Medium", question:"A 1000 6m, B 2000 12m. Profit=360. Share?", solution:"Step1: A=1000*6=6000,B=2000*12=24000\nStep2: Ratio=1:4 → 360/5=72\nA=72, B=288\nAnswer:A=72,B=288" },
    { level:"Hard", question:"3 partners invest 500,1000,1500. Profit=600. Share?", solution:"Step1: Ratio=1:2:3 → Sum=6\nStep2: Each share=100,200,300\nAnswer:A=100,B=200,C=300" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Partnership Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Partnership problems involve dividing profit or loss based on investments and time period.</p>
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
