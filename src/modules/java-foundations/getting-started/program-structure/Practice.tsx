import { useState } from "react"
import { blocks, checkBoard, goal, solution, template, type Check } from "./scoreboard"

function Arrange({ lines, update }: { lines: string[]; update: (next: string[]) => void }) {
  function move(i: number, by: number) {
    const next = [...lines]
    next.splice(i + by, 0, ...next.splice(i, 1))
    update(next)
  }
  return (
    <div aria-label="Reorder instructions" role="group">
      {lines.map((line, i) => (
        <div className="ps-piece" key={i}>
          <code>{line}</code>
          <button aria-label={"Move line " + (i + 1) + " up"} disabled={!i} onClick={() => move(i, -1)}>↑</button>
          <button aria-label={"Move line " + (i + 1) + " down"} disabled={i === lines.length - 1} onClick={() => move(i, 1)}>↓</button>
        </div>
      ))}
    </div>
  )
}

const hello = ['public class Main {', 'public static void main(String[] args) {', 'System.out.println("Hello, World!");', '}', '}']
const shuffled = [hello[2], hello[0], hello[3], hello[1], hello[4]]

export function Assembly() {
  const [lines, setLines] = useState(shuffled)
  const [feedback, show] = useState("")
  const issue = lines.findIndex((s, i) => s !== hello[i])
  const preview = lines.map((s, index) => {
    const depth = lines.slice(0, index).reduce((level, row) =>
      Math.max(0, level + (row.endsWith("{") ? 1 : row === "}" ? -1 : 0)), 0)
    return "    ".repeat(Math.max(0, depth - (s === "}" ? 1 : 0))) + s
  }).join("\n")
  return (
    <div className="ps-lab">
      <strong>Main.java · Arrange all five lines</strong>
      <Arrange lines={lines} update={next => { setLines(next); show("") }} />
      <pre><code>{preview}</code></pre>
      <div className="ps-controls">
        <button onClick={() => show(issue === -1 ? "Ready to run. The console prints Hello, World!"
          : issue === 0 ? "Start with the class. Its braces surround the whole method."
          : issue === 1 ? "Open main inside the class before placing the print instruction."
          : "The method closes before it can print. Move the statement above both closing braces.")}>Check order</button>
        <button onClick={() => { setLines(shuffled); show("") }}>Shuffle back</button>
        <button onClick={() => show("Look for the two opening braces. Which one belongs to the outermost group?")}>Hint</button>
        <button onClick={() => { setLines(hello); show("Follow the indentation to see where each group ends.") }}>Show solution</button>
      </div>
      <p role="status">{feedback}</p>
      <small>This checks the five supplied lines against the Java 17 template.</small>
    </div>
  )
}

const modes = ["Guided", "Assisted", "Independent"]

function Editor({ mode }: { mode: number }) {
  const [lines, setLines] = useState(blocks)
  const [source, setSource] = useState(mode === 1 ? template(["", blocks[2], "", "", ""]) : "")
  const [result, setResult] = useState<Check>()
  const program = mode === 0 ? template(lines) : source
  return (
    <>
      {mode === 0 ? (
        <>
          <p>Reorder the five lines of main. The two helpers are ready to use.</p>
          <Arrange lines={lines} update={next => { setLines(next); setResult(undefined) }} />
          <details><summary>Read the full program</summary><pre>{program}</pre></details>
        </>
      ) : (
        <>
          <p>{mode === 1 ? "Add the missing calls around the title inside main." : "Write the entire class, beginning with a blank file."}</p>
          <label>Scoreboard.java
            <textarea spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={19} value={source}
              onChange={e => { setSource(e.target.value); setResult(undefined) }} />
          </label>
        </>
      )}
      <div className="ps-controls"><button onClick={() => setResult(checkBoard(program))}>Check my program</button></div>
      <div role="status">
        {result && <>
          <strong>{result.message}</strong>
          {result.output && <pre>{result.output.join("\n") || "(no output)"}</pre>}
        </>}
      </div>
      <details><summary>Hint · Start from the output</summary>
        <p>Point at each border. Each needs one call. Both team names come from one call between the last two borders.</p>
      </details>
      <details><summary>Compare with a complete solution</summary><pre>{solution}</pre></details>
    </>
  )
}

export function Scoreboard() {
  const [mode, select] = useState(0)
  return (
    <div className="ps-lab">
      <strong>Expected output</strong>
      <pre>{goal.join("\n")}</pre>
      <p>Each border has 20 equals signs. Put four spaces before CITY. Use the exact capitalization above.</p>
      <div className="ps-controls" role="group" aria-label="Level of help">
        {modes.map((name, i) => <button key={name} aria-pressed={mode === i} onClick={() => select(i)}>{name}</button>)}
      </div>
      <small>Each level keeps its own work until you leave the lesson.</small>
      {modes.map((name, i) => <div key={name} hidden={mode !== i}><Editor mode={i} /></div>)}
      <p>This limited checker models the template below. It never runs your code. Other valid Java programs may fall outside its rules.</p>
      <details><summary>What the checker accepts</summary>
        <p>Use class Scoreboard, public static void main(String[] args) and two static void helpers
          with empty parentheses. Helpers may be public. Use only System.out.println with plain double-quoted text
          and calls to the helpers from main. Leave out comments, imports, escapes and other Java features.</p>
      </details>
    </div>
  )
}
