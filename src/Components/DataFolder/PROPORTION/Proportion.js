import React from "react";

export default function ProportionChapter() {
  const formulas = [
    "If a:b = c:d → ad = bc (cross multiplication)",
    "If a:b = b:c → b = √(ac)",
    "If quantities are in proportion → total = sum of parts × ratio fraction",
    "Inverse proportion: a × b = constant",
    "Direct proportion: a/b = constant"
  ];

  const shortcuts = [
    "Cross multiplication is fastest method to solve simple proportion",
    "For continued proportion, take geometric mean",
    "Inverse proportion problems → multiply corresponding terms to get constant",
    "If ratios involve sum/difference, assign variables and solve",
    "Always simplify ratios to smallest integers first"
  ];

  const notes = [
    "Proportion problems reduce to linear or quadratic equations",
    "Check if proportion is direct or inverse before solving",
    "Use shortcut formulas for repeated or compound proportions",
    "Units must be consistent (kg, liters, rupees etc.)",
    "Practice helps to solve in 10–15 seconds"
  ];

  const problems = [
    { level:"Easy", question:"a:b = 3:4, b=12. Find a.", solution:"Step1: a/b=3/4\nStep2: a=3/4*12=9\nAnswer: 9" },
    { level:"Easy", question:"a:b=5:7, a=25. Find b.", solution:"Step1: b = (7/5)*25=35\nAnswer: 35" },
    { level:"Easy", question:"a:b:c=2:3:5, sum=50. Find b.", solution:"Step1: total parts=2+3+5=10\nStep2: b=3/10*50=15\nAnswer: 15" },
    { level:"Easy", question:"If 5 pencils cost 15, find cost of 8 pencils.", solution:"Step1: Direct proportion → cost/pencils constant\nStep2: 15/5=3 per pencil\nStep3: 8*3=24\nAnswer: 24" },
    { level:"Easy", question:"Divide 120 in ratio 3:2.", solution:"Step1: total parts=3+2=5\nStep2: first=3/5*120=72, second=48\nAnswer: 72,48" },
    { level:"Medium", question:"a:b=4:7, sum=44. Find a and b.", solution:"Step1: total parts=4+7=11\nStep2: a=4/11*44=16, b=7/11*44=28\nAnswer: a=16,b=28" },
    { level:"Medium", question:"x:y=2:3, y:z=4:5. Find x:z.", solution:"Step1: ratios combined → x:y:z=2:3*5/4:5=2:15/4:5\nStep2: multiply to remove fraction: x:z=8:20=2:5\nAnswer:2:5" },
    { level:"Medium", question:"a:b=5:8, b:c=3:4. Find a:c.", solution:"Step1: LCM b=24 → a:b:c=15:24:32\nStep2: a:c=15:32\nAnswer:15:32" },
    { level:"Medium", question:"Inverse proportion: a×b=24, b=8. Find a.", solution:"Step1: a×b=24 ⇒ a=24/8=3\nAnswer:3" },
    { level:"Medium", question:"If 6 men do a job in 8 days, 4 men will do it in how many days?", solution:"Step1: Men × days = constant →6*8=48\nStep2: 4*d=48 → d=12\nAnswer:12 days" },
    { level:"Medium", question:"Divide 90 in ratio 2:3:5.", solution:"Step1: total parts=10\nStep2: 2/10*90=18,3/10*90=27,5/10*90=45\nAnswer:18,27,45" },
    { level:"Medium", question:"A sum is divided in proportion 1:2:3, total=1200. Find largest part.", solution:"Step1: total parts=6\nStep2: largest=3/6*1200=600\nAnswer:600" },
    { level:"Medium", question:"Two quantities are in proportion 7:5. If sum=48, find numbers.", solution:"Step1: total parts=12\nStep2: 7/12*48=28, 5/12*48=20\nAnswer:28,20" },
    { level:"Medium", question:"Direct proportion: 5 pens=15, 8 pens=?", solution:"Step1: cost per pen=15/5=3\nStep2: 8*3=24\nAnswer:24" },
    { level:"Hard", question:"a:b=3:4, b:c=5:6, find a:c.", solution:"Step1: b common → b=20 → a=15,c=24\nAnswer:15:24" },
    { level:"Hard", question:"4:7= x:35, find x.", solution:"Step1: cross multiply → 4*35=7*x → x=20\nAnswer:20" },
    { level:"Hard", question:"Three parts in continued proportion, middle=6, last=24. Find first.", solution:"Step1: middle²=first*last → 6²=1st*24 → 36=24*first → first=1.5\nAnswer:1.5" },
    { level:"Hard", question:"Sum of 3 numbers in ratio 2:3:4=180. Find smallest.", solution:"Step1: total parts=9\nStep2: smallest=2/9*180=40\nAnswer:40" },
    { level:"Hard", question:"Inverse proportion: x∝1/y, x=10 when y=5. Find x when y=8.", solution:"Step1: x*y=constant=10*5=50\nStep2: x=50/8=6.25\nAnswer:6.25" },
    { level:"Hard", question:"Divide 480 in ratio 5:7:8.", solution:"Step1: total parts=20\nStep2: 5/20*480=120,7/20*480=168,8/20*480=192\nAnswer:120,168,192" }
  ];

  return (
    <div style={{ padding:"20px", fontFamily:"Arial, sans-serif" }}>
      <h1 style={{ textAlign:"center", marginBottom:"15px", color:"#222" }}>Proportion Chapter – Complete Guide</h1>

      <section style={{ padding:"15px", border:"1px solid #ddd", borderRadius:"10px", background:"#f7f7ff" }}>
        <h2>📘 Introduction</h2>
        <p>Proportion problems involve comparing quantities using ratios. They can be direct, inverse, or continued proportion problems, often solved using cross multiplication and basic arithmetic.</p>
      </section><br/>

      <h2>📌 Formulas (JSON Style)</h2>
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
