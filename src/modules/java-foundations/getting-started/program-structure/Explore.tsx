import { useState } from "react"
import { print } from "./scoreboard"

import { edits, experiment } from "./experiment"

export function Explore() {
  const [i, edit] = useState(0)
  const [prediction, pick] = useState("")
  const { name, file, code, result, message } = experiment(i)
  return (
    <div className="ps-lab">
      <label>Choose one edit
        <select value={i} onChange={e => { edit(Number(e.target.value)); pick("") }}>
          {edits.map(([label], n) => <option key={label} value={n}>{label}</option>)}
        </select>
      </label>
      <strong>{file}</strong>
      <pre><code>{code}</code></pre>
      <p>Each trial starts in a clean folder. Predict the result of compiling, then launching only if compilation succeeds.</p>
      <div className="ps-controls">
        {["Compile fails", "Launch fails", "Prints a message"].map(choice =>
          <button key={choice} aria-pressed={prediction === choice} onClick={() => pick(choice)}>{choice}</button>)}
      </div>
      <div role="status">
        {prediction && <>
          <strong>{prediction === result ? "That matches." : "You chose “" + prediction + "”. Check where the trial stops."}</strong>
          <pre>{"javac " + file + (result === "Compile fails" ? "\nCompilation failed" :
            "\njava -cp . " + name + "\n" + (result === "Launch fails" ? "Launch failed" : message))}</pre>
          <p>{edits[i][1]}</p>
        </>}
      </div>
      <small>Java 17 simulation. Failure messages are summaries. Choose Original to reset.</small>
    </div>
  )
}

export function Menu() {
  const [border, change] = useState("--------")
  const [reuse, toggle] = useState(false)
  const meals = ["Breakfast", "Lunch", "Dinner"]
  const lines = meals.flatMap(meal => [border, meal, border])
  const source = lines.map((s, i) => "        " + (reuse && i % 3 !== 1 ? "printSeparator();" : print(s)))
  return (
    <div className="ps-lab">
      <div className="ps-controls">
        <button aria-pressed={reuse} onClick={() => toggle(!reuse)}>{reuse ? "Inline all six prints" : "Use one helper"}</button>
        <button onClick={() => change(border === "--------" ? "========" : "--------")}>Change the border</button>
      </div>
      <p>Changing the border edits {reuse ? "one print statement" : "six print statements"}. Compare the output in both versions.</p>
      <div className="ps-trace">
        <pre>{["public class Menu {", "    public static void main(String[] args) {", ...source, "    }",
          ...(reuse ? ["    static void printSeparator() {", "        " + print(border), "    }"] : []), "}"].join("\n")}</pre>
        <div><strong>Simulated output</strong><pre>{lines.join("\n")}</pre></div>
      </div>
    </div>
  )
}
