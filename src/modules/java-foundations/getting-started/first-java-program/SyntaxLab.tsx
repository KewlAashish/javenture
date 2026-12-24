import { useState } from "react"
import { formatPrints, layouts, type Layout } from "./syntax"

const predictions = ["One output line", "Two output lines", "Compilation fails"]

export default function SyntaxLab() {
  const [layout, setLayout] = useState<Layout>("Join both")
  const [terminated, setTerminated] = useState(true)
  const [prediction, setPrediction] = useState("")
  const { source, output } = formatPrints(layout, terminated)
  const lines = source.split("\n")
  const actual = output ? "Two output lines" : "Compilation fails"

  function edit(next: Layout, keepSemicolon: boolean) {
    setLayout(next)
    setTerminated(keepSemicolon)
    setPrediction("")
  }

  return (
    <div className="start-lab">
      <strong>Inside main · Java 17 simulation</strong>
      <p>Predict what happens with both calls on one line. Then separate them,
        remove the first semicolon and predict again. Can you repair the program
        while keeping the first call on three lines?</p>
      <div role="group" aria-label="Source layout">
        {layouts.map(item => (
          <button key={item} aria-pressed={layout === item} onClick={() => edit(item, terminated)}>
            {item}
          </button>
        ))}
      </div>
      <button onClick={() => edit(layout, !terminated)}>
        {terminated ? "Remove first semicolon" : "Restore first semicolon"}
      </button>
      <pre aria-label="Numbered source lines"><code>{lines.map((line, i) => (
        <span className="source-row" key={i}>
          <span aria-hidden="true">{i + 1}</span>
          <span>{line}</span>
        </span>
      ))}</code></pre>
      <p>{lines.length === 1 ? "1 source line" : lines.length + " source lines"}.
        Only numbered lines count. Long lines may wrap on your screen.</p>
      <strong>What happens if you compile and run this version?</strong>
      <div role="group" aria-label="Predict the result of this layout">
        {predictions.map(item => (
          <button key={item} aria-pressed={prediction === item} onClick={() => setPrediction(item)}>
            {item}
          </button>
        ))}
      </div>
      <div role="status">
        {prediction && (
          <>
            <strong>{prediction === actual ? "Your prediction matches." : "You predicted " + prediction + "."} {actual}.</strong>
            {output ? (
              <>
                <pre aria-label="Console output">{output}</pre>
                <p>Each call has its own terminating semicolon. Each println ends an output line.
                  Try another layout with the same punctuation.</p>
              </>
            ) : (
              <p>The first call ends with a closing parenthesis but its statement
                still needs a semicolon. Changing the spacing cannot supply it.
                Restore it after the first call and test again.</p>
            )}
          </>
        )}
      </div>
      <button onClick={() => edit("Join both", true)}>Reset layout</button>
    </div>
  )
}
