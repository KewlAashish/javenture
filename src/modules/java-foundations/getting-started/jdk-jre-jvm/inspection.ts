export const commands = {
  outline: "javap Welcome",
  inspect: "javap -c Welcome",
  run: "java -cp . Welcome",
  build: "javac Welcome.java",
  pack: "jar --create --file sign.jar Welcome.class",
  list: "jar --list --file sign.jar",
  deliver: "java -cp sign.jar Welcome",
  shell: "jshell"
}

export type Action = keyof typeof commands
type Message = "Open" | "Closed"
export interface Files {
  compiled: Message
  archive: Message | null
}

export const initialFiles: Files = { compiled: "Closed", archive: null }

export function execute(files: Files, action: Action) {
  const { compiled, archive } = files
  const result = (output: string, why: string, next = files) => ({
    command: commands[action], output, why, files: next
  })
  switch (action) {
    case "outline":
      return result(`Compiled from "Welcome.java"
public class Welcome {
  public Welcome();
  public static void main(java.lang.String[]);
}`, "This tells us main exists. It leaves out the instructions inside it. Try javap -c Welcome. The -c option asks for the code inside each method.")
    case "inspect":
      return result(`public static void main(java.lang.String[]);
  Code:
     0: getstatic     #7    // Field java/lang/System.out:Ljava/io/PrintStream;
     3: ldc           #13   // String ${compiled}
     5: invokevirtual #15   // Method java/io/PrintStream.println:(Ljava/lang/String;)V
     8: return`, "Read the notes after // from top to bottom. Which message reaches println?")
    case "run":
      return result(compiled, "The dot selects the class in this folder. " + (compiled === "Closed"
        ? "You reproduced the old result. Can you locate its cause without another launch?"
        : "The local class is up to date. Would an older package also change?"))
    case "build":
      return result("", compiled === "Closed"
        ? "Compilation succeeded silently. Welcome.class was rebuilt from the saved source. Inspect it again to see what changed."
        : "You rebuilt the same source. A rebuild alone cannot replace a copy inside an archive.",
      { ...files, compiled: "Open" })
    case "pack":
      return result("", "The archive now contains a copy of the current class. Check the file list, then run the packaged copy.",
        { ...files, archive: compiled })
    case "list":
      return archive ? result("META-INF/\nMETA-INF/MANIFEST.MF\nWelcome.class",
        "The first two entries hold packaging information. Welcome.class is the program. The file list alone cannot tell you its message.")
        : result("java.nio.file.NoSuchFileException: sign.jar", "Create sign.jar first, then list its contents.")
    case "deliver":
      return archive ? result(archive, archive === compiled
        ? "The packaged and local classes currently print the same message."
        : "The archive still holds an earlier copy. Package the rebuilt class again and retry this launch.")
        : result("Could not find or load main class Welcome", "Only sign.jar is on this class path. Create the archive and try again.")
    case "shell":
      return result('jshell> System.out.println("Open");\nOpen\njshell> /exit',
        "The session tried one line and exited. It did not read or rebuild Welcome.class. Run the local class to check.")
  }
}
