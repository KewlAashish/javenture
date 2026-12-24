import type { Question } from "../../../../types/curriculum"

export const questions: Question[] = [
  {
    id: "meet-java-two-apps",
    title: "What do these apps share?",
    description: "One team writes a weather app in Java. Another writes a shopping app in Java. What can you conclude?",
    hint: "Which detail tells you how each team wrote its instructions?",
    correctOptionId: "b",
    options: [
      { id: "a", text: "They perform the same task.",
        explanation: "You matched the tasks. Showing a forecast and placing an order serve different goals. Look at what both teams used." },
      { id: "b", text: "They use the same programming language.",
        explanation: "Both teams used Java. The same language can express instructions for different tasks in different programs." },
      { id: "c", text: "They must run on the same device.",
        explanation: "You matched the devices. The teams named a language. Did either team specify a computer?" }
    ]
  },
  {
    id: "meet-java-one-app",
    title: "One station, two actions",
    description: "Sam finds a station in a maps app, then taps a star to save it to the app’s list of favourites. What changed?",
    hint: "Name the job Sam wanted done before and after tapping the button.",
    correctOptionId: "a",
    options: [
      { id: "a", text: "The task changed within the same app.",
        explanation: "Finding a place and saving it for later are different tasks. The maps app contains instructions for both." },
      { id: "b", text: "Sam switched programs to save the station.",
        explanation: "You assumed each task needs its own app. Look at which app owns the list of favourites." },
      { id: "c", text: "Sam continued the same task with the same station.",
        explanation: "You tracked the place. Compare finding it on a map with adding it to a list for later." }
    ]
  },
  {
    id: "meet-java-payment",
    title: "Has money moved?",
    description: 'An unpaid order has a balance of $12. What happens if the only instruction that runs is the following? System.out.println("Paid");',
    hint: "Which instruction would actually update the balance?",
    correctOptionId: "c",
    options: [
      { id: "a", text: "It displays Paid and the balance becomes $0.",
        explanation: "You treated the message as a payment. Look for an instruction that collects money or changes the balance." },
      { id: "b", text: 'It displays "Paid" including the quotation marks and the balance stays at $12.',
        explanation: "You kept the balance unchanged. The quotation marks indicate the edges of the message. Which characters are inside them?" },
      { id: "c", text: "It displays Paid and the balance stays at $12.",
        explanation: "The instruction prints the text between the quotation marks. Collecting payment requires a separate operation." }
    ]
  },
  {
    id: "meet-java-school",
    title: "Can the school reuse its program?",
    description: "A school moves a timetable program from a Windows computer to a Linux computer. Both have compatible Java runtimes and meet every other requirement. What can the school do?",
    hint: "Which part of the setup already handles the difference between the systems?",
    correctOptionId: "a",
    options: [
      { id: "a", text: "Use the same Java program on both computers.",
        explanation: "Both computers meet the requirements. Each has a runtime for its own system that can run the same program." },
      { id: "b", text: "Rewrite the timetable because the operating system changed.",
        explanation: "You chose a rewrite. What does the compatible runtime on the Linux computer already let it do?" },
      { id: "c", text: "Replace the Linux runtime with the Windows runtime.",
        explanation: "You moved the runtime too. The Linux computer needs software built for Linux. Check which part can travel between systems." }
    ]
  },
  {
    id: "meet-java-library",
    title: "What should the librarian fix first?",
    description: "A library search program requires Java 21. A desk computer reports an unsupported version and has Java 17. All other requirements are met. Which change addresses the failure?",
    hint: "Compare the version the program requires with the one the computer provides.",
    correctOptionId: "b",
    options: [
      { id: "a", text: "Reinstall the same Java 17 runtime.",
        explanation: "You kept version 17. Reinstalling it leaves the same gap between the required and installed versions." },
      { id: "b", text: "Run the program with a compatible Java 21 runtime.",
        explanation: "The program needs Java 21. Selecting that runtime fixes the version mismatch while keeping the program unchanged." },
      { id: "c", text: "Copy the program again without changing the runtime.",
        explanation: "You replaced the copy of the program. The new copy still requires Java 21. Which part supplies that version?" }
    ]
  }
]
