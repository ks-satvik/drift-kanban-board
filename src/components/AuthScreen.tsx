import { useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, Sparkles } from 'lucide-react'
import type { User } from '../types'

function Logo() { return <div className="logo"><span className="logo-mark"><i/><b/><em/></span><strong>drift</strong></div> }

export default function AuthScreen({ signIn }: { signIn: (user: User) => void }) {
  const [email, setEmail] = useState('maya@drift.work'), [password, setPassword] = useState('portfolio'), [showPassword, setShowPassword] = useState(false), [error, setError] = useState('')
  const submit = (event: React.FormEvent) => { event.preventDefault(); if (!email.includes('@') || password.length < 4) { setError('Enter a valid email and at least four characters.'); return } signIn({ name: email.startsWith('maya') ? 'Maya Chen' : email.split('@')[0].replace(/[._-]/g,' ').replace(/\b\w/g,c=>c.toUpperCase()), email, initials: email.slice(0,2).toUpperCase() }) }
  return <main className="auth-page">
    <section className="auth-visual">
      <div className="auth-top"><Logo/><span className="edition"><Sparkles size={14}/> Studio edition</span></div>
      <div className="auth-story"><span className="auth-kicker">Work, with a little more flow</span><h1>Make space for<br/><em>momentum.</em></h1><p>Drift keeps the details visible, the team in sync, and your best work moving forward.</p><div className="auth-proof"><span><Check size={15}/> Live collaboration</span><span><Check size={15}/> Thoughtful by default</span></div></div>
      <div className="floating-board" aria-hidden="true"><div className="float-column one"><small>IN PROGRESS</small><div><i className="pink"/><b>Prototype the new story</b><span>MC</span></div><div><i className="blue"/><b>Plan customer interviews</b><span>RS</span></div></div><div className="float-column two"><small>IN REVIEW</small><div><i className="yellow"/><b>Launch motion studies</b><span>JK</span></div></div><div className="cursor-chip">Theo is here <i/></div></div>
      <span className="auth-foot">Designed for teams who care how work feels.</span>
    </section>
    <section className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><div className="mobile-logo"><Logo/></div><span className="form-kicker">Welcome back</span><h2>Sign in to your space</h2><p>Use the pre-filled demo account or enter any email.</p><label>Email address<input autoFocus type="email" value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Password<div className="password-field"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label><div className="form-options"><label><input type="checkbox" defaultChecked/> Keep me signed in</label><button type="button">Forgot password?</button></div>{error&&<p className="form-error">{error}</p>}<button className="auth-submit">Enter workspace <ArrowRight size={18}/></button><div className="auth-divider"><span>Portfolio demo</span></div><button type="button" className="demo-button" onClick={()=>signIn({name:'Maya Chen',email:'maya@drift.work',initials:'MC'})}>Continue as Maya</button><small className="auth-note">No account is created. Demo data stays in your browser.</small></form></section>
  </main>
}

export { Logo }
