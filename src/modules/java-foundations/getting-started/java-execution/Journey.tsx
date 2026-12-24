import { useState } from "react"

const stages = [
  ["Save", "Editor", "Text you have typed", "Main.java on disk",
    "Saving makes your edits available to other tools. The compiler reads the saved file.",
    "If you forget to save, the compiler can still read yesterday’s text."],
  ["Compile", "javac Main.java", "Main.java", "Main.class",
    "The compiler checks the program and translates it to instructions for a virtual machine. Translation can happen once, long before anyone runs the program.",
    "A missing semicolon here prevents a new build. An older class file may still exist."],
  ["Launch", "java -cp . Main", "The class name Main", "A running Java virtual machine (JVM) looking for Main",
    "The launcher starts the runtime, the software needed to run the program. The class path tells it where to search. Here -cp sets that path and the dot means this folder.",
    "Run from the wrong folder and the launcher may report that it cannot find Main."],
  ["Load", "Class loading and checks", "Bytes from Main.class", "A class ready for use",
    "The JVM loads the class, checks that its instructions obey safety rules and prepares it for use. It initializes the class before calling main. This lets the runtime check compiled files even if they came from another computer.",
    "An unsupported class file version can stop loading before the first print."],
  ["Enter", "Call main", "The initialized Main class", "The first instruction of main",
    "The class can contain many methods. The agreed entry point tells the launcher which one to call. In our example it is public static void main(String[] args).",
    "A class can compile with a method called start instead of main. Launching that class here fails because the expected entry point is missing."],
  ["Execute", "Run the instructions", "Bytecode in main", "Open",
    "The runtime carries out the instructions. The processor runs native code belonging to the runtime or generated for the program. Here println sends Open to standard output, connected to our terminal.",
    "A perfectly valid program can still print the wrong word. Check which version ran and what its instructions say."]
]

export default function Journey() {
  const [step, setStep] = useState(0)
  const [, title, input, result, reason, failure] = stages[step]
  return (
    <div className="exec-panel">
      <div className="exec-controls" role="group" aria-label="Trace the program">
        {stages.map(([name], i) => (
          <button key={name} aria-pressed={i === step} onClick={() => setStep(i)}>
            {i + 1} · {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <h3>{title}</h3>
        <dl>
          <dt>Input</dt><dd>{input}</dd>
          <dt>Result</dt><dd>{result}</dd>
          <dt>Files after this step</dt><dd>{step ? "Main.java and Main.class" : "Main.java"}</dd>
          <dt>Program output</dt><dd>{step === stages.length - 1 ? "Open" : "None yet"}</dd>
        </dl>
        <p>{reason}</p>
        <p><strong>What could go wrong? </strong>{failure}</p>
      </div>
      <div className="exec-controls">
        <button disabled={!step} onClick={() => setStep(step - 1)}>Previous step</button>
        <button onClick={() => setStep((step + 1) % stages.length)}>
          {step === stages.length - 1 ? "Replay from save" : "Next step"}
        </button>
      </div>
    </div>
  )
}
