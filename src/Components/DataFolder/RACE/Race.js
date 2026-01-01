import React from "react";

export default function RaceChapter() {
  const formulas = [
    "Speed = Distance / Time",
    "Time = Distance / Speed",
    "Distance = Speed × Time",
    "Relative speed (same direction) = |V1 - V2|",
    "Relative speed (opposite direction) = V1 + V2",
    "Time to meet = Distance / Relative Speed",
    "Time to overtake = Length of faster object / Relative Speed",
    "Conversion: 1 km/hr = 5/18 m/s, 1 m/s = 18/5 km/hr"
  ];

  const shortcuts = [
    "Always convert units before calculation (km/hr ↔ m/s)",
    "Relative speed trick: if same direction → subtract, opposite → add",
    "For circular tracks → distance = track length × number of laps",
    "Overtaking time = distance between objects / relative speed",
    "Practice using small numbers for quick verification"
  ];

  const notes = [
    "Race problems often involve two or more runners/vehicles",
    "Use relative speed for overtaking and meeting problems",
    "Time-speed-distance formulas are essential shortcuts",
    "For average speed over multiple segments, use total distance/total time",
    "Careful with units (m/s vs km/hr) and fractional speeds"
  ];

  const problems = [
    { level:"Easy", question:"A runs 100m in 10s. Find speed.", solution:"Step1: Speed = Distance/Time = 100/10 = 10 m/s\nAnswer:10 m/s" },
    { level:"Easy", question:"Train 120 km in 2 hrs. Find speed.", solution:"Step1: Speed = 120/2 = 60 km/hr\nAnswer:60 km/hr" },
    { level:"Easy", question:"Car covers 90 km in 1.5 hr. Find speed.", solution:"Step1: Speed = 90/1.5 = 60 km/hr\nAnswer:60 km/hr" },
    { level:"Easy", question:"A and B run 100m in 12s & 15s respectively. Who is faster?", solution:"Step1: Speed A=100/12≈8.33 m/s, B=100/15≈6.67 m/s\nAnswer:A faster" },
    { level:"Easy", question:"Train 200m in 20s. Speed?", solution:"Step1: 200/20=10 m/s\nAnswer:10 m/s" },
    { level:"Medium", question:"A runs 100m in 10s, B in 12s. Start together. Who wins?", solution:"Step1: Speed A=10 m/s, B≈8.33 m/s\nStep2: A reaches first\nAnswer:A wins" },
    { level:"Medium", question:"Two cars opposite directions 120 km apart, speeds 50 & 70 km/hr. Meet in?", solution:"Step1: Relative speed=50+70=120 km/hr\nStep2: Time=120/120=1 hr\nAnswer:1 hr" },
    { level:"Medium", question:"Two trains same direction 200m & 150m, speeds 60 & 40 km/hr. Time to overtake?", solution:"Step1: Convert km/hr→m/s: 60*5/18=16.67,40*5/18=11.11\nStep2: Relative speed=16.67-11.11=5.56 m/s\nStep3: Distance=150+200=350m → Time=350/5.56≈63 s\nAnswer:63 s" },
    { level:"Medium", question:"A & B on circular track, lap=400m, A=5 m/s, B=4 m/s. Time for A to meet B?", solution:"Step1: Relative speed=1 m/s\nStep2: Distance=400 m\nStep3: Time=400/1=400 s\nAnswer:400 s" },
    { level:"Medium", question:"Two runners 100m apart, opposite direction 5 & 7 m/s. Meet in?", solution:"Step1: Relative speed=5+7=12 m/s\nStep2: Time=100/12≈8.33 s\nAnswer:8.33 s" },
    { level:"Medium", question:"Train 1 km long, speed 36 km/hr. Time to pass pole?", solution:"Step1: Convert speed:36*1000/3600=10 m/s\nStep2: Time=1000/10=100 s\nAnswer:100 s" },
    { level:"Medium", question:"Two persons 120 km apart, towards each other 50 & 70 km/hr. Meet in?", solution:"Step1: Relative speed=120 km/hr\nStep2: Time=120/120=1 hr\nAnswer:1 hr" },
    { level:"Medium", question:"Runner A 100 m in 10s, B in 12s. Lead 20m. Who wins?", solution:"Step1: Speed A=10 m/s, B≈8.33 m/s\nStep2: B runs 100m →12 s, A runs 120m →12 s\nAnswer: Tie" },
    { level:"Hard", question:"Two trains 1 km & 800 m, speeds 72 & 36 km/hr, opposite direction. Time to cross each other?", solution:"Step1: Convert: 72*5/18=20,36*5/18=10 m/s\nStep2: Distance=1000+800=1800m\nStep3: Time=1800/(20+10)=60 s\nAnswer:60 s" },
    { level:"Hard", question:"A runs 400 m in 50s, B 500 m in 60s. Who is faster?", solution:"Step1: Speed A=400/50=8 m/s, B=500/60≈8.33 m/s\nAnswer:B faster" },
    { level:"Hard", question:"Train 120 m long, 60 km/hr, passes a platform 80 m. Time?", solution:"Step1: Speed=60*5/18=16.67 m/s\nStep2: Distance=120+80=200m → Time=200/16.67≈12 s\nAnswer:12 s" },
    { level:"Hard", question:"Two runners same direction, 100 m apart, speeds 10 & 12 m/s. Time for faster to catch?", solution:"Step1: Relative speed=12-10=2 m/s\nStep2: Distance=100 m → Time=100/2=50 s\nAnswer:50 s" },
    { level:"Hard", question:"Runner A 100 m in 12s, B 80 m in 10s. Who faster?", solution:"Step1: A=100/12≈8.33 m/s, B=80/10=8 m/s\nAnswer:A faster" },
    { level:"Hard", question:"Train 200 m, 72 km/hr. Pass man running 6 km/hr same direction. Time?", solution:"Step1: Train speed=72*1000/3600=20 m/s, man=6*1000/3600=1.67 m/s\nStep2: Relative speed=20-1.67≈18.33 m/s\nStep3: Time=200/18.33≈10.91 s\nAnswer:≈10.91 s" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Race & Time-Speed-Distance Chapter</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Race problems involve two or more runners or vehicles. Use speed, distance, time formulas and relative speed to solve meeting, overtaking, and circular track problems.</p>
      </section><br/>

      <h2>📌 Formulas</h2>
      <ul>{formulas.map((f,i)=><li key={i}>{f}</li>)}</ul><br/>

      <h2>⚡ Shortcuts</h2>
      <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul><br/>

      <h2>🔎 Important Notes</h2>
      <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul><br/>

      <h2>📝 20 Solved Problems</h2>
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(300px,1fr))",
        gap:"18px",
        marginTop:"15px"
      }}>
        {problems.map((p,i)=>(
          <div key={i} style={{
            border:"1px solid #ddd",
            padding:"12px",
            borderRadius:"12px",
            background:"#fff",
            boxShadow:"0 3px 6px rgba(0,0,0,0.1)",
            transition:"transform .3s"
          }}
          onMouseEnter={(e)=>e.currentTarget.style.transform="scale(1.02)"}
          onMouseLeave={(e)=>e.currentTarget.style.transform="scale(1)"}>
            <h4 style={{marginBottom:"8px"}}><b>{p.level}:</b> {p.question}</h4>
            <pre style={{ whiteSpace:"pre-wrap", fontSize:"14px" }}>{p.solution}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
