import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
<header className="nav">
 <div className="wrap row">
  <a href="#top" aria-label="Khilona home"><img src="/logo.png" alt="Khilona logo" /></a>
  <nav className="links" aria-label="Primary">
    <a href="#products">Products</a>
    <a href="#why">Why Khilona</a>
    <a href="#how">How it works</a>
    <a href="#faq">FAQ</a>
    <a className="btn btn-wa cta" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20love%20to%20know%20more%20about%20your%20products.%20%F0%9F%90%B0" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order now</a>
  </nav>
 </div>
</header>

<main id="top">

{/* HERO */}
<section className="hero">
 <span className="float" style={{width: '54px', height: '54px', background: 'var(--pink)', top: '16%', left: '6%'}}></span>
 <span className="float" style={{width: '30px', height: '30px', background: 'var(--sky)', top: '30%', right: '8%'}}></span>
 <span className="float" style={{width: '40px', height: '40px', background: 'var(--lime)', border: '3px solid var(--ink)', bottom: '14%', left: '10%'}}></span>
 <div className="wrap grid">
  <div className="reveal in">
    <span className="eyebrow"><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> Personalised for little ones</span>
    <h1>Make it theirs.<br /><span className="pk">For their little world.</span></h1>
    <p className="subh">Personalised <b>name labels</b>, <b>water bottles</b> and <b>educational toys</b> for kids — waterproof, durable and full of fun. Made just for them.</p>
    <div className="ctas">
      <a className="btn btn-wa" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20love%20to%20know%20more%20about%20your%20products.%20%F0%9F%90%B0" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order on WhatsApp</a>
      <a className="btn btn-out" href="#products">See products</a>
    </div>
    <p className="trust">🚚 Delivered across India &nbsp;·&nbsp; 💧 <b>Waterproof</b> &nbsp;·&nbsp; 🧸 <b>Kid-safe</b> &nbsp;·&nbsp; 🎨 Personalised free</p>
  </div>
  <div className="art reveal in"><div className="stage"><svg viewBox="0 0 400 300" role="img" aria-label="Sheet of personalised name labels for kids" xmlns="http://www.w3.org/2000/svg">
<title>Personalised name labels</title>
<g transform="rotate(-5 120 90)"><rect x="40" y="56" width="180" height="62" rx="16" fill="#E0E885" stroke="#2B2530" strokeWidth="4"/><circle cx="74" cy="87" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><path d="M74 79l3 6 6 .5-4.5 4 1.5 6-6-3.5-6 3.5 1.5-6-4.5-4 6-.5z" fill="#EF5194"/><text x="100" y="95" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#2B2530">Aanya</text></g>
<g transform="rotate(4 250 150)"><rect x="150" y="120" width="190" height="62" rx="16" fill="#EF5194" stroke="#2B2530" strokeWidth="4"/><circle cx="186" cy="151" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><path d="M186 142c5 0 8 6 0 14-8-8-5-14 0-14z" fill="#02A6ED"/><text x="212" y="159" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#fff">Veer</text></g>
<g transform="rotate(-3 130 220)"><rect x="44" y="190" width="180" height="62" rx="16" fill="#02A6ED" stroke="#2B2530" strokeWidth="4"/><circle cx="78" cy="221" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><circle cx="73" cy="219" r="3" fill="#2B2530"/><circle cx="83" cy="219" r="3" fill="#2B2530"/><path d="M73 226q5 5 10 0" stroke="#2B2530" strokeWidth="2.5" fill="none" strokeLinecap="round"/><text x="104" y="229" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#fff">Mia</text></g>
</svg></div></div>
 </div>
</section>

{/* STRIP */}
<section className="strip"><div className="wrap row">
  <div className="f"><span className="ic">💧</span><span><b>Waterproof</b><br />&amp; durable</span></div>
  <div className="f"><span className="ic">✏️</span><span><b>Personalised</b><br />with their name</span></div>
  <div className="f"><span className="ic">🚚</span><span><b>Fast delivery</b><br />across India</span></div>
  <div className="f"><span className="ic">🧸</span><span><b>Safe</b><br />kid-friendly materials</span></div>
</div></section>

{/* PRODUCTS */}
<section className="sec products" id="products">
 <div className="wrap center">
  <span className="eyebrow" style={{justifyContent: 'center'}}><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> Our products</span>
  <h2>Three ways to make it theirs</h2>
  <p className="lead">From the first day of school to playtime on the floor — personalised name labels, bottles and learning toys your little one will love.</p>
 </div>
 <div className="wrap">
  <div className="pgrid">
    <article className="pcard l reveal">
      <div className="stage"><svg viewBox="0 0 400 300" role="img" aria-label="Sheet of personalised name labels for kids" xmlns="http://www.w3.org/2000/svg">
<title>Personalised name labels</title>
<g transform="rotate(-5 120 90)"><rect x="40" y="56" width="180" height="62" rx="16" fill="#E0E885" stroke="#2B2530" strokeWidth="4"/><circle cx="74" cy="87" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><path d="M74 79l3 6 6 .5-4.5 4 1.5 6-6-3.5-6 3.5 1.5-6-4.5-4 6-.5z" fill="#EF5194"/><text x="100" y="95" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#2B2530">Aanya</text></g>
<g transform="rotate(4 250 150)"><rect x="150" y="120" width="190" height="62" rx="16" fill="#EF5194" stroke="#2B2530" strokeWidth="4"/><circle cx="186" cy="151" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><path d="M186 142c5 0 8 6 0 14-8-8-5-14 0-14z" fill="#02A6ED"/><text x="212" y="159" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#fff">Veer</text></g>
<g transform="rotate(-3 130 220)"><rect x="44" y="190" width="180" height="62" rx="16" fill="#02A6ED" stroke="#2B2530" strokeWidth="4"/><circle cx="78" cy="221" r="16" fill="#fff" stroke="#2B2530" strokeWidth="3"/><circle cx="73" cy="219" r="3" fill="#2B2530"/><circle cx="83" cy="219" r="3" fill="#2B2530"/><path d="M73 226q5 5 10 0" stroke="#2B2530" strokeWidth="2.5" fill="none" strokeLinecap="round"/><text x="104" y="229" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="26" fill="#fff">Mia</text></g>
</svg></div>
      <div className="bd">
        <h3>Personalised name labels</h3>
        <div className="price">From ₹149</div>
        <p>Peel, stick, done. Waterproof name stickers for bottles, books, lunchboxes and everything in between.</p>
        <ul><li>Waterproof &amp; dishwasher-safe</li><li>Your child's name &amp; a fun icon</li><li>Never lose their things again</li></ul>
        <a className="btn btn-wa" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20order%20personalised%20name%20labels%20for%20my%20child." target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order labels</a>
      </div>
    </article>
    <article className="pcard b reveal">
      <div className="stage"><svg viewBox="0 0 300 300" role="img" aria-label="Personalised kids water bottle" xmlns="http://www.w3.org/2000/svg">
<title>Personalised water bottle</title>
<rect x="120" y="36" width="60" height="26" rx="7" fill="#EF5194" stroke="#2B2530" strokeWidth="4"/>
<rect x="128" y="62" width="44" height="16" fill="#cfe9f9" stroke="#2B2530" strokeWidth="3"/>
<rect x="96" y="78" width="108" height="180" rx="30" fill="#fff" stroke="#2B2530" strokeWidth="5"/>
<rect x="96" y="120" width="108" height="58" fill="#E0E885" stroke="#2B2530" strokeWidth="5"/>
<text x="150" y="158" textAnchor="middle" fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="30" fill="#2B2530">Aanya</text>
<g transform="translate(150 102)"><ellipse cx="0" cy="0" rx="13" ry="11" fill="#EF5194"/><ellipse cx="-6" cy="-14" rx="3.5" ry="8" fill="#EF5194"/><ellipse cx="6" cy="-14" rx="3.5" ry="8" fill="#EF5194"/><circle cx="-4" cy="-1" r="1.6" fill="#fff"/><circle cx="4" cy="-1" r="1.6" fill="#fff"/></g>
<circle cx="120" cy="205" r="5" fill="#02A6ED" opacity=".6"/><circle cx="180" cy="220" r="4" fill="#EF5194" opacity=".6"/>
</svg></div>
      <div className="bd">
        <h3>Personalised water bottles</h3>
        <div className="price">From ₹349</div>
        <p>Spill-friendly, named and never mixed up at school or play. Bright, sturdy and BPA-free.</p>
        <ul><li>Personalised with their name</li><li>Leak-resistant &amp; easy to carry</li><li>Bright Khilona colours</li></ul>
        <a className="btn btn-wa" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20order%20a%20personalised%20bottle%20for%20my%20child." target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order a bottle</a>
      </div>
    </article>
    <article className="pcard t reveal">
      <div className="stage"><svg viewBox="0 0 320 300" role="img" aria-label="Educational alphabet blocks toy for kids" xmlns="http://www.w3.org/2000/svg">
<title>Educational learning toy</title>
<g fontFamily="Baloo 2,sans-serif" fontWeight="800" fontSize="40" textAnchor="middle">
<rect x="40" y="150" width="78" height="78" rx="14" fill="#EF5194" stroke="#2B2530" strokeWidth="4"/><text x="79" y="203" fill="#fff">A</text>
<rect x="124" y="150" width="78" height="78" rx="14" fill="#E0E885" stroke="#2B2530" strokeWidth="4"/><text x="163" y="203" fill="#2B2530">B</text>
<rect x="208" y="150" width="78" height="78" rx="14" fill="#02A6ED" stroke="#2B2530" strokeWidth="4"/><text x="247" y="203" fill="#fff">C</text>
<rect x="82" y="70" width="78" height="78" rx="14" fill="#02A6ED" stroke="#2B2530" strokeWidth="4"/><text x="121" y="123" fill="#fff">1</text>
<rect x="166" y="70" width="78" height="78" rx="14" fill="#EF5194" stroke="#2B2530" strokeWidth="4"/><text x="205" y="123" fill="#fff">2</text>
</g>
<path d="M150 44l6 13 14 1-10.5 9 3 14L150 67l-15.5 8 3-14L127 58l14-1z" fill="#E0E885" stroke="#2B2530" strokeWidth="3"/>
</svg></div>
      <div className="bd">
        <h3>Educational toys</h3>
        <div className="price">From ₹499</div>
        <p>Bright, safe and quietly clever — play that helps little minds learn letters, numbers and more.</p>
        <ul><li>Child-safe materials</li><li>Learn through play</li><li>Built for small hands</li></ul>
        <a className="btn btn-wa" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20order%20an%20educational%20toy%20for%20my%20child." target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order a toy</a>
      </div>
    </article>
  </div>
 </div>
</section>

{/* WHY */}
<section className="sec why" id="why">
 <div className="wrap center">
  <span className="eyebrow" style={{justifyContent: 'center'}}><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> Why Khilona</span>
  <h2>Loved by parents, made for kids</h2>
  <p className="lead">Everything we make is personal, playful and purposeful — so your little one's things feel unmistakably their own.</p>
 </div>
 <div className="wrap"><div className="wgrid">
  <div className="wcard reveal"><div className="ic">🏷️</div><h3>Personalised free</h3><p>Every product carries your child's name and character — at no extra cost.</p></div>
  <div className="wcard reveal"><div className="ic">💧</div><h3>Waterproof &amp; tough</h3><p>Built to survive school bags, lunchboxes and the dishwasher.</p></div>
  <div className="wcard reveal"><div className="ic">🌱</div><h3>Made to grow</h3><p>Toys and tools that nurture little minds while they play.</p></div>
  <div className="wcard reveal"><div className="ic">🛡️</div><h3>Parent-trusted</h3><p>Kid-safe materials and quality you can count on.</p></div>
 </div></div>
</section>

{/* HOW */}
<section className="sec how" id="how">
 <div className="wrap center">
  <span className="eyebrow" style={{justifyContent: 'center'}}><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> How it works</span>
  <h2>Ordering is as easy as 1–2–3</h2>
  <p className="lead">No complicated checkout. Just a quick chat on WhatsApp and we'll handle the rest.</p>
 </div>
 <div className="wrap"><div className="steps">
  <div className="step reveal"><div className="n">1</div><h3>Message us</h3><p>Tap any "Order on WhatsApp" button and say hello.</p></div>
  <div className="step reveal"><div className="n">2</div><h3>Share &amp; personalise</h3><p>Send your child's name and pick the products &amp; design.</p></div>
  <div className="step reveal"><div className="n">3</div><h3>We deliver</h3><p>We make it with love and deliver it to your doorstep.</p></div>
 </div>
 <div className="center" style={{marginTop: '36px'}}><a className="btn btn-wa" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20place%20an%20order.%20%F0%9F%9B%8D%EF%B8%8F" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Start your order</a></div>
 </div>
</section>

{/* REVIEWS */}
<section className="sec reviews">
 <div className="wrap center">
  <span className="eyebrow" style={{justifyContent: 'center'}}><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> Happy parents</span>
  <h2>Little fans, big smiles</h2>
 </div>
 <div className="wrap"><div className="rgrid">
  <div className="rcard reveal"><div className="stars">★★★★★</div><p>"The name labels are a lifesaver — nothing comes home lost anymore. And they're so cute!"</p><div className="who">— Priya, Kochi</div></div>
  <div className="rcard reveal"><div className="stars">★★★★★</div><p>"My son loves his bottle with his name on it. Bright, sturdy and he never mixes it up at school."</p><div className="who">— Rahul, Bengaluru</div></div>
  <div className="rcard reveal"><div className="stars">★★★★★</div><p>"Ordered on WhatsApp in two minutes. The learning toys are lovely and clearly good quality."</p><div className="who">— Meera, Thrissur</div></div>
 </div></div>
</section>

{/* FAQ */}
<section className="sec faq" id="faq">
 <div className="wrap center"><span className="eyebrow" style={{justifyContent: 'center'}}><svg className="ear" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="22" cy="18" rx="9" ry="17" fill="#E0E885" stroke="#EF5194" strokeWidth="4"/><ellipse cx="40" cy="20" rx="8" ry="15" fill="#E0E885" stroke="#EF5194" strokeWidth="4" transform="rotate(18 40 20)"/></svg> FAQ</span><h2>Good to know</h2><p className="lead">Quick answers about Khilona's name labels, bottles and toys.</p></div>
 <div className="wrap" style={{maxWidth: '820px'}}>
  <details open><summary>What products does Khilona offer?</summary><p>We make personalised name labels, personalised water bottles and educational toys for children — everything to make their belongings feel truly theirs.</p></details>
  <details><summary>Are the name labels waterproof and durable?</summary><p>Yes! Our labels are waterproof and dishwasher-safe, so they stay put on bottles, lunchboxes, books and more.</p></details>
  <details><summary>How do I order?</summary><p>Simply message us on WhatsApp, share your child's name, and pick your products and designs. We make it and deliver it to you.</p></details>
  <details><summary>Do you deliver across India?</summary><p>Yes, we deliver personalised name labels, bottles and educational toys across India.</p></details>
  <details><summary>Are the toys safe for kids?</summary><p>Absolutely. Our educational toys use child-safe materials and are designed for little hands and big imaginations.</p></details>
 </div>
</section>

{/* CTA */}
<section className="sec ctaband">
 <div className="wrap">
  <h2>Ready to make it theirs?</h2>
  <p>Personalised name labels, bottles &amp; learning toys — for their little world.</p>
  <a className="btn btn-out" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20place%20an%20order.%20%F0%9F%9B%8D%EF%B8%8F" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg> Order on WhatsApp</a>
 </div>
</section>

</main>

<footer className="ft">
 <div className="wrap">
  <div className="top">
    <div><img src="/logo.png" alt="Khilona logo" /><p>Personalised name labels, bottles &amp; educational toys for little ones. For their little world.</p></div>
    <div><h4>Explore</h4><a href="#products">Products</a><a href="#why">Why Khilona</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div>
    <div><h4>Get in touch</h4><a href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20place%20an%20order.%20%F0%9F%9B%8D%EF%B8%8F" target="_blank" rel="noopener">WhatsApp us</a><a href="https://www.instagram.com/mykhilona/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener">Instagram</a><a href="mailto:khilona2026@gmail.com">khilona2026@gmail.com</a></div>
  </div>
  <div className="bot"><span>© 2026 Khilona. All rights reserved.</span><span>Made with love in India 🐰</span></div>
 </div>
</footer>

<a className="wafab" href="https://wa.me/917559808149?text=Hi%20Khilona%21%20I%27d%20like%20to%20place%20an%20order.%20%F0%9F%9B%8D%EF%B8%8F" target="_blank" rel="noopener" aria-label="Chat with Khilona on WhatsApp"><span className="ring"></span><svg viewBox="0 0 32 32" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6 22.6 28.6 28 23.2 28 16.6 28 9.9 22.6 3 16 3zm0 23.2c-1.7 0-3.3-.4-4.7-1.2l-.3-.2-4.9 1 1-4.8-.2-.3C5.9 18.4 5.4 16.7 5.4 15 5.4 9.2 10.2 4.4 16 4.4S26.6 9.2 26.6 15 21.8 26.2 16 26.2zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1 1.3c-.2.2-.4.2-.7.1-1.7-.9-2.9-1.6-4-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5 0-.2-.8-1.8-1-2.5-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.7 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg><span className="t">Chat to order</span></a>
    </>
  )
}
