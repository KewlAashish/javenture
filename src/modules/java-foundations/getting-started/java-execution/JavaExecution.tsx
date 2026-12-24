import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import QuestionCard from "../../../../components/learning/QuestionCard"
import DeepDive from "../../../../components/learning/DeepDive"
import Journey from "./Journey"
import BuildLab from "./BuildLab"
import Bytecode from "./Bytecode"
import Destination from "./Destination"
import { questions, incident } from "./questions"
import "./JavaExecution.css"

export default function JavaExecution(props: LessonProps) {
  return (
    <article className="java-execution">
      <LessonHeader {...props}
        introduction="You saved Open. The shop sign still says Closed."
        description="Follow one line from the editor to the processor, then investigate a server that keeps running an old release."
        duration={24}
      />
      <div className="lesson-content">
        <section className="lesson-section">
          <span className="section-label">01 · A prediction</span>
          <h2>Which version will run?</h2>
          <p>Yesterday the shop’s program printed Closed. Today you changed just the word inside the quotes
            and saved this file as <code>Main.java</code>.</p>
          <pre><code>{`public class Main {
    public static void main(String[] args) {
        System.out.println("Open");
    }
}`}</code></pre>
          <p>You launch the program again. Would you bet on Open? Keep your prediction.
            The answer depends on which file the launch reads.</p>
          <p>A <strong>terminal</strong> is a window where you can type commands and see their results.
            In the lab, buttons enter these two commands for you. You don’t need Java installed.</p>
          <dl className="exec-commands">
            <dt><code>javac Main.java</code></dt>
            <dd>Compile the saved source. The c stands for compiler. A successful build of our example writes
              a second file, <code>Main.class</code>. The shop sign hasn’t run yet.</dd>
            <dt><code>java -cp . Main</code></dt>
            <dd>Launch the class named Main. The class path (<code>-cp</code>) tells Java where to look.
              The dot means the current folder. Here Java looks for <code>Main.class</code>.
              We omit the extension because the last word names the class.</dd>
          </dl>
          <p>Start with yesterday’s version. Watch the two files as you make today’s edit.
            This simulation uses one folder, one class and separate Java 17 commands. Nothing rebuilds automatically.</p>
          <BuildLab />
          <h3>What changed when you pressed Save?</h3>
          <p>Save copied your draft into <code>Main.java</code>. Only a successful compile updated
            <code> Main.class</code> in this experiment. Run read that second file. That explains how
            you can see Open in the editor and Closed in the terminal at the same time.</p>
          <p>Now remove the semicolon, save and compile. The compiler reports a problem.
            A previous class file can survive this mistake. Running it tells you what the older version does.
            To verify the fix, restore the semicolon, save, check that compilation succeeded and launch again.</p>
          <div className="deep-dive-list">
            <DeepDive title="Why does the Run button in my editor seem to do everything?">
              <p>An editor can save, compile and launch in sequence. Check its build log to see which steps it took.
                Some tools clear the old files or stop at a failed build. This lab deliberately leaves each action to you.</p>
            </DeepDive>
            <DeepDive title="What if I type java Main.java instead?">
              <p>Try this in a fresh folder containing only Main.java. In Java 17 source-file mode, the launcher will
                compile that file in memory and launch the result. It leaves no Main.class in that folder. To launch the class later with java -cp . Main, first compile the file with javac.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">02 · From text to instructions</span>
          <h2>Why make a second file at all?</h2>
          <p>Saving the letters O, p, e and n stores data. To display them, something must carry out
            instructions that move the data to a destination. The processor, or <strong>CPU</strong>, is
            the part of the computer that carries out machine instructions.</p>
          <p>Both text and instructions can be stored as patterns of zeros and ones, called bits.
            What gives the bits meaning is how they are read. A processor knows a specific set of operations
            such as loading a value from memory. It has no built-in operation called <code>println</code>.</p>
          <p>One solution is to translate the program directly into <strong>native code</strong>, instructions
            for a particular kind of processor. Two common processor families, x64 and ARM64, use different
            instruction sets. A native program also depends on its operating system for services such as output.</p>
          <p>Java’s usual toolchain splits the work. The compiler translates source into <strong>bytecode</strong>,
            instructions for a software-defined computer called the <strong>Java Virtual Machine (JVM)</strong>.
            A JVM built for the target computer carries them out. This lets us send the same class file to
            different computers that have compatible runtimes.</p>
          <p>A <strong>runtime</strong> supplies the JVM and supporting software, including the standard library
            that provides <code>System.out</code>. Without a compatible implementation, a class file by itself
            is just data to a typical processor.</p>
          <div className="deep-dive-list">
            <DeepDive title="Would a different language make a different trade-off?">
              <p>Consider shipping the sign to a small kiosk. A typical C build with GCC produces a native
                executable before delivery. You can avoid installing a JVM, but you must target the kiosk’s
                platform and provide any libraries it needs.</p>
              <p>In a typical CPython run, Python source is compiled to bytecode and an interpreter carries it out.
                One command hides that translation. CPython bytecode is specific to its implementation and can
                change between releases.</p>
              <p>HotSpot, a common JVM implementation, can interpret bytecode and compile frequently used parts to native
                code while the application runs. These are choices made by particular tools. Java can also be
                built ahead of time into a native executable with other tools.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">03 · Follow one successful run</span>
          <h2>When does Open actually appear?</h2>
          <p>Start in an empty folder with the corrected draft. Step forward until the first moment the
            computer has enough information to run without the source. Then continue to the first visible output.</p>
          <Journey />
          <p>The compiler checks that the code follows Java’s grammar, names refer to things it can find and values have suitable types. A type describes what kind of value something is.
            It cannot know the shop’s opening hours. A perfectly valid program can print the wrong message.</p>
          <div className="deep-dive-list">
            <DeepDive title="How does the compiler read a line?">
              <p>First it recognizes units called tokens. In <code>println("Open");</code>, the name,
                opening parenthesis, quoted text, closing parenthesis and semicolon are five tokens.
                Here we are looking at the end of our full statement.</p>
              <p>Parsing organizes those pieces into a tree. The statement contains a call, and the call
                contains the text supplied to it. A missing closing parenthesis breaks that structure.</p>
              <p>Next, the compiler checks what names refer to and whether the supplied values fit.
                Changing println to printl preserves the shape of the call, but that method cannot be found
                on this output stream. Valid code can then be translated into a class file.</p>
            </DeepDive>
            <DeepDive title="What happens between loading a class and calling main?">
              <p>The JVM reads the class file and links it for use. Verification checks constraints such as
                whether an instruction receives a suitable kind of value. Preparation sets up storage for
                class-level fields. References to other classes and methods can be resolved as needed.</p>
              <p>Class initialization can run setup code before main. Our Main has none of its own.
                Finding the entry point, loading dependencies and linking can involve more steps than the
                simplified trace shows.</p>
            </DeepDive>
            <DeepDive title="What keeps running after main returns?">
              <p>Our sign finishes because it has no other work keeping the JVM alive.
                A server can start other flows of execution called threads. As long as a non-daemon thread
                remains alive, returning from main alone does not normally shut down that JVM.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">04 · Optional inspection</span>
          <h2>Look inside Main.class</h2>
          <p>The file contains bytecode and information about names, methods and constants such as Open.
            The command <code>javap -c Main</code> displays a readable listing. Here are the instructions
            of main from our Java 17 build, with the long comments removed.</p>
          <p>Think of the <strong>operand stack</strong> as the method’s temporary work area.
            An instruction can put a value on top or take values off. The left numbers mark byte positions.
            A # number points to an entry in the class file’s table of constants and references.</p>
          <Bytecode />
          <p>The return instruction comes from reaching the end of this method. A brace elsewhere need
            not generate an instruction. The exact listing can vary with the compiler.</p>
          <div className="deep-dive-list">
            <DeepDive title="Does the processor read each bytecode instruction?">
              <p>In HotSpot, an interpreter can read a bytecode instruction and perform its operation
                using native instructions. The processor runs the interpreter’s own machine code.</p>
              <p>For frequently used code, a just-in-time (JIT) compiler can generate native code for
                the running computer. The processor can then run that code directly. Compiling costs time
                and memory. A one-shot sign may finish before that investment pays off, while a server
                handling repeated requests can benefit after warming up.</p>
              <p>Both paths can be active in one program. The bytecode listing describes what the program
                must do. It cannot tell you which parts were optimized on a particular run.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">05 · Change the computer</span>
          <h2>Will the same file work on the shop’s kiosk?</h2>
          <p>Make two checks. First, the runtime itself must run on the operating system and processor.
            Second, that runtime must understand the class file format. A standard Java 17 build of this
            program uses a newer format than Java 11 understands.</p>
          <Destination />
          <p>When a service moves from a Windows laptop to a Linux server, the runtime build changes.
            The same compiled application can travel if the destination supports its requirements.
            Packaging the runtime together with the service still leaves a platform choice to make.</p>
        </section>

        <section className="lesson-section">
          <h2>Check your understanding</h2>
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={index + 1} />
          ))}
        </section>

        <section className="lesson-section">
          <span className="section-label">06 · Release investigation</span>
          <h2>The price that survived a restart</h2>
          <p>A shop runs a small program on a server, a computer doing work for other computers. A running copy of the program is called a process.
            The price should drop from 100 to 90. The build passed. The server restarted. Customers still see 100.</p>
          <p>Each build has a number. The team checked the actual files in two folders. The test folder
            is called staging. The folder used for customers is called live. Each contains just one Price.class.
            Here <code>-cp</code> names that folder instead of using a dot.</p>
          <pre><code>{`09:00   live/Price.class       build 41
09:05   staging/Price.class    build 42
09:06   java -cp staging Price
        90
09:10   New server process
        java -cp live Price
        100`}</code></pre>
          <p>Assume each build prints one fixed price. Which file ran at 09:10? Find the first step you
            would change and decide how to verify it.</p>
          {incident.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={questions.length + index + 1} />
          ))}
        </section>
        <section className="lesson-section">
          <h2>Three questions for the next strange result</h2>
          <ul className="takeaways">
            <li>Which source file did I save?</li>
            <li>Which class file did the last successful build produce?</li>
            <li>Which class file did this launch actually load?</li>
          </ul>
        </section>
        <footer className="lesson-ending">
          <span>Coming next · Lesson 1.5</span>
          <h2>JDK, JRE and JVM</h2>
          <p>The developer compiled the program. The kiosk only ran it. Which tools does each computer need?</p>
        </footer>
      </div>
    </article>
  )
}
