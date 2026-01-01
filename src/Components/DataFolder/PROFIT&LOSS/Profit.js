import React from "react";

export default function ProfitAndLossChapter() {
  const formulas = [
    "Profit = SP - CP",
    "Loss = CP - SP",
    "Profit% = (Profit/CP)*100",
    "Loss% = (Loss/CP)*100",
    "SP = CP*(1 + Profit%)",
    "SP = CP*(1 - Loss%)"
  ];

  const shortcuts = [
    "Directly use SP=CP*(1±%)",
    "Check profit/loss carefully",
    "Percentage always w.r.t Cost Price"
  ];

  const notes = [
    "Problems include gain, loss, discount",
    "Always identify SP and CP",
    "Shortcut formulas speed up calculations"
  ];

  const problems = [
    { level:"Easy", question:"CP=200, SP=250. Profit?", solution:"Step1: Profit=250-200=50\nStep2: Profit%=50/200*100=25%\nAnswer:25%" },
    { level:"Medium", question:"CP=500, Loss%=10%. SP?", solution:"Step1: SP=500*(1-0.1)=450\nAnswer:450" },
    { level:"Hard", question:"CP=400, SP=500. Profit% and New SP if 20% loss?", solution:"Step1: Profit=100, Profit%=25%\nStep2: SP with 20% loss=400*(1-0.2)=320\nAnswer:25%, 320" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Profit & Loss Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Profit and Loss problems involve calculating gain or loss based on cost price and selling price.</p>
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
