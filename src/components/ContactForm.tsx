'use client'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, CheckCircle2, ChevronDown, LoaderCircle, X } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { tx, ui } from '@/data/site'
import {
 SCALES, SOLUTIONS, SYSTEMS, TASKS, TIMELINES, USERS,
 briefCopy, briefLines, emptyBrief, hasBrief, suggestedSolutions,
 type Brief, type BriefOption,
} from '@/data/solution-builder'

const schema=z.object({
 name:z.string().min(2),
 company:z.string().optional(),
 email:z.email(),
 phone:z.string().min(7),
 message:z.string(),
})
type FormData=z.infer<typeof schema>

const formCopy={
 uz:{
  name:'Ism va familiya',company:'Kompaniya',phone:'Telefon',message:'Xabar',
  messageError:'Xabarni yozing.',send:'Xabar yuborish',
  sendError:'Xabar yuborilmadi. Keyinroq qayta urinib ko‘ring.',
  sentTitle:'Xabar yuborildi',
  sentText:'Tez orada siz bilan bog‘lanamiz.',
 },
 ru:{
  name:'Имя и фамилия',company:'Компания',phone:'Телефон',message:'Сообщение',
  messageError:'Напишите сообщение.',send:'Отправить сообщение',
  sendError:'Не удалось отправить сообщение. Попробуйте позже.',
  sentTitle:'Сообщение отправлено',
  sentText:'Мы скоро свяжемся с вами.',
 },
 en:{
  name:'Full name',company:'Company',phone:'Phone',message:'Message',
  messageError:'Please enter a message.',send:'Send message',
  sendError:'Could not send your message. Please try again later.',
  sentTitle:'Message sent',
  sentText:'We will get back to you shortly.',
 },
}

const LAST_STEP=3

function Label({children,required}:{children:string,required?:boolean}){
 return <span>{children}{required&&<i className="req">*</i>}</span>
}

function ChipGroup({label,options,locale,selected,onToggle}:{label:string,options:readonly BriefOption[],locale:Locale,selected:readonly string[],onToggle:(id:string)=>void}){
 return <fieldset className="brief-group">
  <legend>{label}</legend>
  <div className="brief-chips">{options.map(o=>{const on=selected.includes(o.id);return <button type="button" key={o.id} className={'brief-chip'+(on?' on':'')} aria-pressed={on} onClick={()=>onToggle(o.id)}>{on&&<Check aria-hidden/>}{tx(o.title,locale)}</button>})}</div>
 </fieldset>
}

function Segment({label,options,locale,value,onPick}:{label:string,options:readonly BriefOption[],locale:Locale,value?:string,onPick:(id:string)=>void}){
 return <fieldset className="brief-group">
  <legend>{label}</legend>
  <div className="brief-segment">{options.map(o=>{const on=value===o.id;return <button type="button" key={o.id} className={on?'on':''} aria-pressed={on} onClick={()=>onPick(o.id)}>{tx(o.title,locale)}</button>})}</div>
 </fieldset>
}

function OptionList({options,locale,selected,onToggle}:{options:readonly BriefOption[],locale:Locale,selected:readonly string[],onToggle:(id:string)=>void}){
 return <div className="brief-options">{options.map(o=>{const on=selected.includes(o.id);return <button type="button" key={o.id} className={'brief-option'+(on?' on':'')} aria-pressed={on} onClick={()=>onToggle(o.id)}>
  <i aria-hidden>{on&&<Check/>}</i>
  <strong>{tx(o.title,locale)}</strong>
  {o.text&&<span>{tx(o.text,locale)}</span>}
 </button>})}</div>
}

// Progress drawn as a small GIS layer stack: step 1 is the base layer, each finished step settles on top.
const PLATE_W=44,HALF=7,DEPTH=3,GAP=11
function LayerStack({labels,metas,step,maxStep,onPick,ariaLabel}:{labels:readonly string[],metas:readonly string[],step:number,maxStep:number,onPick:(i:number)=>void,ariaLabel:string}){
 const n=labels.length
 const h=(n-1)*GAP+HALF*2+DEPTH+2
 const mid=PLATE_W/2
 const state=(i:number)=>i<step?'done':i===step?'current':'todo'
 return <nav className="brief-stack" aria-label={ariaLabel}>
  <svg viewBox={`0 0 ${PLATE_W} ${h}`} width={PLATE_W} height={h} aria-hidden>
   {labels.map((label,i)=>{const cy=h-DEPTH-HALF-1-i*GAP;return <g key={label} className={'plate '+state(i)}>
    <polygon className="side" points={`1,${cy} ${mid},${cy+HALF} ${mid},${cy+HALF+DEPTH} 1,${cy+DEPTH}`}/>
    <polygon className="side dark" points={`${mid},${cy+HALF} ${PLATE_W-1},${cy} ${PLATE_W-1},${cy+DEPTH} ${mid},${cy+HALF+DEPTH}`}/>
    <polygon className="top" points={`${mid},${cy-HALF} ${PLATE_W-1},${cy} ${mid},${cy+HALF} 1,${cy}`}/>
   </g>})}
  </svg>
  <ol>{labels.map((label,i)=><li key={label}>
   <button type="button" className={state(i)} aria-label={metas[i]?`${label}, ${metas[i]}`:label} aria-current={i===step?'step':undefined} disabled={i>maxStep} onClick={()=>onPick(i)}>
    <span aria-hidden><small>0{i+1}</small><b>{label}</b></span>{metas[i]&&<em aria-hidden>{metas[i]}</em>}
   </button>
  </li>)}</ol>
 </nav>
}

export function ContactForm({locale,compact=false}:{locale:Locale,compact?:boolean}){
 const t=ui[locale];const f=formCopy[locale];const b=briefCopy[locale]
 const [sent,setSent]=useState(false)
 const [submitError,setSubmitError]=useState('')
 const [step,setStep]=useState(0)
 const [maxStep,setMaxStep]=useState(0)
 const [brief,setBrief]=useState<Brief>(emptyBrief)
 const [solutionsTouched,setSolutionsTouched]=useState(false)
 const rootRef=useRef<HTMLFormElement>(null)
 const headingRef=useRef<HTMLHeadingElement>(null)
 const stepChanged=useRef(false)
 const {register,handleSubmit,formState:{errors,isSubmitting},reset,setError,clearErrors}=useForm<FormData>({resolver:zodResolver(schema),defaultValues:{company:'',message:''}})

 useEffect(()=>{
  if(!sent)return
  const id=window.setTimeout(()=>setSent(false),6000)
  return()=>window.clearTimeout(id)
 },[sent])

 useEffect(()=>{
  if(!stepChanged.current)return
  headingRef.current?.focus({preventScroll:true})
  const top=rootRef.current?.getBoundingClientRect().top??0
  if(top<0)rootRef.current?.scrollIntoView({behavior:'smooth',block:'start'})
 },[step])

 const goTo=(next:number)=>{
  if(next===1&&!solutionsTouched)setBrief(prev=>({...prev,solutions:suggestedSolutions(prev.tasks)}))
  stepChanged.current=true
  setStep(next)
  setMaxStep(m=>Math.max(m,next))
 }

 const toggleMany=(key:'tasks'|'solutions'|'systems',id:string)=>{
  if(key==='solutions')setSolutionsTouched(true)
  setBrief(prev=>{const list=prev[key];return {...prev,[key]:list.includes(id)?list.filter(x=>x!==id):[...list,id]}})
 }
 const toggleOne=(key:'scale'|'users'|'timeline',id:string)=>setBrief(prev=>({...prev,[key]:prev[key]===id?undefined:id}))

 const suggested=suggestedSolutions(brief.tasks)
 const recommendedSolutions=SOLUTIONS.filter(s=>suggested.includes(s.id))
 const otherSolutions=SOLUTIONS.filter(s=>!suggested.includes(s.id))
 const detailsAnswered=[brief.scale,brief.users,brief.timeline,brief.systems.length?'y':undefined].filter(Boolean).length
 const messageRequired=brief.tasks.length===0

 const submit=async(values:FormData)=>{
  setSubmitError('')
  if(messageRequired&&values.message.trim().length<5){setError('message',{type:'manual'});return}
  try{
   const res=await fetch('/api/contact',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...values,company:values.company?.trim()||'',locale,brief:hasBrief(brief)?brief:undefined}),
   })
   if(!res.ok) throw new Error('send failed')
   reset()
   setBrief(emptyBrief())
   setSolutionsTouched(false)
   stepChanged.current=true
   setStep(0)
   setMaxStep(0)
   setSent(true)
  }catch{
   setSubmitError(f.sendError)
  }
 }

 const heading=(text:string,hint?:string)=><div className="brief-head">
  <h3 ref={headingRef} tabIndex={-1}>{text}</h3>
  {hint&&<p>{hint}</p>}
 </div>

 return <form ref={rootRef} className={'contact-form brief-form '+(compact?'compact':'')} onSubmit={handleSubmit(submit)} noValidate>
  {sent&&(
   <div className="form-toast full" role="status">
    <CheckCircle2/>
    <div>
     <strong>{f.sentTitle}</strong>
     <p>{f.sentText}</p>
    </div>
    <button type="button" aria-label="OK" onClick={()=>setSent(false)}><X/></button>
   </div>
  )}

  <LayerStack
   labels={b.steps}
   metas={[b.picked(brief.tasks.length),b.picked(brief.solutions.length),b.answered(detailsAnswered,4),'']}
   step={step}
   maxStep={maxStep}
   onPick={goTo}
   ariaLabel={`${b.layers}. ${b.stepOf(step+1,LAST_STEP+1)}`}
  />

  {step===0&&<div className="brief-panel">
   {heading(b.taskTitle,b.taskHint)}
   <OptionList options={TASKS} locale={locale} selected={brief.tasks} onToggle={id=>toggleMany('tasks',id)}/>
   <div className="brief-nav">
    <button type="button" className="brief-link" onClick={()=>goTo(LAST_STEP)}>{b.skip}</button>
    <button type="button" className="form-submit brief-next" disabled={brief.tasks.length===0} onClick={()=>goTo(1)}>{b.next}</button>
   </div>
  </div>}

  {step===1&&<div className="brief-panel">
   {heading(b.solutionTitle,b.solutionHint)}
   {recommendedSolutions.length>0&&<div className="brief-section">
    <h4>{b.recommended}</h4>
    <OptionList options={recommendedSolutions} locale={locale} selected={brief.solutions} onToggle={id=>toggleMany('solutions',id)}/>
   </div>}
   <div className="brief-section">
    {recommendedSolutions.length>0&&<h4>{b.others}</h4>}
    <OptionList options={otherSolutions} locale={locale} selected={brief.solutions} onToggle={id=>toggleMany('solutions',id)}/>
   </div>
   <div className="brief-nav">
    <button type="button" className="brief-back" onClick={()=>goTo(0)}>{b.back}</button>
    <button type="button" className="form-submit brief-next" onClick={()=>goTo(2)}>{b.next}</button>
   </div>
  </div>}

  {step===2&&<div className="brief-panel">
   {heading(b.detailsTitle,b.detailsHint)}
   <Segment label={b.scale} options={SCALES} locale={locale} value={brief.scale} onPick={id=>toggleOne('scale',id)}/>
   <Segment label={b.users} options={USERS} locale={locale} value={brief.users} onPick={id=>toggleOne('users',id)}/>
   <Segment label={b.timeline} options={TIMELINES} locale={locale} value={brief.timeline} onPick={id=>toggleOne('timeline',id)}/>
   <ChipGroup label={b.systems} options={SYSTEMS} locale={locale} selected={brief.systems} onToggle={id=>toggleMany('systems',id)}/>
   <div className="brief-nav">
    <button type="button" className="brief-back" onClick={()=>goTo(1)}>{b.back}</button>
    <button type="button" className="form-submit brief-next" onClick={()=>goTo(3)}>{b.next}</button>
   </div>
  </div>}

  {step===LAST_STEP&&<div className="brief-panel">
   {heading(b.contactTitle)}
   {hasBrief(brief)
    ?<div className="brief-summary">
      <details>
       <summary><ChevronDown aria-hidden/><b>{b.summary}</b><span>{briefLines(brief,locale).map(([,v])=>v).join('; ')}</span></summary>
       <dl>{briefLines(brief,locale).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </details>
      <button type="button" className="brief-link" onClick={()=>goTo(0)}>{b.edit}</button>
     </div>
    :<button type="button" className="brief-link brief-start" onClick={()=>goTo(0)}>{b.useBuilder}</button>}
   <div className="brief-fields">
    <label><Label required>{f.name}</Label><input autoComplete="name" {...register('name')}/>{errors.name&&<small>{t.required}</small>}</label>
    <label><Label>{f.company}</Label><input autoComplete="organization" {...register('company')}/></label>
    <label><Label required>Email</Label><input type="email" autoComplete="email" {...register('email')}/>{errors.email&&<small>{t.required}</small>}</label>
    <label><Label required>{f.phone}</Label><input type="tel" autoComplete="tel" {...register('phone')}/>{errors.phone&&<small>{t.required}</small>}</label>
    <label className="full"><Label required={messageRequired}>{messageRequired?f.message:b.messageOptional}</Label><textarea rows={5} {...register('message',{onChange:()=>clearErrors('message')})}/>{errors.message&&<small>{f.messageError}</small>}</label>
   </div>
   {submitError&&<p className="form-error full">{submitError}</p>}
   <div className="brief-nav">
    {maxStep>0||hasBrief(brief)?<button type="button" className="brief-back" onClick={()=>goTo(hasBrief(brief)?2:0)}>{b.back}</button>:<span/>}
    <button className="form-submit brief-next" disabled={isSubmitting}>{isSubmitting?<LoaderCircle className="spin"/>:f.send}</button>
   </div>
  </div>}
 </form>
}
