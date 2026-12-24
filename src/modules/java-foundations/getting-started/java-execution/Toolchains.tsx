import { useState } from "react"

const stages = ["Write", "Translate", "Run", "Deliver"]
const paths = [
  {
    title: "C with GCC",
    steps: [
      ["sign.c", '#include <stdio.h>\nint main(void) {\n    puts("Open");\n    return 0;\n}', "The C library supplies puts, which writes the text and ends the line."],
      ["gcc sign.c -o sign", "sign.c → sign", "GCC is a collection of compiler tools. This command builds a native executable named sign. The -o option chooses its filename."],
      ["./sign", "Open", "The dot and slash mean this folder on Linux. The operating system loads the executable. The CPU runs its native instructions and the required libraries."],
      ["Send sign", "Target Linux platform + libraries", "The kiosk needs a compatible processor, operating system and required libraries. It can run this executable without GCC."]
    ]
  },
  {
    title: "Python with CPython 3.11",
    steps: [
      ["sign.py", 'print("Open")', "Python is the language. CPython is a program that implements it. The print function ends the line by default."],
      ["python3.11 sign.py", "sign.py → Python bytecode in memory", "The command starts CPython. Its compiler translates the script into instructions for the Python interpreter. Continue to see the rest of this same command."],
      ["Same command continues", "Open", "CPython’s interpreter carries out those instructions. The CPU runs native code inside CPython. This direct script run needs no separate bytecode file."],
      ["Send sign.py", "Compatible Python installation", "The kiosk runs the script with Python. CPython bytecode can change between releases, so here we deliver the source."]
    ]
  },
  {
    title: "Java 17 with HotSpot",
    steps: [
      ["Main.java", 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Open");\n    }\n}', "The Java library provides the output stream and its println method."],
      ["javac Main.java", "Main.java → Main.class", "The Java compiler writes JVM bytecode and supporting information to disk. JVM and Python bytecode use different instruction sets."],
      ["java -cp . Main", "Open", "The launcher starts HotSpot. It can interpret bytecode and compile selected parts to native code. This tiny example may finish before its main method gets compiled by the JIT."],
      ["Send Main.class", "Compatible Java runtime", "The kiosk needs a JVM and the supporting Java libraries. It can run this class file without javac."]
    ]
  }
]

export default function Toolchains() {
  const [step, setStep] = useState(0)
  return (
    <section className="lesson-section">
      <span className="section-label">06 · Compare the same task</span>
      <h2>Does one command mean no compiler?</h2>
      <p>Print Open and finish the line on a Linux kiosk. Here are three ways to do it.
        Read each example for the word Open. You can ignore the unfamiliar syntax.</p>
      <p>Compare the same job across all three rows. Who translates the source? What gets saved?
        Predict which program can translate and print in a single command in these examples.</p>
      <div className="exec-panel">
        <div className="exec-controls" role="group" aria-label="Compare one stage">
          {stages.map((name, i) => (
            <button key={name} aria-pressed={step === i} onClick={() => setStep(i)}>{i + 1} · {name}</button>
          ))}
        </div>
        <div aria-live="polite">
          {paths.map(({ title, steps }) => {
            const [action, result, explanation] = steps[step]
            return (
              <div className="exec-tool" key={title}>
                <h3>{title}</h3>
                <code>{action}</code>
                <pre>{result}</pre>
                <p>{explanation}</p>
              </div>
            )
          })}
        </div>
        <div className="exec-controls">
          <button disabled={!step} onClick={() => setStep(step - 1)}>Back one stage</button>
          <button onClick={() => setStep((step + 1) % stages.length)}>
            {step === stages.length - 1 ? "Replay comparison" : "Next · " + stages[step + 1]}
          </button>
        </div>
      </div>
      <p>One Python command did two jobs. For a fair comparison, pair <code>javac</code> with the
        compiler inside CPython. Then compare HotSpot’s execution of JVM bytecode with CPython’s
        execution of Python bytecode. CPython covers both jobs.</p>
      <p>These are particular tools and commands. Even Java 17 can combine compilation and execution
        with <code>java Main.java</code> in a clean source folder. Counting commands tells you how much
        the user typed. To understand the work, follow the files and the instructions.</p>
    </section>
  )
}
