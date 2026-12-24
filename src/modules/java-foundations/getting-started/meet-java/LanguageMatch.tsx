import { useState } from "react"

const labels = ["Language", "Program", "Task"]
const original = ["Java", "Cinema booking app", "Reserve a seat"]
const alternatives = ["Python", "Calculator", "Add two numbers"]
const scenarios = [
  {
    success: "The new program performs a different task using the same language.",
    title: "Build a calculator",
    goal: "Use Java to build a calculator that adds two numbers.",
    target: ["Java", "Calculator", "Add two numbers"],
    reasons: [
      "Java can already express arithmetic and the team wants to use it.",
      "The cinema app only manages bookings. Which program handles arithmetic?",
      "A calculator needs a calculation to perform."
    ]
  },
  {
    success: "You changed the task by using another feature of the same program.",
    title: "Cancel a reservation",
    goal: "Use the existing cinema app’s cancellation feature to free B7.",
    target: ["Java", "Cinema booking app", "Cancel a reservation"],
    reasons: [
      "Choosing a feature leaves the language the developers used unchanged.",
      "The cinema app already supports cancellations. Can you use it here?",
      "Reserving a seat would leave it taken. What do you want to do instead?"
    ]
  },
  {
    success: "Different programs written in different languages can do the same job.",
    title: "Compare two booking apps",
    goal: "Another team wrote its own booking app in Python. Use their app to reserve a seat.",
    target: ["Python", "Second booking app", "Reserve a seat"],
    reasons: [
      "Check which language the second team used.",
      "The second team wrote its own software. Which program did you keep?",
      "Both customers want to reserve a seat. What job do the two apps share?"
    ]
  }
]

export default function LanguageMatch() {
  const [scenario, setScenario] = useState(scenarios[0])
  const [changes, setChanges] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const options = original.map((value, i) =>
    value === scenario.target[i] ? alternatives[i] : scenario.target[i]
  )
  const result = original.map((value, i) => changes.includes(i) ? options[i] : value)
  const mistakes = result.flatMap((value, i) =>
    value === scenario.target[i] ? [] : [
      `You ${changes.includes(i) ? "chose" : "kept"} “${value}”. ${scenario.reasons[i]}`
    ]
  )

  function start(next: typeof scenario) {
    setScenario(next)
    setChanges([])
    setChecked(false)
  }

  return (
    <fieldset className="java-lab">
      <legend>Keep or change?</legend>
      <label>
        Scenario
        <select value={scenario.title} onChange={event => start(scenarios[event.target.selectedIndex])}>
          {scenarios.map(item => <option key={item.title}>{item.title}</option>)}
        </select>
      </label>
      <p>{scenario.goal} Check each card that needs to change.</p>
      <small>Python is another programming language.</small>
      <div className="match-cards">
        {labels.map((label, i) => (
          <label key={label}>
            <input
              type="checkbox"
              checked={changes.includes(i)}
              onChange={event => {
                setChecked(false)
                setChanges(event.target.checked
                  ? [...changes, i]
                  : changes.filter(item => item !== i))
              }}
            />
            {label}
            <strong>{original[i]}</strong>
            <span>Switch to {options[i]}</span>
            <br />
            <small>{changes.includes(i) ? "Change" : "Keep"}</small>
          </label>
        ))}
      </div>
      <button type="button" onClick={() => setChecked(true)}>Check prediction</button>
      <button type="button" onClick={() => start(scenario)}>Reset</button>
      <div role="status">
        {checked && (
          <>
            <strong>Your setup</strong>
            <p>{result.join(" · ")}</p>
            {mistakes.length ? mistakes.map(reason => <p key={reason}>{reason}</p>) : (
              <p>Correct. {scenario.success} Try another scenario or change one card.</p>
            )}
          </>
        )}
      </div>
    </fieldset>
  )
}
