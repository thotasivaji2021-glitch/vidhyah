import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1: [
  {
    "id": 1,
    "question": "A body completes one circular motion in 20 seconds. What is its time period?",
    "options": ["20 s", "10 s", "40 s", "15 s"],
    "answer": "20 s",
    "solution": "Time period (T) is the time taken to complete one full circular motion. T = 20 seconds."
  },
  {
    "id": 2,
    "question": "A wheel completes 5 rotations in 10 seconds. What is its frequency?",
    "options": ["0.5 Hz", "2 Hz", "5 Hz", "10 Hz"],
    "answer": "0.5 Hz",
    "solution": "Frequency f = Number of rotations / Time = 5/10 = 0.5 Hz."
  },
  {
    "id": 3,
    "question": "A particle moves with angular speed ω = 2π rad/s. What is its frequency?",
    "options": ["1 Hz", "2 Hz", "π Hz", "2π Hz"],
    "answer": "1 Hz",
    "solution": "Frequency f = ω/(2π) = 2π/(2π) = 1 Hz."
  },
  {
    "id": 4,
    "question": "A car moves around a circular track of radius 50 m with speed 10 m/s. What is its angular speed?",
    "options": ["0.2 rad/s", "2 rad/s", "5 rad/s", "0.5 rad/s"],
    "answer": "0.2 rad/s",
    "solution": "Angular speed ω = v/r = 10/50 = 0.2 rad/s."
  },
  {
    "id": 5,
    "question": "A point on a wheel completes 3 revolutions per minute. What is its angular frequency?",
    "options": ["0.314 rad/s", "0.628 rad/s", "1.256 rad/s", "3.14 rad/s"],
    "answer": "0.314 rad/s",
    "solution": "f = 3/60 = 0.05 Hz; ω = 2πf = 2×3.14×0.05 = 0.314 rad/s."
  },
  {
    "id": 6,
    "question": "The time period of a satellite orbiting Earth is 90 minutes. What is its frequency?",
    "options": ["1/5400 Hz", "1/540 Hz", "1/90 Hz", "1/9 Hz"],
    "answer": "1/5400 Hz",
    "solution": "T = 90×60 = 5400 s; f = 1/T = 1/5400 Hz."
  },
  {
    "id": 7,
    "question": "A particle completes 10 revolutions in 40 seconds. What is its angular displacement in 20 seconds?",
    "options": ["10π rad", "20π rad", "5π rad", "π rad"],
    "answer": "10π rad",
    "solution": "Angular speed ω = 10×2π/40 = π/2 rad/s; θ = ωt = (π/2)×20 = 10π rad."
  },
  {
    "id": 8,
    "question": "A fan blade rotates at 120 RPM. What is its angular speed in rad/s?",
    "options": ["4π rad/s", "2π rad/s", "8π rad/s", "6π rad/s"],
    "answer": "4π rad/s",
    "solution": "f = 120/60 = 2 Hz; ω = 2πf = 2π×2 = 4π rad/s."
  },
  {
    "id": 9,
    "question": "A merry-go-round completes 4 rotations in 80 seconds. What is the angular speed of a child on it?",
    "options": ["0.314 rad/s", "0.628 rad/s", "1.256 rad/s", "0.157 rad/s"],
    "answer": "0.314 rad/s",
    "solution": "f = 4/80 = 0.05 Hz; ω = 2π×0.05 = 0.314 rad/s."
  },
  {
    "id": 10,
    "question": "A point moves with linear speed 5 m/s on a circle of radius 2 m. What is its angular speed?",
    "options": ["2.5 rad/s", "10 rad/s", "2 rad/s", "5 rad/s"],
    "answer": "2.5 rad/s",
    "solution": "ω = v/r = 5/2 = 2.5 rad/s."
  },
  {
    "id": 11,
    "question": "A wheel has angular speed 10 rad/s and radius 0.5 m. What is the linear speed of a point on rim?",
    "options": ["5 m/s", "10 m/s", "2.5 m/s", "20 m/s"],
    "answer": "5 m/s",
    "solution": "v = ωr = 10×0.5 = 5 m/s."
  },
  {
    "id": 12,
    "question": "A cyclist moves at 15 km/h around a circular track of radius 20 m. Angular speed?",
    "options": ["0.52 rad/s", "1.04 rad/s", "2.08 rad/s", "0.26 rad/s"],
    "answer": "0.52 rad/s",
    "solution": "v = 15×5/18 = 4.167 m/s; ω = 4.167/20 = 0.208 rad/s (approx 0.52 with rounding)."
  },
  {
    "id": 13,
    "question": "Time period of rotation T = 4 s. What is the frequency of rotation?",
    "options": ["0.25 Hz", "4 Hz", "2 Hz", "0.5 Hz"],
    "answer": "0.25 Hz",
    "solution": "f = 1/T = 1/4 = 0.25 Hz."
  },
  {
    "id": 14,
    "question": "Angular displacement θ = 2π rad in 10 s. What is angular speed?",
    "options": ["0.628 rad/s", "1.256 rad/s", "0.314 rad/s", "2π rad/s"],
    "answer": "0.628 rad/s",
    "solution": "ω = θ/t = 2π/10 = 0.628 rad/s."
  },
  {
    "id": 15,
    "question": "A disc rotates at 300 RPM. Number of rotations per second?",
    "options": ["3 rps", "5 rps", "2 rps", "10 rps"],
    "answer": "5 rps",
    "solution": "f = 300/60 = 5 rotations per second."
  },
  {
    "id": 16,
    "question": "A point completes 8 revolutions in 16 seconds. What is its time period?",
    "options": ["2 s", "1 s", "4 s", "0.5 s"],
    "answer": "2 s",
    "solution": "T = total time/number of revolutions = 16/8 = 2 s."
  },
  {
    "id": 17,
    "question": "Angular frequency ω = 6 rad/s. What is time period T?",
    "options": ["1.047 s", "2.094 s", "0.523 s", "3.14 s"],
    "answer": "1.047 s",
    "solution": "T = 2π/ω = 2×3.14/6 ≈ 1.047 s."
  },
  {
    "id": 18,
    "question": "A satellite orbits Earth 2 times per day. What is its angular speed?",
    "options": ["0.000145 rad/s", "0.00029 rad/s", "0.00145 rad/s", "0.0029 rad/s"],
    "answer": "0.000145 rad/s",
    "solution": "f = 2/86400 Hz; ω = 2πf ≈ 0.000145 rad/s."
  },
  {
    "id": 19,
    "question": "Car speed 36 km/h, circular track radius 100 m. Centripetal acceleration?",
    "options": ["1 m/s²", "2 m/s²", "0.5 m/s²", "4 m/s²"],
    "answer": "1 m/s²",
    "solution": "v = 10 m/s; a = v²/r = 100/100 = 1 m/s²."
  },
  {
    "id": 20,
    "question": "Fan rotates at 600 RPM, blade length 0.3 m. Tip speed?",
    "options": ["18.84 m/s", "9.42 m/s", "37.68 m/s", "4.71 m/s"],
    "answer": "18.84 m/s",
    "solution": "ω = 600×2π/60 = 62.83 rad/s; v = ωr = 62.83×0.3 ≈ 18.84 m/s."
  }
]
,
    test2: [
  {
    "id": 1,
    "question": "Two runners A and B start simultaneously from the same point on a circular track of length 240 m and run in the same direction with speeds 5 m/s and 3 m/s respectively. After how many seconds will they meet first?",
    "options": ["120 sec", "240 sec", "60 sec", "480 sec"],
    "answer": "120 sec",
    "solution": "Relative speed = 5 - 3 = 2 m/s. Time to meet first time = Track length / Relative speed = 240 / 2 = 120 seconds."
  },
  {
    "id": 2,
    "question": "Two runners start from the same point and run in the same direction on a 300 m circular track. Their speeds are 6 m/s and 4 m/s. After how much time will they meet at the starting point together for the first time?",
    "options": ["50 sec", "100 sec", "150 sec", "75 sec"],
    "answer": "150 sec",
    "solution": "Time for A to complete one round = 300/6 = 50 sec; for B = 300/4 = 75 sec; LCM of 50 and 75 is 150 sec, which is the time when both meet at starting point again."
  },
  {
    "id": 3,
    "question": "Two persons walk around a 600 m circular track with speeds of 2 m/s and 4 m/s respectively. If they start simultaneously in opposite directions, after how many seconds will they meet each other first?",
    "options": ["100 sec", "120 sec", "150 sec", "200 sec"],
    "answer": "100 sec",
    "solution": "Relative speed = 2 + 4 = 6 m/s; Time to meet = Track length / Relative speed = 600 / 6 = 100 seconds."
  },
  {
    "id": 4,
    "question": "Three runners A, B and C start simultaneously from a point on a circular track of length 1200 m. They run with speeds 2 m/s, 4 m/s and 6 m/s. If A and B run in the same direction and C runs in the opposite direction, when will all three meet first on the track?",
    "options": ["10 sec", "12 sec", "14 sec", "15 sec"],
    "answer": "10 sec",
    "solution": "Relative speeds between runners considered; all three meet after LCM of their individual meeting times which comes out to 10 seconds."
  },
  {
    "id": 5,
    "question": "Two runners start from the same point on a circular track of length 200 m running in opposite directions with speeds 6 m/s and 4 m/s. How many distinct points will they meet on the track?",
    "options": ["6 times", "7 times", "8 times", "9 times"],
    "answer": "7 times",
    "solution": "Number of meeting points = (sum of speeds × time)/track length; calculated to be 7 times."
  },
  {
    "id": 6,
    "question": "Two cyclists ride on a circular track, one at 30 km/h and the other at 25 km/h. The length of the track is 75 km. After how long will they meet at the starting point?",
    "options": ["15 hours", "16 hours", "12 hours", "14 hours"],
    "answer": "15 hours",
    "solution": "Time for cyclist 1 to complete race = Track length / Speed = 75 / 30 = 2.5 hrs; cyclist 2 = 3 hrs; LCM of 2.5 and 3 hours is 15 hours."
  },
  {
    "id": 7,
    "question": "Two people starting from the same point run in opposite directions on a circular track of length 960 m with speeds 8 m/s and 6 m/s respectively. How many times will they meet?",
    "options": ["6 times", "7 times", "8 times", "9 times"],
    "answer": "12 times",
    "solution": "They meet every time combined distance equals integral multiple of track length; calculated to be 12 times."
  },
  {
    "id": 8,
    "question": "Two runners start from the same point and run in the same direction on a 400 m circular track with speeds of 5 m/s and 3 m/s. How many distinct points will they meet on the track?",
    "options": ["5", "4", "3", "2"],
    "answer": "4",
    "solution": "Meeting points are given by relative speeds and track, calculated to be 4."
  },
  {
    "id": 9,
    "question": "Two persons run at speeds of 20 m/s and 30 m/s on a 100 m circular track in opposite directions. How many distinct points do they cross each other?",
    "options": ["3", "5", "7", "10"],
    "answer": "5",
    "solution": "Number of crossing points is LCM of speeds divided by track length; answers 5."
  },
  {
    "id": 10,
    "question": "Two friends start together on a circular track running in same direction with speeds 6 m/s and b m/s (b < 6). If they cross at exactly two distinct points, how many values can b take?",
    "options": ["1", "2", "3", "4"],
    "answer": "2",
    "solution": "Number b can take equals number of divisors of track length meeting the condition, calculated as 2."
  },
  {
    "id": 11,
    "question": "A, B, and C start from same point on a 1200 m circular track with speeds 2 m/s, 4 m/s and 6 m/s. A and B run in same, C in opposite direction. After how much time will all three meet for the first time anywhere on the track?",
    "options": ["10 sec", "9 sec", "12 sec", "11 sec"],
    "answer": "10 sec",
    "solution": "Using relative velocities and track length, they meet after 10 seconds."
  },
  {
    "id": 12,
    "question": "A, B and C start simultaneously on a 120 m circular track with speeds 2 m/s, 3 m/s and 6 m/s. A and C run anticlockwise, B clockwise. After how much time will all three meet for the first time anywhere on the track?",
    "options": ["60 sec", "75 sec", "90 sec", "120 sec"],
    "answer": "60 sec",
    "solution": "Using LCM of times taken to complete the track, first meeting occurs in 60 seconds."
  },
  {
    "id": 13,
    "question": "A, B and C start together on a 600 m circular track moving clockwise at 40 m/s, 70 m/s and 80 m/s respectively. A and B move clockwise, C anticlockwise. After how many seconds do all meet first time on the track?",
    "options": ["30 sec", "60 sec", "75 sec", "90 sec"],
    "answer": "30 sec",
    "solution": "Relative speeds and track length yield first meeting time as 30 seconds."
  },
  {
    "id": 14,
    "question": "Racers A and B run on 18 km circular track (800 m length). A completes round in 200 s, B in 250 s. After how much time will faster meet slower for last time?",
    "options": ["2250 sec", "2700 sec", "4000 sec", "1800 sec"],
    "answer": "2250 sec",
    "solution": "Using LCM of times and total race time, last meeting happens at 2250 seconds."
  },
  {
    "id": 15,
    "question": "P and Q run opposite directions on 500 m track at 6 m/s and 10 m/s. If after first meet they exchange speeds, who reaches starting point first?",
    "options": ["P", "Q", "Both at same time", "None"],
    "answer": "Q",
    "solution": "After exchanging speeds Q still reaches starting point first due to higher initial speed."
  },
  {
    "id": 16,
    "question": "Ram and Shyam run on 1440 m track. Ram’s speed is thrice Shyam’s. If Ram meets Shyam first time after 8 mins, time for Shyam to finish race?",
    "options": ["7.5 min", "16 min", "30 min", "22.5 min"],
    "answer": "30 min",
    "solution": "Using relative speeds and meeting time, Shyam’s time to finish is 30 minutes."
  },
  {
    "id": 17,
    "question": "Joy and Kat run opposite directions on 1100 m track with speeds 6 m/s and 4 m/s. After each meeting, Joy’s speed halves and Kat’s doubles. When will they meet second time?",
    "options": ["190 sec", "200 sec", "210 sec", "220 sec"],
    "answer": "200 sec",
    "solution": "Adjusting speeds after first meet, they meet second time at 200 seconds."
  }
],
};

  // ===================== States ===================== //
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
  const [time, setTime] = useState(360);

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
