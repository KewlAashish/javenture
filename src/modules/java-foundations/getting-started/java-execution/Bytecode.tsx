import { useState } from "react"

const instructions = [
  ["0: getstatic     #7", "Find the output stream", "System.out supplies the destination. Java puts a reference to that destination on the stack.", "Output stream"],
  ["3: ldc           #13", "Load the message", "The class file stores the text Open. This instruction puts a reference to that text above the destination.", "Output stream → “Open”"],
  ["5: invokevirtual #15", "Call println", "The call takes the message and the destination off the stack. The method prints Open and ends the line. It returns no value.", "Empty"],
  ["8: return", "Finish main", "Control goes back to the caller. Our tiny program has no other work keeping it alive, so it exits.", "This method has finished"]
]

export default function Bytecode() {
  const [step, setStep] = useState(0)
  const [, title, body, stack] = instructions[step]
  return (
    <div className="exec-panel">
      <p>Choose a source line to see its instructions. Select any instruction to inspect the result.</p>
      <div className="exec-controls" role="group" aria-label="Source in main">
        <button aria-pressed={step < 3} onClick={() => setStep(0)}><code>System.out.println("Open");</code></button>
        <button aria-pressed={step === 3} onClick={() => setStep(3)}><code>{"}"} End of main</code></button>
      </div>
      <div className="exec-list" role="group" aria-label="Bytecode instructions">
        {instructions.map(([line], i) => (
          <button key={line} aria-pressed={i === step} className={(step < 3) === (i < 3) ? "exec-related" : ""}
            onClick={() => setStep(i)}>
            <code>{line}</code>
            <span>{(step < 3) === (i < 3) ? "Selected source" : "Other source"}</span>
          </button>
        ))}
      </div>
      <div role="status">
        <h3>{title}</h3>
        <p>{body}</p>
        <p><strong>Stack after this instruction</strong> · {stack}</p>
        <p><strong>Console</strong> · {step >= 2 ? "Open" : "No output yet"}</p>
      </div>
    </div>
  )
}
