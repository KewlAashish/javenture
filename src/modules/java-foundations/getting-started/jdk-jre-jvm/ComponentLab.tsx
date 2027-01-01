import { useState } from "react"

const cases = [
  {
    name: "Remove the compiler",
    result: "Welcome",
    explain: "The class file already exists. The launcher can run it. You would notice the missing compiler when you tried to build a new class with javac."
  },
  {
    name: "Remove the JVM",
    result: "The launcher cannot start a virtual machine.",
    explain: "The class file contains instructions for a virtual machine. The launcher needs an implementation of that machine to carry them out."
  },
  {
    name: "Remove the core libraries",
    result: "Startup fails before the greeting.",
    explain: "Even the runtime’s startup code depends on core classes. The sign also relies on System.out and println. Having an engine for bytecode alone is insufficient."
  }
]

export default function ComponentLab() {
  const [choice, setChoice] = useState(0)
  const [prediction, predict] = useState<boolean | null>(null)
  const item = cases[choice]
  return (
    <div className="kit-shelf">
      <strong>What could the shop leave behind?</strong>
      <p>Start with a working installation and a compiled Welcome.class. Each choice removes one
        part from the original setup. This thought experiment describes the missing capability.
        Real installations may bundle these parts together.</p>
      <div className="kit-tools" role="group" aria-label="Remove one capability">
        {cases.map(({ name }, i) => (
          <button key={name} aria-pressed={choice === i}
            onClick={() => { setChoice(i); predict(null) }}>{name}</button>
        ))}
      </div>
      <p>Will <code>java -cp . Welcome</code> still display the greeting?</p>
      <div className="kit-tools" role="group" aria-label="Predict the launch">
        <button aria-pressed={prediction === true} onClick={() => predict(true)}>It prints Welcome</button>
        <button aria-pressed={prediction === false} onClick={() => predict(false)}>Launch fails</button>
      </div>
      <div role="status">
        {prediction !== null && (
          <>
            <strong>{prediction === (choice === 0) ? "That matches." : "Check the missing part."}</strong>
            <p>{item.result}</p>
            <p>{item.explain}</p>
          </>
        )}
      </div>
    </div>
  )
}
