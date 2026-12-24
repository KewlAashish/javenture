import { useState } from "react"

const computers = [
  { name: "North · Windows", runtime: "Java 21" },
  { name: "South · Linux", runtime: "Java 21" },
  { name: "East · macOS", runtime: "Missing" },
  { name: "West · Windows", runtime: "Java 17" }
]

export default function PortabilityLab() {
  const [computer, setComputer] = useState(computers[0])
  const [runtime, setRuntime] = useState(computer.runtime)
  const [prediction, setPrediction] = useState("")
  const [tested, setTested] = useState(false)
  const runs = runtime === "Java 21"

  function configure(machine: typeof computer, version = machine.runtime) {
    setComputer(machine)
    setRuntime(version)
    setPrediction("")
    setTested(false)
  }

  return (
    <fieldset className="java-lab">
      <legend>Test the ticket display</legend>
      <p>
        This program requires Java 21 or a compatible later runtime.
        All other requirements are met. Switch branches or change just
        the runtime to test the same program again.
      </p>
      <label>
        Branch computer
        <select value={computer.name}
          onChange={event => configure(computers[event.target.selectedIndex])}>
          {computers.map(machine => <option key={machine.name}>{machine.name}</option>)}
        </select>
      </label>
      <label>
        Installed runtime
        <select value={runtime} onChange={event => configure(computer, event.target.value)}>
          <option>Java 21</option>
          <option>Java 17</option>
          <option>Missing</option>
        </select>
      </label>
      <label>
        Will it start?
        <select value={prediction} onChange={event => {
          setPrediction(event.target.value)
          setTested(false)
        }}>
          <option value="">Choose a prediction</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </label>
      <button type="button" disabled={!prediction} onClick={() => setTested(true)}>
        Simulate launch
      </button>
      <button type="button" onClick={() => configure(computers[0])}>Reset</button>
      <div role="status">
        {tested && (
          <>
            <strong>
              You predicted {prediction}. {runs ? "The display started." : "The display could not start."}
            </strong>
            {runs ? (
              <>
                <code>Welcome to the cinema</code>
                <p>Java 21 meets the requirement. Compare North and South with the same runtime version.</p>
              </>
            ) : (
              <p>
                {runtime === "Missing"
                  ? "This computer has no runtime to start the program."
                  : "Java 17 is older than the required Java 21."}
                {" "}Keep this computer and try changing only the runtime.
              </p>
            )}
          </>
        )}
      </div>
    </fieldset>
  )
}
