import { useState, useEffect, useRef } from "react";
import { questionBank } from "../data/questions";
import { styles } from "../styles/styles";

const loadSavedSession = () => {
  const raw = localStorage.getItem("ent211_active_session");
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (!parsed.isComplete && parsed.questions?.length > 0) {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
};

export default function ENT211Simulator() {
  // Application State Engines
  const [quizStarted, setQuizStarted] = useState(() => !!loadSavedSession());
  const [quizConfig, setQuizConfig] = useState({
    volume: 10,
    time: 15,
    mode: "sequential", // sequential vs random
  });
  const [activeSession, setActiveSession] = useState(
    loadSavedSession() || {
      questions: [],
      currentIndex: 0,
      answers: {},
      flags: {},
      timeRemaining: 0, // in seconds
      isComplete: false,
      startTime: null,
    },
  );
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("ent211_history");
    return saved ? JSON.parse(saved) : [];
  });

  const timerRef = useRef(null);
  const recordIdRef = useRef(0);

  // Sync state data to local storage structures for state saving
  useEffect(() => {
    if (quizStarted && !activeSession.isComplete) {
      localStorage.setItem(
        "ent211_active_session",
        JSON.stringify(activeSession),
      );
    }
  }, [activeSession, quizStarted]);

  useEffect(() => {
    localStorage.setItem("ent211_history", JSON.stringify(history));
  }, [history]);

  // Core Timer Countdown Logic Loop
  useEffect(() => {
    if (
      quizStarted &&
      !activeSession.isComplete &&
      activeSession.timeRemaining > 0
    ) {
      timerRef.current = setInterval(() => {
        setActiveSession((prev) => {
          if (prev.timeRemaining <= 1) {
            clearInterval(timerRef.current);
            return { ...prev, timeRemaining: 0, isComplete: true };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [quizStarted, activeSession.isComplete, activeSession.timeRemaining]);

  // Handle configuration changes
  const handleConfigChange = (field, value) => {
    setQuizConfig((prev) => ({ ...prev, [field]: value }));
  };

  // Trigger test setup sequence
  const startExamEngine = (focusMode = false) => {
    let baseVolume = quizConfig.volume;
    let baseTime = quizConfig.time;
    let selectedQuestions = [...questionBank];

    if (focusMode) {
      // Simulate real university CA: 20 targeted items, 15 minutes allocation window
      baseVolume = 20;
      baseTime = 15;
    }

    // Limit pool based on database availability bounds
    if (baseVolume > questionBank.length) baseVolume = questionBank.length;

    if (quizConfig.mode === "random" || focusMode) {
      selectedQuestions.sort(() => Math.random() - 0.5);
    }

    selectedQuestions = selectedQuestions.slice(0, baseVolume);

    const initialSession = {
      questions: selectedQuestions,
      currentIndex: 0,
      answers: {},
      flags: {},
      timeRemaining: baseTime * 60,
      isComplete: false,
      startTime: Date.now(),
    };

    setActiveSession(initialSession);
    setQuizStarted(true);
  };

  // Test action mechanics
  const handleSelectOption = (optionChar) => {
    const activeQuestion = activeSession.questions[activeSession.currentIndex];
    setActiveSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [activeQuestion.id]: optionChar },
    }));
  };

  const toggleFlag = () => {
    const activeQuestion = activeSession.questions[activeSession.currentIndex];
    setActiveSession((prev) => ({
      ...prev,
      flags: {
        ...prev.flags,
        [activeQuestion.id]: !prev.flags[activeQuestion.id],
      },
    }));
  };

  // Compile results metrics and archive session data
  const processSubmission = () => {
    clearInterval(timerRef.current);

    // Evaluate correctness scores metrics
    let correctCounter = 0;
    const topicBreakdown = {};

    activeSession.questions.forEach((q) => {
      const userAns = activeSession.answers[q.id];
      const isCorrect = userAns === q.correct;

      if (isCorrect) correctCounter++;

      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { total: 0, correct: 0 };
      }

      topicBreakdown[q.topic].total++;
      if (isCorrect) topicBreakdown[q.topic].correct++;
    });

    const timeUsedSeconds = quizConfig.time * 60 - activeSession.timeRemaining;
    const percentage = Math.round(
      (correctCounter / activeSession.questions.length) * 100,
    );
    const now = new Date();
    const recordId = ++recordIdRef.current;

    const historyRecord = {
      id: recordId,
      date:
        now.toLocaleDateString() +
        " " +
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      totalQuestions: activeSession.questions.length,
      correct: correctCounter,
      incorrect: activeSession.questions.length - correctCounter,
      scorePercentage: percentage,
      timeElapsed: formatTimeDisplay(timeUsedSeconds),
      breakdown: topicBreakdown,
    };

    setHistory((prev) => [historyRecord, ...prev].slice(0, 10)); // Maintain historical progress records window limit

    setActiveSession((prev) => ({ ...prev, isComplete: true }));

    localStorage.removeItem("ent211_active_session");
  };

  // Utilities
  const formatTimeDisplay = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const calculateRunningAverage = () => {
    if (history.length === 0) return 0;
    const itemsToAverage = history.slice(0, 5);
    const sum = itemsToAverage.reduce(
      (acc, curr) => acc + curr.scorePercentage,
      0,
    );
    return Math.round(sum / itemsToAverage.length);
  };

  // Pre-quiz control console view layout components
  if (!quizStarted) {
    return (
      <div className="ent211-app" style={styles.appContainer}>
        <header className="ent211-header" style={styles.header}>
          <h1 style={styles.mainTitle}>ENT 211 Simulator Platform</h1>
          <p style={styles.subSubtitle}>
            Centre for Entrepreneurship and Innovation | University of Ibadan
          </p>
        </header>

        <div className="ent211-dashboard-grid" style={styles.dashboardGrid}>
          {/* CONTROL CONSOLE BLOCK */}
          <div className="ent211-panel-card" style={styles.panelCard}>
            <h2 style={styles.panelTitle}>Quiz Engine Control Panel</h2>

            <div style={styles.controlGroup}>
              <label style={styles.controlLabel}>
                Select Test Question Pool Count:
              </label>
              <select
                value={quizConfig.volume}
                onChange={(e) =>
                  handleConfigChange("volume", parseInt(e.target.value))
                }
                className="ent211-select"
                style={styles.dropdown}
              >
                <option value={5}>5 Sample High-Yield Questions</option>
                <option value={10}>10 Focused Practice Questions</option>
                <option value={20}>
                  20 Targeted Continuous Assessment Questions
                </option>
                <option value={25}>25 Full Core Simulation Matrix</option>
              </select>
            </div>

            <div style={styles.controlGroup}>
              <label style={styles.controlLabel}>
                Set Timer Limit (Minutes):
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={quizConfig.time}
                onChange={(e) =>
                  handleConfigChange("time", parseInt(e.target.value) || 1)
                }
                className="ent211-number-input"
                style={styles.inputNumber}
              />
            </div>

            <div style={styles.controlGroup}>
              <label style={styles.controlLabel}>
                Navigation Sequencing Mode:
              </label>
              <div className="ent211-radio-block" style={styles.radioBlock}>
                <label className="ent211-radio-label" style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="mode"
                    value="sequential"
                    checked={quizConfig.mode === "sequential"}
                    onChange={() => handleConfigChange("mode", "sequential")}
                  />
                  Sequential Course Outline Flow
                </label>
                <label className="ent211-radio-label" style={styles.radioLabel}>
                  <input
                    type="radio"
                    name="mode"
                    value="random"
                    checked={quizConfig.mode === "random"}
                    onChange={() => handleConfigChange("mode", "random")}
                  />
                  Randomized Exam Shuffling Matrix
                </label>
              </div>
            </div>

            <button
              onClick={() => startExamEngine(false)}
              className="ent211-primary-button"
              style={styles.btnPrimary}
            >
              Spin Up Custom Study Session
            </button>

            <div
              style={{
                margin: "15px 0",
                textAlign: "center",
                fontWeight: "bold",
                color: "#666",
              }}
            >
              OR
            </div>

            <button
              onClick={() => startExamEngine(true)}
              className="ent211-accent-button"
              style={styles.btnAccent}
            >
              ⚡ Launch Lecturer CA Focus Mode (20 Qs / 15 Mins)
            </button>
          </div>

          {/* ANALYTICS TRACKING HISTORY BOARD */}
          <div className="ent211-panel-card" style={styles.panelCard}>
            <h2 style={styles.panelTitle}>Performance Tracking Dashboard</h2>

            {history.length === 0 ? (
              <div style={styles.emptyState}>
                No test data tracked yet. Complete an attempt to update tracking
                records.
              </div>
            ) : (
              <div>
                <div
                  className="ent211-metric-summary-row"
                  style={styles.metricSummaryRow}
                >
                  <div className="ent211-metric-box" style={styles.metricBox}>
                    <div style={styles.metricValue}>
                      {calculateRunningAverage()}%
                    </div>
                    <div style={styles.metricLabel}>
                      Running Average Score (Last 5 Tests)
                    </div>
                  </div>
                  <div className="ent211-metric-box" style={styles.metricBox}>
                    <div style={styles.metricValue}>{history.length}</div>
                    <div style={styles.metricLabel}>Sessions Logged</div>
                  </div>
                </div>

                <h3 style={styles.sectionSubTitle}>
                  Historical Progression Vector
                </h3>

                <div className="ent211-history-list" style={styles.historyList}>
                  {history.slice(0, 5).map((attempt, index) => (
                    <div
                      key={attempt.id}
                      className="ent211-history-row"
                      style={styles.historyRow}
                    >
                      <div>
                        <span style={styles.historyIndex}>
                          Attempt #{history.length - index}
                        </span>
                        <div
                          className="ent211-history-date"
                          style={styles.historyDate}
                        >
                          {attempt.date} ({attempt.timeElapsed} used)
                        </div>
                      </div>
                      <div
                        className="ent211-history-badge"
                        style={{
                          ...styles.historyBadge,
                          backgroundColor:
                            attempt.scorePercentage >= 70
                              ? "#e6f4ea"
                              : "#fce8e6",
                          color:
                            attempt.scorePercentage >= 70
                              ? "#137333"
                              : "#c5221f",
                        }}
                      >
                        {attempt.scorePercentage}% Score ({attempt.correct}/
                        {attempt.totalQuestions})
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Active runtime dashboard views mapping data components
  const activeQuestion = activeSession.questions[activeSession.currentIndex];
  const totalQuestionsCount = activeSession.questions.length;
  const isFlagged = activeSession.flags[activeQuestion.id];
  const currentSelection = activeSession.answers[activeQuestion.id];

  return (
    <div className="ent211-app" style={styles.appContainer}>
      <header className="ent211-runtime-header" style={styles.runtimeHeader}>
        <div>
          <span style={styles.topicTag}>{activeQuestion.topic}</span>
          <h2 style={styles.activeQuestionMeta}>
            Question {activeSession.currentIndex + 1} of {totalQuestionsCount}
          </h2>
        </div>

        {/* ACTIVE TIMER METRIC BLOCK */}
        <div
          className="ent211-timer-container"
          style={{
            ...styles.timerContainer,
            backgroundColor:
              activeSession.timeRemaining <= 60 ? "#fce8e6" : "#f1f3f4",
            color: activeSession.timeRemaining <= 60 ? "#c5221f" : "#3c4043",
          }}
        >
          <span
            style={{ fontSize: "12px", fontWeight: "normal", display: "block" }}
          >
            TIME REMAINING
          </span>
          <span
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              fontFamily: "monospace",
            }}
          >
            {formatTimeDisplay(activeSession.timeRemaining)}
          </span>
        </div>
      </header>

      {/* MID SECTION: TEST EXAM MAIN INTERFACE OR ANALYTICS ENGINE DISPLAY */}
      {!activeSession.isComplete ? (
        <div className="ent211-quiz-body" style={styles.quizBody}>
          <div className="ent211-question-card" style={styles.questionCard}>
            <div style={styles.questionText}>{activeQuestion.question}</div>

            <div className="ent211-options-list" style={styles.optionsList}>
              {activeQuestion.options.map((opt) => {
                const optChar = opt.charAt(0);
                const isSelected = currentSelection === optChar;

                return (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(optChar)}
                    className="ent211-option-button"
                    style={{
                      ...styles.optionButton,
                      backgroundColor: isSelected ? "#e8f0fe" : "#fff",
                      borderColor: isSelected ? "#1a73e8" : "#dadce0",
                      fontWeight: isSelected ? "bold" : "normal",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RUNTIME UTILITIES FOOTER */}
          <div
            className="ent211-runtime-controls"
            style={styles.runtimeControls}
          >
            <button
              onClick={toggleFlag}
              className="ent211-secondary-button"
              style={{
                ...styles.btnSecondary,
                backgroundColor: isFlagged ? "#fef7e0" : "#fff",
                borderColor: isFlagged ? "#f9ab00" : "#dadce0",
                color: isFlagged ? "#b06000" : "#3c4043",
              }}
            >
              {isFlagged ? "★ Flagged for Review" : "☆ Flag for Review"}
            </button>

            <div
              className="ent211-navigation-cluster"
              style={styles.navigationCluster}
            >
              <button
                disabled={activeSession.currentIndex === 0}
                onClick={() =>
                  setActiveSession((prev) => ({
                    ...prev,
                    currentIndex: prev.currentIndex - 1,
                  }))
                }
                className="ent211-secondary-button"
                style={styles.btnSecondary}
              >
                Previous Question
              </button>

              {activeSession.currentIndex < totalQuestionsCount - 1 ? (
                <button
                  onClick={() =>
                    setActiveSession((prev) => ({
                      ...prev,
                      currentIndex: prev.currentIndex + 1,
                    }))
                  }
                  className="ent211-primary-small-button"
                  style={styles.btnPrimarySmall}
                >
                  Next Item
                </button>
              ) : (
                <button
                  onClick={processSubmission}
                  className="ent211-submit-button"
                  style={styles.btnSubmit}
                >
                  Submit Exam Paper
                </button>
              )}
            </div>
          </div>

          {/* BOTTOM NAVIGATION ELEMENT MATRIX GRID */}
          <div className="ent211-matrix-footer" style={styles.matrixFooter}>
            <h4 style={styles.matrixTitle}>Question Tracking Deck Matrix</h4>

            <div className="ent211-matrix-grid" style={styles.matrixGrid}>
              {activeSession.questions.map((q, idx) => {
                const questionAnswered = !!activeSession.answers[q.id];
                const questionFlagged = !!activeSession.flags[q.id];
                const isCurrent = idx === activeSession.currentIndex;

                let tileBg = "#f1f3f4";
                let tileColor = "#3c4043";

                if (isCurrent) {
                  tileBg = "#1a73e8";
                  tileColor = "#fff";
                } else if (questionFlagged) {
                  tileBg = "#fef7e0";
                  tileColor = "#b06000";
                } else if (questionAnswered) {
                  tileBg = "#e6f4ea";
                  tileColor = "#137333";
                }

                let borderStyle = "1px solid #dadce0";
                if (isCurrent) {
                  borderStyle = "2px solid #1a73e8";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() =>
                      setActiveSession((prev) => ({
                        ...prev,
                        currentIndex: idx,
                      }))
                    }
                    className="ent211-matrix-tile"
                    style={{
                      ...styles.matrixTile,
                      backgroundColor: tileBg,
                      color: tileColor,
                      border: borderStyle,
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ========================================== 
           POST-EXAM PERFORMANCE REVIEW ANALYTICS DASHBOARD VIEW 
           ========================================== */
        <div
          className="ent211-results-dashboard"
          style={styles.resultsDashboard}
        >
          <div className="ent211-summary-banner" style={styles.summaryBanner}>
            <h2 style={styles.bannerText}>
              Session Analysis Evaluated Successfully
            </h2>
            <p>UI Exam Room Simulation Archive Records logged securely.</p>
          </div>

          {/* MAIN PERCENTAGES NUMERIC OVERVIEW CARDS */}
          {(() => {
            const latestRun = history[0] || {};

            return (
              <div>
                <div
                  className="ent211-metric-summary-row"
                  style={styles.metricSummaryRow}
                >
                  <div className="ent211-metric-box" style={styles.metricBox}>
                    <div
                      style={{
                        ...styles.metricValue,
                        color:
                          latestRun.scorePercentage >= 70
                            ? "#137333"
                            : "#c5221f",
                      }}
                    >
                      {latestRun.scorePercentage}%
                    </div>
                    <div style={styles.metricLabel}>Calculated Raw Score</div>
                  </div>

                  <div className="ent211-metric-box" style={styles.metricBox}>
                    <div style={styles.metricValue}>
                      {latestRun.correct} / {latestRun.totalQuestions}
                    </div>
                    <div style={styles.metricLabel}>
                      Correct Explanations Verified
                    </div>
                  </div>

                  <div className="ent211-metric-box" style={styles.metricBox}>
                    <div style={styles.metricValue}>
                      {latestRun.timeElapsed}
                    </div>
                    <div style={styles.metricLabel}>
                      Total Time Duration Expended
                    </div>
                  </div>
                </div>

                {/* MODULE-BASED BREAKDOWN GRAPH SECTIONS */}
                <div className="ent211-panel-card" style={styles.panelCard}>
                  <h3 style={styles.panelCardHeader}>
                    Per-Topic Course Outlines Performance Breakdown
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#666",
                      marginBottom: "15px",
                    }}
                  >
                    Identify target deficiencies across lecture sets quickly
                    before Monday morning.
                  </p>

                  <div>
                    {Object.entries(latestRun.breakdown || {}).map(
                      ([topic, data]) => {
                        const topicPct = Math.round(
                          (data.correct / data.total) * 100,
                        );

                        return (
                          <div key={topic} style={styles.topicMeterRow}>
                            <div
                              className="ent211-topic-meter-meta"
                              style={styles.topicMeterMeta}
                            >
                              <span style={styles.topicMeterName}>{topic}</span>
                              <span style={styles.topicMeterValues}>
                                {data.correct}/{data.total} ({topicPct}%)
                              </span>
                            </div>

                            <div style={styles.meterTrack}>
                              <div
                                style={{
                                  ...styles.meterFill,
                                  width: `${topicPct}%`,
                                  backgroundColor:
                                    topicPct >= 70
                                      ? "#34a853"
                                      : topicPct >= 45
                                        ? "#fbbc04"
                                        : "#ea4335",
                                }}
                              />
                            </div>
                          </div>
                        );
                      },
                    )}
                  </div>
                </div>

                {/* SEPARATE CORRECTIONS ENGINE VIEW TABS BOX */}
                <div className="ent211-panel-card" style={styles.panelCard}>
                  <h3 style={styles.panelCardHeader}>
                    Comprehensive Exam Correction Script Engine
                  </h3>

                  {/* FAILED / INCORRECT PORTFOLIO BLOCK SECTION */}
                  <div style={{ marginBottom: "30px" }}>
                    <h4
                      style={{
                        ...styles.sectionSubTitle,
                        color: "#c5221f",
                        borderBottom: "2px solid #fce8e6",
                        paddingBottom: "5px",
                      }}
                    >
                      🚨 Incorrect Attempts / Conceptual Deficiencies (
                      {latestRun.incorrect})
                    </h4>

                    {latestRun.incorrect === 0 ? (
                      <p style={styles.cleanStateText}>
                        Excellent calibration! Zero structural logic flaws
                        discovered.
                      </p>
                    ) : (
                      activeSession.questions.map((q, i) => {
                        const userAns = activeSession.answers[q.id];

                        if (userAns === q.correct) return null;

                        return (
                          <div
                            key={q.id}
                            className="ent211-correction-record"
                            style={styles.correctionRecordBox}
                          >
                            <div
                              className="ent211-correction-question-title"
                              style={styles.correctionQuestionTitle}
                            >
                              Q{i + 1}: {q.question}
                            </div>

                            <div
                              className="ent211-correction-options-stack"
                              style={styles.correctionOptionsStack}
                            >
                              {q.options.map((opt) => (
                                <div
                                  key={opt}
                                  style={{
                                    fontSize: "13px",
                                    padding: "4px 8px",
                                    borderRadius: "4px",
                                    margin: "2px 0",
                                    backgroundColor: opt.startsWith(q.correct)
                                      ? "#e6f4ea"
                                      : opt.startsWith(userAns)
                                        ? "#fce8e6"
                                        : "transparent",
                                    fontWeight:
                                      opt.startsWith(q.correct) ||
                                      opt.startsWith(userAns)
                                        ? "bold"
                                        : "normal",
                                    color: opt.startsWith(q.correct)
                                      ? "#137333"
                                      : opt.startsWith(userAns)
                                        ? "#c5221f"
                                        : "#333",
                                  }}
                                >
                                  {opt}
                                </div>
                              ))}
                            </div>

                            <div style={styles.correctionInsightPanel}>
                              <strong>UI Course Blueprint Context:</strong>{" "}
                              {q.insight}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* SUCCESSFULLY VERIFIED CORRECT BLOCK SECTION */}
                  <div>
                    <h4
                      style={{
                        ...styles.sectionSubTitle,
                        color: "#137333",
                        borderBottom: "2px solid #e6f4ea",
                        paddingBottom: "5px",
                      }}
                    >
                      ✓ Correct Baseline Validations ({latestRun.correct})
                    </h4>

                    {latestRun.correct === 0 ? (
                      <p style={styles.cleanStateText}>
                        Zero correct answers generated during this baseline
                        trial tracker index.
                      </p>
                    ) : (
                      activeSession.questions.map((q, i) => {
                        const userAns = activeSession.answers[q.id];

                        if (userAns !== q.correct) return null;

                        return (
                          <div key={q.id} style={styles.correctionRecordBox}>
                            <div
                              className="ent211-correction-question-title"
                              style={styles.correctionQuestionTitle}
                            >
                              Q{i + 1}: {q.question}
                            </div>

                            <div style={styles.correctionOptionsStack}>
                              {q.options.map((opt) => (
                                <div
                                  key={opt}
                                  style={{
                                    fontSize: "13px",
                                    padding: "4px 8px",
                                    borderRadius: "4px",
                                    margin: "2px 0",
                                    backgroundColor: opt.startsWith(q.correct)
                                      ? "#e6f4ea"
                                      : "transparent",
                                    fontWeight: opt.startsWith(q.correct)
                                      ? "bold"
                                      : "normal",
                                    color: opt.startsWith(q.correct)
                                      ? "#137333"
                                      : "#333",
                                  }}
                                >
                                  {opt}
                                </div>
                              ))}
                            </div>

                            <div style={styles.correctionInsightPanel}>
                              <strong>UI Course Blueprint Context:</strong>{" "}
                              {q.insight}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div
                  className="ent211-return-wrap"
                  style={{ textAlign: "center", marginTop: "30px" }}
                >
                  <button
                    onClick={() => setQuizStarted(false)}
                    className="ent211-primary-button"
                    style={styles.btnPrimary}
                  >
                    Return to Control Panel Dashboard
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
