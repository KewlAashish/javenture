import { useState } from "react"
import { placements, trace, type Placement } from "./program"

const predictions = ["Ready then Go", "Go then Ready", "Ready only", "Compilation fails"]

export default function StartLab() {
  const [position, setPosition] = useState<Placement>("Before Ready")
  const [prediction, setPrediction] = useState("")
  const { source, output } = trace(position)
  const actual = output ? output.join(" then ") : "Compilation fails"

  function place(next: Placement) {
    setPosition(next)
    setPrediction("")
  }

  return (
    <div className="start-lab">
      <strong>Main.java · Java 17 simulation</strong>
      <pre><code>{source}</code></pre>
      <p>First predict this version. Then move the Go instruction to get Ready followed by Go.
        Try all three positions to see where the program breaks.</p>
      <div role="group" aria-label="Position of Go">
        {placements.map(item => (
          <button key={item} aria-pressed={position === item} onClick={() => place(item)}>
            {item}
          </button>
        ))}
      </div>
      <strong>What happens when you try to run it?</strong>
      <div role="group" aria-label="Predict and test">
        {predictions.map(item => (
          <button key={item} aria-pressed={prediction === item} onClick={() => setPrediction(item)}>
            {item}
          </button>
        ))}
      </div>
      <div role="status">
        {prediction && (
          <>
            <strong>{actual === prediction ? "Your prediction matches." : "You predicted " + prediction + "."}</strong>
            {output ? (
              <>
                <pre aria-label="Console output">{output.join("\n")}</pre>
                <p>{position === "Before Ready"
                  ? "Go runs first because it comes first inside main. Move it below Ready to fix the starting signal."
                  : "The signal is in order. Both instructions run before the brace that closes main."}</p>
              </>
            ) : (
              <p>Compilation fails. The first closing brace ends main. A print statement cannot sit
                directly in the class like this. Nothing runs, even the valid Ready line.
                Move Go back inside the braces of main.</p>
            )}
          </>
        )}
      </div>
      <button onClick={() => place("Before Ready")}>Reset experiment</button>
    </div>
  )
}
