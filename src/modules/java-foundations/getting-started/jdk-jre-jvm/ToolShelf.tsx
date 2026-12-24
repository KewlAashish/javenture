import { useState } from "react"

const tools = [
  {
    name: "java", action: "Launch", command: "java -cp . Welcome",
    need: "You have Welcome.class and want to see the greeting.",
    result: "The launcher starts a JVM. Here it looks in the current folder for Welcome.class and runs main. The screen shows Welcome.",
    limit: "This command leaves the class file alone. The dot after -cp tells the launcher which folder to search."
  },
  {
    name: "javac", action: "Compile", command: "javac Welcome.java",
    need: "You edited the greeting in the source file. The previous class file still has the old words.",
    result: "The compiler checks this example and writes Welcome.class if successful. No greeting appears yet.",
    limit: "The final c is a reminder that you are asking for the compiler. Run the new class separately."
  },
  {
    name: "javap", action: "Inspect", command: "javap -c Welcome",
    need: "You want to know which message made it into the class file.",
    result: "The listing for main includes an ldc instruction with a comment naming the text Welcome. The -c option requests the instructions.",
    limit: "Reading the instructions does not run them. A listing shows the compiled behavior, even if the source has changed."
  },
  {
    name: "jshell", action: "Experiment", command: 'System.out.println("Welcome");',
    need: "You want to try just one instruction before writing a whole file.",
    result: "Start jshell, then type this line at its prompt. It prints Welcome. Enter /exit to leave the session.",
    limit: "The session can try a snippet without you creating a complete Welcome.java. It does not update the app you sent to a friend."
  },
  {
    name: "jar", action: "Package", command: "jar --create --file welcome.jar Welcome.class",
    need: "You want to deliver compiled classes and related files together in a Java archive (JAR).",
    result: "This creates welcome.jar containing Welcome.class. Here --create chooses the action and --file names the archive.",
    limit: "This archive has no designated start class. Launch it with java -cp welcome.jar Welcome to name the class explicitly. This command still needs a runtime."
  }
]

export default function ToolShelf() {
  const [selected, select] = useState(0)
  const tool = tools[selected]
  return (
    <div className="kit-shelf">
      <strong>Inside a full JDK · Choose a tool</strong>
      <div className="kit-tools" role="group" aria-label="Explore JDK tools">
        {tools.map(({ name, action }, i) => (
          <button key={name} aria-pressed={selected === i} onClick={() => select(i)}>
            <code>{name}</code> {action}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p>{tool.need}</p>
        <pre><code>{tool.command}</code></pre>
        <p>{tool.result}</p>
        <p>{tool.limit}</p>
      </div>
    </div>
  )
}
