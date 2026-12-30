"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Menu, X, Sparkles, ScanSearch, Wallet, Shirt, Instagram, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const outfits = [
  {
    id: "01",
    name: "The everyday uniform",
    note: "Relaxed tailoring · Warm neutrals",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1100&q=88",
    pieces: ["Textured overshirt", "Heavyweight cotton tee", "Straight-leg trouser", "Leather low-top"],
    tiers: [
      { label: "THE CONSIDERED FIND", price: "£78–£115", detail: "High-street essentials", tone: "Value" },
      { label: "THE EVERYDAY UPGRADE", price: "£165–£240", detail: "Better fabrics, finer finish", tone: "Mid" },
      { label: "THE INVESTMENT", price: "£390–£560", detail: "Made to wear for years", tone: "Premium" }
    ]
  },
  {
    id: "02",
    name: "Off-duty, refined",
    note: "Soft structure · Quiet contrast",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1100&q=88",
    pieces: ["Structured jacket", "Ribbed knit", "Pleated trouser", "Suede trainer"],
    tiers: [
      { label: "THE CONSIDERED FIND", price: "£92–£130", detail: "A sharper everyday edit", tone: "Value" },
      { label: "THE EVERYDAY UPGRADE", price: "£210–£295", detail: "Elevated staples", tone: "Mid" },
      { label: "THE INVESTMENT", price: "£470–£690", detail: "Exceptional construction", tone: "Premium" }
    ]
  },
  {
    id: "03",
    name: "Weekend in the city",
    note: "Easy layers · Muted colour",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=88",
    pieces: ["Lightweight jacket", "Relaxed shirt", "Tapered denim", "Minimal sneaker"],
    tiers: [
      { label: "THE CONSIDERED FIND", price: "£65–£98", detail: "Easy to wear, easy to find", tone: "Value" },
      { label: "THE EVERYDAY UPGRADE", price: "£155–£220", detail: "A more considered cut", tone: "Mid" },
      { label: "THE INVESTMENT", price: "£360–£510", detail: "Modern wardrobe classics", tone: "Premium" }
    ]
  }
];

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] as const } } };

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLook, setActiveLook] = useState(0);
  const [activeTier, setActiveTier] = useState(1);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showPilot, setShowPilot] = useState(false);
  const current = outfits[activeLook];

  function handleWaitlist(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubmitted(true);
  }

  return (
    <main className="overflow-hidden bg-paper text-ink">
      <div className="announcement"><span className="announcement-dot" /> A new way to think about getting dressed <span className="announcement-line" /> CONCEPT PREVIEW / 01</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Look Repeat home">LOOK<span className="wordmark-slash">/</span>REPEAT<span className="wordmark-dot">.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">THE APPROACH</a>
          <a href="#the-edit">THE EDIT</a>
          <a href="#stylist">PERSONAL STYLIST</a>
        </nav>
        <a href="#early-access" className="nav-cta">GET EARLY ACCESS <ArrowUpRight size={14}/></a>
        <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      </header>
      {mobileOpen && <div className="mobile-nav"><a onClick={() => setMobileOpen(false)} href="#how-it-works">The approach</a><a onClick={() => setMobileOpen(false)} href="#the-edit">The edit</a><a onClick={() => setMobileOpen(false)} href="#stylist">Personal stylist</a><a onClick={() => setMobileOpen(false)} href="#early-access">Early access</a></div>}

      <section className="hero" id="top">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={fade}>
            <p className="eyebrow"><span>01</span> STYLE, WITHOUT THE SEARCH</p>
            <h1>See a look.<br/><em>Find your</em> version.</h1>
            <p className="hero-intro">That outfit you saved. The one you spotted on your feed. The look you keep coming back to. Find the pieces to make it yours, at a price that feels right.</p>
            <div className="hero-actions">
              <a className="button-dark" href="#early-access">GET FIRST ACCESS <ArrowUpRight size={16}/></a>
              <a className="text-link" href="#how-it-works">HOW IT WORKS <ArrowDownRight size={16}/></a>
            </div>
            <div className="hero-footnote"><span className="footnote-mark">✳</span><span>Good style is personal.<br/>Finding it should be simpler.</span></div>
          </motion.div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <Image src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1400&q=90" alt="Editorial menswear styling in warm neutral tones" fill priority sizes="(max-width: 800px) 100vw, 54vw" className="hero-image" unoptimized/>
            <div className="image-index">FIG. 001 &nbsp;—&nbsp; THE EVERYDAY UNIFORM</div>
          </div>
          <div className="floating-note">
            <div className="floating-icon"><Sparkles size={16}/></div>
            <div><span className="floating-label">A LOOK, REIMAGINED</span><strong>Three ways to wear it.</strong></div>
            <ArrowUpRight size={16} className="floating-arrow"/>
          </div>
          <span className="hero-side-note">A MORE CONSIDERED WAY TO DRESS — EST. 2026</span>
        </div>
      </section>

      <div className="ticker" aria-label="Product values"><div className="ticker-track">{Array.from({length: 4}).map((_,i) => <span key={i}>GOOD STYLE, MADE MORE ACCESSIBLE <b>✳</b> YOUR LOOK, YOUR PRICE <b>✳</b> LESS SEARCHING, MORE LIVING <b>✳</b></span>)}</div></div>

      <section className="intro-section section-pad" id="how-it-works">
        <div className="section-kicker"><span>02 / THE IDEA</span><span>AN EASIER WAY TO GET THERE</span></div>
        <div className="intro-grid">
          <h2>Inspiration is<br/>everywhere. <em>Finding</em><br/><em>the pieces</em> shouldn’t<br/>be the hard part.</h2>
          <div className="intro-aside"><p>Not another trend feed. Not another endless scroll. Just a simpler way to turn an outfit you love into something you can actually wear.</p><a className="circle-link" href="#the-edit">DISCOVER THE APPROACH <ArrowDownRight size={16}/></a></div>
        </div>
        <div className="steps-grid">
          <article className="step-card"><div className="step-top"><span>01</span><ScanSearch size={21}/></div><div><h3>Start with a look.</h3><p>Save or share an outfit that catches your eye. A screenshot, a post, a moment of inspiration.</p></div><span className="step-foot">YOUR REFERENCE</span></article>
          <article className="step-card"><div className="step-top"><span>02</span><Shirt size={21}/></div><div><h3>Find the pieces.</h3><p>Explore similar garments and thoughtful alternatives that capture the feel of the original look.</p></div><span className="step-foot">YOUR EDIT</span></article>
          <article className="step-card"><div className="step-top"><span>03</span><Wallet size={21}/></div><div><h3>Choose your price.</h3><p>See considered options across accessible, mid-range and premium price points.</p></div><span className="step-foot">YOUR BUDGET</span></article>
        </div>
      </section>

      <section className="edit-section section-pad" id="the-edit">
        <div className="section-kicker light-kicker"><span>03 / THE EDIT</span><span>ONE LOOK. THREE DIRECTIONS.</span></div>
        <div className="edit-heading"><div><p className="eyebrow light-eyebrow">A BETTER WAY TO COMPARE</p><h2>Same feeling.<br/><em>Different</em> possibilities.</h2></div><p>Explore a few example edits. The idea is simple: keep what makes the outfit work, then find the version that works for you.</p></div>
        <div className="look-tabs" role="tablist" aria-label="Choose an outfit">
          {outfits.map((look,i) => <button key={look.id} role="tab" aria-selected={activeLook===i} className={activeLook===i ? "look-tab active" : "look-tab"} onClick={() => {setActiveLook(i);setActiveTier(1)}}><span>{look.id}</span>{look.name}</button>)}
        </div>
        <div className="look-showcase">
          <div className="look-photo">
            <Image src={current.image} alt={current.name} fill sizes="(max-width: 800px) 100vw, 42vw" className="showcase-image" unoptimized/>
            <span className="photo-tag">LOOK / {current.id}</span>
          </div>
          <div className="look-details">
            <p className="look-note">{current.note}</p>
            <h3>{current.name}</h3>
            <p className="look-description">A reference point, not a rulebook. Keep the silhouette, the texture or the colour story. Make the rest your own.</p>
            <div className="piece-list"><span className="list-label">THE OUTFIT, BROKEN DOWN</span>{current.pieces.map((piece,i) => <div className="piece-row" key={piece}><span>0{i+1}</span>{piece}<ArrowUpRight size={14}/></div>)}</div>
            <div className="tier-picker"><span className="list-label">EXPLORE YOUR PRICE POINT</span><div className="tier-options">{current.tiers.map((tier,i)=><button key={tier.tone} className={activeTier===i?"tier-option selected":"tier-option"} onClick={()=>setActiveTier(i)}><span>{tier.tone}</span><strong>{tier.price}</strong></button>)}</div></div>
            <div className="tier-result"><div><span>{current.tiers[activeTier].label}</span><strong>{current.tiers[activeTier].detail}</strong></div><span className="tier-result-index">0{activeTier+1} / 03</span></div>
            <p className="sample-disclaimer">Illustrative price bands only. Not live product listings or verified retail prices.</p>
          </div>
        </div>
      </section>

      <section className="stylist-section section-pad" id="stylist">
        <div className="stylist-image">
          <Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Contemporary menswear editorial look" fill sizes="(max-width: 800px) 100vw, 50vw" className="showcase-image" unoptimized/>
          <div className="stylist-stamp"><span>THE</span><strong>PERSONAL<br/>EDIT</strong><span>COMING INTO FOCUS</span></div>
        </div>
        <div className="stylist-copy"><p className="eyebrow"><span>04</span> BEYOND THE SEARCH</p><h2>A little more<br/><em>personal.</em></h2><p>Some days you know exactly what you want. Other days, a second opinion helps. The personal stylist experience is being shaped to bring a more considered point of view to your wardrobe.</p><div className="stylist-points"><span><Check size={15}/> Guidance shaped around your taste</span><span><Check size={15}/> Suggestions that respect your budget</span><span><Check size={15}/> A wardrobe that feels like you</span></div><span className="coming-soon">A FUTURE PART OF THE EXPERIENCE <ArrowUpRight size={15}/></span></div>
      </section>

      <section className="waitlist-section section-pad" id="early-access">
        <div className="waitlist-top"><span>05 / BE THERE FROM THE BEGINNING</span><span>EARLY ACCESS</span></div>
        <div className="waitlist-content"><div><p className="eyebrow light-eyebrow">A BETTER WARDROBE STARTS HERE</p><h2>Find your<br/><em>own version.</em></h2><p>We're shaping a more considered way to discover the pieces behind the looks you love. Leave your email to register your interest.</p></div>
          <div className="waitlist-form-wrap">
            {submitted ? <div className="success-state"><div className="success-icon"><Check size={22}/></div><p className="eyebrow light-eyebrow">THANK YOU</p><h3>You're on the list.</h3><p>This is a concept preview. Your interest has been acknowledged locally in this demo, but no email has been stored or sent.</p><button className="reset-button" onClick={()=>{setSubmitted(false);setEmail("")}}>BACK TO FORM <ArrowRight size={14}/></button></div> :
              <form className="waitlist-form" onSubmit={handleWaitlist}><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="input-row"><input id="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/><button type="submit" aria-label="Register interest"><ArrowUpRight size={20}/></button></div><p>By registering, you agree to hear about the launch. This prototype does not store personal data.</p></form>}
            <div className="form-glass-note"><span className="glass-star">✳</span><div><strong>Good things take shape.</strong><span>Be part of what comes next.</span></div><Sparkles size={17}/></div>
          </div>
        </div>
        <div className="waitlist-bottom"><span>NO NOISE. JUST GOOD FINDS.</span><span>LOOK / REPEAT © 2026</span></div>
      </section>

      <footer className="footer"><a className="wordmark footer-wordmark" href="#top">LOOK<span className="wordmark-slash">/</span>REPEAT<span className="wordmark-dot">.</span></a><span>STYLE IS PERSONAL. FIND YOUR VERSION.</span><a href="#top" className="back-top">BACK TO TOP <ArrowUp size={14}/></a><div className="footer-line">A CONCEPT EXPERIENCE — DESIGNED TO EXPLORE A MORE CONSIDERED WAY TO FIND YOUR LOOK.</div></footer>

      <button className="pilot-toggle" onClick={()=>setShowPilot(!showPilot)}><Sparkles size={14}/>{showPilot ? "CLOSE PILOT NOTES" : "PILOT NOTES"}</button>
      {showPilot && <div className="pilot-panel"><button className="pilot-close" onClick={()=>setShowPilot(false)}><X size={16}/></button><p className="eyebrow">MANUAL VALIDATION / 01</p><h3>A small, useful first test.</h3><ol><li><b>Recruit 15–30 testers.</b> Invite men with varied style preferences and budgets.</li><li><b>Collect references.</b> Ask each person for one or two outfit screenshots and what they like about each look.</li><li><b>Prepare three edits.</b> Manually research comparable pieces across accessible, mid-range and premium options.</li><li><b>Verify every recommendation.</b> Check product similarity, availability, links and current prices before sharing.</li><li><b>Ask for honest feedback.</b> Measure relevance, confidence, purchase intent and interest in personal styling.</li></ol><p className="pilot-note">This is a proposed validation method. No testers, recommendations or results are represented as completed.</p></div>}
    </main>
  );
}
