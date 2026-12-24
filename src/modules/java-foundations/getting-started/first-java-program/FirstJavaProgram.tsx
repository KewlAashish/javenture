import { pathFor } from "../../../index"
import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import DeepDive from "../../../../components/learning/DeepDive"
import StartLab from "./StartLab"
import SyntaxLab from "./SyntaxLab"
import { questions } from "./questions"
import "./FirstJavaProgram.css"

export default function FirstJavaProgram(props: LessonProps) {
  return (
    <article className="first-program">
      <LessonHeader
        {...props}
        introduction="The starting screen flashes Go before Ready. Can you fix the race?"
        description="Move an instruction, test what a semicolon does and find where Java starts your program."
        duration={15}
      />
      <div className="lesson-content">
        <section className="lesson-section">
          <span className="section-label">From one instruction to a file</span>
          <h2>Where does the race begin?</h2>
          <p>Last time you changed the text in one instruction. Here the words are right.
            Look for <code>main</code> in the file below. In this Java 17 example, that’s
            where Java starts running your instructions.</p>
          <p>The curly marks <code>{"{"}</code> and <code>{"}"}</code> are called braces.
            Read from top to bottom inside the braces of <code>main</code>.
            Each <code>println</code> displays the text in quotes on the console,
            the program’s text output area, then starts a new line.</p>
          <p>Before this program runs, a tool called the compiler checks the text you wrote,
            called source code. If an instruction sits somewhere Java doesn’t allow,
            compilation fails and this version cannot run.</p>
          <StartLab />
        </section>

        <section className="lesson-section">
          <h2>Why are there two pairs of braces?</h2>
          <p>Imagine adding a second screen to announce the winner. You need a way to keep
            the race instructions together and still choose when each group runs.</p>
          <p><strong>The outer pair belongs to the class.</strong> A class defines a type, a name Java can use to identify a group of related data and behavior. Here <code>public class Main</code> declares a class named <code>Main</code>.
            We save this public class in <code>Main.java</code> so the filename matches.
            Java 17 requires a method like <code>main</code> to belong to something. Here it belongs to the class.</p>
          <p><strong>The inner pair belongs to a method.</strong> A method is a named group
            of instructions you can ask Java to run. Asking it to run is called a <em>call</em>.
            A class can contain several methods. How would Java know whether to start the race
            or announce the winner?</p>
          <p>The Java 17 launcher, the tool that starts this application, looks for a method
            with a specific name and form. This agreed starting point is the <strong>entry point</strong>.
            In our example, the class is <code>Main</code> and the entry method is <code>main</code>.
            Capitalization matters. A separate method named <code>announceWinner</code> waits
            until code calls it.</p>
          <p>Move Go outside the inner braces in the experiment. It now sits where Java
            expects something like a method declaration. A bare print statement there is illegal.
            Indenting it further changes how it looks to you. Only moving it across the brace
            puts it back inside <code>main</code>.</p>
        </section>

        <section className="lesson-section">
          <h2>What ends an instruction?</h2>
          <p>In <code>System.out.println("Ready");</code> the parentheses surround the
            information passed to the call. The closing parenthesis ends that list.
            The semicolon after it completes the <strong>statement</strong>, the whole
            instruction here. Could pressing Enter do the same job?</p>
          <SyntaxLab />
          <p>Java lets you break a long call across lines between its parts. This helps
            when you want to line up several pieces of information so a teammate can read them.
            The compiler still needs to recognize the end of the statement, whatever layout
            you choose. Java uses a semicolon for this kind of statement.</p>
          <p>In this example, keep three separate counts. A <strong>source line</strong> is a row in the file.
            A <strong>statement</strong> here is one complete call with its semicolon.
            An <strong>output line</strong> ends because <code>println</code> starts a new one.
            A semicolon inside quotes, as in <code>{"\"Ready;\""}</code>, is just text.</p>
          <p>Avoid adding semicolons to every line. In this program the braces already
            mark the end of the method and the class. Neither closing brace needs a semicolon.</p>
          <div className="deep-dive-list">
            <DeepDive title="Could another language use line breaks instead?">
              <p>Yes. Python usually uses the end of a logical line to finish a simple statement.
                A call can still span several physical lines when parentheses remain open.
                In Java the two print statements here each need a semicolon even on separate lines.
                Both designs let people lay out long calls for readability.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <h2>Read the starting instructions aloud</h2>
          <p>Use this method header as a template. You can explain it a piece at a time
            without memorizing it.</p>
          <p><code>public static void main(String[] args)</code></p>
          <p>“The launcher can call <code>main</code> on the class itself, pass in a list
            of words and expect no value back.” Here is how each part contributes.</p>
          <div className="deep-dive-list">
            <DeepDive title="Why public and static?">
              <p><code>public</code> makes this method accessible from outside its class.
                The Java 17 launcher requires a public entry method. The other <code>public</code>,
                before <code>class</code>, controls access to the class itself.</p>
              <p>Some methods need a particular object, such as one race with its own runners.
                An object is an individual instance of a type. A <code>static</code> method belongs
                to the class and can run without such an instance. The launcher can start the program
                without guessing how many runners there are or how to create a race.</p>
            </DeepDive>
            <DeepDive title="If void means nothing comes back, how do we see Go?">
              <p>A method can send a value back to the code that called it. A timer might
                return a number of seconds for another calculation. <code>void</code> means
                this method returns no value. Writing to the console is a separate action,
                so a method can print messages and still return nothing.</p>
            </DeepDive>
            <DeepDive title="Where do the words in String[] args come from?">
              <p>Suppose someone starts this compiled program by typing <code>java Main Lane 4</code>
                in a terminal, a window for entering commands. The launcher passes two pieces
                of text, <code>"Lane"</code> and <code>"4"</code>, to the method.</p>
              <p><code>String</code> means text. The brackets mean an array, an ordered collection.
                The name <code>args</code> gives this method a way to refer to the collection.
                With no extra words it’s empty. Our code never reads it, so either launch
                prints the same messages.</p>
            </DeepDive>
            <DeepDive title="Who actually displays Ready?">
              <p><code>System</code> is a class Java provides. The dot selects something by name.
                <code>System.out</code> gives us the program’s standard output, normally connected
                to the console. On that destination we call <code>println</code> with the text
                <code>{' "Ready"'}</code>. The quotation marks tell Java where the text starts and ends.</p>
              <p>On a server, standard output might go to a log collector instead. The same call
                can leave a record there even when nobody has a terminal open.</p>
            </DeepDive>
          </div>
          <p>Try a thought experiment. Rename the class to <code>Race</code> and save it
            as <code>Race.java</code>. Launch <code>Race</code> and leave <code>main</code> alone.
            Renaming that method to <code>start</code> would still let this file compile,
            but the Java 17 launcher would have no entry point in this example.</p>
        </section>

        <section className="lesson-section">
          <h2>Check your understanding</h2>
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={index + 1} />
          ))}
        </section>
        <footer className="lesson-ending">
          <span>Next lesson 1.4</span>
          <h2>How Java executes</h2>
          <p>You can trace a program by finding main and following its statements in order.
            What turns the text in Main.java into something your computer can run?</p>
          <a href={pathFor("java-foundations", "getting-started", "java-execution")}>
            Continue to How Java executes
          </a>
        </footer>
      </div>
    </article>
  )
}
