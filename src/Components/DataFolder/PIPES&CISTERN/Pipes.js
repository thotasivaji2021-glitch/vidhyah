import React from "react";

export default function PipesAndCisternChapter() {
  const formulas = [
    "Work done = Rate × Time",
    "Time = Capacity / Net Rate",
    "Net Rate = Sum of rates (if same direction) or difference (if opposite)"
  ];

  const shortcuts = [
    "If two pipes fill together: add their rates",
    "If one pipe fills and one empties: subtract rates",
    "Always convert hours to minutes if necessary"
  ];

  const notes = [
    "Problems usually involve filling or emptying tanks",
    "Net rate is key",
    "Convert units carefully (litres, hours, etc.)"
  ];

  const problems = [
    { level:"Easy", question:"Pipe A fills 10L/h, B 20L/h. Both together 2h?", solution:"Step1: Rate sum=30L/h\nStep2: Work=30*2=60L\nAnswer:60L" },
    { level:"Medium", question:"Pipe A 10h, B 15h to fill tank. Both open. Time?", solution:"Step1: RateA=1/10, RateB=1/15 → Sum=1/6\nStep2: Time=6h\nAnswer:6h" },
    { level:"Hard", question:"Pipe A fills 12h, B empties 16h. Tank full in 48h. Find part filled by A?", solution:"Step1: RateA=1/12, RateB=1/16, Net=1/12-1/16=1/48\nStep2: In 48h, full=48*(1/48)=1\nAnswer:1 tank" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Pipes & Cistern Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Pipes and Cistern problems involve filling or emptying tanks with given rates of pipes.</p>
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
