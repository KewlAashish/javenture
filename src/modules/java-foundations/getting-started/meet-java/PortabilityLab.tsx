import { useState } from "react"

const minimumVersion = 21
const versions = [17, 21, 25]
const computers = [
  { name: "North · Windows", runtime: 21 },
  { name: "South · Linux", runtime: 21 },
  { name: "East · macOS", runtime: null },
  { name: "West · Windows", runtime: 17 },
  { name: "Central · Linux", runtime: 25 }
]

export default function PortabilityLab() {
  const [computer, setComputer] = useState(computers[0])
  const [runtime, setRuntime] = useState(computer.runtime)
  const [prediction, setPrediction] = useState("")
  const [tested, setTested] = useState(false)
  const runs = runtime !== null && runtime >= minimumVersion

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
        This program needs at least Java {minimumVersion}. In this simulation,
        all other requirements are met. Each branch starts with its usual
        runtime. Try changing just the runtime and predict what happens.
      </p>
      <div className="launch-controls">
        <label>
          Branch computer
          <select value={computer.name}
            onChange={event => configure(computers[event.target.selectedIndex])}>
            {computers.map(machine => <option key={machine.name}>{machine.name}</option>)}
          </select>
        </label>
        <label>
          Installed runtime
          <select value={runtime ?? ""} onChange={event => {
            const value = event.target.value
            configure(computer, value ? Number(value) : null)
          }}>
            {versions.map(version => <option key={version} value={version}>Java {version}</option>)}
            <option value="">Missing</option>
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
      </div>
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
                <p>
                  Java {runtime} meets the minimum of Java {minimumVersion}.
                  {runtime > minimumVersion
                    ? " This program also works on the newer runtime."
                    : " Try a newer version on this computer. Does the program still run?"}
                </p>
              </>
            ) : (
              <p>
                {runtime === null
                  ? "This computer has no runtime to start the program."
                  : `Java ${runtime} is older than the required Java ${minimumVersion}.`}
                {" "}Keep this computer and try changing only the runtime.
              </p>
            )}
          </>
        )}
      </div>
    </fieldset>
  )
}
