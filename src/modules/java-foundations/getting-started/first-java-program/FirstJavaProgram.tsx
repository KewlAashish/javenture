import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import DeepDive from "../../../../components/learning/DeepDive"
import StartLab from "./StartLab"
import { questions } from "./questions"
import "./FirstJavaProgram.css"

export default function FirstJavaProgram(props: LessonProps) {
  return (
    <article className="first-program">
      <LessonHeader
        {...props}
        introduction="The starting screen flashes Go before Ready. Can you fix the race?"
        description="Read a complete Java program, move one instruction and predict what reaches the screen."
        duration={9}
      />
      <div className="lesson-content">
        <section className="lesson-section">
          <span className="section-label">From one instruction to a file</span>
          <h2>Where does the race begin?</h2>
          <p>Last time you changed the text in a single instruction. Here the words are right.
            The problem is where the instructions sit. Look for <code>main</code> in the file below.
            In this Java 17 example, that’s where Java starts running your instructions.</p>
          <p>Each <code>println</code> displays the text in quotes on the console, the program’s text
            output area, then starts a new line. The curly marks <code>{'{'}</code> and <code>{'}'}</code> are called braces. Read from top to bottom inside the braces of <code>main</code>.</p>
          <p>Before this program runs, a tool called the compiler checks the source code you wrote.
            If the code breaks a rule about where an instruction can go, compilation fails and this version cannot run.</p>
          <StartLab />
        </section>
        <section className="lesson-section">
          <h2>Read the file from the outside in</h2>
          <p>Open each part to trace the two pairs of braces. Keep the first two lines as a template for now.</p>
          <div className="deep-dive-list">
            <DeepDive title="Main.java and the outer braces">
              <p><code>public class Main {"{"}</code> opens a class, a named container for code.
                The public class is named <code>Main</code>, so we save this file as <code>Main.java</code>.
                The last closing brace ends the class.</p>
            </DeepDive>
            <DeepDive title="main and the inner braces">
              <p><code>public static void main(String[] args) {"{"}</code> opens a method, a named group
                of instructions. When you launch this class, Java calls the method named <code>main</code>.
                Its matching closing brace ends the group. Notice the lowercase m.</p>
            </DeepDive>
            <DeepDive title="The two print statements">
              <p>Each complete instruction here is a statement ending in a semicolon.
                Both statements can share one line of source code. Each <code>println</code> still ends
                an output line. Indentation helps you see the groups. The braces set their boundaries.</p>
            </DeepDive>
          </div>
          <p>In the repaired version, the console starts empty. The first statement adds Ready.
            The second adds Go below it. The first closing brace ends the method and the second ends the class.</p>
          <p>Try moving Go outside main again. A wrong order can still produce output.
            A misplaced statement here prevents even the first line from running. Two statements can share a source line. Each println still ends its own output line.</p>
        </section>
        <section className="lesson-section">
          <h2>Check your understanding</h2>
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={index + 1} />
          ))}
        </section>
        <section className="lesson-section">
          <h2>Go deeper</h2>
          <div className="deep-dive-list">
            <DeepDive title="Could I call the class Race instead?">
              <p>Yes. Change the public class name to Race, save it as Race.java and launch Race.
                Keep the method name main. The class name selects the program to launch and the method
                name tells Java where to enter it.</p>
            </DeepDive>
            <DeepDive title="What does String[] args hold?">
              <p>You can pass words when starting a program. In this template, args receives those
                words as an ordered collection of text values. Our two statements use fixed messages,
                so passing a runner’s name would leave the output unchanged.</p>
            </DeepDive>
          </div>
        </section>
        <footer className="lesson-ending">
          <span>Coming next · Lesson 1.4</span>
          <h2>How Java executes</h2>
          <p>You can trace a program by finding main and following its statements in order.
            What turns the text in Main.java into something your computer can run?</p>
        </footer>
      </div>
    </article>
  )
}
