import { useReducer } from "react"
import { buildStep, hasEdits, initialBuild, messages, statement } from "./buildModel"
import "./BuildLab.css"

export default function BuildLab() {
  const [state, dispatch] = useReducer(buildStep, initialBuild)
  const { draft, saved, compiled, terminal, history } = state

  return (
    <div className="build-lab" role="group" aria-label="Shop sign simulation">
      <div className="build-bar">
        <strong>Shop sign · Java 17 simulation</strong>
        <button onClick={() => dispatch({ type: "reset" })}>Reset lab</button>
      </div>
      <p>Compile and run the closed sign. Change it to Open and save.
        Before running again, predict which message shoppers will see. Can you make it change?</p>

      <div className="build-grid">
        <div className="build-editor">
          <div className="build-bar">
            <strong>Editor</strong>
            <span>{hasEdits(state) ? "Unsaved" : "Saved"}</span>
          </div>
          <code>{statement(draft)}</code>
          <div className="build-controls">
            <label>Message
              <select value={draft.message} onChange={event => {
                const message = messages.find(value => value === event.target.value)
                if (message) dispatch({ type: "edit", message })
              }}>
                {messages.map(message => <option key={message}>{message}</option>)}
              </select>
            </label>
            <label>
              <input type="checkbox" checked={draft.semicolon}
                onChange={() => dispatch({ type: "toggle" })} />
              Include semicolon
            </label>
          </div>
          <details>
            <summary>Show full draft</summary>
            <pre>{[
              "public class Main {",
              "    public static void main(String[] args) {",
              "        " + statement(draft),
              "    }",
              "}"
            ].join("\n")}</pre>
          </details>
        </div>

        <div className="build-files">
          <strong>Files in this folder</strong>
          <dl>
            <dt>Main.java</dt>
            <dd>{saved ? <>Saved v{saved.version}<code>{statement(saved)}</code></> : "File absent"}</dd>
            <dt>Main.class</dt>
            <dd>{compiled
              ? <>Built from v{compiled.version} · prints <b>{compiled.message}</b></>
              : "File absent"}</dd>
          </dl>
        </div>
      </div>

      <div className="build-controls">
        <button disabled={!hasEdits(state)} onClick={() => dispatch({ type: "save" })}>Save</button>
        <button onClick={() => dispatch({ type: "compile" })}>Compile</button>
        <button onClick={() => dispatch({ type: "run" })}>Run</button>
      </div>

      <div role="status" aria-atomic="true">
        <div className="build-terminal">
          <strong>Terminal · last command</strong>
          {terminal ? (
            <>
              <code>$ {terminal.command}</code>
              {terminal.output
                ? <code className={terminal.error ? "build-error" : ""}>{terminal.output}</code>
                : <em>Success · no terminal output</em>}
            </>
          ) : <p>Waiting for Compile or Run.</p>}
        </div>
        <p>{state.feedback}</p>
      </div>

      <div className="build-controls">
        <button disabled={!saved} onClick={() => dispatch({ type: "remove-source" })}>
          Remove Main.java
        </button>
        <button disabled={!compiled} onClick={() => dispatch({ type: "remove-class" })}>
          Remove Main.class
        </button>
      </div>
      <details>
        <summary>Recent actions{history.length > 0 && " · " + history[0]}</summary>
        {history.length === 0
          ? <p>Your last eight actions will appear here, newest first.</p>
          : <ul>{history.map((entry, index) => <li key={index}>{entry}</li>)}</ul>}
      </details>
      <p className="build-note">
        Only this simulated folder changes. Version labels track saves for this exercise.
        The class panel summarizes binary contents. Error messages are shortened.
      </p>
    </div>
  )
}
