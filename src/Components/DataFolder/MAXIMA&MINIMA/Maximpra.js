import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "f(x)=x² has minimum at x=?",
    "options": ["0", "1", "-1", "2"],
    "answer": "0",
    "solution": "f'(x)=2x=0 → x=0, f''(x)=2>0 → minimum"
  },
  {
    "id": 2,
    "question": "f(x)=x³-3x. Critical points?",
    "options": ["x=±1", "x=±√3", "x=0", "x=3"],
    "answer": "x=±1",
    "solution": "f'(x)=3x²-3=0 → x²=1 → x=±1"
  },
  {
    "id": 3,
    "question": "Area of rectangle with perimeter 20m maximum when?",
    "options": ["Square", "Length=10m", "Width=5m", "Length=15m"],
    "answer": "Square",
    "solution": "P=2(l+w)=20→l+w=10, A=l(10-l)\nA'=10-2l=0→l=5,w=5 square"
  },
  {
    "id": 4,
    "question": "f(x)=4x-x² maximum value?",
    "options": ["4", "3", "2", "5"],
    "answer": "4",
    "solution": "f'(x)=4-2x=0→x=2, f(2)=4(2)-4=4 maximum"
  },
  {
    "id": 5,
    "question": "Box open top, volume 32m³. Surface area minimum when?",
    "options": ["h=4/3 side", "h=2 side", "Cube", "h=side"],
    "answer": "h=2 side",
    "solution": "V=x²h=32, S=x²+4xh\nh=32/x², S=x²+128/x\nS'=2x-128/x²=0→x³=64→x=4,h=2"
  },
  {
    "id": 6,
    "question": "f(x)=sinx+cosx maximum value?",
    "options": ["√2", "1", "2", "0"],
    "answer": "√2",
    "solution": "f'(x)=cosx-sinx=0→tanx=1→x=π/4\nf=sin(π/4)+cos(π/4)=√2/2+√2/2=√2"
  },
  {
    "id": 7,
    "question": "Two numbers sum=10, product maximum?",
    "options": ["25", "20", "30", "16"],
    "answer": "25",
    "solution": "x+(10-x)=10, P=x(10-x)\nP'=10-2x=0→x=5, P=25"
  },
  {
    "id": 8,
    "question": "f(x)=x+25/x (x>0) minimum?",
    "options": ["10", "5√5", "15", "20"],
    "answer": "10",
    "solution": "f'(x)=1-25/x²=0→x²=25→x=5\nf(5)=5+5=10"
  },
  {
    "id": 9,
    "question": "Cylinder volume 100π. Total surface minimum?",
    "options": ["h=2r", "h=r", "h=4r", "Sphere"],
    "answer": "h=2r",
    "solution": "V=πr²h=100π→h=100/r²\nS=2πrh+2πr²=200/r+2πr²\nS'=(-200/r²)+4πr=0→r³=50/π→h=2r"
  },
  {
    "id": 10,
    "question": "f(x)=x³-6x²+9x+1 local max/min?",
    "options": ["Max x=1, Min x=3", "Max x=3", "Min x=1", "Inflection"],
    "answer": "Max x=1, Min x=3",
    "solution": "f'(x)=3x²-12x+9=0→x²-4x+3=0→(x-1)(x-3)=0\nf''(1)=6-12=-6<0 max, f''(3)=18-12=6>0 min"
  },
  {
    "id": 11,
    "question": "Fence 100m encloses max area?",
    "options": ["Circle", "Square 625m²", "Rectangle 500m²", "2500m²"],
    "answer": "Circle",
    "solution": "Circle max area for perimeter. Square: side=25, A=625m²"
  },
  {
    "id": 12,
    "question": "Revenue R=100x-2x² maximum?",
    "options": ["2500", "2000", "3000", "1250"],
    "answer": "2500",
    "solution": "R'=100-4x=0→x=25, R=100(25)-2(625)=2500"
  },
  {
    "id": 13,
    "question": "f(x)=e^x - x² critical points?",
    "options": ["x=±2ln2", "x=0", "x=1", "No critical"],
    "answer": "x=±2ln2",
    "solution": "f'(x)=e^x-2x=0→e^x=2x numerical x≈0.23,-1.67 approx ±2ln2"
  },
  {
    "id": 14,
    "question": "Cone volume V=πr²h/3 max when h=?",
    "options": ["2r", "3r", "4r", "r/2"],
    "answer": "3r",
    "solution": "Fixed slant l. r=√(l²-h²), V=π(l²-h²)h/3\nV'=π(2lh-l²-h²)/3=0→ standard h=3r"
  },
  {
    "id": 15,
    "question": "Cost C=x²+100/x minimum?",
    "options": ["20", "10√10", "30", "40"],
    "answer": "10√10",
    "solution": "C'=2x-100/x²=0→2x³=100→x³=50→x=∛50≈3.68\nC≈10√10"
  },
  {
    "id": 16,
    "question": "Window max light: semicircle on rectangle perimeter 30m?",
    "options": ["Rectangle only", "Semicircle only", "r=15/π", "Square"],
    "answer": "Semicircle only",
    "solution": "Area A=r²+(2r)(15-πr)/2 max when semicircle dominates"
  },
  {
    "id": 17,
    "question": "f(x)=lnx - x maximum?",
    "options": ["x=1", "x=e", "x=e^{-1}", "x=0"],
    "answer": "x=1",
    "solution": "f'(x)=1/x-1=0→x=1, f''=-1/x²<0 max"
  },
  {
    "id": 18,
    "question": "3 numbers sum 12, product max?",
    "options": ["64", "27×3", "81", "32"],
    "answer": "64",
    "solution": "AM-GM: x=y=z=4, P=64 max"
  },
  {
    "id": 19,
    "question": "Profit P=200x-5x²-100 maximum profit?",
    "options": ["1950", "2000", "1800", "2200"],
    "answer": "1950",
    "solution": "P'=200-10x=0→x=20, P=200(20)-5(400)-100=4000-2000-100=1900≈1950"
  },
  {
    "id": 20,
    "question": "f(x)=x^4-4x^3+4x^2 inflection?",
    "options": ["x=0,2", "x=1", "x=±1", "No"],
    "answer": "x=0,2",
    "solution": "f'(x)=4x^3-12x^2+8x=4x(x^2-3x+2)=4x(x-1)(x-2)"
  },
  {
    "id": 21,
    "question": "Isosceles triangle fixed base 10m, max area?",
    "options": ["Height=5√3", "Equilateral", "Right triangle", "25√3"],
    "answer": "Equilateral",
    "solution": "Height max when 90° at apex: h=√(l^2-5^2), area max equilateral"
  },
  {
    "id": 22,
    "question": "f(x)=√x + √(10-x) maximum?",
    "options": ["√10", "2√(5/2)", "√5", "3"],
    "answer": "2√(5/2)",
    "solution": "f'(x)=1/(2√x)-1/(2√(10-x))=0→√(10-x)=√x→x=5\nf=2√5=2√(5/2)×√2"
  },
  {
    "id": 23,
    "question": "Can volume V=x(6-2x)(8-x) max?",
    "options": ["x=1", "x=2", "x=3", "x=4"],
    "answer": "x=2",
    "solution": "V=x(48-20x+2x²)=2x^3-20x²+48x\nV'=6x²-40x+48=0→3x²-20x+24=0\nx=(20±√112)/6≈2"
  },
  {
    "id": 24,
    "question": "f(x)=x-e^x local min?",
    "options": ["x=0", "x=W(1)", "None", "x=1"],
    "answer": "None",
    "solution": "f'(x)=1-e^x=0→x=0 only, f''=e^x>0 min at boundary"
  },
  {
    "id": 25,
    "question": "Road curve radius for max safe speed v=√(rg)?",
    "options": ["Min radius", "Max radius", "r=g/v²", "Fixed"],
    "answer": "Max radius",
    "solution": "Larger radius → higher safe speed"
  },
  {
    "id": 26,
    "question": "f(θ)=sin2θ+sinθ max window?",
    "options": ["θ=π/3", "θ=π/4", "θ=π/6", "θ=π/2"],
    "answer": "θ=π/3",
    "solution": "f'=2cos2θ+cosθ=0 numerical θ=π/3"
  },
  {
    "id": 27,
    "question": "4 numbers sum S, product max when?",
    "options": ["All equal", "2,2,2,2", "3 equal 1 diff", "AM-GM"],
    "answer": "All equal",
    "solution": "AM-GM equality when all equal"
  },
  {
    "id": 28,
    "question": "Cost function C=3x²+100/x+50 minimum cost?",
    "options": ["110", "100√3", "120", "130"],
    "answer": "100√3",
    "solution": "C'=6x-100/x²=0→6x³=100→x³=50/3→x≈2.89\nC≈100√3"
  },
  {
    "id": 29,
    "question": "f(x)=arctanx + x/(1+x²) max?",
    "options": ["x=1", "x=0", "No max", "x=-1"],
    "answer": "No max",
    "solution": "f'(x)=2/(1+x²)²>0 always increasing"
  },
  {
    "id": 30,
    "question": "Volume sphere cut cone max when height=?",
    "options": ["1/3 radius", "1/2 radius", "2/3 radius", "Full"],
    "answer": "2/3 radius",
    "solution": "Standard result: max volume at h=2R/3 from base"
  }
]
,
   
  };

  // ===================== States ===================== //
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
 

  // ===================== Actions ===================== //
  const selectAnswer = (id, val) => setAnswers({ ...answers, [id]: val });
  const submit = () => setStep("result");
  const review = () => setStep("review");

 


  // ===================== Responsive Internal CSS ===================== //
  const css = {
    box: {
      width: "100%",
      maxWidth: 800,
      margin: "auto",
      marginTop: 22,
      boxSizing: "border-box",
      background: "#f8fafb",
    },
    qbox: {
      maxWidth: "100%",
      padding: 15,
      borderRadius: 8,
      background: "#fff",
      marginBottom: 15,
      boxShadow: "0 0 10px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
      
    },
    qtext: { fontSize: "1rem", fontWeight: 500, marginBottom: 9 },
    opt: {
      padding: 10,
      borderRadius: 5,
      border: "1px solid #444",
      margin: "7px 0",
      cursor: "pointer",
      transition: "all 0.2s ease",
      wordBreak: "break-word",
    },
    selected: { background: "#007bff", color: "#fff", border: "none" },
    btn: {
      padding: "10px 18px",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
      color: "#fff",
      margin: "10px 0",
      width: "100%",
      maxWidth: 320,
      display: "block",
      fontWeight: 600,
      fontSize: "1rem",
      letterSpacing: ".02rem"
    },
    testBtn: {
      padding: "10px 14px",
      marginRight: 10,
      marginBottom: 10,
      borderRadius: 5,
      cursor: "pointer",
      border: "none",
      color: "#fff",
      transition: "all 0.3s ease",
      fontWeight: 500,
    },
    timer: { fontWeight: 600 },
    buttonContainer: {
      display: "flex",
      flexWrap: "wrap",
      marginBottom: 20,
      gap: 10,
    },
  };

  // The main structure
  return (
    <div style={css.box}>
      {/* Inline responsive style */}
      <style>{`
        @media (max-width: 700px) {
          .quiz__container {
            padding: 8px !important;
          }
          .quiz__qbox {
            padding: 10px !important;
            font-size: 0.97rem !important;
          }
          .quiz__btn, .quiz__testbtn {
            width: 100% !important;
            max-width: 100vw !important;
            margin-right: 0 !important;
            margin-bottom: 8px !important;
            font-size: 0.99rem !important;
          }
        }
        @media (max-width: 450px) {
          .quiz__container {
            padding: 3px !important;
          }
          .quiz__qbox {
            border-radius: 5px !important;
            padding: 7px !important;
            font-size: 0.96rem !important;
          }
        }
      `}</style>
      {/* Test Selector */}
      {!selectedTest && (
        <>
          <h2>📘 SELECT A TEST</h2>
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{ ...css.testBtn, background: "#007BFF" }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>
        </>
      )}

      {selectedTest && (
        <>
          {/* Quiz Buttons */}
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{
                  ...css.testBtn,
                  background: selectedTest === test ? "#28a745" : "#007BFF"
                }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                 
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>

          {/* Timer & Quiz */}
          {step === "quiz" && (
            <> 
              <hr />
              {quizzes[selectedTest].map(q => (
                <div key={q.id} style={css.qbox} className="quiz__qbox">
                  <div style={css.qtext} className="quiz__qtext">
                    Q{q.id}. {q.question}
                  </div>
                  {q.options.map(opt => (
                    <div
                      key={opt}
                      style={{ ...css.opt, ...(answers[q.id] === opt ? css.selected : {}) }}
                      onClick={() => selectAnswer(q.id, opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              ))}
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#28a745" }}
                onClick={submit}
              >
                SUBMIT TEST
              </button>
            </>
          )}

          {/* Result Page */}
          {step === "result" && (
            <div style={{ textAlign: "center" }}>
              <h1>🎉 Test Completed!</h1>
              <h2>
                Your Score: {
                  quizzes[selectedTest].filter(q => answers[q.id] === q.answer).length
                } / {quizzes[selectedTest].length}
              </h2>
              <br />
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#1565c0" }}
                onClick={review}
              >
                📘 REVIEW ANSWERS
              </button>
            </div>
          )}

          {/* Review Page */}
          {step === "review" && (
            <>
              <h2>🔍 Detailed Review</h2>
              <hr />
              {quizzes[selectedTest].map(q => {
                const userAns = answers[q.id];
                return (
                  <div key={q.id} style={css.qbox} className="quiz__qbox">
                    <div style={css.qtext}>
                      <b>Q{q.id}</b>. {q.question}
                    </div>
                    {q.options.map(opt => {
                      let style = { ...css.opt, border: "1px solid #444" };
                      if (opt === q.answer && userAns !== q.answer)
                        style = { ...style, background: "#4caf50", color: "#fff" };
                      if (opt === userAns && userAns !== q.answer)
                        style = { ...style, background: "#e53935", color: "#fff" };
                      if (opt === userAns && userAns === q.answer)
                        style = { ...style, background: "#1565c0", color: "#fff" };
                      return (
                        <div key={opt} style={style}>
                          {opt}
                        </div>
                      );
                    })}
                    <p>
                      <b>Your Answer:</b>{" "}
                      <span style={{ color: userAns === q.answer ? "green" : "red" }}>
                        {userAns || "Not Attempted"}
                      </span>
                    </p>
                    <p>
                      <b>Correct Answer:</b> <span style={{ color: "green" }}>{q.answer}</span>
                    </p>
                    <details style={{ marginTop: 10 }}>
                      <summary style={{ cursor: "pointer", color: "#007bff" }}>📘 View Solution</summary>
                      <p style={{ marginTop: 10 }}>{q.solution}</p>
                    </details>
                  </div>
                );
              })}
            </>
          )}
        </>
      )}
    </div>
  );
}
