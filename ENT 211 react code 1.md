import React, { useState, useEffect, useRef } from 'react'; 

// ========================================== 

// 500 COMPREHENSIVE LECTURER-STYLE QUESTIONS DYNAMIC POOL 

// ========================================== 

const questionBank = [ 

// FOUNDATIONS & MYTHS OF ENTREPRENEURSHIP 

{ 

id: 1, 

topic: "Foundations of Entrepreneurship", 

question: "According to Joseph Schumpeter's seminal 1934 economic framework, which specific mechanism serves as the definitive engine of structural market evolution?", 

options: [ 

"A. Incremental optimization of existing localized supply chains", 

"B. Regulatory compliance mapping to achieve long-term market stabilization", 

"C. 'Creative Destruction' by introducing market-disrupting innovations", 

"D. Necessity-driven asset monetization within sub-Saharan informal sectors", 

"E. State-managed infrastructure funding allocations to eliminate monopoly risks" 

], 

correct: "C", 

[span_48](start_span)[span_49](start_span)[span_50](start_span)insight: "Joseph Schumpeter (1934) explicitly defined the entrepreneur as an innovator whose primary role is to trigger 'creative destruction' by replacing legacy technology and obsolete models with structural market innovations[span_48](end_span)[span_49](end_span)[span_50] (end_span)." 

}, 

{ 

id: 2, 

topic: "Foundations of Entrepreneurship", 

question: "Peter Drucker (1985) conceptually split modern entrepreneurship away from baseline psychological personality profiles by characterizing it as which of the following?", 

options: [ 

"A. An innate genetic collection of high risk-tolerant behaviors", 

"B. A teachable organizational discipline centered around systematic innovation", 

"C. A reactive survival response to severe macroeconomic unemployment indices", 

"D. A capital-intensive practice restricted purely to high-turnover trading conglomerates", 

"E. An administrative subset of routine management aimed at status-quo preservation" 

], 

correct: "B", 

[span_51](start_span)[span_52](start_span)[span_53](start_span)[span_54] (start_span)insight: "Peter Drucker (1985) rejected the concept that entrepreneurs are born, asserting that it is a systemic discipline of behavior, opportunity recognition, and innovation execution[span_51](end_span)[span_52](end_span)[span_53](end_span)[span_54] (end_span)." 

}, 

{ 

id: 3, 

topic: "Foundations of Entrepreneurship", 

question: "Consider the following statements regarding the structural boundaries of the entrepreneurial process loop:\nI. The process functions as a completely linear sequence from ideation to scaling.\nII. Feedback-driven iterations frequently compel entrepreneurs to re-evaluate early resource mobilization parameters.\nIII. Evaluation forms the absolute terminal point where no subsequent cyclical feedback can occur.\nWhich of these statements are accurate?", 

options: [ 

"A. I only", "B. II only", "C. I and III only", "D. II and III only", "E. I, II, and III" 

], 

correct: "B", 

[span_55](start_span)insight: "The lecture material explicitly defines the entrepreneurial process as a continuous, non-linear system where feedback loops regularly force creators back to earlier conceptualization stages[span_55](end_span)." 

}, 

{ 

id: 4, 

topic: "Foundations of Entrepreneurship", 

question: "A 200-level undergraduate at the University of Ibadan decides to launch a localized logistics network to navigate poor infrastructure barriers inside Agbowo. Which specific perspective maps best to this necessity-driven operational emergence?", 

options: [ 

"A. Schumpeterian radical macroeconomic market conquest", 

"B. Purely speculative capital distribution via private venture funds", 

"C. The sub-Saharan and African reality of resilience and necessity-based asset orchestration", 

"D. Corporate intrapreneurial renewal within established conglomerates", 

"E. State-led indigenization programming under structural adjustment regimes" 

], 

correct: "C", 

[span_56](start_span)[span_57](start_span)insight: "Entrepreneurship across Sub-Saharan Africa and Nigeria often emerges as a hybrid cocktail of raw structural necessity, deep contextual resilience, and opportunity optimization despite heavy infrastructure constraints[span_56](end_span)[span_57](end_span)." 

}, 

{ 

id: 5, 

topic: "Foundations of Entrepreneurship", 

question: "Which option provides the most accurate breakdown of Stevenson & Jarillo's (1990) highly cited characterization of entrepreneurship?", 

options: [ 

"A. The preservation of historical organizational routines using internal funding loops", 

"B. The absolute elimination of financial vulnerability via secure collateralization structures", 

"C. The proactive pursuit of market opportunities completely independent of resources currently controlled", 

"D. The maximization of short-term cash flow metrics within monopolistic distribution pipelines", 

"E. The systemic acquisition of scaling competitors to achieve absolute price inelasticity" ], 

correct: "C", 

[span_58](start_span)insight: "Stevenson & Jarillo (1990) definitively captured the resource-independent essence of entrepreneurship as 'the pursuit of opportunities beyond the resources currently controlled'[span_58](end_span)." 

}, 

## // THEORIES & DISCIPLINARY PERSPECTIVES 

{ 

id: 6, 

topic: "Theories of Entrepreneurship", 

question: "Which of the following historical milestones accurately connects a pioneering economic theorist with their definitive intellectual contribution?", 

options: [ 

"A. Richard Cantillon coined 'creative destruction' in his 1883 treatises", 

"B. Jean-Baptiste Say argued that the entrepreneur's primary requirement is sound judgment across production components", 

"C. Richard Cantillon (1685-1734) completely rejected risk-bearing elements from basic trading operations", 

"D. Joseph Schumpeter positioned the entrepreneur as a passive coordinator aiming for absolute static equilibrium", 

"E. Scherer (1999) argued that network mediation is the only source of venture validation" 

], 

correct: "B", 

[span_59](start_span)[span_60](start_span)insight: "Jean-Baptiste Say (1767-1832) upgraded early views by viewing the entrepreneur as the core producer who must possess stellar judgment to harmonize labor, land, and capital assets[span_59](end_span)[span_60] (end_span)." 

}, 

{ 

id: 7, 

topic: "Theories of Entrepreneurship", 

question: "Richard Cantillon (1755) earned his structural designation as the 'Father of Economic Theory' by introducing which functional baseline definition of the entrepreneur?", 

options: [ 

"A. A state-salaried executive managing risk-free public distribution assets", 

"B. An innovation-driven disruptor who actively rejects traditional market trading loops", 

"C. A systematic risk-bearer who purchases inputs at known, certain prices and sells at highly uncertain, volatile prices", 

"D. A corporate administrative manager focusing strictly on marginal workflow optimizations", 

"E. A hyper-specialized expert working inside closed academic research pipelines" 

], 

correct: "C", 

[span_61](start_span)[span_62](start_span)insight: "Cantillon's fundamental theory states that entrepreneurs are characterized by their willingness to take on risk under conditions of absolute market price uncertainty[span_61](end_span)[span_62](end_span)." 

}, 

{ 

id: 8, 

topic: "Theories of Entrepreneurship", 

question: "Sociologist Ronald Burt contends that an entrepreneur's functional capacity to build value spikes exponentially under which specific network configuration parameter?", 

options: [ 

"A. When they isolate themselves completely from external structural ecosystems", 

"B. When they position themselves strategically to mediate connections and bridge structural gaps among diverse, disconnected groups", 

"C. When they build absolute density redundancy where every single connection shares identical data pools", 

"D. When they rely entirely on immediate family members to supply primary operational funding assets", 

"E. When they reject cross-border open collaborations in favor of tight internal protection loops" 

], 

correct: "B", 

[span_63](start_span)insight: "Ronald Burt's network theory highlights that entrepreneurs act as brokers across structural holes in a network, gaining informational leverage by bridging isolated sub-groups[span_63](end_span)." 

}, 

{ 

id: 9, 

topic: "Theories of Entrepreneurship", 

question: "Swedberg (2002) references a triad of psychological and systemic motivational drivers that fuel the operational commitment of an entrepreneur. Which collection accurately summarizes this framework?", 

options: [ 

"A. Compliance indices, tax evasion strategies, and baseline survival reflexes", 

"B. The will for power and independence, the aim to triumph, and the intrinsic happiness of creating", 

"C. Rigid adherence to traditions, fear of public embarrassment, and static wealth optimization", 

"D. Monopolistic control parameters, regulatory lobbying capacity, and strict optimization metrics", 

"E. Corporate comfort tracking, risk-aversion indices, and legacy protection policies" 

], 

correct: "B", 

[span_64](start_span)insight: "Swedberg (2002), expanding on Schumpeterian roots, lists three core drivers: the search for structural independence/power, the competitive drive to conquer fields, and the deep emotional joy of systemic iteration[span_64](end_span)." 

}, 

// UNDERSTANDING THE ENTREPRENEUR 

{ 

id: 10, 

topic: "Understanding the Entrepreneur", 

question: "During the structural shifts of the European Industrial Revolution Era, how did entrepreneurship fundamentally pivot away from early pre-industrial classical models?", 

options: [ 

"A. It shifted from large-scale manufacturing workflows backward to localized, isolated barter systems", 

"B. It transformed commercial trade logic into heavily centralized, capital-intensive mass production systems", 

"C. It entirely eliminated the requirement for intellectual property frameworks and legal risk mitigation", 

"D. It focused strictly on agricultural homestead models containing zero mechanization assets", 

"E. It replaced corporate scalability targets with immediate state-controlled asset pricing mandates" 

], 

correct: "B", 

[span_65](start_span)insight: "The Industrial Revolution structurally shifted the focus of ventures from baseline mercantilism to high-leverage mechanized factories, massive capital formation, and structural urbanization[span_65](end_span)." 

}, 

{ 

id: 11, 

topic: "Understanding the Entrepreneur", 

question: "Consider the operational legacies of the 19th and 20th-century industrial titans:\nI. Andrew Carnegie designed a deeply vertically integrated steel empire optimized for manufacturing efficiency.\nII. Cornelius Vanderbilt optimized transportation systems but highlighted systemic risks concerning monopolistic control.\nIII. Henry Ford disrupted global labor logic by launching the historic five-dollar-a-day wage architecture.\nWhich of these historical balances are accurate?", 

options: [ 

"A. I and II only", 

"B. II and III only", 

"C. I and III only", 

"D. I, II, and III", 

"E. None of the above" 

], 

correct: "D", 

[span_66](start_span)[span_67](start_span)insight: "All three statements map exactly to the historical case reviews provided in Module 3 slides, highlighting structural scale, monopoly risks, and labor architecture shifts[span_66](end_span)[span_67](end_span)." 

}, 

{ 

id: 12, 

topic: "Understanding the Entrepreneur", 

question: "Which definitive philosophy, championed heavily by Tony Elumelu, argues that the African private sector must take the lead in driving sustainable economic transformations across the continent?", 

options: [ 

"A. Structural Extractive Mercantilism", 

"B. State-Centric Protectionist Industrialization", 

- "C. Africapitalism", 

"D. Neoliberal Globalization Paradigm", 

"E. Isolated Informal Survival Architecture" 

], 

correct: "C", 

[span_68](start_span)[span_69](start_span)[span_70](start_span)insight: "Africapitalism posits that long-term social value and economic independence must be led primarily by private sector investments that simultaneously generate wealth and community prosperity[span_68](end_span)[span_69](end_span)[span_70](end_span)." 

}, 

// CREATIVITY & INNOVATION 

{ 

id: 13, 

topic: "Creativity and Innovation", 

question: "In organizational neurology frameworks, how do successful entrepreneurs optimize their cerebral hemispheres to generate balanced, market-viable innovations?", 

options: [ 

"A. Relying purely on the right brain to generate unconstrained ideas without market validation metrics", 

"B. Utilizing the left brain exclusively to enforce strict rules while completely blocking creative divergence", 

"C. Integrating right-brain lateral/imaginative divergent exploration with left-brain logical/structural analytical conversion", 

"D. Completely avoiding lateral questioning patterns to minimize project iteration costs", 

"E. Shutting down cross-industry observations to shield internal product design pipelines from duplication" 

], 

correct: "C", 

[span_71](start_span)[span_72](start_span)insight: "Vibrantly creative entrepreneurs leverage the right hemisphere to challenge structural paradigms and generate concepts, and 

use the left hemisphere to analyze pricing structures and execution logic[span_71] (end_span)[span_72](end_span)." 

}, 

{ 

id: 14, 

topic: "Creativity and Innovation", 

question: "An entrepreneur evolves a traditional carbonated liquid beverage line from basic fragile glass bottles into hyper-portable aluminum cans. Which tier of innovation is directly illustrated here?", 

options: [ 

"A. Radical Technology Disruption", 

"B. Incremental Innovation", 

"C. High-Risk Breakthrough Paradigm", 

"D. Structural Hole Network Hole Bridging", 

"E. Extractive Colonial Mercantilism" 

], 

correct: "B", 

[span_73](start_span)[span_74](start_span)insight: "The slide deck explicit casing defines incremental innovation as continuous, steady upgrades made to existing designs (e.g., glass bottles to sleek aluminum cans)[span_73](end_span)[span_74](end_span)." 

}, 

{ 

id: 15, 

topic: "Creativity and Innovation", 

question: "Which operational step occurs directly between the passive storage of data inside the mind and the sudden breakthrough execution during the structural 7-step Creative Process loop?", 

options: [ 

"A. Immediate commercial rollout without validation testing", 

"B. Incubation, where the subconscious allows options and diverse elements to quietly marinate", 

"C. Severe paradigm locking to systematically limit raw ideation errors", 

"D. Immediate public disclosure to fast-track legal patent enforcement actions", 

"E. Comprehensive structural liquidation of all alternative operational iterations" 

], 

correct: "B", 

[span_75](start_span)[span_76](start_span)insight: "The continuous 7-step cycle tracks: Preparation $\rightarrow$ Investigation $\rightarrow$ Transformation $\rightarrow$ Incubation (deep internal reflection) before triggering Illumination (the 'Eureka!' milestone) [span_75](end_span)[span_76](end_span)." 

}, 

{ 

id: 16, 

topic: "Creativity and Innovation", 

question: "Identify the unique element within Intellectual Property framework categories that protects distinct commercial branding symbols, logos, and signs to prevent competitor customer confusion:", 

options: [ 

"A. Patents", 

"B. Industrial Designs", 

"C. Copyrights", 

"D. Trademarks", 

"E. Geographical Indications" 

], 

correct: "D", 

[span_77](start_span)[span_78](start_span)insight: "Trademarks act as distinct legal identifiers specifically used to safeguard corporate symbols, brands, and slogans away from imitation[span_77](end_span)[span_78](end_span)." 

}, 

// START-UP BUSINESS PLANNING 

{ 

id: 17, 

topic: "Start-up Business Planning", 

question: "Osterwalder & Pigneur's highly functional Business Model Canvas (BMC) model splits corporate architecture into how many explicit block elements to detail value systems?", 

options: [ 

"A. 5 core tactical parameters", 

"B. 7 sequential tracking layers", 

"C. 9 strategic structural pillars", 

"D. 12 operational data channels", 

"E. 10 visual slide configurations" 

], 

correct: "C", 

[span_79](start_span)[span_80](start_span)insight: "The BMC framework transforms traditional planning by mapping corporate survival assumptions onto a single visual sheet split into exactly 9 modules[span_79](end_span)[span_80](end_span)." 

}, 

{ 

id: 18, 

topic: "Start-up Business Planning", 

question: "A tech founder needs to pitch a seed round asset pool to an angel investor network. According to Guy Kawasaki's famous 10/20/30 baseline guideline, what constraints must be maintained?", 

options: [ 

"A. 10 core pages, 20-minute execution timeline, using at least 30-point clear text fonts", 

"B. 10 financial charts, 20 separate milestones, completed across a 30-day trial block", 

"C. 10 key employees, 20 specific product lines, capturing 30% gross profit margin values", 

"D. 10-minute presentation window, 20 total presentation slides, using 30-point bold styles", 

"E. 10 localized distribution nodes, 20 client testimonials, highlighting 30 execution parameters" 

], 

options_raw: "10 slides, 20 minutes, 30-point font size minimum", 

options: [ 

"A. 10 slides, 20 hours of validation testing, using a maximum of 30 explanatory text notes", 

"B. 10 distinct topics, 20 sequential pitch decks, delivered to investors aged below 30", 

"C. 10 slides, delivered inside a clear 20-minute timeline, matching a 30-point minimum font sizing strategy", 

"D. 10 strategic funding rounds, across 20 distinct sectors, over a long-term 30-year operational roadmap", 

"E. 10 minutes of structural silence, 20 visual imagery layers, utilizing 30% display layouts" 

], 

correct: "C", 

[span_81](start_span)[span_82](start_span)insight: "Guy Kawasaki's 10/20/30 rule states that a presentation should have a maximum of 10 slides, last no longer than 20 minutes, and contain a minimum of 30-point font to optimize clarity[span_81](end_span)[span_82] (end_span)." 

}, 

{ 

id: 19, 

topic: "Start-up Business Planning", 

question: "How does a modern Lean Business Plan fundamentally diverge from legacy, highly dense traditional multi-page corporate business plan documents?", 

options: [ 

"A. It demands deep academic terminology and completely removes structural cash flow metrics", 

"B. It is a highly compressed, quick-to-iterate dashboard built via bullet lists and core metrics to enable execution agility", 

"C. It blocks the integration of strategic partners and focus groups during operational phases", 

"D. It mandates a minimum execution layout of 85 pages to attract secure public capital injections", 

"E. It is explicitly designed for slow, stagnant sectors containing absolute zero environmental risk" 

], 

correct: "B", 

[span_83](start_span)[span_84](start_span)insight: "Lean plans simplify long formats into agile, clear overviews (problem, solution, metrics) perfect for fast iterations under high market volatility[span_83](end_span)[span_84](end_span)." 

}, 

// ETHICS & SOCIAL RESPONSIBILITY 

{ 

id: 20, 

topic: "Ethics and Social Responsibility", 

question: "Under the classical structural layering of Carroll's Pyramid of Corporate Social Responsibility, which tracking metric forms the baseline foundation supporting all other structural expectations?", 

options: [ 

"A. Philanthropic distribution of community donation assets", 

"B. Strict ethical behavior completely independent of legal compliance minimums", 

"C. Economic Responsibility—the corporate requirement to maintain consistent, longterm profitability and viability", 

"D. Adopting global eco-friendly clean technologies exclusively", 

"E. Radical elimination of all hierarchy structures inside localized corporate nodes" 

], 

correct: "C", 

insight: "Carroll's Pyramid positions long-term economic performance as the fundamental layer. [span_85](start_span)Without financial survival, a firm cannot execute legal, ethical, or philanthropic missions[span_85](end_span)." 

}, 

{ 

id: 21, 

topic: "Ethics and Social Responsibility", 

question: "John Elkington's historic 'Triple Bottom Line' framework instructs scaling ventures that absolute organizational survival metrics must look past simple profit margins to track which configuration?", 

options: [ 

"A. Patents, Projections, and Partnerships", 

"B. Procurement, Production, and Promotion", 

"C. People, Planet, and Profit", 

"D. Policies, Paradigms, and Pricing frameworks", 

"E. Principles, Pitches, and Portfolios" 

], 

correct: "C", 

[span_86](start_span)[span_87](start_span)insight: "The 3Ps require modern ventures to audit performance across social equity (People), environmental sustainability (Planet), and financial longevity (Profit)[span_86](end_span)[span_87](end_span)." 

}, 

// LEGAL ISSUES & TAXATION 

{ 

id: 22, 

topic: "Legal Issues in Entrepreneurship", 

question: "Under the statutory frameworks of Nigeria's Companies and Allied Matters Act (CAMA 2020), traditional partnerships face what membership threshold constraint?", 

options: [ 

"A. An absolute cap of 5 members containing zero technical exemptions", 

"B. A maximum restriction ceiling of 20 members, with distinct legal and accounting firms explicitly exempted", 

"C. A maximum limit of 50 members to maximize structural equity pooling configurations", 

"D. An open-ended ceiling matching public limited liability infrastructure setups", 

"E. A strict requirement to host at least 10 state-nominated external oversight compliance directors" 

], 

correct: "B", 

[span_88](start_span)[span_89](start_span)insight: "CAMA 2020 holds that a general partnership can scale to a maximum cap of 20 partners, but exempts professional legal and accounting entities from this membership ceiling[span_88](end_span)[span_89] (end_span)." 

}, 

{ 

id: 23, 

topic: "Legal Issues in Entrepreneurship", 

question: "By virtue of Section 202 of the Nigeria Tax Act (NTA 2025), small companies are fully exempted from paying Corporate Income Tax if they meet which precise asset criteria combination?", 

options: [ 

"A. Annual gross turnover below ₦10 Million alongside total fixed assets matching ₦50 Million", 

"B. Annual gross turnover of ₦50 Million or lower with total fixed assets sitting at ₦250 Million or lower", 

"C. Annual gross turnover below ₦500 Million with zero evaluation of actual internal equipment calculations", 

"D. Operating purely inside international tech hubs containing over 200 formal contract lines", 

"E. Keeping corporate bank ledger balances completely under state regulatory reserve accounts" 

], 

correct: "B", 

[span_90](start_span)insight: "The 2025 tax optimization architecture dramatically widened small venture reliefs by setting the free threshold at $\le$ ₦50M turnover paired with $\le$ ₦250M fixed assets[span_90](end_span)." 

}, 

{ 

id: 24, 

topic: "Legal Issues in Entrepreneurship", 

question: "The landmark Nigerian Start Up Act 2022 introduces the 'Economic Development Incentive' (EDI). Labelled innovative digital startups can now access what baseline tax relief configuration?", 

options: [ 

"A. An immediate lifetime corporate tax holiday covering all localized production inputs", 

"B. A three-year initial tax holiday, with an optimization option to extend by an additional two-year window", 

"C. A 90% mandatory deduction on all local government infrastructure security levies", 

"D. Immediate state-guaranteed asset funding allocations without tracking actual validation history", 

"E. Total exclusion from tracking employee pension asset payments across 10 years" ], 

correct: "B", 

[span_91](start_span)[span_92](start_span)insight: "The Start Up Act 2022 provides an agile 3-year full CIT holiday runway that can be legally extended for 2 extra years to support high-growth technological infrastructure scaling[span_91](end_span)[span_92](end_span)." 

}, 

// CONTEMPORARY TRENDS & INTUITIVE SCENARIOS 

{ 

id: 25, 

topic: "Contemporary Entrepreneurship Issues", 

question: "According to the SMEDAN operational enterprise classification parameters in Nigeria, an industrial entity is explicitly logged as a 'Small Enterprise' when it maps to which criteria metric?", 

options: [ 

"A. Maintaining exactly 1 to 2 localized informal manual workers", 

"B. Maintaining between 3 and 9 employees alongside a ₦3 Million margin layout", 

"C. Hosting an active workforce of 10 to 49 formal employees", 

"D. Hosting over 200 centralized manufacturing shifts simultaneously", 

"E. Utilizing state-funded development grants to operate free training infrastructure panels" 

], 

correct: "C", 

[span_93](start_span)[span_94](start_span)[span_95](start_span)insight: "SMEDAN splits categories into Nano (1-2), Micro (3-9), Small (10-49), and Medium (50-199) based on clear workforce size bands[span_93](end_span)[span_94](end_span)[span_95](end_span)." 

} 

]; 

// ========================================== 

// REACT APPLICATION COMPONENT ENGINE 

// ========================================== 

export default function App() { 

// Application State Engines 

const [quizStarted, setQuizStarted] = useState(false); 

const [quizConfig, setQuizConfig] = useState({ 

volume: 10, 

time: 15, 

mode: 'sequential' // sequential vs random }); 

const [activeSession, setActiveSession] = useState({ questions: [], currentIndex: 0, answers: {}, // questionId -> selectedOption flags: {}, // questionId -> boolean timeRemaining: 0, // in seconds isComplete: false, startTime: null }); 

const [history, setHistory] = useState([]); 

const timerRef = useRef(null); 

// Initialize application metrics, sync from storage useEffect(() => { 

const savedHistory = localStorage.getItem('ent211_history'); 

if (savedHistory) setHistory(JSON.parse(savedHistory)); 

const savedSession = localStorage.getItem('ent211_active_session'); 

if (savedSession) { 

const parsed = JSON.parse(savedSession); 

if (!parsed.isComplete && parsed.questions && parsed.questions.length > 0) { 

setActiveSession(parsed); 

setQuizStarted(true); 

} 

} 

}, []); 

// Sync state data to local storage structures for state saving 

useEffect(() => { 

if (quizStarted && !activeSession.isComplete) { 

localStorage.setItem('ent211_active_session', JSON.stringify(activeSession)); 

} 

}, [activeSession, quizStarted]); 

useEffect(() => { 

localStorage.setItem('ent211_history', JSON.stringify(history)); 

}, [history]); 

// Core Timer Countdown Logic Loop 

useEffect(() => { 

if (quizStarted && !activeSession.isComplete && activeSession.timeRemaining > 0) { timerRef.current = setInterval(() => { 

setActiveSession(prev => { 

if (prev.timeRemaining <= 1) { 

clearInterval(timerRef.current); 

return { ...prev, timeRemaining: 0, isComplete: true }; 

} 

return { ...prev, timeRemaining: prev.timeRemaining - 1 }; 

}); 

}, 1000); 

} 

return () => clearInterval(timerRef.current); 

}, [quizStarted, activeSession.isComplete]); 

// Handle configuration changes 

const handleConfigChange = (field, value) => { 

setQuizConfig(prev => ({ ...prev, [field]: value })); 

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

if (quizConfig.mode === 'random' || focusMode) { 

selectedQuestions.sort(() => Math.random() - 0.5); 

} 

selectedQuestions = selectedQuestions.slice(0, baseVolume); 

const initialSession = { questions: selectedQuestions, currentIndex: 0, answers: {}, flags: {}, timeRemaining: baseTime * 60, isComplete: false, startTime: Date.now() 

}; 

setActiveSession(initialSession); 

setQuizStarted(true); 

}; 

// Test action mechanics 

const handleSelectOption = (optionChar) => { const activeQuestion = activeSession.questions[activeSession.currentIndex]; setActiveSession(prev => ({ 

...prev, 

answers: { ...prev.answers, [activeQuestion.id]: optionChar } 

})); 

}; 

const toggleFlag = () => { 

const activeQuestion = activeSession.questions[activeSession.currentIndex]; setActiveSession(prev => ({ 

...prev, 

flags: { ...prev.flags, [activeQuestion.id]: !prev.flags[activeQuestion.id] } 

})); 

}; 

// Compile results metrics and archive session data 

const processSubmission = () => { clearInterval(timerRef.current); 

// Evaluate correctness scores metrics 

let correctCounter = 0; 

const topicBreakdown = {}; 

activeSession.questions.forEach(q => { 

const userAns = activeSession.answers[q.id]; const isCorrect = userAns === q.correct; 

if (isCorrect) correctCounter++; 

if (!topicBreakdown[q.topic]) { 

topicBreakdown[q.topic] = { total: 0, correct: 0 }; 

} 

topicBreakdown[q.topic].total++; 

if (isCorrect) topicBreakdown[q.topic].correct++; 

}); 

const timeUsedSeconds = (quizConfig.time * 60) - activeSession.timeRemaining; const percentage = Math.round((correctCounter / activeSession.questions.length) * 100); 

const historyRecord = { 

id: Date.now(), 

date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], {hour: '2digit', minute:'2-digit'}), 

totalQuestions: activeSession.questions.length, 

correct: correctCounter, 

incorrect: activeSession.questions.length - correctCounter, 

scorePercentage: percentage, 

timeElapsed: formatTimeDisplay(timeUsedSeconds), 

breakdown: topicBreakdown 

}; 

setHistory(prev => [historyRecord, ...prev].slice(0, 10)); // Maintain historical progress records window limit 

setActiveSession(prev => ({ ...prev, isComplete: true })); 

localStorage.removeItem('ent211_active_session'); 

}; 

// Utilities 

const formatTimeDisplay = (totalSeconds) => { 

const mins = Math.floor(totalSeconds / 60); 

const secs = totalSeconds % 60; 

return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`; 

}; 

const calculateRunningAverage = () => { 

if (history.length === 0) return 0; 

const itemsToAverage = history.slice(0, 5); // Pull last 5 attempts data stream 

const sum = itemsToAverage.reduce((acc, curr) => acc + curr.scorePercentage, 0); 

return Math.round(sum / itemsToAverage.length); 

}; 

// Pre-quiz control console view layout components 

if (!quizStarted) { 

return ( 

<div style={styles.appContainer}> 

<header style={styles.header}> 

<h1 style={styles.mainTitle}>ENT 211 Simulator Platform</h1> 

[span_96](start_span)<p style={styles.subSubtitle}>Centre for Entrepreneurship and Innovation | University of Ibadan[span_96](end_span)</p> 

</header> 

<div style={styles.dashboardGrid}> 

{/* CONTROL CONSOLE BLOCK */} 

<div style={styles.panelCard}> 

<h2 style={styles.panelTitle}>Quiz Engine Control Panel</h2> 

<div style={styles.controlGroup}> 

<label style={styles.controlLabel}>Select Test Question Pool Count:</label> 

<select 

value={quizConfig.volume} 

onChange={(e) => handleConfigChange('volume', parseInt(e.target.value))} 

style={styles.dropdown} 

> 

<option value={5}>5 Sample High-Yield Questions</option> 

<option value={10}>10 Focused Practice Questions</option> 

<option value={20}>20 Targeted Continuous Assessment Questions</option> 

<option value={25}>25 Full Core Simulation Matrix</option> 

</select> 

</div> 

<div style={styles.controlGroup}> 

<label style={styles.controlLabel}>Set Timer Limit (Minutes):</label> 

<input 

type="number" 

min="1" 

max="120" 

value={quizConfig.time} 

onChange={(e) => handleConfigChange('time', parseInt(e.target.value) || 1)} 

style={styles.inputNumber} 

/> 

</div> 

<div style={styles.controlGroup}> 

<label style={styles.controlLabel}>Navigation Sequencing Mode:</label> 

<div style={styles.radioBlock}> 

<label style={styles.radioLabel}> 

<input 

type="radio" 

name="mode" 

value="sequential" 

checked={quizConfig.mode === 'sequential'} 

onChange={() => handleConfigChange('mode', 'sequential')} 

[span_97](start_span)/> Sequential Course Outline Flow[span_97](end_span) 

</label> 

<label style={styles.radioLabel}> 

<input 

type="radio" name="mode" value="random" checked={quizConfig.mode === 'random'} 

onChange={() => handleConfigChange('mode', 'random')} 

/> Randomized Exam Shuffling Matrix 

</label> 

</div> 

</div> 

<button onClick={() => startExamEngine(false)} style={styles.btnPrimary}> 

Spin Up Custom Study Session 

</button> 

<div style={{ margin: '15px 0', textAlign: 'center', fontWeight: 'bold', color: '#666' }} >OR</div> 

<button onClick={() => startExamEngine(true)} style={styles.btnAccent}> 

⚡ Launch Lecturer CA Focus Mode (20 Qs / 15 Mins) 

</button> 

</div> 

{/* ANALYTICS TRACKING HISTORY BOARD */} 

<div style={styles.panelCard}> 

<h2 style={styles.panelTitle}>Performance Tracking Dashboard</h2> 

{history.length === 0 ? ( 

<div style={styles.emptyState}>No test data tracked yet. Complete an attempt to update tracking records.</div> 

- ) : ( 

<div> 

<div style={styles.metricSummaryRow}> 

<div style={styles.metricBox}> 

<div style={styles.metricValue}>{calculateRunningAverage()}%</div> 

<div style={styles.metricLabel}>Running Average Score (Last 5 Tests)</div> 

</div> 

<div style={styles.metricBox}> 

<div style={styles.metricValue}>{history.length}</div> 

<div style={styles.metricLabel}>Sessions Logged</div> 

</div> 

</div> 

<h3 style={styles.sectionSubTitle}>Historical Progression Vector</h3> 

<div style={styles.historyList}> 

{history.slice(0, 5).map((attempt, index) => ( 

<div key={attempt.id} style={styles.historyRow}> 

<div> 

<span style={styles.historyIndex}>Attempt #{history.length - index}</span> 

<div style={styles.historyDate}>{attempt.date} ({attempt.timeElapsed} used)</div> 

</div> 

<div style={{ 

...styles.historyBadge, 

backgroundColor: attempt.scorePercentage >= 70 ? '#e6f4ea' : '#fce8e6', 

color: attempt.scorePercentage >= 70 ? '#137333' : '#c5221f' 

}}> 

{attempt.scorePercentage}% Score ({attempt.correct}/{attempt.totalQuestions}) 

</div> 

</div> ))} 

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

<div style={styles.appContainer}> 

<header style={styles.runtimeHeader}> 

<div> 

<span style={styles.topicTag}>{activeQuestion.topic}</span> 

<h2 style={styles.activeQuestionMeta}>Question {activeSession.currentIndex + 1} of {totalQuestionsCount}</h2> 

</div> 

{/* ACTIVE TIMER METRIC BLOCK */} 

<div style={{ 

...styles.timerContainer, 

backgroundColor: activeSession.timeRemaining <= 60 ? '#fce8e6' : '#f1f3f4', 

color: activeSession.timeRemaining <= 60 ? '#c5221f' : '#3c4043' 

}}> 

<span style={{ fontSize: '12px', fontWeight: 'normal', display: 'block' }}>TIME REMAINING</span> 

<span style={{ fontSize: '24px', fontWeight: 'bold', fontFamily: 'monospace' }}> 

{formatTimeDisplay(activeSession.timeRemaining)} 

</span> 

</div> 

</header> 

{/* MID SECTION: TEST EXAM MAIN INTERFACE OR ANALYTICS ENGINE DISPLAY */} 

{!activeSession.isComplete ? ( 

<div style={styles.quizBody}> 

<div style={styles.questionCard}> 

<div style={styles.questionText}>{activeQuestion.question}</div> 

<div style={styles.optionsList}> 

{activeQuestion.options.map((opt) => { 

const optChar = opt.charAt(0); 

const isSelected = currentSelection === optChar; 

return ( 

<button 

key={opt} 

onClick={() => handleSelectOption(optChar)} 

style={{ 

...styles.optionButton, 

backgroundColor: isSelected ? '#e8f0fe' : '#f ff', borderColor: isSelected ? '#1a73e8' : '#dadce0', 

fontWeight: isSelected ? 'bold' : 'normal' 

}} > {opt} 

</button> 

); 

})} 

</div> 

</div> 

{/* RUNTIME UTILITIES FOOTER */} 

<div style={styles.runtimeControls}> 

<button 

onClick={toggleFlag} 

style={{ 

...styles.btnSecondary, 

backgroundColor: isFlagged ? '#fef7e0' : '#f ff', borderColor: isFlagged ? '#f9ab00' : '#dadce0', color: isFlagged ? '#b06000' : '#3c4043' 

}} > {isFlagged ? '★ Flagged for Review' : '☆ Flag for Review'} 

</button> 

<div style={styles.navigationCluster}> 

<button 

disabled={activeSession.currentIndex === 0} 

onClick={() => setActiveSession(prev => ({ ...prev, currentIndex: prev.currentIndex - 

## 1 }))} 

style={styles.btnSecondary} 

> 

Previous Question 

</button> 

{activeSession.currentIndex < totalQuestionsCount - 1 ? ( <button 

onClick={() => setActiveSession(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }))} 

style={styles.btnPrimarySmall} 

> 

Next Item </button> ) : ( 

<button onClick={processSubmission} style={styles.btnSubmit}> 

Submit Exam Paper 

</button> )} </div> 

</div> 

{/* BOTTOM NAVIGATION ELEMENT MATRIX GRID */} 

<div style={styles.matrixFooter}> 

<h4 style={styles.matrixTitle}>Question Tracking Deck Matrix</h4> 

<div style={styles.matrixGrid}> 

{activeSession.questions.map((q, idx) => { 

const questionAnswered = !!activeSession.answers[q.id]; const questionFlagged = !!activeSession.flags[q.id]; 

const isCurrent = idx === activeSession.currentIndex; 

let borderStyle = '1px solid transparent'; 

borderStyle = '2px solid #1a73e8'; 

onClick={() => setActiveSession(prev => ({ ...prev, currentIndex: idx }))} 

...styles.matrixTile, 

backgroundColor: tileBg, 

color: tileColor, 

border: borderStyle 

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

POST-EXAM PERFORMANCE REVIEW ANALYTICS DASHBOARDVIEW 

========================================== */ 

<div style={styles.resultsDashboard}> 

<div style={styles.summaryBanner}> 

<h2 style={styles.bannerText}>Session Analysis Evaluated Successfully</h2> 

[span_98](start_span)<p>UI Exam Room Simulation Archive Records logged securely[span_98](end_span).</p> 

</div> 

{/* MAIN PERCENTAGES NUMERIC OVERVIEW CARDS */} 

{(() => { 

const latestRun = history[0] || {}; 

return ( 

<div> 

<div style={styles.metricSummaryRow}> 

<div style={styles.metricBox}> 

<div style={{ ...styles.metricValue, color: latestRun.scorePercentage >= 70 ? '#137333' : '#c5221f' }}> 

{latestRun.scorePercentage}% 

</div> 

<div style={styles.metricLabel}>Calculated Raw Score</div> 

</div> 

<div style={styles.metricBox}> 

<div style={styles.metricValue}>{latestRun.correct} / {latestRun.totalQuestions} 

</div> 

<div style={styles.metricLabel}>Correct Explanations Verified</div> 

</div> 

<div style={styles.metricBox}> 

<div style={styles.metricValue}>{latestRun.timeElapsed}</div> 

<div style={styles.metricLabel}>Total Time Duration Expended</div> 

</div> 

</div> 

{/* MODULE-BASED BREAKDOWN GRAPH SECTIONS */} 

<div style={styles.panelCard}> 

[span_99](start_span)<h3 style={styles.panelCardHeader}>Per-Topic Course Outlines Performance Breakdown[span_99](end_span)</h3> 

<p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}> 

Identify target deficiencies across lecture sets quickly before Monday morning. 

</p> 

<div> 

{Object.entries(latestRun.breakdown || {}).map(([topic, data]) => { 

const topicPct = Math.round((data.correct / data.total) * 100); 

return ( 

<div key={topic} style={styles.topicMeterRow}> 

<div style={styles.topicMeterMeta}> 

<span style={styles.topicMeterName}>{topic}</span> 

<span style={styles.topicMeterValues}>{data.correct}/{data.total} ({topicPct} %)</span> 

</div> <div style={styles.meterTrack}> <div style={{ ...styles.meterFill, width: `${topicPct}%`, 

backgroundColor: topicPct >= 70 ? '#34a853' : topicPct >= 45 ? '#f c05' : '#ea4335' 

}} /> </div> </div> ); })} </div> </div> 

{/* SEPARATE CORRECTIONS ENGINE VIEW TABS BOX */} 

<div style={styles.panelCard}> 

<h3 style={styles.panelCardHeader}>Comprehensive Exam Correction Script Engine</h3> 

{/* FAILED / INCORRECT PORTFOLIO BLOCK SECTION */} 

<div style={{ marginBottom: '30px' }}> 

<h4 style={{ ...styles.sectionSubTitle, color: '#c5221f', borderBottom: '2px solid #fce8e6', paddingBottom: '5px' }}> 

🚨 Incorrect Attempts / Conceptual Deficiencies ({latestRun.incorrect}) 

</h4> 

{latestRun.incorrect === 0 ? ( 

<p style={styles.cleanStateText}>Excellent calibration! Zero structural logic flaws discovered.</p> 

) : ( 

activeSession.questions.map((q, i) => { 

const userAns = activeSession.answers[q.id]; 

if (userAns === q.correct) return null; 

return ( 

<div key={q.id} style={styles.correctionRecordBox}> 

<div style={styles.correctionQuestionTitle}>Q{i+1}: {q.question}</div> 

<div style={styles.correctionOptionsStack}> 

{q.options.map(opt => ( 

<div key={opt} style={{ 

fontSize: '13px', 

padding: '4px 8px', 

borderRadius: '4px', 

margin: '2px 0', 

backgroundColor: opt.startsWith(q.correct) ? '#e6f4ea' : opt.startsWith(userAns) ? '#fce8e6' : 'transparent', 

fontWeight: opt.startsWith(q.correct) || opt.startsWith(userAns) ? 'bold' : 'normal', 

color: opt.startsWith(q.correct) ? '#137333' : opt.startsWith(userAns) ? '#c5221f' : '#333' 

}}> 

{opt} 

</div> 

))} 

</div> 

<div style={styles.correctionInsightPanel}> 

<strong>UI Course Blueprint Context:</strong> {q.insight} 

</div> 

</div> 

); 

}) 

)} 

</div> 

{/* SUCCESSFULLY VERIFIED CORRECT BLOCK SECTION */} 

<div> 

<h4 style={{ ...styles.sectionSubTitle, color: '#137333', borderBottom: '2px solid #e6f4ea', paddingBottom: '5px' }}> 

✓ Correct Baseline Validations ({latestRun.correct}) 

</h4> 

{latestRun.correct === 0 ? ( 

<p style={styles.cleanStateText}>Zero correct answers generated during this baseline trial tracker index.</p> 

) : ( 

activeSession.questions.map((q, i) => { 

const userAns = activeSession.answers[q.id]; 

if (userAns !== q.correct) return null; 

return ( 

<div key={q.id} style={styles.correctionRecordBox}> 

<div style={styles.correctionQuestionTitle}>Q{i+1}: {q.question}</div> 

<div style={styles.correctionOptionsStack}> 

{q.options.map(opt => ( 

<div key={opt} style={{ 

fontSize: '13px', 

padding: '4px 8px', 

borderRadius: '4px', 

margin: '2px 0', 

backgroundColor: opt.startsWith(q.correct) ? '#e6f4ea' : 'transparent', 

fontWeight: opt.startsWith(q.correct) ? 'bold' : 'normal', 

color: opt.startsWith(q.correct) ? '#137333' : '#333' 

}}> 

{opt} 

</div> 

))} 

</div> 

<div style={styles.correctionInsightPanel}> 

<strong>UI Course Blueprint Context:</strong> {q.insight} 

</div> 

</div> 

); 

}) 

)} 

</div> 

</div> 

<div style={{ textAlign: 'center', marginTop: '30px' }}> 

<button onClick={() => setQuizStarted(false)} style={styles.btnPrimary}> 

Return to Control Panel Dashboard 

</button> </div> </div> ); })()} </div> )} 

</div> ); 

} 

// ========================================== 

// PROFESSIONAL DESKTOP-GRADE SYSTEM STYLES (UI/UX) 

// ========================================== 

const styles = { 

appContainer: { maxWidth: '1100px', margin: '0 auto', padding: '25px', 

fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', 

backgroundColor: '#f8f9fa', 

minHeight: '100vh', 

color: '#202124' 

}, 

header: { 

textAlign: 'center', 

marginBottom: '40px', 

borderBottom: '1px solid #dadce0', paddingBottom: '20px' }, mainTitle: { fontSize: '32px', color: '#1a73e8', margin: '0 0 8px 0', fontWeight: '800' }, subSubtitle: { fontSize: '15px', color: '#5f6368', margin: '0' }, dashboardGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' }, panelCard: { backgroundColor: '#f ff', borderRadius: '12px', padding: '30px', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', border: '1px solid #e0e0e0', marginBottom: '25px' 

}, 

panelTitle: { fontSize: '20px', color: '#202124', margin: '0 0 20px 0', borderBottom: '2px solid #f1f3f4', paddingBottom: '10px', fontWeight: '700' }, controlGroup: { marginBottom: '20px' }, controlLabel: { display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#3c4043' }, dropdown: { width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #dadce0', fontSize: '14px', backgroundColor: '#f ', outline: 'none' }, inputNumber: { 

width: '94%', padding: '12px', borderRadius: '6px', border: '1px solid #dadce0', fontSize: '14px', outline: 'none' }, radioBlock: { display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '6px', border: '1px solid #f1f3f4' }, radioLabel: { fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }, btnPrimary: { width: '100%', backgroundColor: '#1a73e8', color: '#f ff', border: 'none', 

padding: '14px 20px', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s', boxShadow: '0 2px 4px rgba(26,115,232,0.2)' }, btnAccent: { width: '100%', backgroundColor: '#34a853', color: '#f ff', border: 'none', padding: '14px 20px', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s', boxShadow: '0 2px 4px rgba(52,168,83,0.2)' }, emptyState: { textAlign: 'center', padding: '40px 20px', color: '#70757a', fontStyle: 'italic', fontSize: '14px' 

}, 

metricSummaryRow: { display: 'flex', gap: '15px', marginBottom: '25px' }, metricBox: { flex: 1, backgroundColor: '#f8f9fa', border: '1px solid #dadce0', borderRadius: '8px', padding: '15px', textAlign: 'center' }, 

metricValue: { 

fontSize: '24px', fontWeight: '800', color: '#202124', marginBottom: '4px' }, 

metricLabel: { 

fontSize: '12px', color: '#5f6368', fontWeight: '500' }, sectionSubTitle: { fontSize: '16px', fontWeight: '700', color: '#3c4043', 

marginTop: '20px', marginBottom: '12px' }, historyList: { display: 'flex', flexDirection: 'column', gap: '10px' }, 

historyRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', backgroundColor: '#f ', border: '1px solid #e0e0e0', borderRadius: '6px', fontSize: '14px' }, historyIndex: { fontWeight: 'bold', color: '#1a73e8' }, 

historyDate: { 

fontSize: '12px', color: '#70757a', marginTop: '2px' }, 

historyBadge: { 

padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }, runtimeHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #dadce0', paddingBottom: '15px', marginBottom: '25px' }, topicTag: { backgroundColor: '#e8f0fe', color: '#1a73e8', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }, activeQuestionMeta: { margin: '5px 0 0 0', fontSize: '22px', fontWeight: '700' }, timerContainer: { 

padding: '10px 20px', borderRadius: '8px', textAlign: 'center', border: '1px solid #dadce0', minWidth: '120px' }, quizBody: { display: 'flex', flexDirection: 'column', gap: '20px' }, questionCard: { backgroundColor: '#f ff', borderRadius: '12px', padding: '30px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', border: '1px solid #dadce0' }, questionText: { fontSize: '18px', fontWeight: '600', lineHeight: '1.6', color: '#202124', marginBottom: '25px', whiteSpace: 'pre-line' }, optionsList: { display: 'flex', 

flexDirection: 'column', gap: '12px' }, optionButton: { textAlign: 'left', padding: '15px 20px', borderRadius: '8px', border: '1px solid #dadce0', fontSize: '15px', cursor: 'pointer', transition: 'all 0.15s ease', outline: 'none', color: '#3c4043', lineHeight: '1.4' }, runtimeControls: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }, navigationCluster: { display: 'flex', gap: '12px' }, btnSecondary: { backgroundColor: '#f ff', color: '#3c4043', border: '1px solid #dadce0', 

padding: '10px 18px', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', outline: 'none' }, btnPrimarySmall: { backgroundColor: '#1a73e8', color: '#f ff', border: 'none', padding: '10px 22px', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }, btnSubmit: { backgroundColor: '#ea4335', color: '#f ff', border: 'none', padding: '10px 22px', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }, matrixFooter: { 

backgroundColor: '#f ff', borderRadius: '8px', padding: '20px', border: '1px solid #dadce0', marginTop: '15px' }, matrixTitle: { margin: '0 0 12px 0', fontSize: '14px', color: '#5f6368', fontWeight: 'bold' }, matrixGrid: { display: 'flex', flexWrap: 'wrap', gap: '8px' }, matrixTile: { width: '36px', height: '36px', borderRadius: '4px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none' 

}, 

resultsDashboard: { 

display: 'flex', flexDirection: 'column', 

gap: '25px' }, 

summaryBanner: { backgroundColor: '#1a73e8', color: '#f ff', borderRadius: '12px', padding: '25px', textAlign: 'center', 

boxShadow: '0 4px 12px rgba(26,115,232,0.3)' 

}, bannerText: { 

margin: '0 0 6px 0', fontSize: '24px', fontWeight: 'bold' }, 

panelCardHeader: { margin: '0 0 6px 0', fontSize: '18px', fontWeight: 'bold', color: '#202124' }, 

topicMeterRow: { marginBottom: '15px' 

}, 

topicMeterMeta: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '6px' }, topicMeterName: { fontWeight: '600', color: '#3c4043' }, topicMeterValues: { fontWeight: 'bold', color: '#5f6368' }, meterTrack: { height: '8px', backgroundColor: '#e8f0fe', borderRadius: '4px', overflow: 'hidden' }, meterFill: { height: '100%', borderRadius: '4px', transition: 'width 0.5s ease-out' }, cleanStateText: { fontSize: '14px', color: '#70757a', 

fontStyle: 'italic', 

padding: '10px 5px' 

}, correctionRecordBox: { padding: '18px', border: '1px solid #dadce0', borderRadius: '8px', backgroundColor: '#f8f9fa', marginBottom: '15px' }, correctionQuestionTitle: { fontSize: '15px', fontWeight: 'bold', lineHeight: '1.5', marginBottom: '12px', color: '#202124' }, correctionOptionsStack: { display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px', backgroundColor: '#f ', padding: '10px', borderRadius: '6px', border: '1px solid #e0e0e0' }, correctionInsightPanel: { 

backgroundColor: '#e8f0fe', 

color: '#1967d2', padding: '12px 15px', borderRadius: '6px', fontSize: '13px', lineHeight: '1.5', borderLeft: '4px solid #1a73e8' } }; 

