import { pathFor } from "../../../index"
import type { LessonProps } from "../../../../types/curriculum"
import LessonHeader from "../../../../components/layout/LessonHeader"
import DeepDive from "../../../../components/learning/DeepDive"
import QuestionCard from "../../../../components/learning/QuestionCard"
import ComponentLab from "./ComponentLab"
import ToolShelf from "./ToolShelf"
import EnvironmentLab from "./EnvironmentLab"
import { questions } from "./questions"
import "./JavaEnvironment.css"

export default function JavaEnvironment(props: LessonProps) {
  return (
    <article className="java-kit">
      <LessonHeader {...props}
        introduction="Your friend can run your sign but can’t rebuild it. Is Java installed?"
        description="Find out which tools each computer needs. Then repair a broken setup without changing your own machine."
        duration={36}
      />
      <div className="lesson-content">
        <section className="lesson-section">
          <span className="section-label">01 · Same sign, two jobs</span>
          <h2>What did you actually send?</h2>
          <p>You made a welcome sign for a shop. Your friend wants to show it on a screen.
            A teammate wants to change the words. You have two files from yesterday’s build.</p>
          <div className="kit-pair">
            <div><strong><code>Welcome.java</code></strong>
              <p>The source file. A person can edit the words and ask a compiler to build a new version.</p></div>
            <div><strong><code>Welcome.class</code></strong>
              <p>The result of the build. It contains bytecode, the instructions a Java Virtual Machine can execute.</p></div>
          </div>
          <p>Imagine your friend received both files. A terminal is a window where you can type commands.
            Here is a shortened record from that window. The first line of each pair is what your friend typed.</p>
          <pre><code>{`java -cp . Welcome
Welcome

javac Welcome.java
Command not found: javac`}</code></pre>
          <p>Pause before opening the explanation. Did the second command find a mistake in the source?
            What proves that the first command worked?</p>
          <div className="deep-dive-list">
            <DeepDive title="Trace the two attempts">
              <p>The first command asked the launcher, java, to look in this folder for the class Welcome.
                The greeting confirms that it ran. The second command asked the terminal to start a different
                program, javac. The terminal could not find it, so the compiler never saw the file.</p>
            </DeepDive>
          </div>
          <p>The final letter matters. <code>java</code> launched a class. <code>javac</code> would have
            compiled source. We know the first tool is available. We still need to discover whether the
            second tool is missing or simply hard to find.</p>
        </section>

        <section className="lesson-section">
          <span className="section-label">02 · Follow the greeting</span>
          <h2>Who wrote the code that puts letters on the screen?</h2>
          <p>Here is the only statement inside our <code>main</code> method, the starting point of this program.</p>
          <pre><code>System.out.println("Welcome");</code></pre>
          <p>You chose the greeting. You never wrote instructions for sending characters to a terminal.
            Java supplies reusable code for that job. A collection of reusable code is a <strong>library</strong>.</p>
          <p><code>System</code> is a class in Java’s standard library. Its <code>out</code> field, a named value the class makes available, gives
            us a destination for text. Calling <code>println</code> on that destination asks library code to
            write the message and finish the line. Here the operating system delivers the output to a terminal.</p>
          <p>Who carries out those instructions? The <strong>Java Virtual Machine (JVM)</strong> loads
            the compiled classes and executes their bytecode, including the Java code inside library methods.
            A JVM implementation is real software built for a particular computer platform.</p>
          <p>Think of an unfamiliar printer added to the shop. Its supplier might provide a separate
            library. If the program calls that code, the library is a <strong>dependency</strong>, something
            the application needs. A standard Java installation cannot supply every supplier’s code.</p>
          <div className="deep-dive-list">
            <DeepDive title="What work does the JVM do for a single greeting?">
              <p>A class loader locates the compiled definition of Welcome. The JVM checks the structure
                and bytecode before using it. For example, verification can reject an instruction that tries
                to take a value from an empty operand stack, the method’s temporary work area.</p>
              <p>While the program runs, it needs memory for values and objects such as text. The JVM
                manages this memory. A garbage collector can reclaim space occupied by objects the running
                program can no longer reach. Finishing a line of code does not force an immediate cleanup.</p>
              <p>Code can be interpreted or compiled into instructions for the local processor. Neither
                approach decides whether Welcome was the right greeting. That decision belongs to the author.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">03 · What comes in the box?</span>
          <h2>Run the sign or build a new one?</h2>
          <ComponentLab />
          <p>The shop needs a launcher, the JVM, the standard libraries and supporting files.
            Together they provide a <strong>Java Runtime Environment (JRE)</strong>. A runtime is the collection
            of software that lets the application run.</p>
          <p>Your teammate also needs a source compiler. A <strong>Java Development Kit (JDK)</strong> includes runtime capabilities and tools for building, inspecting and packaging programs.
            One full JDK covers both jobs here.</p>
          <div className="kit-stack">
            <strong>JDK · Develop and run</strong>
            <p>Tools such as <code>javac</code> and <code>javap</code></p>
            <div><strong>Runtime · Start and support the application</strong>
              <p>The launcher, libraries and support files</p>
              <div><strong>JVM · Execute bytecode</strong></div>
            </div>
          </div>
          <p>This picture groups capabilities. It is <em>not</em> a directory map. In a modern JDK
            you may see a single <code>bin</code> folder for commands and no separate <code>jre</code> folder.
            You don’t need to install a second JVM just because that folder is absent.</p>

          <div className="deep-dive-list">
            <DeepDive title="Why might a server use a smaller installation?">
              <p>A build machine can compile a service once and send its packaged application to many servers.
                Leaving unused tools out may reduce the amount to distribute. Keeping a full JDK can be useful
                if engineers need its diagnostic tools on the server.</p>
              <p>The JDK’s jlink tool can assemble a custom runtime from selected groups of Java functionality
                called modules and the modules they depend on. The team must test everything the app uses and
                keep that runtime up to date. A smaller download alone does not prove a better deployment.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">04 · Inspect the evidence</span>
          <h2>Which word is inside the class file?</h2>
          <p>Back on the development computer, you changed the greeting from Closed to Open.
            The sign still prints Closed. Before rebuilding, you want to prove which version is in
            the class file. A rebuild would overwrite your evidence.</p>
          <pre><code>{'System.out.println("Open");'}</code></pre>
          <p>That line comes from the saved source. Opening the class file as text might reveal
            a few words, but how would you know which word the program actually uses?
            You need a tool that reads the binary format and displays the instructions.</p>
          <p>The JDK provides a <strong>disassembler</strong> called <code>javap</code>.
            Try it with just the class name. Can you prove which message will appear from that listing alone?</p>
          <ToolShelf />
          <h3>Read the evidence one instruction at a time</h3>
          <p>The numbers on the left are positions inside the method. Numbers after # point into
            the class file’s table of constants and references. The text after // is a note added by
            the disassembler. The program does not print those notes.</p>
          <ol className="inspect-steps">
            <li><code>getstatic</code> retrieves the output destination, System.out.</li>
            <li><code>ldc</code> loads a constant. Look beside it for the exact message.</li>
            <li><code>invokevirtual</code> calls println here, using that message.</li>
            <li><code>return</code> finishes main.</li>
          </ol>
          <p>Use <code>javac Welcome.java</code> to rebuild, then inspect again.
            The note beside <code>ldc</code> changes from Closed to Open. Only the class launch
            actually runs this version of main. Inspection reads its instructions.</p>
          <h3>Can two working copies disagree?</h3>
          <p>Reset the workbench. Use <code>jar</code> to create a Java archive, a package of files.
            The option <code>--file</code> names the package. The final argument to the create command
            selects the file to copy into it. List its contents, then rebuild only the local class.</p>
          <p>Predict both launches before trying them. The dot searches this folder.
            Using <code>sign.jar</code> instead searches only that archive for Welcome.
            Can you make both launches print Open without editing the source again?</p>
          <div className="deep-dive-list">
            <DeepDive title="Why did the two launches disagree?">
              <p>Creating an archive captures a copy of the class at that moment.
                After rebuilding, repeat the create command to replace the old archive.
                Test the packaged copy again. This archive has no designated start class,
                so the command names Welcome explicitly.</p>
            </DeepDive>
            <DeepDive title="Could I try a line without rebuilding anything?">
              <p>Reset the files and choose jshell. The example starts an interactive Java session,
                enters a print statement at the jshell&gt; prompt and exits with /exit.
                Predict the next local launch. JShell printed Open from its own snippet.
                It left the original class on disk untouched.</p>
            </DeepDive>
          </div>
        </section>

        <section className="lesson-section">
          <span className="section-label">05 · Two different compilers</span>
          <h2>Could the JVM’s compiler rebuild the sign?</h2>
          <p>Imagine a busy service that calculates a delivery charge on every request. When the service
            starts, a JVM such as HotSpot can use an <strong>interpreter</strong>. This is a program that
            reads bytecode instructions and carries out the operations they describe.</p>
          <p>When the calculation repeats, the interpreter may do the same work of reading instructions and selecting the operation to perform over and over. HotSpot can spend time translating that method into the processor’s
            own instructions, then reuse the result. The translator doing this during execution is the
            <strong> just-in-time (JIT) compiler</strong>.</p>
          <div className="kit-pair">
            <div><strong>Before launch · javac</strong>
              <p>Reads Java source. Writes a class file in our build. The file remains after the program exits.</p></div>
            <div><strong>During execution · JIT</strong>
              <p>Uses bytecode and information from this run. Keeps generated machine code in the running JVM’s memory.</p></div>
          </div>
          <p>Restart the service with an ordinary fresh JVM. The class file survives. The machine code
            generated inside the previous process is gone. The new JVM can optimize again. That is one
            reason a service may need time to reach its usual speed after a restart.</p>
          <p>Now return to your friend’s missing <code>javac</code>. The JIT cannot read a new
            <code> Welcome.java</code> and write the class file your friend wants. It solves a different problem.</p>
        </section>

        <section className="lesson-section">
          <span className="section-label">06 · Five hands-on missions</span>
          <h2>Build a Java environment</h2>
          <p>Before installing anything, ask where the failure occurred. The terminal searches a list of
            folders called <strong>PATH</strong> to find commands. Giving the full location of a program
            lets you try that exact copy. If it works there, check which folders are searched first.</p>
          <p>After the launcher starts, the <strong>class path</strong> helps it find application classes.
            In <code>java -cp . Welcome</code>, the dot after <code>-cp</code> means this folder.
            Changing it cannot help the terminal find the launcher itself.</p>
          <p>For each machine, match the operating system and processor family, such as x64 or ARM64.
            Then check the target Java version. A runtime for Java 17 cannot read the newer class format
            produced when targeting Java 21.</p>
          <EnvironmentLab />
        </section>

        <section className="lesson-section">
          <span className="section-label">07 · Read the label</span>
          <h2>Why are there so many Java downloads?</h2>
          <p>A specification describes the rules compatible implementations agree to follow.
            <strong> OpenJDK</strong> is an open-source project where people build an implementation of
            the Java platform. <strong>HotSpot</strong> is the JVM implementation used in many OpenJDK builds.</p>
          <p>A supplier can build, test and package this software for you. That package is called a
            <strong> distribution</strong>. Microsoft Build of OpenJDK, Eclipse Temurin and Amazon Corretto
            are examples. Oracle also distributes Oracle JDK. A different name on the download does not
            mean you need to learn a different Java language.</p>
          <p>Here are shortened lines from one Windows installation. Read each line as a separate clue.</p>
          <pre><code>{`java -version
openjdk version "17.0.12"
OpenJDK Runtime Environment Microsoft-9889599
OpenJDK 64-Bit Server VM Microsoft-9889599

javac -version
javac 17.0.12`}</code></pre>
          <p>The first command identifies a Java 17 runtime and its virtual machine. The word Microsoft
            identifies the supplier here. Only the second command demonstrates that the compiler can
            also be started by name. Matching versions alone do not prove that the two commands came from
            the same folder.</p>
          <p>When switching suppliers, keep the application and test inputs fixed. Compare the results,
            configuration, performance and support arrangements before rolling out the change.</p>
        </section>

        <section className="lesson-section">
          <h2>Check your understanding</h2>
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} number={index + 1} />
          ))}
        </section>
        <footer className="lesson-ending">
          <span>Next lesson 1.6</span>
          <h2>Program structure</h2>
          <p>You can now choose the tools to build and run a program. How do you organize the code
            when one class needs to do several jobs?</p>
          <a href={pathFor("java-foundations", "getting-started", "program-structure")}>
            Continue to Program structure
          </a>
        </footer>
      </div>
    </article>
  )
}
