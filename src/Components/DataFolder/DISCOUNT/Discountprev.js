import React, { useState } from "react";

export default function MCQQuestionPaper() {
  // ===================== MULTIPLE TESTS ===================== //
  const tests = {
    test1: [
      {
        id: 1,
        year: "SSC CGL 2022",
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
        answer: "Delhi",
        explanation:
          "Delhi has been the capital of India since 1911 and is the administrative center."
      },
      {
        id: 2,
        year: "SSC CHSL 2021",
        question: "5 × 6 = ?",
        options: ["25", "30", "35", "40"],
        answer: "30",
        explanation:
          "5 × 6 means adding 5 six times: 5+5+5+5+5+5 = 30."
      }
    ],
    test2: [
      {
        id: 3,
        year: "SSC CGL 2022",
        question: "Which is the largest ocean?",
        options: ["Indian", "Pacific", "Atlantic", "Arctic"],
        answer: "Pacific",
        explanation:
          "Pacific Ocean is the largest ocean on Earth."
      }
    ],
     test: [
      {
        id: 3,
        year: "SSC CGL 2022",
        question: "Which is the largest ocean?",
        options: ["Indian", "Pacific", "Atlantic", "Arctic"],
        answer: "Pacific",
        explanation:
          "Pacific Ocean is the largest ocean on Earth."
      }
    ]
  };

  const [activeTest, setActiveTest] = useState("test1");
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = tests[activeTest];

  const handleSelect = (qid, option) => {
    if (!submitted) {
      setSelected({ ...selected, [qid]: option });
    }
  };

  const score = questions.reduce(
    (acc, q) => acc + (selected[q.id] === q.answer ? 1 : 0),
    0
  );

  const switchTest = (test) => {
    setActiveTest(test);
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Previous year given questions</h2>

      {/* ===== Test Selector ===== */}
      <div style={styles.testBar}>
        {Object.keys(tests).map((test) => (
          <button
            key={test}
            onClick={() => switchTest(test)}
            style={{
              ...styles.testBtn,
              backgroundColor: activeTest === test ? "#1976d2" : "#fff",
              color: activeTest === test ? "#fff" : "#000"
            }}
          >
            {test.toUpperCase()}
          </button>
        ))}
      </div>

      {questions.map((q, index) => (
        <div key={q.id} style={styles.card}>
          {/* PYQ Highlight */}
          <span style={styles.pyqBadge}>PYQ · {q.year}</span>

          <p style={styles.question}>
            {index + 1}. {q.question}
          </p>

          {q.options.map((opt) => (
            <div
              key={opt}
              style={{
                ...styles.optionBox,
                backgroundColor:
                  selected[q.id] === opt ? "#e3f2fd" : "#fff",
                border:
                  submitted && opt === q.answer
                    ? "2px solid green"
                    : submitted && selected[q.id] === opt
                    ? "2px solid red"
                    : "1px solid #e79191ff"
              }}
              onClick={() => handleSelect(q.id, opt)}
            >
              {opt}
            </div>
          ))}

          {submitted && (
            <div style={styles.explanationBox}>
              <b>Correct Answer:</b> {q.answer}
              <p>
                <b>Explanation:</b> {q.explanation}
              </p>
            </div>
          )}
        </div>
      ))}

      {!submitted && (
        <button style={styles.submitBtn} onClick={() => setSubmitted(true)}>
          Submit Test
        </button>
      )}

      {submitted && (
        <div style={styles.scoreBox}>
          🎯 Score: {score} / {questions.length}
        </div>
      )}
    </div>
  );
}

// ===================== STYLES ===================== //
const styles = {
  container: {
    maxWidth: "750px",
   
    padding: "10px",
    fontFamily: "Arial",
    borderRadius: "12px",
    backgroundColor: "#fff"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight:"800"
  },
  testBar: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px"
  },
  testBtn: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid #1976d2",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
  },
  card: {
    
    marginBottom: "20px",
    borderRadius: "12px",
   
    backgroundColor: "#fafafa"
  },
  pyqBadge: {
    display: "inline-block",
    backgroundColor: "#e7d189ff",
    color: "#856404",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    marginBottom: "10px"
  },
  question: {
    fontSize: "16px",
    fontWeight: "bold",
   
  },
  optionBox: {
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  
  },
  explanationBox: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "#e3f2fd",
  
  },
  submitBtn: {
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#4CAF50",
    color: "#f4bdbdff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  
  },
  scoreBox: {
    marginTop: "20px",
    padding: "15px",
    textAlign: "center",
    fontSize: "18px",
    backgroundColor: "#e8f5e9",
    borderRadius: "10px",
    fontWeight: "bold",
    boxShadow: "0 3px 8px rgba(0,0,0,0.15)"
  }
};
