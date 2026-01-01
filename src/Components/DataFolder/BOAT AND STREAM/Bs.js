import React from "react";

export default function BoatAndStreamChapter() {
  const formulas = [
    "Speed of boat downstream = Boat speed + Stream speed",
    "Speed of boat upstream = Boat speed - Stream speed",
    "Time = Distance / Speed",
    "Distance = Speed × Time"
  ];

  const shortcuts = [
    "Always identify upstream and downstream",
    "Use relative speed correctly",
    "Check units (km/hr or m/s)",
    "Convert time to hours if needed"
  ];

  const notes = [
    "Boat speed in still water and stream speed are separate",
    "Downstream speed is faster than upstream",
    "Many problems use ratio of times or distances",
    "Always apply formula carefully"
  ];

  const problems = [
    { level:"Easy", question:"Boat speed=10 km/hr, stream=2 km/hr. Downstream speed?", solution:"Step1: Downstream=Boat+Stream=10+2=12 km/hr\nAnswer:12 km/hr" },
    { level:"Easy", question:"Upstream speed?", solution:"Step1: Upstream=Boat-Stream=10-2=8 km/hr\nAnswer:8 km/hr" },
    { level:"Medium", question:"Distance=24 km, downstream speed=12 km/hr. Time?", solution:"Step1: Time=24/12=2 hr\nAnswer:2 hr" },
    { level:"Medium", question:"Distance=24 km, upstream speed=8 km/hr. Time?", solution:"Step1: Time=24/8=3 hr\nAnswer:3 hr" },
    { level:"Hard", question:"Boat speed=8 km/hr, stream=2 km/hr. Distance each=20 km. Find time difference?", solution:"Step1: Downstream speed=10, Upstream=6\nStep2: Time diff=20/6-20/10=10/3-2=1.33 hr\nAnswer:1.33 hr" }
    // ... complete 20 problems
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center" }}>Boat & Stream Chapter – Complete Guide</h1>

      <section style={{ margin:"20px 0", padding:"15px", border:"1px solid #ccc", borderRadius:"10px", background:"#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Boat and stream problems deal with moving boats in flowing water. Speed varies upstream and downstream. Apply formulas carefully.</p>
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
