import React, { useState } from "react";

// --- STYLES ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #080c10;
    font-family: 'DM Sans', sans-serif;
  }

  .page {
    min-height: 100vh;
    background: #080c10;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    position: relative;
    overflow: hidden;
  }

  .bg-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
  }
  .bg-orb-1 {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
    top: -150px; left: -150px;
  }
  .bg-orb-2 {
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%);
    bottom: -100px; right: -100px;
  }
  .bg-orb-3 {
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(244,63,94,0.08) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
  }

  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .card {
    position: relative;
    width: 100%;
    max-width: 480px;
    background: rgba(15, 20, 30, 0.85);
    border: 1px solid rgba(99,102,241,0.2);
    border-radius: 24px;
    padding: 2.5rem;
    backdrop-filter: blur(20px);
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.03),
      0 25px 50px rgba(0,0,0,0.5),
      0 0 80px rgba(99,102,241,0.08);
    animation: slideUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .card-header { margin-bottom: 2rem; }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(99,102,241,0.12);
    border: 1px solid rgba(99,102,241,0.25);
    border-radius: 100px;
    padding: 4px 12px;
    font-size: 0.72rem;
    font-weight: 500;
    color: #818cf8;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

  .badge-dot {
    width: 6px; height: 6px;
    background: #818cf8;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%,100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.5; transform: scale(0.8); }
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: #f1f5f9;
    line-height: 1.15;
    letter-spacing: -0.03em;
    margin-bottom: 0.5rem;
  }

  .card-title span {
    background: linear-gradient(135deg, #818cf8 0%, #34d399 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .card-subtitle {
    font-size: 0.88rem;
    color: #64748b;
    font-weight: 300;
    line-height: 1.6;
  }

  .form { display: flex; flex-direction: column; gap: 1.1rem; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .field { display: flex; flex-direction: column; gap: 6px; }

  .label {
    font-size: 0.78rem;
    font-weight: 500;
    color: #94a3b8;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .input-wrap { position: relative; }

  .input-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: #475569;
    font-size: 1rem;
    pointer-events: none;
    transition: color 0.2s;
  }

  .input {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 0.75rem 0.875rem 0.75rem 2.75rem;
    font-size: 0.9rem;
    font-family: 'DM Sans', sans-serif;
    color: #e2e8f0;
    outline: none;
    transition: all 0.2s ease;
  }

  .input::placeholder { color: #334155; }

  .input:focus {
    border-color: rgba(99,102,241,0.5);
    background: rgba(99,102,241,0.05);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
  }

  .input:focus + .input-icon,
  .input-wrap:focus-within .input-icon { color: #818cf8; }

  .input.error { border-color: rgba(244,63,94,0.5); }

  .err-msg {
    font-size: 0.75rem;
    color: #f43f5e;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .eye-btn {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: #475569;
    cursor: pointer;
    padding: 2px;
    font-size: 1rem;
    transition: color 0.2s;
  }
  .eye-btn:hover { color: #818cf8; }

  .strength-bar { display: flex; gap: 4px; margin-top: 4px; }
  .strength-seg {
    flex: 1; height: 3px; border-radius: 99px;
    background: rgba(255,255,255,0.07);
    transition: background 0.3s ease;
  }
  .strength-seg.weak   { background: #f43f5e; }
  .strength-seg.fair   { background: #f59e0b; }
  .strength-seg.good   { background: #10b981; }
  .strength-seg.strong { background: #34d399; }

  .divider { display: flex; align-items: center; gap: 12px; margin: 0.25rem 0; }
  .divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
  .divider-text { font-size: 0.75rem; color: #334155; }

  .terms { display: flex; align-items: flex-start; gap: 10px; cursor: pointer; }

  .checkbox {
    width: 18px; height: 18px; min-width: 18px;
    border-radius: 5px; border: 1px solid rgba(255,255,255,0.15);
    background: rgba(255,255,255,0.04);
    display: flex; align-items: center; justify-content: center;
    margin-top: 1px; transition: all 0.2s; cursor: pointer;
  }
  .checkbox.checked { background: #6366f1; border-color: #6366f1; }

  .terms-text { font-size: 0.82rem; color: #64748b; line-height: 1.5; }
  .terms-text a { color: #818cf8; text-decoration: none; }
  .terms-text a:hover { text-decoration: underline; }

  .submit-btn {
    position: relative; width: 100%; padding: 0.9rem;
    border: none; border-radius: 12px;
    font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700;
    cursor: pointer; overflow: hidden; transition: all 0.2s ease;
    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
    color: #fff; box-shadow: 0 4px 20px rgba(99,102,241,0.35);
  }

  .submit-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(99,102,241,0.45); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .btn-shine {
    position: absolute; top: 0; left: -100%; width: 60%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transform: skewX(-20deg); animation: shine 3s infinite;
  }
  @keyframes shine { 0% { left: -100%; } 30% { left: 150%; } 100% { left: 150%; } }

  .spinner {
    width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff; border-radius: 50%;
    animation: spin 0.7s linear infinite; display: inline-block;
    vertical-align: middle; margin-right: 8px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .login-link { text-align: center; font-size: 0.83rem; color: #475569; margin-top: 0.5rem; }
  .login-link a { color: #818cf8; text-decoration: none; font-weight: 500; }

  .success-overlay {
    position: absolute; inset: 0; background: rgba(15,20,30,0.97);
    border-radius: 24px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 1rem;
    animation: fadeIn 0.4s ease; z-index: 10;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .success-icon {
    width: 64px; height: 64px; background: linear-gradient(135deg, #10b981, #34d399);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 1.8rem; box-shadow: 0 0 30px rgba(16,185,129,0.4);
  }
`;

// --- HELPERS ---
function getPasswordStrength(pwd) {
  if (!pwd) return 0;
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
}

const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
const strengthClass = ["", "weak", "fair", "good", "strong"];

// --- COMPONENTS ---

// MOVED OUTSIDE: This ensures the input doesn't lose focus
const Field = ({ id, label, icon, type = "text", placeholder, right, value, error, onChange }) => (
  <div className="field">
    <label className="label">{label}</label>
    <div className="input-wrap">
      <input
        className={`input${error ? " error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        style={{ paddingRight: right ? "2.75rem" : undefined }}
      />
      <span className="input-icon">{icon}</span>
      {right}
    </div>
    {error && <span className="err-msg">⚠ {error}</span>}
  </div>
);

export default function RegistrationPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", password: "", confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [showCon, setShowCon] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = getPasswordStrength(form.password);

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) e.phone = "Enter valid phone";
    if (form.password.length < 8) e.password = "Min 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    if (!agreed) e.terms = "Please accept terms";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eList = validate();
    if (Object.keys(eList).length) {
      setErrors(eList);
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800)); // Simulate API
    setLoading(false);
    setSuccess(true);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="page">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="grid-bg" />

        <div className="card">
          {success && (
            <div className="success-overlay">
              <div className="success-icon">✓</div>
              <h2 style={{ color: '#fff', fontFamily: 'Syne' }}>Account Created!</h2>
              <p style={{ color: '#64748b' }}>Welcome aboard, {form.firstName}.</p>
            </div>
          )}

          <div className="card-header">
            <div className="badge"><span className="badge-dot" />New Account</div>
            <h1 className="card-title">Create your<br /><span>account.</span></h1>
            <p className="card-subtitle">Join us today — it only takes a minute.</p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <div className="row">
              <Field 
                id="firstName" label="First Name" icon="👤" placeholder="John" 
                value={form.firstName} error={errors.firstName} onChange={handleInputChange} 
              />
              <Field 
                id="lastName" label="Last Name" icon="👤" placeholder="Doe" 
                value={form.lastName} error={errors.lastName} onChange={handleInputChange} 
              />
            </div>

            <Field 
              id="email" label="Email Address" icon="✉" placeholder="f" 
              value={form.email} error={errors.email} onChange={handleInputChange} 
            />

            <Field 
              id="phone" label="Phone Number" icon="📱" placeholder="9876543210" 
              value={form.phone} error={errors.phone} onChange={handleInputChange} 
            />

            {/* Password Field */}
            <div className="field">
              <label className="label">Password</label>
              <div className="input-wrap">
                <input
                  className={`input${errors.password ? " error" : ""}`}
                  type={showPwd ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  style={{ paddingRight: "2.75rem" }}
                />
                <span className="input-icon">🔒</span>
                <button className="eye-btn" onClick={() => setShowPwd(!showPwd)} type="button">
                  {showPwd ? "🙈" : "👁"}
                </button>
              </div>
              {form.password && (
                <>
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className={`strength-seg ${i <= strength ? strengthClass[strength] : ""}`} />
                    ))}
                  </div>
                  <span style={{ fontSize: "0.72rem", color: strength <= 1 ? "#f43f5e" : strength === 2 ? "#f59e0b" : "#34d399" }}>
                    {strengthLabel[strength]}
                  </span>
                </>
              )}
              {errors.password && <span className="err-msg">⚠ {errors.password}</span>}
            </div>

            {/* Confirm Password Field */}
            <Field 
              id="confirm" label="Confirm Password" icon="🔑" type={showCon ? "text" : "password"} 
              placeholder="Re-enter password" value={form.confirm} error={errors.confirm} onChange={handleInputChange}
              right={(
                <button className="eye-btn" onClick={() => setShowCon(!showCon)} type="button">
                  {showCon ? "🙈" : "👁"}
                </button>
              )}
            />

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">almost there</span>
              <div className="divider-line" />
            </div>

            {/* Terms */}
            <div>
              <div className="terms" onClick={() => { setAgreed(!agreed); setErrors({ ...errors, terms: "" }); }}>
                <div className={`checkbox${agreed ? " checked" : ""}`}>
                  {agreed && <span style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 700 }}>✓</span>}
                </div>
                <span className="terms-text">
                  I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                </span>
              </div>
              {errors.terms && <span className="err-msg" style={{ marginTop: 4 }}>⚠ {errors.terms}</span>}
            </div>

            <button className="submit-btn" type="submit" disabled={loading}>
              <span className="btn-shine" />
              {loading ? <><span className="spinner" />Creating Account…</> : "Create Account →"}
            </button>

            <p className="login-link">Already have an account? <a href="#">Sign in</a></p>
          </form>
        </div>
      </div>
    </>
  );
}