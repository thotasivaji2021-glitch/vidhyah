import React from "react";

export default function PercentageChapter() {
  const formulas = [
    "Percentage = (Part/Whole)*100",
    "Part = (Percentage*Whole)/100",
    "Whole = (Part*100)/Percentage",
    "Increase% = ((New-Old)/Old)*100",
    "Decrease% = ((Old-New)/Old)*100"
  ];

  const shortcuts = [
    "For successive percentages, use multiplication method",
    "Use shortcut: x% of y = (x*y)/100",
    "Check increase/decrease carefully",
    "Convert fractions to percentages quickly"
  ];

  const notes = [
    "Percentage problems are widely used in profit/loss, discount, interest",
    "Always identify total and part",
    "Pay attention to successive changes"
  ];

  const problems = [
    { level:"Easy", question:"20% of 200?", solution:"Step1: (20*200)/100=40\nAnswer:40" },
    { level:"Medium", question:"A salary 5000 increased by 10%. New salary?", solution:"Step1: 5000*110/100=5500\nAnswer:5500" },
    { level:"Hard", question:"Price 1000 decreased 20% then increased 10%. Final?", solution:"Step1: 1000*0.8=800\nStep2: 800*1.1=880\nAnswer:880" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Percentage Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Percentage deals with ratio out of 100, commonly used in profit/loss, discounts, and interest problems.</p>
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
