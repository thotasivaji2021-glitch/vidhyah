import React from "react";

export default function AverageChapter() {
  const formulas = [
    "Average = Sum of values ÷ Number of values",
    "Sum = Average × Number of values",
    "New Average = (Old Sum + New Values Sum) ÷ (Old Count + New Count)",
    "If n values with average A, sum = n*A"
  ];

  const shortcuts = [
    "Use sum = average × count to avoid adding numbers",
    "Incremental average: adjust sum first, then divide",
    "For group problems, calculate sum for each and combine",
    "Use simple ratios for missing values"
  ];

  const notes = [
    "Average is mean of a set of numbers",
    "Always calculate sum first for speed",
    "Check total number of values for correctness",
    "Use quick subtraction for removed values"
  ];

  const problems = [
    { level:"Easy", question:"Average of 5,10,15,20,25?", solution:"Step1: Sum=5+10+15+20+25=75\nStep2: Average=75/5=15\nAnswer:15" },
    { level:"Easy", question:"Average of 8,12,16?", solution:"Step1: Sum=36\nStep2: Average=36/3=12\nAnswer:12" },
    { level:"Medium", question:"Average of 10,20,30,40,50?", solution:"Step1: Sum=150\nStep2: Average=150/5=30\nAnswer:30" },
    { level:"Medium", question:"Average of 6,9,12,15?", solution:"Step1: Sum=42\nStep2: Average=42/4=10.5\nAnswer:10.5" },
    { level:"Hard", question:"Average of 4,8,12,16,20,24?", solution:"Step1: Sum=84\nStep2: Average=84/6=14\nAnswer:14" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Average Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Average is the central value of a set of numbers. Quick sum and division gives fast results.</p>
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
