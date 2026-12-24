export const layouts = ["Separate lines", "Join both", "Split the first"] as const
export type Layout = typeof layouts[number]

export function formatPrints(layout: Layout, terminated: boolean) {
  const first = layout === "Split the first"
    ? 'System.out.println(\n    "Ready"\n)'
    : 'System.out.println("Ready")'
  const separator = layout === "Join both" ? " " : "\n"
  const source = first + (terminated ? ";" : "") + separator + 'System.out.println("Go");'
  return { source, output: terminated ? "Ready\nGo" : null }
}
