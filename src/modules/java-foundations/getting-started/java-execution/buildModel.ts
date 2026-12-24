export const messages = ["Closed", "Open", "Back soon"] as const
type Message = typeof messages[number]
type Draft = { message: Message; semicolon: boolean }
type Snapshot = Draft & { version: number }
type Result = { command: string; output: string; error: boolean }

export interface BuildState {
  draft: Draft
  saved: Snapshot | null
  compiled: Snapshot | null
  saves: number
  terminal: Result | null
  feedback: string
  history: string[]
}

export type BuildAction =
  | { type: "edit"; message: Message }
  | { type: "toggle" | "save" | "compile" | "run" | "remove-source" | "remove-class" | "reset" }

const original = { message: messages[0], semicolon: true }

export const initialBuild: BuildState = {
  draft: original,
  saved: { ...original, version: 1 },
  compiled: null,
  saves: 1,
  terminal: null,
  feedback: "Main.java is saved. Compile it, then run it to test the first sign.",
  history: []
}

export function statement(draft: Draft) {
  return 'System.out.println("' + draft.message + '")' + (draft.semicolon ? ";" : "")
}

export function hasEdits(state: BuildState) {
  return !state.saved || statement(state.draft) !== statement(state.saved)
}

export function buildStep(state: BuildState, action: BuildAction): BuildState {
  const { saved, compiled, draft } = state
  const record = (change: Partial<BuildState>, entry: string, feedback: string) => ({
    ...state, ...change, feedback, history: [entry, ...state.history.slice(0, 7)]
  })

  switch (action.type) {
    case "reset":
      return initialBuild
    case "edit":
    case "toggle": {
      const next = action.type === "edit"
        ? { ...draft, message: action.message }
        : { ...draft, semicolon: !draft.semicolon }
      return record({ draft: next }, "Edited " + statement(next),
        saved && statement(next) === statement(saved)
          ? "The editor matches the saved file again."
          : "Only the editor changed. Save to write the new instruction to Main.java.")
    }
    case "save": {
      if (!hasEdits(state)) return state
      const version = state.saves + 1
      return record({ saved: { ...draft, version }, saves: version },
        "Saved v" + version + " · " + statement(draft),
        "Saved version " + version + ". Predict what Run will do before you compile.")
    }
    case "remove-source":
      return record({ saved: null }, "Removed Main.java",
        "The editor kept a copy. Try Run, then Save to restore the source file.")
    case "remove-class":
      return record({ compiled: null }, "Removed Main.class",
        "Main.class is gone. Compare Run with Compile in this folder.")
    case "compile": {
      const command = "javac Main.java"
      if (!saved) {
        const output = "error: file not found: Main.java"
        return record({ terminal: { command, output, error: true } }, "Compile failed · no source",
          "The compiler needs the file on disk. Save the editor contents and try Compile again.")
      }
      const version = "v" + saved.version
      if (!saved.semicolon) {
        const output = "Main.java:3: error: ';' expected"
        return record({ terminal: { command, output, error: true } }, "Compile failed · " + version,
          (compiled ? "The previous class file survived this error. Try Run. " : "No class file was created. ") +
          (draft.semicolon ? "Your editor has the fix. Save it and compile again." : "Restore the semicolon, save and compile again."))
      }
      return record({ compiled: saved, terminal: { command, output: "", error: false } },
        "Compiled " + version + " · " + saved.message,
        "Built Main.class from " + version + ". " + (hasEdits(state)
          ? "The compiler read the saved file. Your unsaved changes are still in the editor."
          : "Compilation produced a file. Use Run to see the sign."))
    }
    case "run": {
      const command = "java -cp . Main"
      if (!compiled) {
        const output = "Error: Could not find or load main class Main"
        return record({ terminal: { command, output, error: true } }, "Launch failed · no class",
          "Java looked for Main.class in this folder. " +
          (saved ? "Compile Main.java first." : "Save the source and compile it first."))
      }
      const output = compiled.message
      const version = "v" + compiled.version
      const reason = !saved
        ? "This launch needs only Main.class here. The source file can be absent."
        : compiled.version !== saved.version
          ? "The saved file is v" + saved.version + ". A successful compile replaces the class file."
          : hasEdits(state)
            ? "The editor has unsaved changes. Save and compile before running again."
            : output === "Closed"
              ? "Now change Closed to Open, save and run again without compiling."
              : "The compiled message matches the saved file. Try removing the semicolon, saving and compiling."
      return record({ terminal: { command, output, error: false } },
        "Ran " + version + " · " + output, "Ran Main.class from " + version + ". " + reason)
    }
  }
}
