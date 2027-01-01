export const missions = [
  {
    id: "run", title: "Run a sign", host: "Windows / x64",
    goal: "A friend sent Welcome.class, built for Java 17. Start with an empty computer. What is the smallest kit here that can display the greeting?"
  },
  {
    id: "build", title: "Edit the sign", host: "Windows / x64",
    goal: "Now you have only Welcome.java. Change Hello to a new greeting and produce a class file with javac. Can the kit that runs a sign also build one?"
  },
  {
    id: "path", title: "Find javac", host: "Windows / x64",
    goal: "A teammate installed a JDK. The terminal finds java but cannot find javac. Use the evidence to make both commands work by name."
  },
  {
    id: "version", title: "Fix a launch", host: "Linux / ARM64",
    goal: "A new kiosk received Welcome.class, built for Java 21. Test its existing setup first. Keep the file unchanged and make it run."
  },
  {
    id: "deploy", title: "Ship a service", host: "Linux / x64",
    goal: "Launch Service.jar, a packaged server program built for Java 17. This archive declares its start class. Compare a smaller installation with one that includes tools to investigate problems on the server."
  }
] as const

export type Mission = typeof missions[number]
export const kits = ["None", "Runtime only", "Full JDK"] as const
export const platforms = ["Windows / x64", "Linux / ARM64", "Linux / x64"] as const
export const paths = ["C:\\runtime\\bin", "C:\\jdk\\bin", "C:\\jdk"] as const

export interface Setup {
  kit: typeof kits[number]
  platform: typeof platforms[number]
  version: 17 | 21
  path: typeof paths[number]
  greeting: string
}

export function initialSetup(mission: Mission): Setup {
  return {
    kit: mission.id === "run" || mission.id === "deploy" ? "None" : "Runtime only",
    version: 17,
    platform: mission.host,
    path: paths[0],
    greeting: "Hello"
  }
}

export function testSetup(mission: Mission, setup: Setup) {
  const { kit, version, platform, greeting, path } = setup
  const fail = (trace: string, reason: string) => ({ success: false, trace, reason })
  const pass = (trace: string, reason: string) => ({ success: true, trace, reason })

  if (mission.id === "path") {
    if (path === paths[1]) return pass("java -version → 17\njavac -version → 17",
      "Both commands now resolve to tools in the JDK. The compiler was installed all along. You changed where the terminal searches.")
    if (path === paths[2]) return fail("java → not found\njavac → not found",
      "The terminal checks the selected folder itself. It does not search inside every subfolder. Which folder contains the actual tools?")
    return fail("java -version → 17\njavac → not found",
      "This folder has a launcher but no compiler. Check the directory listing for a single folder containing both tools.")
  }

  const build = mission.id === "build"
  const command = build ? "javac Welcome.java" : mission.id === "deploy" ? "java -jar Service.jar" : "java -cp . Welcome"
  if (kit === "None") return fail(command + "\nCommand not found",
    "This machine has no Java tools. Choose a kit that provides the first word of this command.")
  if (build && kit !== "Full JDK") return fail(command + "\njavac not found",
    "The runtime can launch a class. This task also needs a compiler to turn the edited source into a new class file.")
  if (platform !== mission.host) return fail(command + "\nTool cannot start",
    "This kit was built for " + platform + ". Match both parts of the host label before the tool can read any application files.")
  if (mission.id === "version" && version < 21) return fail(command + "\nUnsupportedClassVersionError",
    "The JVM started. It cannot read the newer Java 21 class format. Keep the platform and try a runtime that understands this version.")
  if (build) {
    const trace = command + "\njava -cp . Welcome\n" + greeting
    return greeting === "Hello"
      ? fail(trace, "The compiler silently wrote Welcome.class and the launch worked. The sign still says Hello. Choose another greeting and build again.")
      : pass(trace, "javac created a class from your saved edit. The launcher ran that class. The JDK supplied both tools.")
  }
  if (mission.id === "deploy") return pass(command + "\nService ready",
    kit === "Full JDK"
      ? "The service runs. This larger kit includes diagnostic tools and a compiler. Keep it if the team needs those tools here. Try the runtime to compare."
      : "The service runs with fewer installed tools. This smaller kit leaves JDK diagnostics elsewhere. Plan how to investigate failures and keep the runtime updated. Try the JDK to compare.")
  return pass(command + "\nHello",
    mission.id === "version"
      ? "The runtime now matches the machine and reads the class format. No rebuild was needed."
      : kit === "Full JDK"
        ? "The JDK includes a runtime, so the greeting appears. The goal is the smallest working kit. Try leaving out the development tools."
        : "This is the smallest working kit here. Your friend already did the compilation, so this computer needs only the runtime.")
}
