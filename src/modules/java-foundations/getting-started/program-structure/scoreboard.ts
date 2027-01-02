export const line = "===================="
export const title = "    CITY BASKETBALL"
export const goal = [line, title, line, "Home Team", "Away Team", line]
export const print = (text: string) => 'System.out.println("' + text + '");'
export const blocks = ["printTeams();", "printLine();", print(title), "printLine();", "printLine();"]

export function template(body: string[]) {
  return [
    "public class Scoreboard {",
    "    public static void main(String[] args) {",
    ...body.map(s => "        " + s),
    "    }", "",
    "    static void printLine() {",
    "        " + print(line),
    "    }", "",
    "    static void printTeams() {",
    "        " + print("Home Team"),
    "        " + print("Away Team"),
    "    }",
    "}"
  ].join("\n")
}

export const solution = template([blocks[1], blocks[2], blocks[1], blocks[0], blocks[1]])

type Statement = { text: string } | { call: string }
export type Check = { message: string; output?: string[]; success?: boolean }

// Recognize only the small grammar shown in the exercise. Never execute user input.
export function checkBoard(source: string): Check {
  if (!source.trim()) return { message: "Start with public class Scoreboard and its two braces." }
  if (source.length > 5000) return { message: "This small checker accepts up to 5,000 characters." }
  const tokens = source.match(/"[^"\\\r\n]*"|[a-zA-Z0-9_]+|[^ \t\r\n\f]/g) ?? []
  let at = 0
  const peek = () => tokens[at]
  function expect(word: string) {
    if (peek() !== word) {
      const where = peek() ? " near " + peek().slice(0, 40) : " at the end"
      throw new Error("The exercise template expects " + word + where + ". Check the surrounding braces and punctuation.")
    }
    at++
  }
  const methods = new Map<string, Statement[]>()
  try {
    if (peek() === "public") at++
    expect("class")
    expect("Scoreboard")
    expect("{")
    while (peek() && peek() !== "}") {
      const visible = peek() === "public"
      if (visible) at++
      expect("static")
      expect("void")
      const name = peek()
      if (!["main", "printLine", "printTeams"].includes(name))
        return { message: "Use just main, printLine and printTeams. Check their spelling and capital letters." }
      if (methods.has(name)) return { message: "Define " + name + " once. You can call it several times." }
      at++
      expect("(")
      if (name === "main") {
        if (!visible) return { message: "For Java 17, make main public so the launcher can start it." }
        for (const word of ["String", "[", "]", "args"]) expect(word)
      }
      expect(")")
      expect("{")
      const body: Statement[] = []
      while (peek() && peek() !== "}") {
        if (peek() === "System") {
          for (const word of ["System", ".", "out", ".", "println", "("]) expect(word)
          const text = peek()
          if (!text?.startsWith('"') || text.length < 2)
            return { message: "Use one double-quoted message per println. Escapes are outside this exercise." }
          body.push({ text: text.slice(1, -1) })
          at++
        } else if (peek() === "printLine" || peek() === "printTeams") {
          if (name !== "main") return { message: "For this exercise, put calls to your helpers in main and only print statements inside the helpers." }
          body.push({ call: peek() })
          at++
          expect("(")
        } else return { message: "Inside " + name + ", use println or a supported helper call. Close the method before declaring another." }
        expect(")")
        expect(";")
      }
      expect("}")
      methods.set(name, body)
    }
    expect("}")
    if (peek()) return { message: "There is more code after the class closes. Check for an extra closing brace." }
  } catch (error) {
    if (error instanceof Error) return { message: error.message }
    throw error
  }
  for (const name of ["main", "printLine", "printTeams"]) {
    if (!methods.has(name)) return { message: "Add the missing method " + name + " inside Scoreboard." }
  }
  const main = methods.get("main")!
  const output: string[] = []
  for (const item of main) {
    if ("text" in item) output.push(item.text)
    else for (const child of methods.get(item.call)!) {
      if ("text" in child) output.push(child.text)
    }
  }
  const mismatch = Array.from({ length: Math.max(output.length, goal.length) }, (_, i) => i)
    .find(i => output[i] !== goal[i])
  if (mismatch !== undefined) {
    const show = (s?: string) => s === undefined ? "no line" : JSON.stringify(s)
    return { output, message: "Check line " + (mismatch + 1) + ". Expected " + show(goal[mismatch]) +
      ", got " + show(output[mismatch]) + ". Spaces inside the quotes count." }
  }
  const calls = main.map(s => "call" in s ? s.call : "text").join(" ")
  if (calls !== "printLine text printLine printTeams printLine" ||
      methods.get("printLine")!.length !== 1 || methods.get("printTeams")!.length !== 2)
    return { output, message: "The output matches. Now call printLine for each border and printTeams once for both teams. Keep just the title as a direct print in main." }
  return { output, success: true, message: "All six lines match. Your three borders come from a single print statement." }
}
