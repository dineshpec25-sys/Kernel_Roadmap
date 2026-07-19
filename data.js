// ============================================================
// Roadmap data — single source of truth
// ============================================================
const ROADMAP_DATA = [
  { title:"C Mastery + Systems Foundations", range:"Month 1", items:[
    {t:"Pointers deep dive: single/double/triple, function pointers", kw:[
      {l:"Pointers in C for Absolute Beginners — Full Course", u:"https://www.youtube.com/watch?v=MIL2BK02X8A"},
      {l:"Introduction to Pointers — PortfolioCourses", u:"https://www.youtube.com/watch?v=2GDiXG5RfNE"},
      {l:"Beej's Guide to C — ch.8 Pointers"},
      {l:"GeeksforGeeks: function pointers in C"}
    ]},
    {t:"Memory management: malloc/free/calloc/realloc", kw:[
      {l:"Dynamic Memory Allocation: malloc calloc realloc free", u:"https://www.youtube.com/watch?v=xDVC3wKjS64"},
      {l:"GeeksforGeeks: Dynamic Memory Allocation in C", u:"https://www.geeksforgeeks.org/c/dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc/"},
      {l:"K&R ch.7 — malloc implementation"}
    ]},
    {t:"Debug memory leaks and invalid access with valgrind", kw:[
      {l:"The Valgrind Quick Start Guide (official docs)", u:"https://valgrind.org/docs/manual/quick-start.html"},
      {l:"Valgrind Cheat Sheet — USC CS103", u:"https://bytes.usc.edu/cs103/wiki/valgrind.html"}
    ]},
    {t:"Structs, unions, bit fields", kw:[
      {l:"Bit Fields in C — TutorialsPoint", u:"https://www.tutorialspoint.com/cprogramming/c_bit_fields.htm"},
      {l:"GeeksforGeeks structures in C"},
      {l:"struct padding and alignment in C"}
    ]},
    {t:"Bitwise operators: AND OR XOR NOT shifts, masks", kw:[
      {l:"Bitwise Operators — PortfolioCourses", u:"https://www.youtube.com/watch?v=WBim3afbYQw"},
      {l:"GeeksforGeeks: Bitwise Operators in C", u:"https://www.geeksforgeeks.org/c/bitwise-operators-in-c-cpp/"},
      {l:"Programiz: C Bitwise Operators", u:"https://www.programiz.com/c-programming/bitwise-operators"}
    ]},
    {t:"File I/O: fopen/fread/fwrite, stdin/stdout/stderr, buffering", kw:[
      {l:"K&R ch.7 Input and Output"},
      {l:"GeeksforGeeks file handling in C"},
      {l:"man 3 fopen, man 3 fread (terminal)"}
    ]},
    {t:"Compilation pipeline: preprocessor, compiler, assembler, linker", kw:[
      {l:"The four stages of gcc: preprocessor→linker", u:"https://medium.com/@gpradinett/the-four-stages-of-the-gcc-compiler-preprocessor-compiler-assembler-linker-3dec8714bb9c"},
      {l:"C Compilation Process walkthrough", u:"https://nerdyelectronics.com/compilation-process-c-programs/"},
      {l:"gcc -E -S -c flags explained"}
    ]},
    {t:"Write your own Makefiles instead of using IDE build buttons", kw:[
      {l:"GNU Make Manual (official)"},
      {l:"Makefile tutorial by example (makefiletutorial.com)"}
    ]}
  ]},
  { title:"Systems Foundations + DSA in C", range:"Month 2", items:[
    {t:"LeetCode focus shift: Linked Lists, Trees, Stack/Queue", kw:[
      {l:"LeetCode Linked List problem tag"},
      {l:"LeetCode Binary Tree problem tag"},
      {l:"NeetCode 150 — Linked List + Trees playlist"}
    ]},
    {t:"Implement your own linked list, stack, queue from scratch in C", kw:[
      {l:"Singly/doubly linked list implementation in C"},
      {l:"Stack implementation using array/linked list in C"},
      {l:"Circular queue implementation in C"}
    ]},
    {t:"OS virtualization basics: processes, address spaces", kw:[
      {l:"OSTEP (ostep.org) — Processes + Address Spaces chapters"},
      {l:"GeeksforGeeks: process in operating system"}
    ]},
    {t:"Extend CPU scheduling sims: Round Robin, Priority, Multilevel Queue", kw:[
      {l:"Round Robin Scheduling — Neso Academy", u:"https://www.youtube.com/watch?v=TxjIlNYRZ5M"},
      {l:"GeeksforGeeks: Priority scheduling algorithm"},
      {l:"Multilevel queue scheduling explained"}
    ]},
    {t:"Linux syscalls: fork, execve, wait — read man pages directly", kw:[
      {l:"man7.org — man 2 fork", u:"https://man7.org/linux/man-pages/man2/fork.2.html"},
      {l:"man7.org — man 2 execve", u:"https://man7.org/linux/man-pages/man2/execve.2.html"},
      {l:"man7.org — man 2 wait / waitpid", u:"https://man7.org/linux/man-pages/man2/wait.2.html"}
    ]},
    {t:"Start reading How Linux Works (Brian Ward)", kw:[
      {l:"No Starch Press — How Linux Works, 3rd Ed.", u:"https://nostarch.com/how-linux-works-3rd-edition"},
      {l:"Linux Filesystem Hierarchy Standard (FHS)"}
    ]}
  ]},
  { title:"OS Concepts + Linux Internals", range:"Month 3", items:[
    {t:"Virtual memory, paging, segmentation", kw:[
      {l:"Virtual Memory | Ch.9 — Neso Academy", u:"https://www.youtube.com/watch?v=puobwv1xjqc"},
      {l:"Paging in OS with Example & Working", u:"https://www.youtube.com/watch?v=pJ6qrCB8pDw"},
      {l:"Segmentation vs paging explained"}
    ]},
    {t:"Interrupts and system calls in depth", kw:[
      {l:"man7.org — syscalls(2) overview", u:"https://man7.org/linux/man-pages/man2/syscalls.2.html"},
      {l:"System call vs function call explained"}
    ]},
    {t:"Linux boot process end to end", kw:[
      {l:"The Linux Booting Process — 6 Steps", u:"https://www.freecodecamp.org/news/the-linux-booting-process-6-steps-described-in-detail/"},
      {l:"Wikipedia — Linux startup process", u:"https://en.wikipedia.org/wiki/Linux_startup_process"}
    ]},
    {t:"x86 basics: registers, real mode vs protected mode", kw:[
      {l:"x86 Assembly/Bootloaders — Wikibooks", u:"https://en.wikibooks.org/wiki/X86_Assembly/Bootloaders"},
      {l:"OSDev Wiki — Protected Mode", u:"https://wiki.osdev.org/Protected_Mode"}
    ]},
    {t:"GDT and IDT concepts", kw:[
      {l:"OSDev Wiki — Global Descriptor Table", u:"https://wiki.osdev.org/Global_Descriptor_Table"},
      {l:"OSDev Wiki — Interrupt Descriptor Table", u:"https://wiki.osdev.org/Interrupt_Descriptor_Table"}
    ]},
    {t:"Set up QEMU for OS/kernel testing", kw:[
      {l:"QEMU — official documentation", u:"https://www.qemu.org/docs/master/"},
      {l:"qemu-system-i386 -fda / -kernel flag usage"}
    ]}
  ]},
  { title:"Toy Kernel / Bootloader (Capstone 1)", range:"Month 4", items:[
    {t:"Write a bootloader: 16-bit real mode to 32-bit protected mode switch", kw:[
      {l:"Making a Simple Bootloader using x86 Assembly", u:"https://www.youtube.com/watch?v=xFrMXzKCXIc"},
      {l:"x86 OS — Building a Simple Bootloader", u:"https://www.youtube.com/watch?v=7BqWNT-5hN8"},
      {l:"OSDev Wiki — Rolling Your Own Bootloader", u:"https://wiki.osdev.org/Rolling_Your_Own_Bootloader"}
    ]},
    {t:"Set up a GDT in your bootloader", kw:[
      {l:"x86 Assembly/Bootloaders — Wikibooks (GDT setup)", u:"https://en.wikibooks.org/wiki/X86_Assembly/Bootloaders"},
      {l:"OSDev Wiki — GDT Tutorial", u:"https://wiki.osdev.org/Global_Descriptor_Table"}
    ]},
    {t:"VGA text-mode output: print from your own kernel", kw:[
      {l:"OSDev Wiki — Tutorials index", u:"https://wiki.osdev.org/Tutorials"},
      {l:"VGA memory address 0xB8000 explained"}
    ]},
    {t:"IDT setup and keyboard interrupt handling", kw:[
      {l:"OSDev Wiki — Interrupt Descriptor Table", u:"https://wiki.osdev.org/Interrupt_Descriptor_Table"},
      {l:"OSDev Wiki — PS/2 Keyboard driver"}
    ]},
    {t:"Write a minimal memory allocator for your kernel", kw:[
      {l:"Writing a simple heap allocator in C — concept guide"},
      {l:"OSDev Wiki — Tutorials (Page Frame Allocator)", u:"https://wiki.osdev.org/Tutorials"}
    ]},
    {t:"Build a minimal command-line shell inside the kernel", kw:[
      {l:"Creating a bootloader in assembly — kernel dev course", u:"https://www.youtube.com/watch?v=48dFP4PBHII"},
      {l:"Making an OS (x86) — Cross Compiler/Bootloader/Kernel", u:"https://www.youtube.com/watch?v=EpFUzjYehxs"},
      {l:"OSDev Wiki — Bare Bones", u:"https://wiki.osdev.org/Bare_Bones"}
    ]}
  ]},
  { title:"Linux Kernel Modules (Capstone 2)", range:"Month 5", items:[
    {t:"Kernel module basics: insmod/rmmod, module_init/module_exit", kw:[
      {l:"Let's code a Linux Driver 1 — Hello World Module", u:"https://www.youtube.com/watch?v=RuocwHw0MzE"},
      {l:"Linux Kernel Module Programming — Coding/Compiling", u:"https://www.youtube.com/watch?v=S8hifIrDh-g"},
      {l:"The Linux Kernel Module Programming Guide", u:"https://sysprog21.github.io/lkmpg/"}
    ]},
    {t:"Character device driver: file_operations, open/read/write/ioctl", kw:[
      {l:"IOCTL Device Driver Operation", u:"https://www.youtube.com/watch?v=CqEFHPI0GCk"},
      {l:"Simple Linux character device driver — Oleg Kutkov", u:"https://olegkutkov.me/2018/03/14/simple-linux-character-device-driver/"},
      {l:"IOCTL Tutorial — EmbeTronicX", u:"https://embetronicx.com/tutorials/linux/device-drivers/ioctl-tutorial-in-linux/"}
    ]},
    {t:"Create a /proc filesystem entry", kw:[
      {l:"kernel.org — /proc filesystem docs", u:"https://www.kernel.org/doc/html/latest/filesystems/proc.html"},
      {l:"LKMPG — /proc File System chapter", u:"https://sysprog21.github.io/lkmpg/"}
    ]},
    {t:"printk and dmesg logging workflow", kw:[
      {l:"kernel.org — printk basics", u:"https://www.kernel.org/doc/html/latest/core-api/printk-basics.html"},
      {l:"dmesg command usage tutorial"}
    ]},
    {t:"Basic GPIO driver concepts (tie to ESP32/STM32 background)", kw:[
      {l:"GPIO Linux Device Driver using Raspberry Pi", u:"https://embetronicx.com/tutorials/linux/device-drivers/gpio-linux-device-driver-using-raspberry-pi/"},
      {l:"Linux GPIO character device userspace API", u:"https://docs.kernel.org/userspace-api/gpio/chardev.html"}
    ]},
    {t:"Kernel synchronization basics: spinlocks, mutexes", kw:[
      {l:"kernel.org — Locking documentation", u:"https://www.kernel.org/doc/html/latest/locking/index.html"},
      {l:"LDD3 ch.5 — Concurrency and Race Conditions", u:"https://lwn.net/Kernel/LDD3/"}
    ]}
  ]},
  { title:"Integration, Polish, Portfolio", range:"Month 6", items:[
    {t:"Write clear READMEs explaining why, not just what", kw:[
      {l:"makeareadme.com — Make a README", u:"https://www.makeareadme.com/"},
      {l:"GitHub Docs — About READMEs"}
    ]},
    {t:"Publish a technical blog/LinkedIn post per project", kw:[
      {l:"Google — Technical Writing courses", u:"https://developers.google.com/tech-writing"},
      {l:"How to write a project case study post"}
    ]},
    {t:"Refactor C_Practice and Linux_scripts repos with new learnings", kw:[
      {l:"Refactoring.Guru — refactoring techniques", u:"https://refactoring.guru/refactoring"},
      {l:"Clean Code principles applied to C"}
    ]},
    {t:"Mock interview: explain bootloader and kernel module live", kw:[
      {l:"LeetCode Discuss — interview experiences", u:"https://leetcode.com/discuss/interview-question"},
      {l:"Bootlin embedded Linux training materials", u:"https://bootlin.com/training/"}
    ]},
    {t:"Cross-check OS/kernel concepts against GATE ECE OS syllabus", kw:[
      {l:"GATE Overflow — Operating Systems previous year questions", u:"https://gateoverflow.in/"}
    ]}
  ]}
];

const MONTH_ICONS = [
  `<path d="M6 9h12M6 13h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/>`,
  `<circle cx="6" cy="12" r="2.4" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.4" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="12" r="2.4" stroke="currentColor" stroke-width="1.8"/><path d="M8.4 12h1.2M14.4 12h1.2" stroke="currentColor" stroke-width="1.8"/>`,
  `<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 4v2.4M12 17.6V20M4 12h2.4M17.6 12H20M6.3 6.3l1.7 1.7M16 16l1.7 1.7M17.7 6.3L16 8M8 16l-1.7 1.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  `<rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 10l3 2.5-3 2.5M13 15h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<rect x="5" y="4" width="14" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><circle cx="9.5" cy="10" r="1.1" fill="currentColor"/><circle cx="14.5" cy="10" r="1.1" fill="currentColor"/><path d="M8.5 15h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
  `<path d="M12 3c2.5 2 4 5.2 4 8.5 0 2-.6 3.7-1.4 5L12 20l-2.6-3.5C8.6 15.2 8 13.5 8 11.5 8 8.2 9.5 5 12 3z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10.5" r="1.6" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 16l-2 3M15.5 16l2 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`
];

const ACCENTS = ['#818cf8','#22d3ee','#4ade80','#fbbf24','#f472b6','#c084fc'];
