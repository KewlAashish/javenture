import type { Question } from "../../../../types/curriculum"

export const programmingQuestions: Question[] = [
  {
    id: "programming-01",

    title: "The obedient robot",

    description:
      "A robot follows every instruction exactly as written but reaches the wrong destination. What is the most likely explanation?",

    hint:
      "Consider the difference between following instructions and achieving the intended result.",

    correctOptionId: "b",

    options: [
      {
        id: "a",
        text: "The robot cannot execute instructions.",
        explanation:
          "The robot successfully executed every instruction. Execution itself was working."
      },
      {
        id: "b",
        text: "The instructions contain a logical mistake.",
        explanation:
          "A program can execute successfully while producing an incorrect result. This is a logical error."
      },
      {
        id: "c",
        text: "The robot needs more memory.",
        explanation:
          "The scenario provides no indication that memory was exhausted."
      },
      {
        id: "d",
        text: "The programming language is invalid.",
        explanation:
          "The robot understood and executed the instructions, so the chosen instructions were valid."
      }
    ]
  },

  {
    id: "programming-02",

    title: "Precision matters",

    description:
      "Which instruction can our robot execute directly using its existing command set?",

    hint:
      "Remember the four instructions available in the simulator.",

    correctOptionId: "c",

    options: [
      {
        id: "a",
        text: "Move somewhere closer to the coffee.",
        explanation:
          "Our robot has no built-in understanding of what closer means."
      },
      {
        id: "b",
        text: "Find the shortest route.",
        explanation:
          "Finding a route requires an algorithm that our current robot does not implement."
      },
      {
        id: "c",
        text: "Move forward by one cell.",
        explanation:
          "This is a precise instruction with a clearly defined effect."
      },
      {
        id: "d",
        text: "Avoid all obstacles.",
        explanation:
          "Avoiding obstacles is a goal that requires additional decision-making logic."
      }
    ]
  },

  {
    id: "programming-03",

    title: "Does order matter?",

    description:
      "A robot starts facing north in the middle of an empty grid. It turns right and then moves forward. Where does it end up?",

    hint:
      "Execute one instruction at a time and remember that turning changes the direction.",

    correctOptionId: "a",

    options: [
      {
        id: "a",
        text: "One cell east of its starting position.",
        explanation:
          "Turning right changes the direction from north to east. Moving forward then moves the robot east."
      },
      {
        id: "b",
        text: "One cell north of its starting position.",
        explanation:
          "That would happen if the robot moved forward before turning right."
      },
      {
        id: "c",
        text: "One cell south of its starting position.",
        explanation:
          "The robot would need to turn around before moving south."
      },
      {
        id: "d",
        text: "It remains in the same position.",
        explanation:
          "Turning does not change position, but the forward instruction does."
      }
    ]
  },

  {
    id: "programming-04",

    title: "A program that works incorrectly",

    description:
      "A shopping application calculates the total price of three ₹100 items as ₹200. It does not crash. What kind of problem is this most likely to be?",

    hint:
      "Think about whether the application was unable to execute or calculated something incorrectly.",

    correctOptionId: "d",

    options: [
      {
        id: "a",
        text: "A syntax error.",
        explanation:
          "The application reached the calculation and displayed a result."
      },
      {
        id: "b",
        text: "A hardware failure.",
        explanation:
          "There is no evidence of a hardware malfunction."
      },
      {
        id: "c",
        text: "A network failure.",
        explanation:
          "The scenario gives no evidence of a network problem."
      },
      {
        id: "d",
        text: "A logical error.",
        explanation:
          "The application executed, but its calculation did not satisfy the expected behaviour."
      }
    ]
  }
]