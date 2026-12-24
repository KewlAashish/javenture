import { useState } from "react"

const hosts = ["Windows / x64", "Linux / x64", "Linux / ARM64"]
const versions = ["Java 11", "Java 17", "Java 21"]

export default function Destination() {
  const [host, setHost] = useState(hosts[2])
  const [runtime, setRuntime] = useState(hosts[0])
  const [version, setVersion] = useState(versions[1])
  const [tested, setTested] = useState(false)
  const compatible = host === runtime
  const recent = version !== versions[0]
  return (
    <div className="exec-panel">
      <strong>One Main.class compiled for Java 17</strong>
      <p>Keep the class file fixed. Can you launch it on Linux using an ARM64 processor?
        Change one setting at a time and predict which check happens first.</p>
      <div className="exec-fields">
        {[
          { label: "Target computer", options: hosts, value: host, update: setHost },
          { label: "Runtime built for", options: hosts, value: runtime, update: setRuntime },
          { label: "Runtime version", options: versions, value: version, update: setVersion }
        ].map(({ label, options, value, update }) => (
          <label key={label}>{label}
            <select value={value} onChange={event => { update(event.target.value); setTested(false) }}>
              {options.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="exec-controls">
        <button onClick={() => setTested(true)}>Test launch</button>
        <button onClick={() => {
          setHost(hosts[2])
          setRuntime(hosts[0])
          setVersion(versions[1])
          setTested(false)
        }}>Reset computers</button>
      </div>
      <div role="status">
        {tested && <p>{!compatible
          ? "Runtime cannot start. The " + runtime + " build cannot run directly on " + host + " here. Match both the operating system and processor first."
          : !recent
            ? "The JVM starts but rejects this class file. Java 11 cannot read the newer format. Try a matching Java 17 or 21 runtime."
            : "The console prints Open on " + host + ". The runtime matches the computer and understands this class file. The class file stayed the same."}</p>}
      </div>
      <p>Simulation assumes standard runtime builds, no emulation and no extra libraries. A real application may also need files, permissions or platform-specific software.</p>
    </div>
  )
}
