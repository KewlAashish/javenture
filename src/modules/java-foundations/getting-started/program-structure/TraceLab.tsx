import { useEffect, useRef, useState } from "react"
import { helpers, trace, type Helper } from "./trace"

export default function TraceLab() {
  const [calls, setCalls] = useState<Helper[]>(helpers)
  const [reverse, setReverse] = useState(false)
  const [step, setStep] = useState(0)
  const [playing, play] = useState(false)
  const { code, frames } = trace(calls, reverse)
  const listing = useRef<HTMLPreElement>(null)
  const last = frames.length - 1
  const current = frames[step]
  useEffect(() => {
    const box = listing.current
    const row = box?.querySelector<HTMLElement>('[aria-current="step"]')
    if (!box || !row) return
    if (row.offsetTop < box.scrollTop || row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = row.offsetTop - box.clientHeight / 3
  }, [current.row])
  useEffect(() => {
    if (!playing || step === last) return
    const timer = window.setTimeout(() => setStep(step + 1), 1350)
    return () => window.clearTimeout(timer)
  }, [playing, step, last])
  function move(to: number) {
    play(false)
    setStep(to)
  }
  function edit(next: Helper[], flip = reverse) {
    move(0)
    setCalls(next)
    setReverse(flip)
  }
  return (
    <div className="ps-lab">
      <strong>Java 17 simulation · Choose what changes</strong>
      <div className="ps-controls">
        <button onClick={() => edit(calls, !reverse)}>Swap definitions</button>
        <button disabled={calls.length < 2} onClick={() => edit([...calls].reverse())}>Reverse calls</button>
        {helpers.map(name => <button key={name} disabled={calls.length >= 5}
          onClick={() => edit([...calls, name])}>Add {name}()</button>)}
        <button onClick={() => edit(helpers, false)}>Reset program</button>
      </div>
      <div className="ps-controls">
        Calls in main
        {calls.length ? calls.map((name, i) => (
          <button key={i} aria-label={"Remove call " + (i + 1) + " to " + name}
            onClick={() => edit(calls.filter((_, n) => n !== i))}>{name}() ×</button>
        )) : " · None"}
      </div>
      <small>Select a call to remove it. Add up to five. Editing restarts the trace.</small>
      <div className="ps-trace">
        <pre ref={listing}><code>{code.map((text, i) =>
          <span key={i} className="ps-line" aria-current={current.row === i ? "step" : undefined}>
            <span>{i + 1}</span><span>{text || " "}</span>
          </span>)}</code></pre>
        <div>
          <div className="ps-controls">
            <button disabled={!step} onClick={() => move(step - 1)}>Back</button>
            <button disabled={step === last} onClick={() => move(step + 1)}>Next</button>
            <button onClick={() => {
              if (step === last) setStep(0)
              play(step === last || !playing)
            }}>{step === last ? "Replay" : playing ? "Pause" : "Run"}</button>
            <button onClick={() => move(0)}>Restart</button>
          </div>
          <div role="status" aria-atomic="true">
            <strong>Step {step + 1} of {frames.length} · Line {current.row + 1}</strong>
            <p>{current.note}</p>
            <p>Active after this step · {current.active || "None"}</p>
            {current.active && current.active !== "main" && <p>Waiting · main</p>}
            <strong>Console</strong>
            <pre>{current.output.split("").join("\n") || "(empty)"}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}
