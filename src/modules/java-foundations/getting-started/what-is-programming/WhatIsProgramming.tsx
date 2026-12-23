import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"

import RobotSimulator from
  "../../../../components/visualizations/RobotSimulator"

import QuestionCard from
  "../../../../components/learning/QuestionCard"

import DeepDive from "../../../../components/learning/DeepDive"

import { programmingQuestions } from
  "./questions"

import "./WhatIsProgramming.css"

function WhatIsProgramming(props: LessonProps) {
  return (
    <article>
      <LessonHeader
        {...props}
        introduction="Computers follow instructions."
        description="Let's discover how a handful of simple instructions can produce surprisingly useful behaviour."
        duration={12}
      />

      <div className="playground-shortcut">
        <button onClick={() => document.getElementById("robot-lab")?.scrollIntoView()}>
          Jump to the robot playground ↓
        </button>
      </div>

      <div className="lesson-content">

        <section className="lesson-section">
          <span className="section-label">
            01 / Start with a problem
          </span>

          <h2>
            Can you teach a robot to get your coffee?
          </h2>

          <p>
            Imagine you've just received a small robot.
            It can move around a room, change direction
            and pick up objects.
          </p>

          <p>
            You place a cup of coffee in the opposite
            corner of the room and tell the robot to
            fetch it.
          </p>

          <div className="lesson-quote">
            “Go get my coffee.”
          </div>

          <p>
            Nothing happens.
          </p>

          <p>
            Your robot does not understand what coffee
            is, where it should travel or how to reach
            its destination. Its entire vocabulary
            consists of four instructions.
          </p>

          <div className="instruction-table">
            <div>
              <code>FORWARD</code>

              <span>
                Move forward by one cell.
              </span>
            </div>

            <div>
              <code>LEFT</code>

              <span>
                Rotate 90 degrees to the left.
              </span>
            </div>

            <div>
              <code>RIGHT</code>

              <span>
                Rotate 90 degrees to the right.
              </span>
            </div>

            <div>
              <code>PICK_UP</code>

              <span>
                Collect the object in the current cell.
              </span>
            </div>
          </div>

          <p>
            These four instructions are enough to solve
            the problem. You just need to figure out
            the correct sequence.
          </p>
        </section>

        <section className="lesson-section" id="robot-lab">
          <span className="section-label">
            02 / Interactive playground
          </span>

          <h2>
            Write your first program.
          </h2>

          <p>
            The robot starts in the bottom-left corner,
            facing upwards. The coffee is in the
            top-right corner.
          </p>

          <p>
            Add instructions using the buttons below.
            Press Run to execute your program or use
            Step to observe one instruction at a time.
          </p>

          <RobotSimulator />

          <div className="learning-callout">
            <strong>
              Try breaking your program.
            </strong>

            <p>
              Make the robot walk into a wall.
              Ask it to pick up coffee in an empty cell.
              Change the order of two instructions.
              Observe what happens each time.
            </p>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            03 / The concept
          </span>

          <h2>
            You just became a programmer.
          </h2>

          <p>
            When you selected instructions, arranged
            them in a sequence and executed them,
            you created a small program.
          </p>

          <div className="concept-definition">
            Programming is the process of designing
            and expressing instructions that a
            computer can execute to perform a task
            or solve a problem.
          </div>

          <p>
            A calculator, a video game, a banking
            application and an online shopping platform
            all rely on programs.
          </p>

          <p>
            Their complexity varies enormously, but
            the basic idea remains the same. We describe
            behaviour using instructions that a
            computing system can understand and execute.
          </p>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            04 / Building intuition
          </span>

          <h2>
            The journey from a problem to a program.
          </h2>

          <p>
            Professional programmers spend a lot of
            time understanding problems before they
            start writing code.
          </p>

          <ol className="execution-flow">
            <li>
              <strong>Understand the problem</strong>

              <p>
                The robot needs to collect a coffee cup.
              </p>
            </li>

            <li>
              <strong>Identify the constraints</strong>

              <p>
                The robot can only execute four
                instructions and cannot cross obstacles.
              </p>
            </li>

            <li>
              <strong>Design an algorithm</strong>

              <p>
                Travel upwards, turn right, reach the
                coffee and pick it up.
              </p>
            </li>

            <li>
              <strong>Express the instructions</strong>

              <p>
                Translate the plan into commands the
                robot understands.
              </p>
            </li>

            <li>
              <strong>Test and debug</strong>

              <p>
                Execute the program, observe its
                behaviour and correct mistakes.
              </p>
            </li>
          </ol>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            05 / Important vocabulary
          </span>

          <h2>
            Six words you'll encounter everywhere.
          </h2>

          <div className="vocabulary">
            <div>
              <h3>Instruction</h3>

              <p>
                A command that specifies an operation
                to perform.
              </p>
            </div>

            <div>
              <h3>Program</h3>

              <p>
                A collection of instructions that
                performs a task.
              </p>
            </div>

            <div>
              <h3>Algorithm</h3>

              <p>
                A well-defined procedure for solving
                a problem.
              </p>
            </div>

            <div>
              <h3>Programming language</h3>

              <p>
                A language with defined rules for
                expressing programs. Java is one example.
              </p>
            </div>

            <div>
              <h3>Bug</h3>

              <p>
                A defect that causes software to behave
                incorrectly or unexpectedly.
              </p>
            </div>

            <div>
              <h3>Debugging</h3>

              <p>
                The process of investigating,
                identifying and correcting defects
                in a program.
              </p>
            </div>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            06 / Think like an engineer
          </span>

          <h2>
            A program can run successfully and still
            be wrong.
          </h2>

          <p>
            Imagine an online shopping application.
            A customer adds three notebooks to their
            cart. Each notebook costs ₹100.
          </p>

          <div className="receipt">
            <div>
              <span>Notebook</span>
              <span>₹100</span>
            </div>

            <div>
              <span>Notebook</span>
              <span>₹100</span>
            </div>

            <div>
              <span>Notebook</span>
              <span>₹100</span>
            </div>

            <div className="receipt-total">
              <span>Total</span>
              <span>₹200</span>
            </div>
          </div>

          <p>
            Assume there are no discounts. The expected
            total is ₹300. The application displayed
            a result without crashing, but its
            calculation was incorrect.
          </p>

          <p>
            This is an example of a logical error.
            Real-world software can contain much more
            subtle versions of the same problem.
          </p>

          <div className="learning-callout">
            <strong>
              An important engineering habit
            </strong>

            <p>
              Before running a program, ask yourself
              what the correct result should be.
              Then compare your prediction with the
              actual behaviour.
            </p>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            07 / Practice
          </span>

          <h2>
            Check your understanding.
          </h2>

          <p>
            Take your time. Try to explain your answer
            to yourself before checking it.
          </p>

          {programmingQuestions.map(
            (question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                number={index + 1}
              />
            )
          )}
        </section>

        <section className="lesson-section">
          <span className="section-label">
            08 / For curious minds
          </span>

          <h2>
            Go a little deeper.
          </h2>

          <p>
            These topics are optional. We'll revisit
            them in greater detail throughout the course.
          </p>

          <div className="deep-dive-list">
            <DeepDive
              title="How does a computer understand instructions?"
            >
              <p>
                A processor executes machine instructions.
                These instructions are represented using
                binary patterns defined by its instruction
                set architecture.
              </p>

              <p>
                Programming languages allow us to describe
                operations at a higher level. Tools such
                as compilers and interpreters help turn
                those descriptions into behaviour that
                the machine can execute.
              </p>
            </DeepDive>

            <DeepDive
              title="Why do computers use binary?"
            >
              <p>
                Digital electronic circuits can reliably
                distinguish between voltage ranges
                representing two logical states.
              </p>

              <p>
                We commonly represent these states using
                zero and one. Combinations of bits allow
                computers to represent numbers, text,
                images and instructions.
              </p>
            </DeepDive>

            <DeepDive
              title="Can two programs solve the same problem?"
            >
              <p>
                Absolutely. You may have discovered
                multiple routes to the coffee cup.
              </p>

              <p>
                Some routes require fewer instructions.
                Others may be easier to understand or
                adapt when obstacles change. Engineers
                frequently compare solutions using time,
                memory, readability and maintainability.
              </p>
            </DeepDive>

            <DeepDive
              title="Can computers execute multiple instructions at once?"
            >
              <p>
                Yes. Modern computers use techniques
                such as pipelining, multiple execution
                units and multiple processor cores.
              </p>

              <p>
                Programs can also organize work into
                multiple threads. We will explore
                concurrency and parallelism in a
                dedicated module.
              </p>
            </DeepDive>

            <DeepDive
              title="Is every program just a sequence?"
            >
              <p>
                A simple program may execute instructions
                one after another. More sophisticated
                programs can make decisions, repeat
                instructions, respond to events and
                coordinate multiple tasks.
              </p>

              <p>
                You will discover these ideas through
                conditions, loops, methods and eventually
                concurrent applications.
              </p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">
            09 / Takeaways
          </span>

          <h2>
            Before you move on.
          </h2>

          <ul className="takeaways">
            <li>
              A program describes instructions that
              a computer can execute.
            </li>

            <li>
              An algorithm describes how to solve
              a problem.
            </li>

            <li>
              The order of instructions can change
              the result.
            </li>

            <li>
              A program can execute successfully while
              producing incorrect results.
            </li>

            <li>
              Debugging is a normal part of programming.
            </li>
          </ul>
        </section>

        <footer className="lesson-ending">
          <span>Coming next · Lesson 1.2</span>

          <h2>Meet Java.</h2>

          <p>
            Discover why Java exists, what makes it
            interesting and where it fits into the
            world of software engineering.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          >
            Back to the beginning ↑
          </button>
        </footer>

      </div>
    </article>
  )
}

export default WhatIsProgramming