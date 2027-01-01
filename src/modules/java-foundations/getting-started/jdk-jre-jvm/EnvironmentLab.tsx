import { useState } from "react"
import { initialSetup, kits, missions, paths, platforms, testSetup } from "./environment"
import type { Mission, Setup } from "./environment"
import "./EnvironmentLab.css"

function MissionPanel({ mission }: { mission: Mission }) {
  const [setup, setSetup] = useState(() => initialSetup(mission))
  const [tested, setTested] = useState(false)
  const result = tested ? testSetup(mission, setup) : null

  function change(update: Partial<Setup>) {
    setSetup({ ...setup, ...update })
    setTested(false)
  }

  return (
    <>
      <h3>{mission.title} · {mission.host}</h3>
      <p>{mission.goal}</p>
      {mission.id === "path" ? (
        <>
          <p>PATH lists the folders the terminal searches when you type a command.
            Here you can choose one search folder. The files ending in .exe are Windows programs.</p>
          <pre>{[
            "java -version → 17",
            "javac → not found",
            "",
            paths[0] + " → java.exe",
            paths[1] + " → java.exe, javac.exe"
          ].join("\n")}</pre>
          <label>Search folder for the next test
            <select value={setup.path} onChange={event => change({ path: paths[event.target.selectedIndex] })}>
              {paths.map(path => <option key={path}>{path}</option>)}
            </select>
          </label>
        </>
      ) : (
        <>
          {mission.id === "build" && (
            <>
              <label>Greeting saved in Welcome.java
                <select value={setup.greeting} onChange={event => change({ greeting: event.target.value })}>
                  <option>Hello</option>
                  <option>Welcome back</option>
                  <option>Good morning</option>
                </select>
              </label>
              <pre>{'System.out.println("' + setup.greeting + '");'}</pre>
            </>
          )}
          <div className="env-fields">
            <label>Installed kit
              <select value={setup.kit} onChange={event => change({ kit: kits[event.target.selectedIndex] })}>
                {kits.map(kit => <option key={kit}>{kit}</option>)}
              </select>
            </label>
            {setup.kit !== "None" && (
              <>
                <label>Kit built for
                  <select value={setup.platform} onChange={event => change({ platform: platforms[event.target.selectedIndex] })}>
                    {platforms.map(item => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>Java version
                  <select value={setup.version} onChange={event => change({ version: event.target.value === "17" ? 17 : 21 })}>
                    <option>17</option>
                    <option>21</option>
                  </select>
                </label>
              </>
            )}
          </div>
          <p><strong>Available tools · </strong>{setup.kit === "None" ? "None installed"
            : setup.kit === "Full JDK" ? "java, javac and other development tools"
            : "java launcher, JVM and required libraries"}</p>
          <p>{mission.id === "build" ? "First javac builds the class. If that succeeds, java launches it."
            : mission.id === "deploy" ? "Service.jar names its start class inside the archive. That lets java -jar Service.jar launch it directly."
            : "The launcher looks for Welcome.class in the current folder (-cp .)."}</p>
        </>
      )}
      <div className="env-row">
        <button className="env-test" onClick={() => setTested(true)}>
          {mission.id === "path" ? "Check commands" : mission.id === "build" ? "Build and run" : "Try launch"}
        </button>
        <button onClick={() => change(initialSetup(mission))}>Reset mission</button>
      </div>
      <div role="status" aria-atomic="true">
        {result && (
          <>
            <pre>{result.trace}</pre>
            <p><strong>{result.success
              ? mission.id === "run" && setup.kit === "Full JDK"
                ? "Runs, but larger than needed. " : "Working setup. "
              : "Try one change. "}</strong>{result.reason}</p>
          </>
        )}
      </div>
    </>
  )
}

export default function EnvironmentLab() {
  const [mission, setMission] = useState<Mission>(missions[0])
  return (
    <div className="env-lab">
      <strong>Java environment simulator</strong>
      <p>Each mission starts on a fresh computer. The host label gives its operating system and
        processor family. Choose a kit, predict the result and test one change at a time.</p>
      <div className="env-row" role="group" aria-label="Choose a mission">
        {missions.map((item, index) => (
          <button key={item.id} aria-pressed={item.id === mission.id} onClick={() => setMission(item)}>
            {index + 1} · {item.title}
          </button>
        ))}
      </div>
      <MissionPanel key={mission.id} mission={mission} />
      <p className="env-note">Simulated commands and shortened messages only. This exercise assumes
        native kits with all required libraries, no automatic builds and no platform emulation.
        Your computer stays unchanged.</p>
    </div>
  )
}
