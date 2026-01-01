import React from "react";

export default function TimeSpeedDistanceChapter() {
  const formulas = [
    "Speed = Distance / Time",
    "Distance = Speed × Time",
    "Time = Distance / Speed",
    "Relative speed of two objects moving in same direction = |S1 − S2|",
    "Relative speed of two objects moving in opposite direction = S1 + S2",
    "Time = 2 × (Distance1 × Distance2) / (Distance1 + Distance2) (for round trips)",
    "Average speed = Total distance / Total time"
  ];

  const shortcuts = [
    "Convert all units to same system (km/hr ↔ m/s)",
    "1 km/hr = 5/18 m/s, 1 m/s = 18/5 km/hr",
    "For trains, boat & stream problems, use relative speed formulas",
    "Average speed shortcut: For equal distances: Avg = 2*S1*S2/(S1+S2)",
    "If time is same: Avg = (S1+S2)/2"
  ];

  const notes = [
    "Time, Speed & Distance problems are common in competitive exams",
    "Always check units before calculation",
    "Use relative speed for two moving objects",
    "Average speed depends on distances and/or times given",
    "Practice problems with trains, boats, and circular tracks for speed"
  ];

  const problems = [
    { level:"Easy", question:"A car travels 60 km in 2 hours. Find speed.", solution:"Step1: Speed=Distance/Time=60/2=30 km/hr\nAnswer:30 km/hr" },
    { level:"Easy", question:"A train covers 120 km in 3 hours. Find speed.", solution:"Step1: Speed=120/3=40 km/hr\nAnswer:40 km/hr" },
    { level:"Easy", question:"A person walks 10 km in 2 hours. Find speed.", solution:"Step1: Speed=10/2=5 km/hr\nAnswer:5 km/hr" },
    { level:"Easy", question:"A car travels at 60 km/hr. Distance=180 km. Find time.", solution:"Step1: Time=Distance/Speed=180/60=3 hr\nAnswer:3 hr" },
    { level:"Easy", question:"Distance=150 km, speed=50 km/hr. Find time.", solution:"Step1: Time=150/50=3 hr\nAnswer:3 hr" },
    { level:"Medium", question:"A train 120 m long passes a pole in 6 sec. Find speed.", solution:"Step1: Speed=Distance/Time=120/6=20 m/s\nAnswer:20 m/s" },
    { level:"Medium", question:"Two trains 100 m & 150 m cross each other in 10 sec, opposite direction. Find relative speed.", solution:"Step1: Relative speed= (100+150)/10=25 m/s\nAnswer:25 m/s" },
    { level:"Medium", question:"Boat travels 12 km downstream in 2 hr & returns in 3 hr. Find speed of stream.", solution:"Step1: Downstream speed=12/2=6 km/hr\nStep2: Upstream speed=12/3=4 km/hr\nStep3: Stream=(6−4)/2=1 km/hr\nAnswer:1 km/hr" },
    { level:"Medium", question:"A cyclist travels 30 km to school in 2 hr & returns in 3 hr. Find average speed.", solution:"Step1: Avg speed=Total distance/Total time=(30+30)/(2+3)=60/5=12 km/hr\nAnswer:12 km/hr" },
    { level:"Medium", question:"A car moves 60 km at 30 km/hr & 60 km at 60 km/hr. Find average speed.", solution:"Step1: Total distance=120 km\nStep2: Time=60/30 + 60/60=2+1=3 hr\nStep3: Avg speed=120/3=40 km/hr\nAnswer:40 km/hr" },
    { level:"Medium", question:"Train 120 m crosses a man in 6 sec & platform 180 m in 12 sec. Find train speed.", solution:"Step1: Speed=Distance/Time\nStep2: Train length+Platform=120+180=300\nStep3: Speed=300/12=25 m/s\nAnswer:25 m/s" },
    { level:"Medium", question:"Two trains 200 m & 300 m cross each other in 20 sec opposite direction. Find relative speed.", solution:"Step1: Relative speed=(200+300)/20=25 m/s\nAnswer:25 m/s" },
    { level:"Hard", question:"A boat goes 20 km downstream in 2 hr & returns in 4 hr. Find speed of boat in still water.", solution:"Step1: Downstream=20/2=10 km/hr\nStep2: Upstream=20/4=5 km/hr\nStep3: Boat speed=(10+5)/2=7.5 km/hr\nAnswer:7.5 km/hr" },
    { level:"Hard", question:"A train 120 m crosses another 80 m train in 10 sec opposite direction. Find speed of faster train if slower=20 m/s.", solution:"Step1: Relative speed=(120+80)/10=20 m/s\nStep2: Faster=Relative+Slower=20+20=40 m/s\nAnswer:40 m/s" },
    { level:"Hard", question:"A man covers 10 km at 5 km/hr & returns 10 km at 10 km/hr. Find average speed.", solution:"Step1: Total distance=20 km\nStep2: Time=10/5 +10/10=2+1=3 hr\nStep3: Avg=20/3≈6.67 km/hr\nAnswer:6.67 km/hr" },
    { level:"Hard", question:"A train 150 m long crosses a platform in 15 sec. Train speed=36 km/hr. Find platform length.", solution:"Step1: Speed=36 km/hr=10 m/s\nStep2: Distance=Speed×Time=10×15=150 m\nStep3: Platform=Distance−Train=150−150=0 m\nAnswer:0 m (train length only)" },
    { level:"Hard", question:"Two trains of 200 m & 250 m cross each other in 15 sec opposite direction. Find speed of faster train if slower=20 m/s.", solution:"Step1: Distance=200+250=450 m\nStep2: Relative speed=450/15=30 m/s\nStep3: Faster=Relative+Slower=30+20=50 m/s\nAnswer:50 m/s" },
    { level:"Hard", question:"Boat travels 12 km downstream in 1.5 hr & returns in 3 hr. Find speed of stream.", solution:"Step1: Downstream=12/1.5=8 km/hr\nStep2: Upstream=12/3=4 km/hr\nStep3: Stream=(8−4)/2=2 km/hr\nAnswer:2 km/hr" },
    { level:"Hard", question:"A car travels first half distance at 40 km/hr & second half at 60 km/hr. Find average speed.", solution:"Step1: Avg speed=2×40×60/(40+60)=4800/100=48 km/hr\nAnswer:48 km/hr" },
    { level:"Hard", question:"Two trains moving in opposite directions at 54 km/hr & 36 km/hr cross a pole in 10 sec & 12 sec. Find lengths.", solution:"Step1: Convert speed=54 km/hr=15 m/s,36 km/hr=10 m/s\nStep2: Distance=Speed×Time=15×10=150 m,10×12=120 m\nAnswer:150 m,120 m" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Time, Speed & Distance – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Time, Speed & Distance problems involve calculating any one quantity when the other two are known. Relative speed, average speed, and unit conversions are key.</p>
      </section><br/>

      <h2>📌 Formulas </h2>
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
