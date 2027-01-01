import { useState } from "react"
import { commands, execute, initialFiles, type Action } from "./inspection"

const groups: { label: string; actions: Action[] }[] = [
  { label: "Inspect without running", actions: ["outline", "inspect"] },
  { label: "Test or rebuild the local class", actions: ["run", "build"] },
  { label: "Try one line in a separate session", actions: ["shell"] },
  { label: "Package, list or launch a copy", actions: ["pack", "list", "deliver"] }
]

export default function ToolShelf() {
  const [current, setCurrent] = useState<ReturnType<typeof execute> | null>(null)
  const [previous, setPrevious] = useState<typeof current>(null)
  const [answer, setAnswer] = useState("")
  const files = current?.files ?? initialFiles
  function tryCommand(action: Action) {
    setAnswer("")
    setPrevious(current)
    setCurrent(execute(files, action))
  }
  return (
    <div className="kit-shelf">
      <strong>Workbench · Java 17 simulation</strong>
      <p>The source says Open. The last launch printed Closed. You have a full JDK here.
        Find the message in the compiled file before you change it.</p>
      <div className="inspect-files">
        <span>Welcome.java <b>Saved · Open</b></span>
        <span>Welcome.class <b>{files.compiled === "Closed" ? "Original" : "Rebuilt"}</b></span>
        <span>sign.jar <b>{files.archive ? "Present" : "Absent"}</b></span>
      </div>
      <div className="inspect-grid">
        <div>
          {groups.map(group => (
            <div key={group.label} className="inspect-group" role="group" aria-label={group.label}>
              <strong>{group.label}</strong>
              {group.actions.map(action => (
                <button key={action} onClick={() => tryCommand(action)}>
                  <code>{commands[action]}</code>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div>
          <div role="status" aria-atomic="true">
            {current ? (
              <>
                <strong>Last command</strong>
                <pre><code>{current.command}</code></pre>
                <strong>{current.command === commands.inspect ? "Output · main excerpt" : "Terminal"}</strong>
                {current.output ? <pre><code>{current.output}</code></pre> : <p>No terminal output.</p>}
                <p>{current.why}</p>
              </>
            ) : <p>Choose a command. Start with <code>javap Welcome</code>. What can you tell from a list of methods?</p>}
          </div>
          {current?.command === commands.inspect && (
            <>
              <div role="group" className="kit-tools" aria-label="Predict the compiled message">
                {["Closed", "Open"].map(word => (
                  <button key={word} aria-pressed={answer === word} onClick={() => setAnswer(word)}>{word}</button>
                ))}
              </div>
              <p role="status">{answer && (answer !== files.compiled
                ? "Follow the line marked ldc. It loads the text used by the next instruction. Try again."
                : files.compiled === "Closed"
                  ? "Yes. The class still loads Closed. Which tool can replace those instructions?"
                  : "Yes. The class now loads Open. Launch it to check your prediction.")}</p>
            </>
          )}
          {previous && (
            <details>
              <summary>Compare the previous command</summary>
              <pre><code>{previous.command}{"\n"}{previous.output || "(no output)"}</code></pre>
            </details>
          )}
          <button className="inspect-reset" onClick={() => { setCurrent(null); setPrevious(null) }}>Reset files</button>
        </div>
      </div>
      <p>Only this simulated folder changes. Diagnostics and listings are shortened.
        The JShell example enters and exits a session for you.</p>
    </div>
  )
}
