import { print } from "./scoreboard.ts"

export type Helper = "first" | "second"
export const helpers: Helper[] = ["first", "second"]

export function trace(calls: Helper[], reverse: boolean) {
  const code = ["public class Main {"]
  const start = { first: 0, second: 0 }
  const letters = { first: "B", second: "C" }
  for (const name of reverse ? [...helpers].reverse() : helpers) {
    start[name] = code.length
    code.push("    static void " + name + "() {", "        " + print(letters[name]), "    }", "")
  }
  const entry = code.length
  code.push("    public static void main(String[] args) {", "        " + print("A"),
    ...calls.map(name => "        " + name + "();"), "        " + print("D"), "    }", "}")
  const frames: { row: number; active: string; note: string; output: string }[] = []
  let output = ""
  function frame(row: number, note: string, active = "main") {
    frames.push({ row, active, note, output })
  }
  frame(entry, "Start in main. The methods above it are available to call.")
  output += "A"
  frame(entry + 1, "Print A.")
  calls.forEach((name, i) => {
    const row = entry + 2 + i
    frame(row, "Call " + name + "(). Remember where to continue.")
    frame(start[name], "Enter " + name + "().", name)
    output += letters[name]
    frame(start[name] + 1, "Print " + letters[name] + ".", name)
    frame(start[name] + 2, "Finish " + name + "() and return to main.")
  })
  output += "D"
  frame(code.length - 3, "Print D.")
  frame(code.length - 2, "The program has finished.", "")
  return { code, frames }
}
