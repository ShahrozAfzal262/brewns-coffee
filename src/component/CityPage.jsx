import { useEnterProgress, useInView, useScrollProgress } from '../hooks/hooks.js'
import { BrewnsCup } from './Products.jsx'

const BARS = (() => {
  const widths = '2131141221313112411213121143211221314121'.split('').map((w) => Number(w) * 1.2)
  const out = []
  widths.reduce((x, width, i) => {
    if (i % 2 === 0) out.push({ x, width })
    return x + width + 1.4
  }, 0)
  return out
})()

function Barcode() {
  return (
    <svg className="barcode" viewBox="0 0 200 36" preserveAspectRatio="none" aria-hidden="true">
      {BARS.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.width} height="36" fill="#15161c" />
      ))}
    </svg>
  )
}

/* A real plate photo, cut round, with "brewns" printed around the rim. */
function Plate({ src, alt, className }) {
  return (
    <div className={`plate ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      <svg className="plate__rim" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id={`${className}-rim`} d="M100,100 m-84,0 a84,84 0 1,0 168,0 a84,84 0 1,0 -168,0" />
        </defs>
        <text>
          <textPath href={`#${className}-rim`} startOffset="8%">
            brewns
          </textPath>
        </text>
      </svg>
    </div>
  )
}

/* The last scene, as in the reference:
   1. the headline, with the brewns cup standing over the first plate and
      spinning on its own axis as you scroll;
   2. the big round tray (seen at an angle) with two plates and a napkin. It
      pins to the screen while the receipt prints out of the slot, then
      "Coffee for right now." comes in. */
function CityScene() {
  const [ref, t] = useEnterProgress(2.4)
  const [titleRef, titleIn] = useInView(0.4)
  const [pinRef, q] = useScrollProgress()

  // Cup: stands in one place with a fixed slight lean and only spins on its
  // own axis as you scroll (the logo and the lid turn round).
  const turn = 160 - t * 1200

  // Receipt prints over the first 60% of the pinned scroll.
  const print = Math.min(1, q / 0.6)
  const titleIn2 = q > 0.45

  return (
    <section ref={ref} className="scene">
      <div className="scene__glow" />

      {/* part 1: the city */}
      <div id="story" className="scene__city">
        <h2 ref={titleRef} className={`scene__title ${titleIn ? 'in' : ''}`}>
          <span className="line"><span style={{ '--d': '0s' }}>The city never stops.</span></span>
          <span className="line"><span style={{ '--d': '0.1s' }}>Your coffee shouldn't</span></span>
          <span className="line"><span style={{ '--d': '0.2s' }}>slow you down.</span></span>
        </h2>

        <p className="scene__text mono">
          Stay for a conversation or leave with the cup in your hand. Both work. Order ahead and it is
          ready before you are.
        </p>
        <p className="scene__side mono">
          Open till 21:00
          <br />
          Avg. wait 3 min
        </p>

        <div className="scene__cup">
          <BrewnsCup turn={turn} />
        </div>
      </div>

      {/* part 2: the tray, pinned while the receipt prints */}
      <div id="order" ref={pinRef} className="scene__pin">
        <div className="scene__stage">
          <div className="surface">
            <div className="tray" />
            <Plate src="/images/plate-cake.jpg" alt="Layered chocolate cake on a white plate" className="plate--a" />
            <Plate src="/images/plate-chocolate.jpg" alt="Chocolate cake slice on a white plate" className="plate--b" />
            <div className="napkin">brewns</div>
          </div>

          <h2 className={`scene__order-title ${titleIn2 ? 'in' : ''}`}>
            <span className="line"><span style={{ '--d': '0s' }}>Coffee for</span></span>
            <span className="line"><span style={{ '--d': '0.1s' }}>right now.</span></span>
          </h2>

          <div className="printer">
            <div className="printer__slot" />
            <div className="printer__paper">
              <div className="receipt" style={{ transform: `translateY(${(print - 1) * 102}%)` }}>
                <div className="receipt__head mono">
                  <span>brewns coffee house</span>
                  <span>#0429</span>
                </div>
                <div className="receipt__img">
                  <img src="/images/iced-matcha.jpg" alt="" />
                </div>
                <div className="receipt__rows mono">
                  <div><span>1 × Iced Matcha</span><span>$4.75</span></div>
                  <div><span>1 × Chocolate Cake</span><span>$5.00</span></div>
                  <div className="receipt__total"><span>Total</span><span>$9.75</span></div>
                </div>
                <div className="receipt__foot">
                  <strong>
                    Skip the line.
                    <br />
                    Order ahead.
                  </strong>
                  <a href="#menu" className="mono">Order now</a>
                </div>
                <Barcode />
              </div>
            </div>
          </div>

          <p className="scene__note mono">
            We are crafting
            <br />
            the city's
            <br />
            favorite cup
          </p>
          <p className="scene__copy mono">
            Every order is brewed fresh and packed with care, so it tastes the same at your desk as it does
            at our counter.
          </p>
          <a href="#menu" className="scene__cta mono">Order right now →</a>
        </div>
      </div>
    </section>
  )
}

function CityPage() {
  return <CityScene />
}

export default CityPage
