import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [
  {
    id: "preserve-evidence",
    title: "Which alert did the build capture?",
    description: "Bell.java contains a newer message. The original Bell.class has a main method that prints one fixed message. You must identify that message without running the class or replacing it. Which command gives you the evidence?",
    hint: "Can a list of method names tell you which text the method loads?",
    correctOptionId: "code",
    options: [
      { id: "outline", text: "javap Bell", explanation: "This confirms the method exists. Request the instructions to see which constant it loads." },
      { id: "compile", text: "javac Bell.java", explanation: "A successful rebuild would replace the evidence you are trying to inspect." },
      { id: "code", text: "javap -c Bell", explanation: "Read the instructions in main. Follow the text loaded by ldc to the print call. The class stays unchanged." }
    ]
  },
  {
    id: "read-evidence",
    title: "Which alert is live?",
    description: "The editor shows Quiet. A shortened listing of Bell.class shows getstatic (System.out), ldc (String Evacuate), then invokevirtual (println). What happens when you launch this class without rebuilding?",
    hint: "Which instruction supplies the text to the print call?",
    correctOptionId: "evacuate",
    options: [
      { id: "quiet", text: "It prints Quiet.", explanation: "That word is in the editor. The launch uses the instructions already in Bell.class." },
      { id: "evacuate", text: "It prints Evacuate.", explanation: "The ldc instruction loads Evacuate. The next instruction sends that text to println." },
      { id: "none", text: "It stops because the files disagree.", explanation: "The class launch does not compare its message with the source. It can run even when the source is absent." }
    ]
  },
  {
    id: "archive",
    title: "The old announcement returns",
    description: "A station rebuilt Board.class and the local launch shows Platform 4. A launch from station.jar still shows Platform 2. The archive was created before the edit. Both versions print a fixed message. What should the team try?",
    hint: "Which copy does the station actually launch?",
    correctOptionId: "replace",
    options: [
      { id: "replace", text: "Repackage the rebuilt class and test the archive.", explanation: "The archive contains a snapshot. Replacing it and launching from it verifies the copy that matters." },
      { id: "rebuild", text: "Compile the same source in the local folder again.", explanation: "The local class already prints Platform 4. Recompiling locally leaves the archive untouched." },
      { id: "list", text: "List the files inside the archive again.", explanation: "A listing can confirm the name Board.class, but it cannot replace that file or verify its message." }
    ]
  },
  {
    id: "ticket-desk",
    title: "The missing ticket printer",
    description: "Two counters have the same printer, Java runtime and ticket app. Both display the menu. Only counter A prints. Its package includes Tickets.jar and the supplier’s PrintSupport.jar. Counter B has only Tickets.jar and reports that it cannot load PrintSupport. What should the team deliver to B first?",
    hint: "Which part of this application comes from the equipment supplier?",
    correctOptionId: "library",
    options: [
      { id: "jdk", text: "A full JDK in place of the runtime", explanation: "The JVM already starts. A development kit does not automatically include software from the printer supplier." },
      { id: "library", text: "The matching supplier library where the app can load it", explanation: "This feature depends on code outside the standard library. Include that dependency and test a real print action as well as startup." },
      { id: "source", text: "The ticket app’s source files beside its classes", explanation: "The compiled app is running. Adding its source does not supply the missing printer code." }
    ]
  },
  {
    id: "build-machine",
    title: "A new job for the reporting server",
    description: "A server runs a prebuilt report each morning using a runtime without development tools. It must now also compile a new Report.java with javac on that same server. Which change supplies the missing capability?",
    hint: "List the two commands the server must support after this change.",
    correctOptionId: "kit",
    options: [
      { id: "jar", text: "Put Report.java into a JAR before sending it.", explanation: "An archive transports files. It cannot turn the source into a class on this server." },
      { id: "jit", text: "Enable the JIT compiler in the running application.", explanation: "The JIT works on code inside a running JVM. The requested job needs a source compiler that can write a class file." },
      { id: "kit", text: "Provide a compatible JDK and make its commands available.", explanation: "A full JDK provides javac for the build and java for the launch. A separate installation for running this example is unnecessary." }
    ]
  },
  {
    id: "wrong-version",
    title: "The upgrade that changed nothing",
    description: "A terminal reports Java 17 for java -version. Running the new installation’s java by its full path reports 21. The terminal searches the old installation first on PATH. Which test would confirm that the search order explains the result?",
    hint: "Compare the command that uses a location with the one that searches for a location.",
    correctOptionId: "order",
    options: [
      { id: "order", text: "Put the new tools first for this session and repeat java -version.", explanation: "If the short command now reports 21, changing the search order explains the switch. Both installations can exist at once." },
      { id: "class", text: "Change the class path and repeat java -version.", explanation: "The class path helps Java find application classes. The terminal must already have found the launcher for that to matter." },
      { id: "build", text: "Recompile the app and repeat java -version.", explanation: "The version command does not launch the app. Rebuilding a class file cannot select a different launcher." }
    ]
  },
  {
    id: "remaining-calls",
    title: "Is it worth optimizing the last batch?",
    description: "A service has 10 calculations left before shutdown. Interpreting each costs 7 units. Preparing native code costs 45 units once, then each calculation costs 3. A fresh process cannot reuse this native code. Which plan spends less work from now until shutdown?",
    hint: "Count only the remaining calculations. Compare ten interpreted calls with one preparation plus ten compiled calls.",
    correctOptionId: "interpret",
    options: [
      { id: "compile", text: "Compile now. The remaining work costs 30 units.", explanation: "The calls cost 30, but the preparation adds 45. This plan costs 75 in total." },
      { id: "interpret", text: "Keep interpreting. The remaining work costs 70 units.", explanation: "Each compiled call would save 4 units. Ten calls save 40, less than the 45 needed to prepare. A longer run could reverse the choice." },
      { id: "equal", text: "Either plan. The preparation exactly cancels the savings.", explanation: "Ten calls would save 40 units. That leaves 5 of the preparation cost unpaid when the service stops." }
    ]
  },
  {
    id: "switch",
    title: "A supplier changes",
    description: "A service uses only standard Java 17 features. A new supplier offers a compatible Java 17 build for the same operating system and processor. What is a useful first migration test?",
    hint: "Keep the application fixed so you can isolate the effect of the new runtime.",
    correctOptionId: "compare",
    options: [
      { id: "rewrite", text: "Translate the source into the supplier’s own Java language.", explanation: "Compatible implementations target the same Java specification. Start by testing the existing program." },
      { id: "name", text: "Compare the two version numbers and skip the service tests.", explanation: "The version is useful evidence, but packaging, configuration and runtime behavior can still affect a service." },
      { id: "compare", text: "Run the same build and requests on both runtimes and compare results.", explanation: "This changes one factor and tests the behavior users depend on. Also compare startup, performance and operational requirements before rollout." }
    ]
  }
]
