export const placements = ["Before Ready", "After Ready", "Outside main"] as const
export type Placement = typeof placements[number]

export function trace(position: Placement) {
  const inside = position !== "Outside main"
  const messages = position === "Before Ready" ? ["Go", "Ready"] : ["Ready", "Go"]
  const lines = [
    "public class Main {",
    "    public static void main(String[] args) {",
    ...messages.map((message, index) => {
      const print = 'System.out.println("' + message + '");'
      return !inside && index === 1 ? "    }\n    " + print : "        " + print
    }),
    ...(inside ? ["    }"] : []),
    "}"
  ]
  return { source: lines.join("\n"), output: inside ? messages : null }
}
