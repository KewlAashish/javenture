import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [
  {
    id: "build-log",
    title: "A quiet build",
    description: "A clean folder contains a working Report.java whose main prints Done. The only command was javac Report.java. Report.class now exists. Why is the terminal empty?",
    hint: "Which tool would actually call main?",
    correctOptionId: "compile",
    options: [
      { id: "delay", text: "The compiler is waiting for someone to press Enter.", explanation: "The build has already finished. Pressing Enter on a blank command line does not launch Report." },
      { id: "compile", text: "The compiler wrote the class file. The program has yet to run.", explanation: "A successful compile can be silent. Run java -cp . Report in that folder to execute main." },
      { id: "redirect", text: "The compiler stored the printed output inside Report.class.", explanation: "The file contains instructions and data. It can contain the word Done without anyone having printed it." }
    ]
  },
  {
    id: "source-free",
    title: "A delivery with one file",
    description: "A kiosk receives only Sign.class. It contains a valid main that prints Welcome and uses only the standard Java library. A compatible runtime is installed. What happens when the kiosk runs java -cp . Sign from that folder?",
    hint: "Which file does this form of the launch command look for?",
    correctOptionId: "welcome",
    options: [
      { id: "source", text: "The launcher asks for Sign.java.", explanation: "The command names a class. It can load Sign.class without seeing the source code." },
      { id: "compiler", text: "The kiosk must install javac first.", explanation: "The work of javac is already present in Sign.class. A compatible runtime can execute it." },
      { id: "welcome", text: "The kiosk prints Welcome.", explanation: "The class path contains the compiled class, and its entry point and required library are available." }
    ]
  },
  {
    id: "last-good-build",
    title: "A warning that never appeared",
    description: "Alarm.class printed Quiet yesterday. Today you changed the text to Warning and saved Alarm.java. The compiler reported a missing semicolon. The old class file is still in the folder, unchanged. What happens if you now run java -cp . Alarm there?",
    hint: "Which step could replace the instructions in Alarm.class? Did that step succeed?",
    correctOptionId: "old",
    options: [
      { id: "retry", text: "The launcher reports the missing semicolon again.", explanation: "The source compiler found that error. The class launch reads the existing compiled file and does not check the source." },
      { id: "new", text: "It prints Warning.", explanation: "Saving changed the source. The failed build never transferred that change into Alarm.class." },
      { id: "old", text: "It prints Quiet.", explanation: "The class file that survived contains yesterday’s instructions. Fix the semicolon, save and compile successfully before testing the new warning." }
    ]
  },
  {
    id: "two-checks",
    title: "One computer passes the first check",
    description: "A Linux x64 server starts its Linux x64 Java 11 runtime. It reports an unsupported class file version for a class compiled for Java 17. Which change lets you keep this exact class file?",
    hint: "Separate the computer’s ability to start the runtime from the runtime’s ability to load the class.",
    correctOptionId: "upgrade",
    options: [
      { id: "source", text: "Copy the Java source beside the class file.", explanation: "Launching the class still reads its compiled format. The source does not change that format." },
      { id: "upgrade", text: "Launch with a Linux x64 Java 17 runtime.", explanation: "The runtime can start on this host and read the required class format. The application may still have other requirements." },
      { id: "other", text: "Launch with a Windows x64 Java 17 runtime.", explanation: "The version matches, but that runtime is built for another operating system. Use a Linux build." }
    ]
  },
  {
    id: "restart",
    title: "A fresh start after a busy morning",
    description: "HotSpot compiled a shipping method to native code during a busy morning. The program exits. You start a fresh JVM on the same machine with the same class file. What can the new JVM reuse from that file?",
    hint: "Where did javac write its work? Where did the running JVM put its own work?",
    correctOptionId: "bytecode",
    options: [
      { id: "native", text: "Native code from the morning’s JIT compilation", explanation: "The JIT kept its generated code in the old JVM’s memory. It never wrote it into the class file." },
      { id: "bytecode", text: "Bytecode produced by javac", explanation: "The class file still holds the portable instructions. The new JVM can interpret them and compile selected parts again." },
      { id: "counts", text: "The number of calls observed that morning", explanation: "The running JVM gathered those observations. They were never part of the class file produced before launch." }
    ]
  },
  {
    id: "single-command",
    title: "What did the terminal hide?",
    description: "A teammate runs a Python script directly with CPython 3.11. It prints a boarding pass. No extra file appears beside the script. Which part of that run does the same kind of work as javac?",
    hint: "Follow the source until it becomes instructions for a virtual machine.",
    correctOptionId: "translate",
    options: [
      { id: "translate", text: "Translating Python source into Python bytecode", explanation: "Both compilers translate source into bytecode for their own machines. That work can happen in memory within a single command." },
      { id: "interpret", text: "Carrying out the Python bytecode", explanation: "That is the execution step. Compare it with the JVM carrying out JVM bytecode." },
      { id: "print", text: "Sending the boarding pass to the terminal", explanation: "Printing is an effect of running the program. Compiling the Java sign alone did not display Open." }
    ]
  }
]

export const incident: Question[] = [
  {
    id: "evidence",
    title: "What explains the old price?",
    description: "Which observation identifies the cause even though the build and restart both succeeded?",
    hint: "Read the launch command from left to right. Which folder supplies Price?",
    correctOptionId: "old",
    options: [
      { id: "old", text: "The launch still points at the folder holding build 41.", explanation: "The class path selects live. The successful build only updated staging, so the restarted process loads build 41." },
      { id: "buffer", text: "The console retained text from the previous process.", explanation: "The log records a fresh process and its first printed line. Follow the path used by that process." },
      { id: "invalid", text: "The new program failed compilation.", explanation: "The test launched the new file and observed 90. The missing link is between that file and the running process." }
    ]
  },
  {
    id: "release",
    title: "Repair the release and catch a repeat",
    description: "The server must keep launching from live. Which plan fixes this release and detects the same mistake next time?",
    hint: "Where should the final check run so that it tests what customers actually get?",
    correctOptionId: "publish",
    options: [
      { id: "test", text: "Rebuild in staging, test there and restart live.", explanation: "The original build already passed that test. No step changes what the server loads." },
      { id: "publish", text: "Install the tested class in live, restart and verify the new process prints 90.", explanation: "This changes the selected file and tests the actual launch. In a service, checking its reported build identifier also helps detect the wrong release." },
      { id: "copy", text: "Copy Price.java into live, restart and check the source text.", explanation: "The class launch reads Price.class. Comparing the source cannot establish which compiled program ran." }
    ]
  }
]
