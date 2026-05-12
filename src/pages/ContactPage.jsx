import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, EASE } from '@/lib/motion'
import { useRouter, Link } from '@/lib/router'

const PROJECT_TYPES = [
  'BMS / BAS — full system',
  'HVAC controls',
  'DDC panel scope',
  'BMS programming',
  'BACnet / Modbus integration',
  'Graphics & dashboards',
  'Energy monitoring',
  'Testing & commissioning',
  'Troubleshooting & optimisation',
  'Technical support',
  'Other',
]

const ROLES = ['Contractor', 'Consultant', 'Developer', 'Facility manager', 'Building owner', 'Other']
const STAGES = ['Concept', 'Design', 'Tender', 'Construction', 'Commissioning', 'In operation']
const REFERRALS = ['Referral', 'LinkedIn', 'Search', 'Email / signature', 'Other']

export default function ContactPage() {
  const { query } = useRouter()

  const [values, setValues] = useState(() => ({
    name: '', company: '', role: '', email: '', phone: '',
    project_location: '', project_type: '', project_stage: '',
    scope: '', referral: '', website_hp: '',
  }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  // Prefill project type from ?service= deep link
  useEffect(() => {
    const svc = query.service
    if (svc && PROJECT_TYPES.includes(svc)) {
      setValues(v => ({ ...v, project_type: svc }))
    }
  }, [query.service])

  const setField = (k, v) => {
    setValues(prev => ({ ...prev, [k]: v }))
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: null }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim())             next.name = 'This field is required.'
    if (!values.company.trim())          next.company = 'This field is required.'
    if (!values.role)                    next.role = 'This field is required.'
    if (!values.email.trim())            next.email = 'This field is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Use a valid email address.'
    if (!values.project_location.trim()) next.project_location = 'This field is required.'
    if (!values.project_type)            next.project_type = 'This field is required.'
    if (!values.project_stage)           next.project_stage = 'This field is required.'
    if (!values.scope.trim())            next.scope = 'This field is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Honeypot
    if (values.website_hp.trim() !== '') return

    if (!validate()) {
      const first = Object.keys(errors)[0] || Object.keys(values).find(k => errors[k])
      if (first) {
        const el = document.getElementById(first)
        if (el) el.focus()
      }
      return
    }

    setStatus('sending')
    setErrorMsg('')

    const fd = new FormData()
    fd.append('access_key', 'd794af6d-2621-4d79-b4e1-eb5897df58f6')
    fd.append('subject', `Servomatrix inquiry — ${values.project_type} · ${values.project_stage}`)
    Object.entries(values).forEach(([k, v]) => {
      if (k !== 'website_hp') fd.append(k, v)
    })

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      const json = await res.json()
      if (json.success) {
        setStatus('success')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        throw new Error(json.message || 'Submission failed.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Network error — please try again.')
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>Contact</motion.p>
          <motion.h1 {...fadeUp(0.05)}>Start a project.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            Share the project type, stage, and scope. A lead engineer will review your brief and reply within one business day.
          </motion.p>
        </div>
      </section>

      <section className="section no-rule" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-grid">

            <motion.aside
              className="contact-info"
              aria-label="Direct contact"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="contact-info-block">
                <h4>Engineering</h4>
                <a href="mailto:engineering@servomatrix.com">engineering@servomatrix.com</a>
              </div>
              <div className="contact-info-block">
                <h4>Phone</h4>
                <a href="tel:+61300000000">+61 3 0000 0000</a>
              </div>
              <div className="contact-info-block">
                <h4>Location</h4>
                <p>Melbourne, Australia<br />Working across AU</p>
              </div>
              <div className="contact-info-block">
                <h4>Response time</h4>
                <p>One business day. If urgent, call the line above.</p>
              </div>
              <div className="contact-info-block">
                <h4>LinkedIn</h4>
                <a href="https://www.linkedin.com/company/servomatrix" rel="noopener" target="_blank">
                  linkedin.com/company/servomatrix
                </a>
              </div>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className="form-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <div className="check" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7L6 11L12 3" strokeWidth="1.6" />
                      </svg>
                    </div>
                    <h3>Inquiry received.</h3>
                    <p>
                      A lead engineer will review your scope and reply within one business day.
                      If your project is urgent, call{' '}
                      <a href="tel:+61300000000" style={{ borderBottom: '1px solid var(--ink)' }}>
                        +61 3 0000 0000
                      </a>.
                    </p>
                    <Link className="btn btn-outline btn-sm" to="/">Return to home</Link>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    className="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Honeypot */}
                    <div className="form-honeypot" aria-hidden="true">
                      <label htmlFor="website_hp">Website</label>
                      <input
                        type="text"
                        id="website_hp"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website_hp}
                        onChange={e => setField('website_hp', e.target.value)}
                      />
                    </div>

                    <div className="form-row">
                      <FieldText id="name" label="Name" required value={values.name} error={errors.name} onChange={v => setField('name', v)} autoComplete="name" />
                      <FieldText id="company" label="Company" required value={values.company} error={errors.company} onChange={v => setField('company', v)} autoComplete="organization" />
                    </div>

                    <div className="form-row">
                      <FieldSelect id="role" label="Role" required value={values.role} error={errors.role} onChange={v => setField('role', v)} options={ROLES} />
                      <FieldText id="email" type="email" label="Email" required value={values.email} error={errors.email} onChange={v => setField('email', v)} autoComplete="email" />
                    </div>

                    <div className="form-row">
                      <FieldText id="phone" type="tel" label="Phone (optional)" value={values.phone} onChange={v => setField('phone', v)} autoComplete="tel" />
                      <FieldText id="project_location" label="Project location" required value={values.project_location} error={errors.project_location} onChange={v => setField('project_location', v)} placeholder="City / State" />
                    </div>

                    <div className="form-row">
                      <FieldSelect id="project_type" label="Project type" required value={values.project_type} error={errors.project_type} onChange={v => setField('project_type', v)} options={PROJECT_TYPES} />
                      <FieldSelect id="project_stage" label="Project stage" required value={values.project_stage} error={errors.project_stage} onChange={v => setField('project_stage', v)} options={STAGES} />
                    </div>

                    <div className="form-row single">
                      <div className={`field${errors.scope ? ' error' : ''}`}>
                        <label htmlFor="scope">Scope summary <span className="req">*</span></label>
                        <textarea
                          id="scope"
                          name="scope"
                          rows={5}
                          value={values.scope}
                          onChange={e => setField('scope', e.target.value)}
                          placeholder="Brief description of the project — building type, plant scope, controls scope, timeline, any specific protocols or systems to integrate."
                        />
                        <span className="error-msg">{errors.scope || ' '}</span>
                      </div>
                    </div>

                    <div className="form-row single">
                      <FieldSelect id="referral" label="How did you hear about us? (optional)" value={values.referral} onChange={v => setField('referral', v)} options={REFERRALS} />
                    </div>

                    <motion.button
                      type="submit"
                      className="btn btn-primary form-submit"
                      disabled={status === 'sending'}
                      whileHover={status === 'sending' ? {} : { scale: 1.01 }}
                      whileTap={status === 'sending' ? {} : { scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                    >
                      {status === 'sending' ? (
                        <><span className="spinner" /> Sending…</>
                      ) : (
                        <>Send inquiry <span className="arrow" aria-hidden="true">→</span></>
                      )}
                    </motion.button>

                    {status === 'error' && (
                      <p className="form-footnote" style={{ color: 'var(--signal)' }}>
                        {errorMsg}
                      </p>
                    )}

                    <p className="form-footnote">
                      By submitting, you agree your details will be used to respond to this inquiry. We don’t share contact data. See{' '}
                      <Link to="/privacy" style={{ borderBottom: '1px solid var(--muted)' }}>privacy</Link>.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Field primitives ---------- */

function FieldText({ id, label, required, value, error, onChange, type = 'text', placeholder, autoComplete }) {
  return (
    <div className={`field${error ? ' error' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span className="req">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <span className="error-msg">{error || ' '}</span>
    </div>
  )
}

function FieldSelect({ id, label, required, value, error, onChange, options }) {
  return (
    <div className={`field${error ? ' error' : ''}`}>
      <label htmlFor={id}>
        {label} {required && <span className="req">*</span>}
      </label>
      <select id={id} name={id} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select…</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span className="error-msg">{error || ' '}</span>
    </div>
  )
}
