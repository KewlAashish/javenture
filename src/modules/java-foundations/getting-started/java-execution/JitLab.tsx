import { useState } from "react"
import DeepDive from "../../../../components/learning/DeepDive"
import { compareCosts, initialCosts } from "./jitCosts"

const controls = [
  ["calls", "Total calls", 1, 100, 1],
  ["observe", "Calls to interpret first", 0, 20, 1],
  ["setup", "One-time compilation cost", 10, 200, 10],
  ["interpreted", "Cost per interpreted call", 1, 15, 1],
  ["native", "Cost per compiled call", 1, 15, 1]
] as const

export default function JitLab() {
  const [costs, setCosts] = useState(initialCosts)
  const { first, remaining, investment, baseline, strategy, firstWin } = compareCosts(costs)
  const { calls, interpreted, native, observe } = costs
  const delta = baseline - strategy
  const scale = Math.max(baseline, strategy)

  return (
    <section className="lesson-section">
      <span className="section-label">05 · Repeated work</span>
      <h2>Why compile twice?</h2>
      <p>Our shop now offers delivery at ₹10 per kilometre. A customer asks for a quote.
        The program calls a method that multiplies the distance by 10. For 5 km the answer is ₹50.
        Another customer enters 8 km. Same instructions, different answer.</p>
      <p>Imagine one running program answering a thousand such requests.
        <code> javac</code> has already translated the method into bytecode.
        How can a processor that only understands its own machine instructions do that multiplication?</p>
      <h3>One way to start immediately</h3>
      <p>HotSpot is one implementation of the JVM. Its <strong>interpreter</strong> can read a bytecode
        instruction, identify the operation and carry it out using machine code already inside HotSpot.
        The CPU runs that machine code. This works even on the very first call.</p>
      <p>On the next call the interpreter can follow the same instructions again.
        Repeatedly figuring out which operation to perform takes work. What if we prepared
        a sequence of native instructions for this method once and reused it?</p>
      <p>Consider preparing native instructions for every method before serving the first customer.
        What happens if the shop closes after one request and most methods never run?
        You paid to prepare code nobody used. Waiting until you see repeated work is another option.</p>
      <h3>Would the preparation pay for itself?</h3>
      <p>Try it with made-up units of work. Interpreting one call costs 10.
        Preparing native code costs 100 once, then each call using it costs 2.
        Our second strategy waits for 10 calls and prepares the code only if call 11 arrives.</p>
      <div className="exec-panel jit-lab">
        <strong>Delivery quotes · Cost simulation</strong>
        <p>With the starting settings, predict which strategy costs less for the first 11 calls combined. Then compare 22 and 23 calls.
          The shorter bar means less work for the same answers.</p>
        <div className="exec-controls" role="group" aria-label="Try a total number of calls">
          {[5, 11, 22, 23, 100].map(n => (
            <button key={n} aria-pressed={n === calls} onClick={() => setCosts({ ...costs, calls: n })}>
              {n} calls
            </button>
          ))}
        </div>
        {controls.map(([key, label, min, max, step]) => (
          <label key={key}>
            <span>{label} <b>{costs[key]}</b></span>
            <input type="range" min={min} max={max} step={step} value={costs[key]}
              onChange={e => setCosts({ ...costs, [key]: e.target.valueAsNumber })} />
          </label>
        ))}
        <div role="status" aria-atomic="true">
          <p><strong>Always interpret · {baseline} units</strong><br />
            {calls} × {interpreted}</p>
          <div className="jit-track" aria-hidden="true"><span style={{ width: baseline / scale * 100 + "%" }} /></div>
          <p><strong>Compile after {observe} calls · {strategy} units</strong><br />
            {first} × {interpreted} interpreted + {investment} preparation + {remaining} × {native} compiled</p>
          <div className="jit-track" aria-hidden="true"><span style={{ width: strategy / scale * 100 + "%" }} /></div>
          <p>{!remaining ? "Both paths still interpret every call. No compilation cost yet."
            : delta === 0 ? "The two strategies have spent exactly the same amount."
            : delta > 0 ? "Compiling saves " + delta + " units in total."
            : "Compiling costs " + -delta + " extra units in total."}{" "}
            {firstWin === null ? "Compiled calls cost at least as much as interpreted ones, so the investment cannot pay off."
              : "With these settings the second strategy first wins at " + firstWin + " calls."}</p>
        </div>
        <button onClick={() => setCosts(initialCosts)}>Reset costs</button>
        <p>To test preparing code before the very first call, set the number of calls to interpret first to zero.
          This model counts work, not elapsed time or real JVM thresholds.</p>
      </div>
      <p>With the original settings, each compiled call saves 8 units. Twelve of them save 96,
        just short of the 100 spent. Thirteen save 104. Add the first ten interpreted calls
        and you get 23 calls in all. A program that quits after one quote would never get that benefit.</p>
      <h3>Two compilers, two different jobs</h3>
      <p>HotSpot can observe which methods or loops run often. A loop repeats a group of instructions. A frequently used piece of code is
        called <strong>hot</strong>. A <strong>just-in-time (JIT) compiler</strong> can turn selected
        bytecode into native instructions while the program runs. This is the preparation you just priced.</p>
      <dl className="exec-commands">
        <dt>Before launch · javac</dt>
        <dd>Reads Java source and writes portable bytecode to a class file in our build.</dd>
        <dt>During execution · JIT</dt>
        <dd>Reads bytecode and produces native code for this machine in the running JVM’s memory.
          It reuses instructions and still calculates a fresh answer. An 8 km request produces ₹80 even after a 5 km request.</dd>
      </dl>
      <p>When this JVM stops, its generated code goes away. The class file stays the same.
        A fresh JVM can read that file and gather its own observations. This early period of adapting
        to the work is one reason a server may need time to <strong>warm up</strong>.</p>
      <div className="deep-dive-list">
        <DeepDive title="Does HotSpot really wait for a fixed number of calls?">
          <p>The lab uses a fixed rule so you can test its consequences. HotSpot can count method calls
            and trips around loops, collect information about the values encountered and compile at
            several levels. Even compiled code can gather more information for a later optimization.</p>
          <p>Compilation can run in the background and generated instructions occupy memory called the code cache.
            HotSpot can replace compiled code as it learns more. For a real service, compare startup and
            steady traffic separately. A faster second request alone cannot identify JIT activity.</p>
        </DeepDive>
      </div>
    </section>
  )
}
