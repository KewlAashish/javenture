import { useEffect, useState } from "react"

import {
  GRID_SIZE,
  COFFEE_POSITION,
  DIRECTIONS,
  EXAMPLE_SOLUTION,
  INITIAL_ROBOT,
  executeInstruction,
  isObstacle,
  isSamePosition
} from "../../simulations/robotEngine"

import type {
  Instruction,
  RobotState
} from "../../simulations/robotEngine"

import "./RobotSimulator.css"

const COMMANDS: {
  id: Instruction
  label: string
  symbol: string
}[] = [
  {
    id: "FORWARD",
    label: "Forward",
    symbol: "↑"
  },
  {
    id: "LEFT",
    label: "Turn left",
    symbol: "↶"
  },
  {
    id: "RIGHT",
    label: "Turn right",
    symbol: "↷"
  },
  {
    id: "PICK_UP",
    label: "Pick up",
    symbol: "◇"
  }
]

const MAX_INSTRUCTIONS = 30

function RobotSimulator() {
  const [program, setProgram] =
    useState<Instruction[]>([])

  const [robot, setRobot] =
    useState<RobotState>(INITIAL_ROBOT)

  const [currentStep, setCurrentStep] = useState(0)

  const [isRunning, setIsRunning] = useState(false)

  const [showHint, setShowHint] = useState(false)

  const finished =
    currentStep >= program.length ||
    robot.collected ||
    robot.error !== null

  function resetExecution() {
    setIsRunning(false)
    setCurrentStep(0)
    setRobot(INITIAL_ROBOT)
  }

  function addInstruction(instruction: Instruction) {
    if (
      isRunning ||
      program.length >= MAX_INSTRUCTIONS
    ) {
      return
    }

    resetExecution()

    setProgram((previous) => [
      ...previous,
      instruction
    ])
  }

  function removeInstruction(index: number) {
    if (isRunning) {
      return
    }

    resetExecution()

    setProgram((previous) =>
      previous.filter((_, i) => i !== index)
    )
  }

  function clearProgram() {
    resetExecution()
    setProgram([])
  }

  function loadExample() {
    resetExecution()
    setProgram([...EXAMPLE_SOLUTION])
  }

  function executeNextStep() {
    if (finished || isRunning) {
      return
    }

    const nextRobot = executeInstruction(
      robot,
      program[currentStep]
    )

    setRobot(nextRobot)

    setCurrentStep((previous) => previous + 1)
  }

  function runProgram() {
    if (program.length === 0) {
      return
    }

    if (finished) {
      resetExecution()
    }

    setIsRunning(true)
  }

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const timer = window.setTimeout(() => {
      if (finished) {
        setIsRunning(false)
        return
      }

      const nextRobot = executeInstruction(
        robot,
        program[currentStep]
      )

      setRobot(nextRobot)

      setCurrentStep((previous) => previous + 1)

      if (
        nextRobot.collected ||
        nextRobot.error ||
        currentStep + 1 >= program.length
      ) {
        setIsRunning(false)
      }
    }, 550)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isRunning, robot, currentStep, program, finished])

  function getStatusMessage() {
    if (robot.collected) {
      return "Coffee collected! Your program worked."
    }

    if (robot.error) {
      return `Instruction ${currentStep}: ${robot.error}`
    }

    if (isRunning) {
      return "Executing your instructions..."
    }

    if (program.length === 0) {
      return "Add instructions to create your first program."
    }

    if (currentStep === program.length) {
      return "Program finished. The coffee is still waiting."
    }

    if (currentStep > 0) {
      return "Execution paused. Observe the robot's position."
    }

    return "Your program is ready to run."
  }

  return (
    <section
      className="robot-simulator"
      aria-label="Robot programming simulator"
    >
      <div className="simulator-workspace">
        <div className="robot-world">
          <div className="simulator-label">
            The playground
          </div>

          <div
            className="robot-grid"
            style={{
              gridTemplateColumns:
                `repeat(${GRID_SIZE}, 1fr)`
            }}
            aria-hidden="true"
          >
            {Array.from(
              { length: GRID_SIZE * GRID_SIZE },
              (_, index) => {
                const position = {
                  row: Math.floor(index / GRID_SIZE),
                  col: index % GRID_SIZE
                }

                const obstacle = isObstacle(position)

                const coffee = isSamePosition(
                  position,
                  COFFEE_POSITION
                )

                return (
                  <div
                    key={index}
                    className={`grid-cell ${
                      obstacle ? "obstacle-cell" : ""
                    }`}
                  >
                    {obstacle && (
                      <span className="obstacle">
                        ▲
                      </span>
                    )}

                    {coffee && !robot.collected && (
                      <span className="coffee">
                        ☕
                      </span>
                    )}
                  </div>
                )
              }
            )}

            <div
              className="robot-position"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,

                transform: `translate(
                  ${robot.position.col * 100}%,
                  ${robot.position.row * 100}%
                )`
              }}
            >
              <div
                className="robot-character"
                style={{
                  transform:
                    `rotate(${robot.direction * 90}deg)`
                }}
              >
                <span className="robot-direction" />

                <div className="robot-face">
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>

          <div className="robot-metadata">
            <span>
              Facing {DIRECTIONS[robot.direction].label}
            </span>

            <span>
              Row {robot.position.row + 1},
              Column {robot.position.col + 1}
            </span>
          </div>

          <div className="robot-legend">
            <span>▲ Obstacle</span>
            <span>☕ Destination</span>
          </div>
        </div>

        <div className="program-editor">
          <div className="simulator-label">
            Available instructions
          </div>

          <div className="instruction-buttons">
            {COMMANDS.map((command) => (
              <button
                key={command.id}
                disabled={
                  isRunning ||
                  program.length >= MAX_INSTRUCTIONS
                }
                onClick={() =>
                  addInstruction(command.id)
                }
              >
                <span>{command.symbol}</span>

                {command.label}
              </button>
            ))}
          </div>

          <div className="program-heading">
            <span>Your program</span>

            <span>
              {program.length}/{MAX_INSTRUCTIONS}
            </span>
          </div>

          <div className="program-list">
            {program.length === 0 && (
              <div className="empty-program">
                Your instructions will appear here.
              </div>
            )}

            {program.map((instruction, index) => {
              const command = COMMANDS.find(
                (item) => item.id === instruction
              )

              return (
                <div
                  key={index}
                  className={`program-line ${
                    index === currentStep - 1
                      ? "program-line-active"
                      : ""
                  }`}
                >
                  <span className="line-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{command?.label}</span>

                  <button
                    disabled={isRunning}
                    onClick={() =>
                      removeInstruction(index)
                    }
                    aria-label={
                      `Remove instruction ${index + 1}`
                    }
                  >
                    ×
                  </button>
                </div>
              )
            })}
          </div>

          <div className="program-actions">
            <button
              className="run-program"
              disabled={program.length === 0}
              onClick={() => {
                if (isRunning) {
                  setIsRunning(false)
                } else {
                  runProgram()
                }
              }}
            >
              {isRunning
                ? "Pause"
                : finished && currentStep > 0
                  ? "Replay"
                  : "▶ Run"}
            </button>

            <button
              disabled={
                isRunning ||
                finished ||
                program.length === 0
              }
              onClick={executeNextStep}
            >
              Step →
            </button>

            <button onClick={resetExecution}>
              Reset
            </button>

            <button onClick={clearProgram}>
              Clear
            </button>
          </div>
        </div>
      </div>

      <div
        role="status"
        className={`simulator-status ${
          robot.collected
            ? "status-success"
            : robot.error
              ? "status-error"
              : ""
        }`}
      >
        {getStatusMessage()}
      </div>

      <div className="simulator-help">
        <button
          onClick={() => setShowHint(!showHint)}
        >
          {showHint ? "Hide hint" : "Need a hint?"}
        </button>

        <button
          disabled={isRunning}
          onClick={loadExample}
        >
          Load example solution
        </button>
      </div>

      {showHint && (
        <p className="simulator-hint">
          The robot starts facing north. Can you reach
          the top-left corner first? Then turn towards
          the coffee and remember to pick it up.
        </p>
      )}
    </section>
  )
}

export default RobotSimulator