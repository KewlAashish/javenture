import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import { Assembly, Scoreboard } from "./Practice"
import { Explore, Menu } from "./Explore"
import TraceLab from "./TraceLab"
import { questions } from "./questions"
import "./ProgramStructure.css"

const parts = [
  ["public class Main", "Main names this class. public makes the class accessible from outside its package, a group of related classes. For this public class, javac expects Main.java."],
  ["{ }", "The outer pair surrounds the class. A pair inside it surrounds each method’s instructions. Indentation helps us see which pair we are inside."],
  ["public static void main", "Here public lets the launcher access main. The launcher can call a static method without first creating an object, an individual instance of the class. void means the method sends no value back. It can still print."],
  ["String[] args", "The launcher supplies an ordered collection of text arguments. Our program ignores them. In java Main Sam, the word Sam is available in args."],
  ['System.out.println("Hello, World!");', "System is a library class. Its out field supplies the text destination. The dot selects a named part. We call println with the message in quotes. The semicolon finishes this statement."]
]

export default function ProgramStructure(props: LessonProps) {
  return (
    <article className="program-structure">
      <LessonHeader {...props} duration={25}
        introduction="What happens to a method nobody calls?"
        description="Put a program together, follow it one instruction at a time and write a basketball scoreboard." />
      <div className="lesson-content">
        <section className="lesson-section">
          <h2>Can you put this back together?</h2>
          <p>Make the program print Hello, World! once. Use the arrows to move a line.
            The preview handles the indentation. The two closing braces are interchangeable.</p>
          <Assembly />
          <p>If you remember what a line looks like but have forgotten what it does, open just that part.</p>
          {parts.map(([part, note]) => <details key={part}><summary><code>{part}</code></summary><p>{note}</p></details>)}
        </section>
        <section className="lesson-section">
          <h2>Which changes actually break the program?</h2>
          <p>Try renaming the class. Then try renaming the method. Both edits change a name.
            Does the same tool complain each time?</p>
          <Explore />
          <p>When the compiler accepts a file, it can still describe a class that you cannot launch on its own.
            Plenty of classes are written just to help other code.</p>
        </section>
        <section className="lesson-section">
          <h2>Which message comes first?</h2>
          <p>Read this once. Decide what you expect to see on the screen before opening the result.</p>
          <pre><code>{`public class Main {
    static void welcome() {
        System.out.println("Welcome!");
    }

    public static void main(String[] args) {
        System.out.println("Starting...");
    }
}`}</code></pre>
          <details><summary>Run this example on paper</summary>
            <pre>Starting...</pre>
            <p>Java starts in main. It prints Starting... and reaches the closing brace.
              We told Java how to welcome someone. Where did we ask it to do so?</p>
          </details>
          <p><code>static void welcome() </code> begins a method <strong>declaration</strong>.
            It gives a name to a job. A <strong>call</strong> asks Java to do that job now.
            To hear the greeting, put <code>welcome();</code> inside main after the print statement.</p>
          <p>The empty parentheses mean this helper needs no information from the caller.
            We use static so main can call it directly. A helper in the same class can leave out public.
            Once it finishes, execution returns to the next instruction in main.</p>
        </section>
        <section className="lesson-section">
          <h2>Where does Java go next?</h2>
          <p>Press Next until first() takes over. Watch what happens to main while it waits.
            Before the next run, swap the definitions. Then reverse the calls instead.
            Which edit changes what gets printed?</p>
          <TraceLab />
          <p>Try removing both calls. Can you make the console show A, B, B, B, D on separate lines
            without declaring another helper?</p>
          <details><summary>Why does moving a definition leave the output alone?</summary>
            <p>In this class, Java can find either helper by name wherever it is declared.
              The sequence inside main decides when each runs. Each call remembers where to return.
              The record of methods still in progress is called the call stack.</p>
          </details>
        </section>
        <section className="lesson-section">
          <h2>Six edits for one change?</h2>
          <p>Look at the menu below. Suppose every row of dashes needs to become equals signs.
            Count how many places you would have to edit. Then try Use one helper.</p>
          <Menu />
          <p>The helper version still prints six borders. What you gain is one place to change their design.
            If breakfast later needs its own border, you might want a separate instruction for it.</p>
        </section>
        <section className="lesson-section">
          <h2>What makes a program easy to read?</h2>
          <pre><code>{'public class Main{public static void main(String[] args){System.out.println("Hello");}}'}</code></pre>
          <p>This compiles. Try finding the end of main. Now compare the same code laid out for a reader.</p>
          <pre><code>{`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`}</code></pre>
          <p>Indenting each group is a convention, a habit programmers agree on. Keeping separate words
            apart is a rule. Joining <code>public class</code> into <code>publicclass</code> changes what Java reads.</p>
          <p>Class names usually start with a capital letter, as in <code>GameClock</code> (PascalCase).
            Method names usually start with a lowercase letter, as in <code>startClock</code> (camelCase).
            Java cares about exact spelling even when you choose a different style.</p>
          {questions.map((question, i) => <QuestionCard key={question.id} question={question} number={i + 1} />)}
        </section>
        <section className="lesson-section">
          <h2>Write the opening screen for a basketball game</h2>
          <p>Create a class called Scoreboard. Put the border in printLine() and both team names in printTeams().
            Declare both helpers inside the class, outside main. In main, call printLine() three times, print the title directly and call printTeams() once.
            Pick how much help you want. Try Independent before looking at the solution.</p>
          <Scoreboard />
          <details><summary>Run your own version with a Java 17 JDK</summary>
            <p>Save the full program as Scoreboard.java. Open a terminal in that folder.
              Compile with the first command. If it succeeds, run the second.</p>
            <pre>javac Scoreboard.java{"\n"}java -cp . Scoreboard</pre>
            <p>A successful compile normally prints nothing. Compare the six lines from the second command
              with the target. Change the border inside printLine, rebuild and check all three borders.</p>
          </details>
        </section>
        <footer className="lesson-ending">
          <span>Coming next · Lesson 1.7</span>
          <h2>Printing output</h2>
          <p>Each println ends the current line. How would you put both teams on the same line?</p>
        </footer>
      </div>
    </article>
  )
}
