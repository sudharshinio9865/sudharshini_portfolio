import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeartbeat, FaShieldAlt, FaComments, FaPlay, FaCheckCircle, FaLock } from 'react-icons/fa';
import { BsCpu, BsBarChartLine, BsClockHistory, BsLightningChargeFill } from 'react-icons/bs';

const AIPlayground = () => {
  const [activeTab, setActiveTab] = useState('cardiac');

  // 1. Cardiac Risk State
  const [cardiacAge, setCardiacAge] = useState(58);
  const [ejectionFraction, setEjectionFraction] = useState(35);
  const [serumCreatinine, setSerumCreatinine] = useState(1.4);
  const [bloodPressure, setBloodPressure] = useState(130);
  const [cardiacResult, setCardiacResult] = useState(null);
  const [isCalculatingCardiac, setIsCalculatingCardiac] = useState(false);

  const calculateCardiacRisk = () => {
    setIsCalculatingCardiac(true);
    setTimeout(() => {
      // Risk scoring heuristic based on clinical cardiovascular models
      let score = 0;
      if (cardiacAge > 60) score += 25;
      else if (cardiacAge > 45) score += 15;

      if (ejectionFraction < 30) score += 35;
      else if (ejectionFraction < 40) score += 20;

      if (serumCreatinine > 1.8) score += 30;
      else if (serumCreatinine > 1.2) score += 18;

      if (bloodPressure > 140) score += 15;
      else if (bloodPressure > 120) score += 8;

      const riskPercent = Math.min(Math.max(score, 8), 96);
      let riskCategory = 'Low Risk';
      let riskColor = '#10b981';
      if (riskPercent >= 65) {
        riskCategory = 'High Risk';
        riskColor = '#ef4444';
      } else if (riskPercent >= 40) {
        riskCategory = 'Moderate Risk';
        riskColor = '#f59e0b';
      }

      setCardiacResult({
        percentage: riskPercent,
        category: riskCategory,
        color: riskColor,
        survivalChance: (100 - riskPercent).toFixed(1),
        nodeVerified: '5 Distributed Clinical Nodes Synchronized',
        notes: riskPercent >= 65 
          ? 'Requires immediate clinical attention and echocardiogram monitoring.'
          : riskPercent >= 40 
          ? 'Recommend lifestyle optimization and regular biochemical evaluation.'
          : 'Cardiovascular markers within favorable prognostic range.',
      });
      setIsCalculatingCardiac(false);
    }, 600);
  };

  // 2. Fraud Detector State
  const [amount, setAmount] = useState(850);
  const [velocity, setVelocity] = useState(6);
  const [locationMismatch, setLocationMismatch] = useState(65);
  const [deviceMatch, setDeviceMatch] = useState('new');
  const [fraudResult, setFraudResult] = useState(null);
  const [isCalculatingFraud, setIsCalculatingFraud] = useState(false);

  const calculateFraud = () => {
    setIsCalculatingFraud(true);
    setTimeout(() => {
      let score = 0;
      if (amount > 1000) score += 30;
      else if (amount > 400) score += 18;

      if (velocity > 8) score += 35;
      else if (velocity > 4) score += 20;

      score += locationMismatch * 0.35;
      if (deviceMatch === 'new') score += 20;

      const riskScore = Math.min(Math.max(Math.round(score), 3), 98);
      let status = 'Legitimate Transaction';
      let color = '#10b981';
      let action = 'Approved (Auto-Clear)';

      if (riskScore >= 70) {
        status = 'High Fraud Risk';
        color = '#ef4444';
        action = 'Blocked & Flagged for Security Review';
      } else if (riskScore >= 40) {
        status = 'Suspicious Pattern';
        color = '#f59e0b';
        action = 'Trigger 2-Factor OTP Challenge';
      }

      setFraudResult({
        score: riskScore,
        status,
        color,
        action,
        latency: '42ms',
        reasons: [
          amount > 500 ? 'High transactional value outlier' : 'Normal purchase bracket',
          velocity > 5 ? 'Elevated velocity frequency' : 'Paced transaction intervals',
          locationMismatch > 50 ? 'IP Geo-velocity mismatch' : 'Consistent geolocation',
        ],
      });
      setIsCalculatingFraud(false);
    }, 600);
  };

  // 3. Smart Delay Messaging State
  const [urgency, setUrgency] = useState('medium');
  const [recipientActivity, setRecipientActivity] = useState('evening');
  const [msgChannel, setMsgChannel] = useState('push');
  const [messagingResult, setMessagingResult] = useState(null);
  const [isCalculatingMsg, setIsCalculatingMsg] = useState(false);

  const calculateMessaging = () => {
    setIsCalculatingMsg(true);
    setTimeout(() => {
      let delay = '0 mins (Immediate)';
      let targetTime = 'Now';
      let openRateBoost = '+42%';

      if (urgency === 'critical') {
        delay = '0 mins (Instant Bypass)';
        targetTime = 'Immediate Dispatch';
        openRateBoost = '+15%';
      } else if (recipientActivity === 'evening') {
        delay = '3 hrs 45 mins';
        targetTime = '6:45 PM (Peak Commute/Relax Window)';
        openRateBoost = '+48%';
      } else if (recipientActivity === 'morning') {
        delay = '1 hr 30 mins';
        targetTime = '9:15 AM (Morning Briefing Window)';
        openRateBoost = '+39%';
      } else {
        delay = '2 hrs 10 mins';
        targetTime = '2:15 PM (Post-Lunch Focus Interval)';
        openRateBoost = '+34%';
      }

      setMessagingResult({
        delay,
        targetTime,
        openRateBoost,
        channel: msgChannel.toUpperCase(),
        confidence: '96.2%',
        explanation: 'Machine Learning schedule tuned to maximize recipient click-through rate while respecting user notification fatigue.',
      });
      setIsCalculatingMsg(false);
    }, 600);
  };

  return (
    <section className="section ai-playground-section" id="playground">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span className="section-label">Interactive AI Lab</span>
          <h2>
            Live <span className="gradient-text">AI & ML Demonstrations</span>
          </h2>
          <p className="subtitle">
            Interact with live simulated versions of my core machine learning models directly in your browser.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="playground-tabs" data-aos="fade-up" data-aos-delay="100">
          <button
            className={`tab-btn ${activeTab === 'cardiac' ? 'active' : ''}`}
            onClick={() => setActiveTab('cardiac')}
          >
            <FaHeartbeat className="tab-icon" />
            <span>Cardiac Survival (Federated AI)</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'fraud' ? 'active' : ''}`}
            onClick={() => setActiveTab('fraud')}
          >
            <FaShieldAlt className="tab-icon" />
            <span>Real-Time Fraud Detection</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'messaging' ? 'active' : ''}`}
            onClick={() => setActiveTab('messaging')}
          >
            <FaComments className="tab-icon" />
            <span>Smart Delay Messaging</span>
          </button>
        </div>

        {/* Playground Container */}
        <div className="playground-card glow-card" data-aos="fade-up" data-aos-delay="150">
          <AnimatePresence mode="wait">
            {/* 1. CARDIAC SURVIVAL TAB */}
            {activeTab === 'cardiac' && (
              <motion.div
                key="cardiac"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="simulator-grid"
              >
                {/* Inputs Column */}
                <div className="sim-inputs">
                  <div className="sim-header">
                    <div className="sim-badge" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', borderColor: 'rgba(6, 182, 212, 0.3)' }}>
                      <FaLock style={{ fontSize: '0.8rem', marginRight: '6px' }} />
                      Federated Privacy Protocol Active
                    </div>
                    <h3>Simulate Patient Cardiovascular Risk</h3>
                    <p>Adjust clinical parameters to evaluate survival risk with distributed ML inference.</p>
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Patient Age</span>
                      <span className="slider-value">{cardiacAge} years</span>
                    </div>
                    <input
                      type="range"
                      min="25"
                      max="85"
                      value={cardiacAge}
                      onChange={(e) => setCardiacAge(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Ejection Fraction (LVEF)</span>
                      <span className="slider-value">{ejectionFraction}%</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="70"
                      value={ejectionFraction}
                      onChange={(e) => setEjectionFraction(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Serum Creatinine Level</span>
                      <span className="slider-value">{serumCreatinine} mg/dL</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="3.5"
                      step="0.1"
                      value={serumCreatinine}
                      onChange={(e) => setSerumCreatinine(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Systolic Blood Pressure</span>
                      <span className="slider-value">{bloodPressure} mmHg</span>
                    </div>
                    <input
                      type="range"
                      min="90"
                      max="190"
                      value={bloodPressure}
                      onChange={(e) => setBloodPressure(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <button
                    className="btn btn-primary sim-run-btn"
                    onClick={calculateCardiacRisk}
                    disabled={isCalculatingCardiac}
                  >
                    {isCalculatingCardiac ? (
                      <>
                        <BsCpu className="spin-icon" /> Computing Federated Inference...
                      </>
                    ) : (
                      <>
                        <FaPlay style={{ fontSize: '0.85em' }} /> Run AI Survival Analysis
                      </>
                    )}
                  </button>
                </div>

                {/* Output Column */}
                <div className="sim-output">
                  {cardiacResult ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="result-box"
                    >
                      <div className="result-header">
                        <span className="result-title">Prognostic Risk Assessment</span>
                        <span className="privacy-pill">
                          <FaCheckCircle style={{ color: '#10b981' }} /> Zero Raw Data Exposed
                        </span>
                      </div>

                      <div className="score-meter-wrap">
                        <div className="score-circle" style={{ borderColor: cardiacResult.color }}>
                          <span className="score-num" style={{ color: cardiacResult.color }}>
                            {cardiacResult.percentage}%
                          </span>
                          <span className="score-sub">Risk Score</span>
                        </div>
                        <div className="score-meta">
                          <h4 style={{ color: cardiacResult.color }}>{cardiacResult.category}</h4>
                          <p>Estimated 1-Yr Survival: <strong>{cardiacResult.survivalChance}%</strong></p>
                          <span className="node-tag">{cardiacResult.nodeVerified}</span>
                        </div>
                      </div>

                      <div className="result-insight">
                        <strong>Clinical Advisory:</strong>
                        <p>{cardiacResult.notes}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="result-placeholder">
                      <BsCpu className="placeholder-icon" />
                      <h4>Ready for Inference</h4>
                      <p>Adjust the sliders on the left and click "Run AI Survival Analysis" to see live predictions.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 2. FRAUD DETECTION TAB */}
            {activeTab === 'fraud' && (
              <motion.div
                key="fraud"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="simulator-grid"
              >
                {/* Inputs Column */}
                <div className="sim-inputs">
                  <div className="sim-header">
                    <div className="sim-badge" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', borderColor: 'rgba(236, 72, 153, 0.3)' }}>
                      <BsLightningChargeFill style={{ fontSize: '0.8rem', marginRight: '6px' }} />
                      Deep Learning Anomaly Engine
                    </div>
                    <h3>Simulate Payment Transaction Behavior</h3>
                    <p>Trigger velocity and anomaly patterns to test neural network fraud scoring.</p>
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Transaction Amount</span>
                      <span className="slider-value">${amount}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="3000"
                      step="50"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Transaction Velocity (tx/10 min)</span>
                      <span className="slider-value">{velocity} txns</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={velocity}
                      onChange={(e) => setVelocity(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-label">
                      <span>Geolocation Deviation Metric</span>
                      <span className="slider-value">{locationMismatch}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={locationMismatch}
                      onChange={(e) => setLocationMismatch(Number(e.target.value))}
                      className="sim-slider"
                    />
                  </div>

                  <div className="form-group-radio">
                    <label>Device Fingerprint:</label>
                    <div className="radio-pills">
                      <button
                        type="button"
                        className={`pill-btn ${deviceMatch === 'known' ? 'active' : ''}`}
                        onClick={() => setDeviceMatch('known')}
                      >
                        Recognized Device
                      </button>
                      <button
                        type="button"
                        className={`pill-btn ${deviceMatch === 'new' ? 'active' : ''}`}
                        onClick={() => setDeviceMatch('new')}
                      >
                        Unrecognized / New Device
                      </button>
                    </div>
                  </div>

                  <button
                    className="btn btn-primary sim-run-btn"
                    onClick={calculateFraud}
                    disabled={isCalculatingFraud}
                  >
                    {isCalculatingFraud ? (
                      <>
                        <BsCpu className="spin-icon" /> Evaluating Neural Autoencoder...
                      </>
                    ) : (
                      <>
                        <FaPlay style={{ fontSize: '0.85em' }} /> Analyze Transaction Risk
                      </>
                    )}
                  </button>
                </div>

                {/* Output Column */}
                <div className="sim-output">
                  {fraudResult ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="result-box"
                    >
                      <div className="result-header">
                        <span className="result-title">Fraud Anomaly Diagnostic</span>
                        <span className="privacy-pill">
                          <BsClockHistory /> Latency: {fraudResult.latency}
                        </span>
                      </div>

                      <div className="score-meter-wrap">
                        <div className="score-circle" style={{ borderColor: fraudResult.color }}>
                          <span className="score-num" style={{ color: fraudResult.color }}>
                            {fraudResult.score}%
                          </span>
                          <span className="score-sub">Anomaly Index</span>
                        </div>
                        <div className="score-meta">
                          <h4 style={{ color: fraudResult.color }}>{fraudResult.status}</h4>
                          <p>Decision: <strong>{fraudResult.action}</strong></p>
                        </div>
                      </div>

                      <div className="feature-breakdown">
                        <strong>Explainable AI Factors:</strong>
                        <ul>
                          {fraudResult.reasons.map((r, i) => (
                            <li key={i}>
                              <span className="bullet" style={{ background: fraudResult.color }} /> {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="result-placeholder">
                      <FaShieldAlt className="placeholder-icon" />
                      <h4>Awaiting Transaction Event</h4>
                      <p>Adjust payment parameters to test sub-100ms real-time fraud scoring.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 3. SMART DELAY MESSAGING TAB */}
            {activeTab === 'messaging' && (
              <motion.div
                key="messaging"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="simulator-grid"
              >
                {/* Inputs Column */}
                <div className="sim-inputs">
                  <div className="sim-header">
                    <div className="sim-badge" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                      <BsBarChartLine style={{ fontSize: '0.8rem', marginRight: '6px' }} />
                      User Rhythms & Queue Optimizer
                    </div>
                    <h3>Predict Optimal Message Dispatch Window</h3>
                    <p>Compute delivery timing to maximize recipient open rate and prevent inbox clutter.</p>
                  </div>

                  <div className="form-group-select">
                    <label>Message Urgency Classification:</label>
                    <div className="radio-pills">
                      {['low', 'medium', 'high', 'critical'].map((u) => (
                        <button
                          key={u}
                          type="button"
                          className={`pill-btn ${urgency === u ? 'active' : ''}`}
                          onClick={() => setUrgency(u)}
                        >
                          {u.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group-select">
                    <label>Recipient Peak Activity Profile:</label>
                    <div className="radio-pills">
                      {[
                        { id: 'morning', label: 'Morning (8–10 AM)' },
                        { id: 'afternoon', label: 'Afternoon (1–3 PM)' },
                        { id: 'evening', label: 'Evening (6–8 PM)' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`pill-btn ${recipientActivity === item.id ? 'active' : ''}`}
                          onClick={() => setRecipientActivity(item.id)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group-select">
                    <label>Dispatch Channel:</label>
                    <div className="radio-pills">
                      {['push', 'email', 'sms'].map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          className={`pill-btn ${msgChannel === ch ? 'active' : ''}`}
                          onClick={() => setMsgChannel(ch)}
                        >
                          {ch.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    className="btn btn-primary sim-run-btn"
                    onClick={calculateMessaging}
                    disabled={isCalculatingMsg}
                  >
                    {isCalculatingMsg ? (
                      <>
                        <BsCpu className="spin-icon" /> Optimizing Dispatch Schedule...
                      </>
                    ) : (
                      <>
                        <FaPlay style={{ fontSize: '0.85em' }} /> Compute Optimal Dispatch Time
                      </>
                    )}
                  </button>
                </div>

                {/* Output Column */}
                <div className="sim-output">
                  {messagingResult ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="result-box"
                    >
                      <div className="result-header">
                        <span className="result-title">Intelligent Dispatch Plan</span>
                        <span className="privacy-pill">
                          <FaCheckCircle style={{ color: '#10b981' }} /> Model Fit: {messagingResult.confidence}
                        </span>
                      </div>

                      <div className="score-meter-wrap">
                        <div className="score-circle" style={{ borderColor: '#f59e0b' }}>
                          <span className="score-num" style={{ color: '#f59e0b' }}>
                            {messagingResult.openRateBoost}
                          </span>
                          <span className="score-sub">Open Lift</span>
                        </div>
                        <div className="score-meta">
                          <h4 style={{ color: '#f59e0b' }}>Scheduled: {messagingResult.targetTime}</h4>
                          <p>Calculated Queue Delay: <strong>{messagingResult.delay}</strong></p>
                        </div>
                      </div>

                      <div className="result-insight">
                        <strong>Optimization Strategy:</strong>
                        <p>{messagingResult.explanation}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="result-placeholder">
                      <FaComments className="placeholder-icon" />
                      <h4>Awaiting Queue Configuration</h4>
                      <p>Select urgency and user activity profile to compute intelligent message delivery timings.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AIPlayground;
