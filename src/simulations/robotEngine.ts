export type Instruction =
  | "FORWARD"
  | "LEFT"
  | "RIGHT"
  | "PICK_UP"

export interface Position {
  row: number
  col: number
}

export interface RobotState {
  position: Position
  direction: number
  collected: boolean
  error: string | null
}

export const GRID_SIZE = 5

export const COFFEE_POSITION: Position = {
  row: 0,
  col: 4
}

export const OBSTACLES: Position[] = [
  { row: 1, col: 1 },
  { row: 1, col: 3 },
  { row: 2, col: 3 },
  { row: 3, col: 1 },
  { row: 4, col: 3 }
]

export const INITIAL_ROBOT: RobotState = {
  position: {
    row: 4,
    col: 0
  },

  direction: 0,

  collected: false,

  error: null
}

export const DIRECTIONS = [
  { row: -1, col: 0, label: "North" },
  { row: 0, col: 1, label: "East" },
  { row: 1, col: 0, label: "South" },
  { row: 0, col: -1, label: "West" }
]

export const EXAMPLE_SOLUTION: Instruction[] = [
  "FORWARD",
  "FORWARD",
  "FORWARD",
  "FORWARD",
  "RIGHT",
  "FORWARD",
  "FORWARD",
  "FORWARD",
  "FORWARD",
  "PICK_UP"
]

export function isSamePosition(
  first: Position,
  second: Position
): boolean {
  return (
    first.row === second.row &&
    first.col === second.col
  )
}

export function isObstacle(
  position: Position
): boolean {
  return OBSTACLES.some((obstacle) =>
    isSamePosition(position, obstacle)
  )
}

export function executeInstruction(
  robot: RobotState,
  instruction: Instruction
): RobotState {
  if (robot.error || robot.collected) {
    return robot
  }

  switch (instruction) {
    case "LEFT":
      return {
        ...robot,
        direction: (robot.direction + 3) % 4
      }

    case "RIGHT":
      return {
        ...robot,
        direction: (robot.direction + 1) % 4
      }

    case "FORWARD": {
      const direction = DIRECTIONS[robot.direction]

      const nextPosition = {
        row: robot.position.row + direction.row,
        col: robot.position.col + direction.col
      }

      const isOutsideGrid =
        nextPosition.row < 0 ||
        nextPosition.col < 0 ||
        nextPosition.row >= GRID_SIZE ||
        nextPosition.col >= GRID_SIZE

      if (isOutsideGrid) {
        return {
          ...robot,
          error:
            "The robot tried to move outside the grid."
        }
      }

      if (isObstacle(nextPosition)) {
        return {
          ...robot,
          error:
            "The robot encountered an obstacle."
        }
      }

      return {
        ...robot,
        position: nextPosition
      }
    }

    case "PICK_UP":
      if (
        !isSamePosition(
          robot.position,
          COFFEE_POSITION
        )
      ) {
        return {
          ...robot,
          error:
            "There is no coffee cup in this cell."
        }
      }

      return {
        ...robot,
        collected: true
      }
  }
}