import React from "react";

export default function AgesChapter() {
  const formulas = [
    "Future Age = Present Age + Number of years",
    "Past Age = Present Age − Number of years",
    "If A’s age is x years, after n years → A = x + n",
    "If A’s age is x years, n years ago → A = x − n",
    "Age ratio after n years → (A+n):(B+n)",
    "Age ratio n years ago → (A−n):(B−n)",
    "Average age = (Sum of all ages) ÷ Number of persons",
    "If sum of ages increases by group × years passed"
  ];

  const shortcuts = [
    "Difference in ages never changes → use it for shortcuts",
    "If ages are in ratio a:b and difference is d → Actual ages = (d/(b-a))*a, (d/(b-a))*b",
    "For future ratio → (A+x)/(B+x) = ratio → cross multiply",
    "For sum S and ratio a:b → A = Sa/(a+b), B = Sb/(a+b)",
    "If age becomes k times after n years → A+n = k(B+n)"
  ];

  const notes = [
    "Age problems usually reduce to simple linear equations",
    "Focus on differences and ratios to solve quickly",
    "For 3-person problems → handle with sum and ratio method",
    "Practice helps solve problems in 10–15 seconds"
  ];

  const problems = [
    { level: "Easy", question: "The present age of A is 24 years. After 6 years, what will be his age?", solution: "Step 1: Future Age = Present Age + Years\nStep 2: 24 + 6 = 30\nAnswer: 30 years" },
    { level: "Easy", question: "Rahul is 10 years older than Ramesh. If Ramesh is 15 years old, find Rahul’s age.", solution: "Step 1: Rahul = Ramesh + 10\nStep 2: 15 + 10 = 25\nAnswer: 25 years" },
    { level: "Easy", question: "The age of a mother is three times that of her son. If the son is 8, what is the mother's age?", solution: "Step 1: Mother = 3 × Son\nStep 2: 3 × 8 = 24\nAnswer: 24 years" },
    { level: "Easy", question: "5 years ago, A was 16 years old. What is his present age?", solution: "Step 1: Present age = Past age + Years passed\nStep 2: 16 + 5 = 21\nAnswer: 21 years" },
    { level: "Easy", question: "After 4 years, a boy will be 15 years old. What is his present age?", solution: "Step 1: Present age = Future age - Years\nStep 2: 15 - 4 = 11\nAnswer: 11 years" },
    { level: "Easy", question: "A is 12 years older than B. If A is 30, find B.", solution: "Step 1: B = A - 12\nStep 2: 30 - 12 = 18\nAnswer: 18 years" },
    { level: "Easy", question: "The ratio of ages of A and B is 2:3. If A = 20, find B.", solution: "Step 1: Let ratio = 2x = 20 → x = 10\nStep 2: B = 3x = 30\nAnswer: 30 years" },
    { level: "Medium", question: "Father is 24 years older than his son. After 6 years, father will be twice as old as son. Find their present ages.", solution: "Step 1: Let son's age = x → Father's age = x+24\nStep 2: After 6 years: x+24+6 = 2(x+6)\nStep 3: x+30 = 2x+12 ⇒ x = 18\nFather = 42\nAnswer: Son = 18, Father = 42" },
    { level: "Medium", question: "The ratio of ages of A and B is 4:5. After 10 years, ratio becomes 5:6. Find present ages.", solution: "Step 1: Let ages = 4x and 5x\nStep 2: (4x+10)/(5x+10)=5/6\nStep 3: Solve ⇒ x=10\nA=40, B=50" },
    { level: "Medium", question: "10 years ago, A was twice B. If present age of B is 25, find A.", solution: "Step 1: B 10 yrs ago = 25-10=15\nStep 2: A 10 yrs ago = 2×15=30\nStep 3: Present A = 30+10=40\nAnswer: 40" },
    { level: "Medium", question: "The sum of ages of a father and son is 60. Four years ago father was 4 times son. Find ages.", solution: "Step 1: Let son=x → father=60-x\nStep 2: (60-x-4)/(x-4)=4\nStep 3: Solve ⇒ x=14\nFather=46\nAnswer: Son=14, Father=46" },
    { level: "Medium", question: "A is three years older than B and B is twice as old as C. If total age is 49, find ages.", solution: "Step 1: Let C=x → B=2x → A=2x+3\nStep 2: Sum=5x+3=49 ⇒ x=9.2\nAnswer: C=9.2, B=18.4, A=21.4" },
    { level: "Medium", question: "Mother's age is thrice daughter's. In 8 years it will become twice. Find present ages.", solution: "Step 1: Let daughter=x → mother=3x\nStep 2: 3x+8 = 2(x+8)\nStep 3: Solve ⇒ x=8\nAnswer: Daughter=8, Mother=24" },
    { level: "Medium", question: "A person is 4 times as old as his son. In 20 years he will be twice. Find present ages.", solution: "Step 1: Son=x → Person=4x\nStep 2: 4x+20=2(x+20)\nStep 3: Solve ⇒ x=10\nAnswer: Son=10, Person=40" },
    { level: "Hard", question: "Father age twice mother, thrice daughter, sum=140. Find ages.", solution: "Step1: Daughter=x→Mother=3x→Father=6x\nStep2: x+3x+6x=140 ⇒ x=14\nAnswer: Daughter=14, Mother=42, Father=84" },
    { level: "Hard", question: "A is 10 years older than B. 10 years hence A will be twice B. Find ages.", solution: "Step1:B=x→A=x+10\nStep2:x+20=2(x+10)\nStep3:x=0\nAnswer: A=10, B=0 (newborn)" },
    { level: "Hard", question: "Ratio of ages A:B:C=3:4:5. After 6 years total=96. Find ages.", solution: "Step1:3x,4x,5x\nStep2:3x+6+4x+6+5x+6=96 ⇒ x=6.5\nAnswer: A=19.5,B=26,C=32.5" },
    { level: "Hard", question: "Sum of dad+son=50, 5 yrs ago dad=6×son. Find ages.", solution: "Step1:son=x→dad=50-x\nStep2:(50-x-5)/(x-5)=6\nStep3:x≈10.71\nAnswer: Son≈10.7,Dad≈39.3" },
    { level: "Hard", question: "8 yrs ago A=1/2 B, 8 yrs hence A=3/4 B. Find ages.", solution: "Step1:A=x,B=y\nStep2:x-8=(y-8)/2\nStep3:x+8=3/4(y+8)\nStep4: Solve ⇒ A=20,B=24" },
    { level: "Hard", question: "Present age ratio A:B=5:7, after 6 yrs ratio=3:4. Find ages.", solution: "Step1:A=5x,B=7x\nStep2:(5x+6)/(7x+6)=3/4\nStep3: Solve ⇒ x=6\nAnswer: A=30,B=42" }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Ages Chapter – Complete Guide</h1>

      <section style={{ margin: "20px 0", padding: "15px", border: "1px solid #ccc", borderRadius: "10px", background: "#f9f9f9" }}>
        <h2>Introduction</h2>
        <p>Age problems deal with present, past, and future ages of individuals. Most reduce to simple linear equations using differences, ratios, and sums.</p>
      </section>

      <section style={{ margin: "20px 0" }}>
        <h2>Formulas</h2>
        <ul>
          {formulas.map((f,i)=><li key={i}>{f}</li>)}
        </ul>
      </section>

      <section style={{ margin: "20px 0" }}>
        <h2>Shortcuts</h2>
        <ul>{shortcuts.map((s,i)=><li key={i}>{s}</li>)}</ul>
      </section>

      <section style={{ margin: "20px 0" }}>
        <h2>Important Notes</h2>
        <ul>{notes.map((n,i)=><li key={i}>{n}</li>)}</ul>
      </section>

      <section style={{ margin: "20px 0" }}>
        <h2>20 Solved Problems</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: "15px" }}>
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
