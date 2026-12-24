import { pathFor } from "../../../index"
import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import DeepDive from "../../../../components/learning/DeepDive"
import JavaMessageLab from "./JavaMessageLab"
import LanguageMatch from "./LanguageMatch"
import PortabilityLab from "./PortabilityLab"
import { questions } from "./questions"
import "./MeetJava.css"

export default function MeetJava(props: LessonProps) {
  return (
    <article className="meet-java">
      <LessonHeader
        {...props}
        introduction="A cinema screen says “Booking cancelled”. Is the seat really free?"
        description="Change a Java instruction, check the seat and try the same program on different computers."
        duration={8}
      />
      <div className="lesson-content">
        <section className="lesson-section">
          <span className="section-label">From robot commands to Java</span>
          <h2>What does Java look like?</h2>
          <p>
            You guided a robot with commands like “turn right”. At a cinema,
            a developer can use <strong>Java</strong>, a programming language,
            to write instructions for a booking app. The language sets the rules
            for writing those instructions.
          </p>
          <p>
            Someone has reserved seat B7. Here’s one instruction from inside
            the app. For now, focus on the message between the quotation marks.
            This instruction displays that text on its own line, without the marks.
          </p>
          <JavaMessageLab />
        </section>

        <section className="lesson-section">
          <h2>What needs to change?</h2>
          <p>
            Reserving a seat is a <strong>task</strong>. The cinema app is
            a <strong>program</strong> with instructions for several tasks.
            It can check availability, reserve a seat or cancel a reservation.
            Java is the <strong>language</strong> used to write those instructions.
          </p>
          <LanguageMatch />
        </section>

        <section className="lesson-section">
          <h2>Can the same program run at every cinema?</h2>
          <p>
            A cinema chain buys different computers for each branch. Rewriting
            its ticket display for each kind of computer would be expensive.
            One design goal of Java was <strong>portability</strong>, the ability
            to run the same program on different systems.
          </p>
          <p>
            Each computer needs a compatible <strong>Java runtime</strong>, the
            software that runs the program. A runtime built for Windows and one
            built for Linux can both run the same Java program. The version matters too.
          </p>
          <PortabilityLab />
        </section>

        <section className="lesson-section">
          <h2>Check your understanding</h2>
          <p>Before checking each answer, name the detail that supports your choice.</p>
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={index + 1} />
          ))}
        </section>

        <section className="lesson-section">
          <span className="section-label">Optional</span>
          <h2>Go deeper</h2>
          <div className="deep-dive-list">
            <DeepDive title="Is Java short for JavaScript?">
              <p>
                No. They’re separate programming languages with different rules.
                A cinema might use JavaScript in your browser to highlight a seat
                and Java on a remote computer to record your reservation.
                Seeing one in use tells you little about the other.
              </p>
            </DeepDive>
            <DeepDive title="How can two systems run the same Java program?">
              <p>
                A developer writes Java text called source code. A tool called
                a compiler translates it into instructions called bytecode.
                The Java Virtual Machine (JVM) is the part of the runtime
                that executes those instructions.
              </p>
              <p>
                The Windows and Linux versions of the JVM handle the differences
                between the systems. Both can read the same compatible bytecode,
                so the cinema can send the same compiled program to both branches.
              </p>
            </DeepDive>
            <DeepDive title="Does “write once, run anywhere” always work?">
              <p>
                A newer program may need a newer runtime. Even with that in place,
                the program might rely on a Windows-only printer library or a seating
                chart stored in a missing file. A program can start successfully
                and still fail when it tries to print a ticket.
              </p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <h2>What to remember</h2>
          <ul className="takeaways">
            <li>Java gives you rules for writing instructions.</li>
            <li>One language can express many programs. One program can perform many tasks.</li>
            <li>Printing a cancellation message leaves the reservation unchanged.</li>
            <li>The same Java program can run on different compatible systems.</li>
            <li>If a program won’t start, compare its requirements with the installed runtime.</li>
          </ul>
        </section>
        <footer className="lesson-ending">
          <span>Next lesson 1.3</span>
          <h2>Your first Java program</h2>
          <p>You’ve changed one Java instruction. Next, see how it fits inside a complete program.</p>
          <a href={pathFor("java-foundations", "getting-started", "first-java-program")}>
            Continue to Your first Java program
          </a>
        </footer>
      </div>
    </article>
  )
}
