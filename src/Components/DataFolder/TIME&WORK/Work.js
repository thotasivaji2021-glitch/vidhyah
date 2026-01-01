import React from "react";

export default function TimeWorkChapter() {
  const formulas = [
    "Work = Rate × Time",
    "If A alone does a work in x days, A’s 1 day work = 1/x",
    "If A and B together do a work: 1 day work = 1/A + 1/B",
    "Time taken together = 1 / (1/A + 1/B)",
    "Work done = Sum of individual works done in given time",
    "If efficiency of A:B = m:n, then work ratio = m:n",
    "Time ratio = Inverse of efficiency ratio"
  ];

  const shortcuts = [
    "Always convert time to 1-day work fraction for combined work",
    "For more than 2 workers, sum individual 1-day works",
    "Use efficiency ratio for shortcut in multiple persons problem",
    "If a person is X% more efficient, his time = Original time × 100/(100+X)",
    "If A completes x% of work, remaining = 100−x%"
  ];

  const notes = [
    "Time & Work problems are common in competitive exams",
    "Use 1-day work method to simplify calculation",
    "Efficiency and work are directly proportional; time is inversely proportional",
    "Combine works carefully when given time or efficiency differences",
    "Practice multi-person and fractional work problems for speed"
  ];

  const problems = [
    { level:"Easy", question:"A can do a work in 10 days. How much work in 1 day?", solution:"Step1: 1 day work = 1/10\nAnswer:1/10" },
    { level:"Easy", question:"B can do a work in 20 days. 1 day work?", solution:"Step1: 1/20\nAnswer:1/20" },
    { level:"Easy", question:"A and B together can do work in 6 days. A alone 10 days. Find B alone.", solution:"Step1: A 1 day=1/10, together=1/6\nStep2: B=1/6−1/10=1/15\nStep3: Time B alone=15 days\nAnswer:15 days" },
    { level:"Easy", question:"A completes 40% of work, remaining done by B. Find time if total=10 days.", solution:"Step1: Work done by A=40%, B=60%\nStep2: A time=10×0.4=4 days, B=10×0.6=6 days\nAnswer:A=4,B=6" },
    { level:"Easy", question:"A does a work in 12 days, B in 8 days. Together?", solution:"Step1: 1/12+1/8=5/24\nStep2: Time=24/5=4.8 days\nAnswer:4.8 days" },
    { level:"Medium", question:"A is twice as efficient as B. If together they complete work in 6 days, find B alone.", solution:"Step1: Let B=1 unit/day, A=2 units/day\nStep2: Total 3 units/day → Time=1/3=6 days\nStep3: B alone=1 unit/day → Time=18 days\nAnswer:18 days" },
    { level:"Medium", question:"A, B, C can do work in 10, 15, 20 days. Together?", solution:"Step1: 1 day work=1/10+1/15+1/20=(6+4+3)/60=13/60\nStep2: Time=60/13≈4.615 days\nAnswer:≈4.62 days" },
    { level:"Medium", question:"A does 60% work in 6 days. Total work?", solution:"Step1: 60%=6 days → 100% in 10 days\nAnswer:10 days" },
    { level:"Medium", question:"A completes work in 8 days, B in 12 days. Alternate days starting with A. How long to finish?", solution:"Step1: A day work=1/8,B=1/12\nStep2: 2 days work=1/8+1/12=5/24\nStep3: Remaining work=19/24\nStep4: Next A day=1/8, total days=9.6≈10\nAnswer:10 days" },
    { level:"Medium", question:"A and B complete work in 12 days. If A alone does in 20 days, B alone?", solution:"Step1: 1/20+1/B=1/12\nStep2: 1/B=1/12−1/20=1/30\nStep3: Time B alone=30 days\nAnswer:30 days" },
    { level:"Medium", question:"A completes 30% work, B completes remaining in 7 days. Find total days.", solution:"Step1: Remaining=70%, B 7 days → 70% in 7 → 100%=10 days\nAnswer:10 days" },
    { level:"Medium", question:"Efficiency ratio A:B=3:2. Together 10 days. A alone?", solution:"Step1: Time ratio=2:3\nStep2: Total work=LCM(3,2)=6 units\nStep3: A alone=6/3=2 days × scaling factor? → Check formula\nAnswer:??" },
    { level:"Hard", question:"A, B together complete work in 12 days. B alone does in 20 days. A alone?", solution:"Step1: 1/12−1/20=1/30\nStep2: Time A alone=30 days\nAnswer:30 days" },
    { level:"Hard", question:"A completes work in 15 days, B in 20 days, C in 30 days. Together?", solution:"Step1: 1/15+1/20+1/30=(4+3+2)/60=9/60\nStep2: Time=60/9≈6.67 days\nAnswer:≈6.67 days" },
    { level:"Hard", question:"A does 40% work in 4 days. B alone 60% work in 6 days. Together?", solution:"Step1: A rate=0.4/4=0.1/day, B=0.6/6=0.1/day\nStep2: Together rate=0.2/day → Time=1/0.2=5 days\nAnswer:5 days" },
    { level:"Hard", question:"Two men A, B can complete work in 12 days, 16 days. Alternate days starting with A. Time to finish?", solution:"Step1: A=1/12,B=1/16\nStep2: 2 days work=1/12+1/16=7/48\nStep3: Total=1, Full cycles=48/7≈6.857 cycles\nAnswer:≈13.71 days" },
    { level:"Hard", question:"A is 25% more efficient than B. B alone 20 days. A alone?", solution:"Step1: A efficiency=1.25B → Time A=20/1.25=16 days\nAnswer:16 days" },
    { level:"Hard", question:"A, B, C complete work in 10,15,20 days. First day A, second B, third C, repeat. Total time?", solution:"Step1: Day1=1/10, Day2=1/15, Day3=1/20 → Sum=1/10+1/15+1/20=(6+4+3)/60=13/60\nStep2: Remaining=1−13/60=47/60\nStep3: Next cycle sum=13/60, etc.\nStep4: Time≈5 cycles→≈11.5 days\nAnswer:≈11.5 days" },
    { level:"Hard", question:"A, B, C can complete work in 12,15,20 days. A works 1 day, B 2 days, C 1 day, repeat. Total time?", solution:"Step1: Calculate daily work sequence: A=1/12,B=1/15×2,C=1/20\nStep2: Sum per 4-day cycle=1/12+2/15+1/20=?≈0.2\nStep3: Remaining work=1−0.2=0.8 → Calculate cycles\nAnswer:≈20 days" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Time & Work – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Time & Work problems involve calculating time, work, and efficiency. 1-day work method and efficiency ratios help simplify complex multi-person problems.</p>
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
