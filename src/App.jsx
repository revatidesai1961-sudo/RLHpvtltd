import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X, Globe2, Leaf, PackageCheck, ShieldCheck, Ship, Wheat, Palette, Sparkles, Mail, MapPin, Phone } from 'lucide-react'

const categories = [
  { n:'01', title:'Pottery & Terracotta', desc:'Earth-led forms, handcrafted utility and decorative pieces shaped by Indian makers.', image:'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85', tag:'Craft & homeware' },
  { n:'02', title:'Ceramics', desc:'Considered ceramic collections with attention to form, finish and functional detail.', image:'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1000&q=85', tag:'Craft & homeware' },
  { n:'03', title:'Embroidery & Textiles', desc:'Textile products that bring together material, technique and distinctive surface work.', image:'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1000&q=85', tag:'Textiles' },
  { n:'04', title:'Agricultural Commodities', desc:'Sourcing conversations for selected Indian-origin agricultural products and grains.', image:'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=85', tag:'Agri commodities' }
]
const capabilities = [
  ['01','Buyer-led sourcing','We begin with your market, specification and commercial requirements.'],
  ['02','Product coordination','We coordinate product details, samples and supplier communication.'],
  ['03','Export preparation','We work through packaging, documentation and shipment planning.'],
  ['04','Clear communication','A responsive point of contact from initial enquiry to dispatch planning.']
]

const timeZones = [
  ['INDIA','Asia/Kolkata'],['UAE','Asia/Dubai'],['UK','Europe/London'],
  ['USA · NEW YORK','America/New_York'],['SINGAPORE','Asia/Singapore']
]
function WorldClockStrip(){
  const [now,setNow] = useState(new Date())
  useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),30000);return()=>clearInterval(timer)},[])
  return <div className="topline"><span className="topline-tag">INDIAN ORIGINS · GLOBAL OPPORTUNITIES</span><div className="world-clocks">{timeZones.map(([label,zone])=><span key={zone}><b>{label}</b><time>{new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hour12:false}).format(now)}</time></span>)}</div></div>
}
function LanguageSelector(){
  const [open,setOpen] = useState(false)
  const [languages,setLanguages] = useState([])
  const [selected,setSelected] = useState('English')
  useEffect(()=>{
    const init=()=>{
      if(!window.google?.translate?.TranslateElement || document.getElementById('google_translate_element')?.dataset.ready==='1') return
      new window.google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'google_translate_element')
      const target=document.getElementById('google_translate_element')
      if(target) target.dataset.ready='1'
    }
    window.googleTranslateElementInit=init
    if(!document.querySelector('script[data-google-translate]')){
      const script=document.createElement('script')
      script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async=true
      script.dataset.googleTranslate='true'
      document.body.appendChild(script)
    } else init()
    const poll=setInterval(()=>{
      const select=document.querySelector('#google_translate_element select')
      if(select && select.options.length>1){
        const items=Array.from(select.options).map(o=>({value:o.value,label:o.textContent.trim()})).filter(o=>o.value)
        setLanguages(items)
        clearInterval(poll)
      }
    },500)
    return()=>clearInterval(poll)
  },[])
  const choose=(lang)=>{
    if(lang.value==='en'){
      document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'
      document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain='+location.hostname
      location.reload()
      return
    }
    const select=document.querySelector('#google_translate_element select')
    if(select){select.value=lang.value;select.dispatchEvent(new Event('change',{bubbles:true}));setSelected(lang.label)}
    setOpen(false)
  }
  return <div className="language-wrap"><button className="language-trigger" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open}><Globe2 size={15}/><span>{selected}</span><span className="language-caret">⌄</span></button>{open&&<div className="language-menu">{(languages.length?languages:[{value:'en',label:'English'}]).map(lang=><button key={lang.value} type="button" onClick={()=>choose(lang)}>{lang.label}</button>)}</div>}<div id="google_translate_element" className="google-translate-hidden"/></div>
}
function App(){
  const [menu,setMenu] = useState(false)
  const [form,setForm] = useState({name:'',company:'',email:'',country:'',category:'',message:''})
  const [sent,setSent] = useState(false)
  const submit = e => { e.preventDefault(); const subject=encodeURIComponent('Website enquiry — '+form.category); const body=encodeURIComponent(Object.entries(form).map(([k,v])=>k+': '+v).join('\n')); window.location.href='mailto:rusticalineageheritage@gmail.com?subject='+subject+'&body='+body; setSent(true) }
  return <div>
    <WorldClockStrip/>
    <header className="header"><a className="brand" href="#"><img className="brand-logo" src="/images/brand/logo%20big.webp" alt="Rustica Lineage Heritage Pvt. Ltd." /><span className="brand-name">RUSTICA LINEAGE <b>HERITAGE</b></span></a>
      <button className="mobile-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'nav open':'nav'}><a href="#about" onClick={()=>setMenu(false)}>Our Story</a><a href="#products" onClick={()=>setMenu(false)}>What We Source</a><a href="#approach" onClick={()=>setMenu(false)}>Our Approach</a><a href="#process" onClick={()=>setMenu(false)}>Export Process</a><a className="nav-cta" href="#enquiry" onClick={()=>setMenu(false)}>Enquire <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero"><div className="hero-image"></div><div className="hero-shade"></div><div className="hero-content"><p className="eyebrow light">RUSTICA LINEAGE HERITAGE PVT. LTD.</p><h1>India’s heritage.<br/><em>In a world of</em><br/>possibilities.</h1><p className="hero-copy">Connecting global buyers with Indian craftsmanship, textiles and agricultural products through thoughtful sourcing and dependable trade coordination.</p><a className="button button-gold" href="#products">Explore our capabilities <ArrowRight size={17}/></a></div><div className="hero-note"><span>01 / 04</span><span>ROOTED IN INDIA · CONNECTED TO THE WORLD</span></div></section>
      <section className="intro section-wrap" id="about"><div className="intro-label"><span className="eyebrow">WHO WE ARE</span><span className="vertical-line"></span><span className="muted">A sourcing partner from India</span></div><div className="intro-main"><h2>Trade built on <em>understanding,</em><br/>not just transactions.</h2><div className="intro-bottom"><p>Rustica Lineage Heritage is an India-based merchant export company working to connect international buyers with carefully sourced products. We bring a considered approach to product discovery, supplier coordination and export preparation.</p><a className="text-link" href="#enquiry">Get to know us <ArrowUpRight size={17}/></a></div></div></section>
      <section className="products-section" id="products"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">OUR SOURCING INTERESTS</span><h2>Products with a<br/><em>sense of place.</em></h2></div><p>From the hands of skilled makers to the harvests of Indian fields, we are building sourcing conversations across diverse product categories.</p></div><div className="category-grid">{categories.map(c=><a className="category-card" href={'#enquiry'} key={c.n} onClick={()=>setForm(f=>({...f,category:c.title}))}><div className="category-image" style={{backgroundImage:'url('+c.image+')'}}><span>{c.n}</span><ArrowUpRight/></div><div className="category-meta">{c.tag}</div><h3>{c.title}</h3><p>{c.desc}</p><span className="card-link">Discuss this category <ArrowRight size={15}/></span></a>)}</div></div></section>
      <section className="approach section-wrap" id="approach"><div className="approach-visual"><img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1100&q=85" alt="Thoughtfully arranged handcrafted products"/></div><div className="approach-copy"><span className="eyebrow">THE RLH APPROACH</span><h2>Good trade begins<br/>with <em>good questions.</em></h2><p>Every market has its own expectations. Every buyer has a different brief. Our role is to understand the requirement, coordinate the right product conversations and help move the process forward with clarity.</p><div className="capability-list">{capabilities.map(([n,t,d])=><div className="capability" key={n}><span>{n}</span><div><h4>{t}</h4><p>{d}</p></div></div>)}</div></div></section>
      <section className="process-section" id="process"><div className="section-wrap"><span className="eyebrow light">HOW WE WORK</span><h2>A clear path from<br/><em>brief to shipment.</em></h2><div className="process-grid">{[['01','Understand','Share your product, specification, quantity and destination requirements.'],['02','Source & coordinate','We assess the brief and coordinate sourcing and product details.'],['03','Prepare','Samples, packaging expectations and export requirements are discussed.'],['04','Move forward','Commercial terms and shipment planning are aligned before execution.']].map(([n,t,d])=><div className="process-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
      <section className="values section-wrap"><div className="value-heading"><span className="eyebrow">WHY RUSTICA LINEAGE HERITAGE</span><h2>Thoughtful sourcing.<br/><em>Responsible coordination.</em></h2></div><div className="value-grid"><div><Globe2/><h3>India-focused sourcing</h3><p>Connecting buyer requirements with product opportunities across India.</p></div><div><ShieldCheck/><h3>Specification-led</h3><p>Clear conversations around quality expectations, details and suitability.</p></div><div><PackageCheck/><h3>Practical coordination</h3><p>Attention to packaging, documentation and shipment planning.</p></div><div><Leaf/><h3>Long-term perspective</h3><p>Building trade relationships on transparency and mutual understanding.</p></div></div></section>
      <section className="enquiry-section" id="enquiry"><div className="section-wrap enquiry-layout"><div className="enquiry-copy"><span className="eyebrow light">START A CONVERSATION</span><h2>Tell us what<br/><em>you’re looking for.</em></h2><p>Share a few details about your requirement. Our team will use your enquiry to understand the next steps.</p><div className="contact-lines"><span><Mail/> rusticalineageheritage@gmail.com</span><span><MapPin/> India</span></div></div><form className="enquiry-form" onSubmit={submit}><div className="form-title"><span>BUYER ENQUIRY</span><span>01 — 06</span></div><div className="form-row"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Company name"/></label></div><div className="form-row"><label>Business email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@company.com"/></label><label>Country<input value={form.country} onChange={e=>setForm({...form,country:e.target.value})} placeholder="Your country"/></label></div><label>Product category<select required value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option value="">Select a category</option>{categories.map(c=><option key={c.n}>{c.title}</option>)}<option>Other sourcing requirement</option></select></label><label>Tell us about your requirement<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Product, specifications, quantity, destination and timeline..."/></label><button className="button button-gold form-submit" type="submit">Send enquiry <ArrowRight size={17}/></button><p className="form-note">{sent?'Your email app should open with your enquiry details.':'Submitting opens your email application; secure online submission will be added in the next development stage.'}</p></form></div></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand brand-footer" href="#"><img className="brand-logo" src="/images/brand/logo%20big.webp" alt="Rustica Lineage Heritage Pvt. Ltd." /><span className="brand-name">RUSTICA LINEAGE <b>HERITAGE</b></span></a><p>Indian origins.<br/><em>Global opportunities.</em></p><a className="back-top" href="#">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Rustica Lineage Heritage Pvt. Ltd.</span><span>Merchant exports · India</span><a href="mailto:rusticalineageheritage@gmail.com">Contact us</a></div></footer>
  </div>
}
export default App