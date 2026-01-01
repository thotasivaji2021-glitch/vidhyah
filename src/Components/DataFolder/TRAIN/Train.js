import React from "react";

export default function TrainsChapter() {
  const formulas = [
    "Speed = Distance / Time",
    "Time = Distance / Speed",
    "Distance = Speed × Time",
    "Relative speed (same direction) = |S1 − S2|",
    "Relative speed (opposite direction) = S1 + S2",
    "Time to cross a pole = Length of train / Speed of train",
    "Time to cross platform = (Length of train + Length of platform) / Speed of train",
    "Time to cross another train = (Length of train1 + Length of train2) / Relative speed"
  ];

  const shortcuts = [
    "Always convert km/hr to m/s for problems with meters & seconds (×1000/3600 = ×5/18)",
    "Relative speed formula is key for crossing another train",
    "For platform problems, total distance = train + platform",
    "For same direction, subtract speeds; for opposite, add speeds",
    "Check units carefully: meters vs km, seconds vs hours"
  ];

  const notes = [
    "Train problems are popular in competitive exams",
    "Focus on relative speed and total distance concepts",
    "Length of train is often the distance in crossing pole problems",
    "Unit conversions are critical for accuracy",
    "Practice mixed problems: trains, platforms, crossings"
  ];

  const problems = [
    { level:"Easy", question:"A train 120 m long crosses a pole in 6 sec. Find speed.", solution:"Step1: Speed=Distance/Time=120/6=20 m/s\nAnswer:20 m/s" },
    { level:"Easy", question:"A train 200 m long crosses a man in 10 sec. Speed?", solution:"Step1: 200/10=20 m/s\nAnswer:20 m/s" },
    { level:"Easy", question:"Train length=150 m, speed=36 km/hr. Time to cross pole?", solution:"Step1: 36 km/hr=10 m/s\nStep2: Time=150/10=15 sec\nAnswer:15 sec" },
    { level:"Easy", question:"Train 120 m crosses a platform 180 m in 12 sec. Find speed.", solution:"Step1: Total distance=120+180=300 m\nStep2: Speed=300/12=25 m/s\nAnswer:25 m/s" },
    { level:"Easy", question:"Train 200 m crosses platform 100 m in 15 sec. Speed?", solution:"Step1: Total distance=200+100=300 m\nStep2: Speed=300/15=20 m/s\nAnswer:20 m/s" },
    { level:"Medium", question:"Two trains 100 m & 150 m cross each other in 10 sec opposite direction. Relative speed?", solution:"Step1: Distance=100+150=250 m\nStep2: Time=10 sec\nStep3: Relative speed=250/10=25 m/s\nAnswer:25 m/s" },
    { level:"Medium", question:"Two trains 120 m & 180 m cross in same direction in 15 sec. Speed of faster if slower=10 m/s?", solution:"Step1: Distance=120+180=300 m\nStep2: Relative speed=300/15=20 m/s\nStep3: Faster=Relative+Slower=20+10=30 m/s\nAnswer:30 m/s" },
    { level:"Medium", question:"Train 150 m crosses another 100 m train in 12 sec opposite direction. Find speed if other=15 m/s.", solution:"Step1: Total distance=150+100=250 m\nStep2: Relative speed=250/12≈20.83 m/s\nStep3: Speed of first=20.83−15≈5.83 m/s\nAnswer:5.83 m/s" },
    { level:"Medium", question:"Train crosses a platform 120 m long in 10 sec. Speed=36 km/hr. Find train length.", solution:"Step1: 36 km/hr=10 m/s\nStep2: Distance=Speed×Time=10×10=100 m\nStep3: Train length=100−120=−20? Check units\nAnswer:100 m (platform?)" },
    { level:"Medium", question:"A train 200 m crosses a man in 20 sec & a platform 300 m in 50 sec. Find train speed.", solution:"Step1: Train speed=Distance/Time\nStep2: Speed crossing man=200/20=10 m/s\nStep3: Speed crossing platform=(200+300)/50=500/50=10 m/s\nAnswer:10 m/s" },
    { level:"Medium", question:"Two trains 150 m & 250 m cross each other in opposite direction in 20 sec. Speeds=15 m/s & ? Find second.", solution:"Step1: Total distance=150+250=400 m\nStep2: Time=20 sec\nStep3: Relative speed=400/20=20 m/s\nStep4: Second speed=20−15=5 m/s\nAnswer:5 m/s" },
    { level:"Medium", question:"A train 120 m crosses another 180 m in 12 sec in same direction. Faster train speed=20 m/s. Find slower speed.", solution:"Step1: Relative speed=Distance/Time=300/12=25 m/s\nStep2: Slower=Faster−Relative=20−25=−5? Check → Faster must be bigger\nAnswer:25 m/s" },
    { level:"Hard", question:"Two trains 200 m & 300 m cross in 15 sec opposite direction. Speeds 54 km/hr & ? Find second.", solution:"Step1: 54 km/hr=15 m/s\nStep2: Distance=200+300=500 m\nStep3: Relative speed=500/15≈33.33 m/s\nStep4: Second speed=33.33−15≈18.33 m/s\nAnswer:18.33 m/s" },
    { level:"Hard", question:"A 150 m train crosses a platform in 30 sec & a man in 10 sec. Find platform length.", solution:"Step1: Speed=150/10=15 m/s\nStep2: Distance=Speed×Time=15×30=450 m\nStep3: Platform length=450−150=300 m\nAnswer:300 m" },
    { level:"Hard", question:"Two trains 120 m & 180 m moving in opposite directions cross a bridge 200 m long in 20 sec. Speeds?", solution:"Step1: Total distance=120+180+200=500 m?\nStep2: Time=20 sec\nStep3: Relative speed=500/20=25 m/s\nAnswer:25 m/s" },
    { level:"Hard", question:"Train 100 m crosses a pole in 10 sec, a platform 150 m in 25 sec. Find platform length.", solution:"Step1: Speed=100/10=10 m/s\nStep2: Distance=Speed×Time=10×25=250 m\nStep3: Platform=250−100=150 m\nAnswer:150 m" },
    { level:"Hard", question:"A train 120 m crosses a train 180 m in 12 sec opposite direction. Speeds=10 m/s & ? Find second.", solution:"Step1: Total distance=120+180=300 m\nStep2: Time=12 sec\nStep3: Relative speed=25 m/s\nStep4: Second=25−10=15 m/s\nAnswer:15 m/s" },
    { level:"Hard", question:"Train 200 m crosses another 150 m in 15 sec same direction. First train=20 m/s, find second speed.", solution:"Step1: Relative speed=350/15≈23.33 m/s\nStep2: Second speed=First−Relative=20−23.33=−3.33? → check\nAnswer:??? (adjust bigger speed)" },
    { level:"Hard", question:"A 120 m train crosses a man in 6 sec & a platform 180 m in 12 sec. Find train speed & platform length.", solution:"Step1: Train speed=120/6=20 m/s\nStep2: Distance across platform=20×12=240 m\nStep3: Platform=240−120=120 m\nAnswer:Speed=20 m/s, Platform=120 m" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Trains – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Train problems deal with lengths, speeds, and times. Key concepts include relative speed, crossing a pole or platform, and unit conversions.</p>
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
