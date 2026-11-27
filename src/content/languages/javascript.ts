import type { Language } from '../types'

export const javascript: Language = {
  id: 'javascript',
  name: 'JavaScript',
  monogram: 'JS',
  category: 'programming',
  tagline: 'The programming language of the web.',
  description:
    'JavaScript is a real programming language: it stores values, makes decisions, repeats work, and reacts to what the user does. This track teaches one idea at a time — variables, functions, arrays, loops, and finally the DOM, where the language meets the page.',
  difficulty: 'Beginner',
  accent: '#F7DF1E',
  lessons: [
    {
      id: 'what-is-javascript',
      title: 'What JavaScript is',
      summary: 'Run your first statements, print with console.log, and write comments.',
      minutes: 8,
      objectives: [
        'Describe what JavaScript adds to a page',
        'Run statements and see their output in the console',
        'Write single-line and multi-line comments',
      ],
      sections: [
        {
          type: 'text',
          content:
            'HTML describes content and CSS styles it. JavaScript is different: it is a **programming language**. It can remember values, ask questions, repeat work, and react to clicks and typing. Every interactive thing on the web — form checks, dropdown menus, live search — is JavaScript running in the browser.',
        },
        {
          type: 'concept',
          title: 'A program is a list of statements',
          content:
            'JavaScript runs top to bottom, one statement at a time. A statement is an instruction, usually written on its own line and finished with a semicolon. The semicolon is optional in many places, but writing it keeps you out of edge cases while you learn.',
          language: 'javascript',
          code: `console.log('First statement');
console.log('Second statement');
console.log('Third statement');
// statements run in order, top to bottom`,
        },
        {
          type: 'concept',
          title: 'console.log shows you what is happening',
          content:
            '`console.log` prints a value to the browser console — your window into a running program. Open DevTools (F12) and look at the Console tab. Logging is not a nicety; it is how you verify every idea in this course.',
          language: 'javascript',
          code: `console.log('Hello, world!');
console.log(2 + 3);
console.log('2 + 3 makes', 2 + 3);`,
        },
        {
          type: 'concept',
          title: 'Values have types',
          content:
            'Every value has a type. Text is a **string**, written in quotes. Whole numbers and decimals are **numbers**, written without quotes. `true` and `false` are **booleans**. The quotes matter: `2 + 3` is `5`, but `"2" + "3"` joins text into `"23"`.',
          language: 'javascript',
          code: `console.log('A string');     // text
console.log(42);             // number
console.log(3.14);           // numbers can be decimal
console.log(true);           // boolean
console.log('2' + '3');      // '23' — text glued together`,
        },
        {
          type: 'concept',
          title: 'Comments are notes for humans',
          content:
            'The browser ignores comments. Use `//` for a note to the end of a line and `/* ... */` for a note spanning lines. Comments explain **why** code exists; the code itself already says what it does.',
          language: 'javascript',
          code: `// One-line comment: set up the greeting
console.log('Hello!');

/*
  Multi-line comment.
  Useful for longer explanations.
*/`,
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Keep the console open',
          content:
            'Every example in this track prints with `console.log`. Type the examples into the Console tab of DevTools yourself — reading code teaches recognition, but typing it teaches recall.',
        },
        {
          type: 'text',
          content:
            '**Where JavaScript lives.** In a real page, JavaScript arrives through a `script` element. It is usually the last thing in the body, or loaded with the `defer` attribute, so the HTML exists before the code touches it. The HTML track showed `<script src="app.js" defer></script>` — that line is the bridge between the two languages.',
        },
        {
          type: 'playground',
          title: 'Run JavaScript live',
          instructions:
            'This is a real script running in a locked-down frame. Open the Console tab to see the output, edit the JS tab, and the page reloads as you type.',
          html: '',
          css: '',
          js: `// Edit this code — the preview reloads as you type
console.log('Hello, world!');
console.log(2 + 3);
console.log('2' + '3');   // strings glue together instead of adding

// Try changing the text or the numbers above.`,
        },
      ],
      takeaways: [
        'JavaScript is a programming language: it remembers, decides, repeats, and reacts',
        'Statements run top to bottom; `console.log` prints values to the console',
        'Strings are quoted text, numbers are bare, booleans are `true`/`false`',
        'Comments (`//` and `/* */`) explain intent to humans',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What is the role of JavaScript on a web page?',
          options: [
            'Describing the structure of the content',
            'Adding behavior: remembering values, deciding, and reacting to the user',
            'Choosing fonts and colors',
            'Marking up text for search engines',
          ],
          answer: 1,
          explanation:
            'HTML is structure, CSS is presentation, and JavaScript is behavior — the programming layer.',
        },
        {
          id: 'q2',
          question: 'Which statement prints a value to the browser console?',
          options: ['print("hi")', 'echo "hi"', 'console.log("hi")', 'log.console("hi")'],
          answer: 2,
          explanation: 'console.log is the standard way to print values for inspection.',
        },
        {
          id: 'q3',
          type: 'input',
          question: 'Type the method used to print to the console (just the name).',
          acceptedAnswers: ['log', 'console.log', '.log'],
          explanation: 'console.log prints values to the browser console.',
        },
        {
          id: 'q4',
          question: 'In what order does JavaScript run a list of statements?',
          options: ['Top to bottom', 'Bottom to top', 'All at once', 'Random order'],
          answer: 0,
          explanation: 'Statements execute one after another, from top to bottom.',
        },
        {
          id: 'q5',
          question: "What does console.log('2' + '3') print?",
          options: ['5', "'23'", 'Error', '2 + 3'],
          answer: 1,
          explanation:
            "Both values are strings, so + joins them: '23'. String + string is text joining, not arithmetic.",
        },
        {
          id: 'q6',
          question: 'Which of these is a string?',
          options: ["'hello'", '42', 'true', 'undefined'],
          answer: 0,
          explanation: 'Strings are text wrapped in single or double quotes.',
        },
        {
          id: 'q7',
          type: 'input',
          question: 'Which symbol starts a single-line comment?',
          acceptedAnswers: ['//'],
          explanation: 'Everything after // on a line is ignored by the browser.',
        },
        {
          id: 'q8',
          question: 'Which values are booleans?',
          options: ["'true' and 'false'", 'true and false', 'yes and no', '1 and 0 only'],
          answer: 1,
          explanation:
            "true and false (without quotes) are booleans. 'true' in quotes is a string.",
        },
        {
          id: 'q9',
          question: 'What is a statement?',
          options: [
            'A comment for other programmers',
            'A single instruction that JavaScript executes',
            'A file that contains code',
            'An error message',
          ],
          answer: 1,
          explanation: 'A statement is one instruction; programs are sequences of statements.',
        },
        {
          id: 'q10',
          type: 'input',
          question: "What does console.log(2 + 3) print?",
          acceptedAnswers: ['5'],
          explanation: '2 + 3 is number addition, which is 5.',
        },
        {
          id: 'q11',
          question: 'Why write comments in your code?',
          options: [
            'They make the program run faster',
            'The browser uses them to render the page',
            'They explain intent to humans reading the code',
            'They are required after every statement',
          ],
          answer: 2,
          explanation: 'Comments are ignored by the browser; they document reasoning for people.',
        },
        {
          id: 'q12',
          question: 'Which statement about the semicolon is correct?',
          options: [
            'Every statement must end with one or the page breaks',
            'It marks the end of a statement; writing it is a good habit',
            'It starts a comment',
            'It joins two strings',
          ],
          answer: 1,
          explanation:
            'Semicolons separate statements. JavaScript can often infer them, but writing them avoids subtle pitfalls.',
        },
        {
          id: 'q13',
          question: "Where can you see the output of console.log?",
          options: [
            'In the page title',
            'In the browser console in DevTools',
            'As an HTML element',
            'In a popup window',
          ],
          answer: 1,
          explanation: 'Open DevTools (F12) and use the Console tab.',
        },
        {
          id: 'q14',
          type: 'input',
          question:
            'Write the full statement that prints the text Hello to the console (include quotes).',
          acceptedAnswers: ["console.log('hello')", 'console.log("hello")', 'console.log("Hello")', "console.log('Hello')"],
          explanation:
            'console.log with the text in quotes prints that text to the console.',
        },
      ],
    },
    {
      id: 'variables',
      title: 'Variables: remembering values',
      summary: 'Name values with let and const, rename with assignment, and choose well.',
      minutes: 9,
      objectives: [
        'Store a value under a name with let and const',
        'Update variables with assignment',
        'Choose between let and const confidently',
      ],
      sections: [
        {
          type: 'text',
          content:
            'A **variable** is a named box for a value. Instead of repeating a value everywhere, you store it once under a clear name and use the name. Good variable names are the cheapest documentation you will ever write.',
        },
        {
          type: 'concept',
          title: 'let creates a variable you can update',
          content:
            '`let` declares a variable. Assignment with `=` stores a value in it, and a later assignment replaces that value. Reading a variable gives you whatever is inside right now.',
          language: 'javascript',
          code: `let score = 0;
console.log(score);   // 0

score = 10;           // assignment replaces the value
console.log(score);   // 10

score = score + 5;    // read the old value, add 5, store it back
console.log(score);   // 15`,
        },
        {
          type: 'concept',
          title: 'const creates a variable you promise not to reassign',
          content:
            '`const` declares a variable whose binding cannot be reassigned. That is not "the value can never change" — a const array can still gain items — it means **you cannot point the name at a different value later**. Default to const; switch to let only when you know you will reassign.',
          language: 'javascript',
          code: `const name = 'Ada';
name = 'Grace';       // TypeError: Assignment to constant variable.

const skills = ['HTML', 'CSS'];
skills.push('JavaScript');   // fine: the array itself changes
console.log(skills);         // ['HTML', 'CSS', 'JavaScript']`,
        },
        {
          type: 'concept',
          title: 'Names should say what the value is',
          content:
            'JavaScript names can contain letters, digits, `$`, and `_`, and cannot start with a digit. The community style is **camelCase**: `totalPrice`, `userEmail`, `maxAttempts`. Compare `x2 = 19.99` with `unitPrice = 19.99` — one forces readers to guess.',
          language: 'javascript',
          code: `let x2 = 19.99;          // legal, but what is it?
let unitPrice = 19.99;   // the name carries meaning

let user name = 'Ada';   // SyntaxError: spaces are not allowed
let userName = 'Ada';    // camelCase joins words instead`,
        },
        {
          type: 'concept',
          title: 'Using a variable is using its value',
          content:
            'Anywhere a value could appear, a variable name can appear. The name is replaced by the value it holds at that moment — which is why reassignment changes later uses but not past ones.',
          language: 'javascript',
          code: `const item = 'Coffee';
const price = 4.5;
console.log(item + ' costs ' + price);   // Coffee costs 4.5

price = 5;                                // TypeError: price is const`,
        },
        {
          type: 'practice',
          title: 'Declare your first variables',
          instructions:
            'Complete the declarations so the console prints the expected lines. Use let where the value is replaced later and const where it is not.',
          template: `{{firstDecl}} cartTotal = 12;
{{secondDecl}} cartTotal = cartTotal + 8;   // replaced later
{{thirdDecl}} currency = 'EUR';            // never replaced
console.log(cartTotal, currency);           // 20 'EUR'`,
          blanks: [
            {
              id: 'firstDecl',
              answers: ['let'],
              hint: 'This binding is reassigned on the next line.',
            },
            {
              id: 'secondDecl',
              answers: ['let'],
              hint: 'Same variable, new value: the keyword is the same as before.',
            },
            {
              id: 'thirdDecl',
              answers: ['const'],
              hint: 'This binding is never reassigned.',
            },
          ],
          explanation:
            'let is for values you will reassign; const is for everything else. Defaulting to const makes intent visible.',
        },
        {
          type: 'callout',
          tone: 'note',
          title: 'var is the old keyword',
          content:
            'You will meet `var` in older tutorials. It declares variables with quirky, error-prone scoping rules that `let` and `const` fixed in 2015. Write `const` and `let`; read `var` only when you must maintain old code.',
        },
        {
          type: 'concept',
          title: 'Reading before declaring throws an error',
          content:
            'A variable does not exist until its line runs. Using `score` before `let score = 0` throws a `ReferenceError: Cannot access \'score\' before initialization` — JavaScript protecting you from reading a box that has not been built yet. Declare first, use after, top to bottom.',
          language: 'javascript',
          code: `console.log(score);   // ReferenceError!
let score = 0;`,
        },
        {
          type: 'playground',
          title: 'Play with variables',
          instructions:
            'Change the values, reassign score a few times, and watch the Console tab. Try assigning to maxLives to see the const error for yourself.',
          html: '',
          css: '',
          js: `let score = 0;
console.log('start:', score);

score = score + 10;   // read, add, store back
console.log('after bonus:', score);

const maxLives = 3;
console.log('lives:', maxLives);

// Try: score = score * 2;  or  maxLives = 5;  (a TypeError!)`,
        },
      ],
      takeaways: [
        '`let` declares a variable whose value can be reassigned',
        '`const` declares a binding that cannot be reassigned — prefer it by default',
        'Assignment (`=`) stores a value; it is not the mathematical "equals"',
        'Use camelCase names that describe what the value is',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Which keyword declares a variable that can be reassigned later?',
          options: ['const', 'let', 'final', 'static'],
          answer: 1,
          explanation: 'let allows reassignment; const forbids it.',
        },
        {
          id: 'q2',
          type: 'input',
          question: 'Type the keyword that creates a binding you promise never to reassign.',
          acceptedAnswers: ['const'],
          explanation: 'const bindings cannot be reassigned.',
        },
        {
          id: 'q3',
          question: 'What does console.log(score) print at the end?',
          options: [
            'let score = 3; score = score + 2; console.log(score);',
            '5',
            '3',
            'Error',
          ],
          answer: 1,
          explanation:
            'score starts at 3, then score + 2 (5) is assigned back, so the log shows 5.',
        },
        {
          id: 'q4',
          question: 'Which variable name is invalid?',
          options: ['userName', '_count', '2ndPlace', 'maxScore$'],
          answer: 2,
          explanation: 'Names cannot start with a digit.',
        },
        {
          id: 'q5',
          question: 'What naming style does the JavaScript community use for multi-word names?',
          options: ['snake_case', 'camelCase', 'kebab-case', 'UPPERCASE'],
          answer: 1,
          explanation: 'camelCase — first word lowercase, later words capitalised: totalPrice.',
        },
        {
          id: 'q6',
          question: 'const items = ["a"]; items.push("b"); — is this allowed?',
          options: [
            'Yes; const forbids reassigning the name, not changing the value',
            'No; const makes the value fully frozen',
            'Only if you use let instead',
            'Only with special permission from the browser',
          ],
          answer: 0,
          explanation:
            'const locks the binding, not the contents. Pushing to the array changes the value, which is allowed.',
        },
        {
          id: 'q7',
          question: 'What does the = symbol do in JavaScript?',
          options: [
            'Checks whether two values are equal',
            'Assigns the value on the right to the name on the left',
            'Declares a variable',
            'Compares types',
          ],
          answer: 1,
          explanation: '= is assignment. Equality checks use ===.',
        },
        {
          id: 'q8',
          type: 'input',
          question: 'After let count = 1; count = count + 1; what is count?',
          acceptedAnswers: ['2'],
          explanation: 'count + 1 is 2, and that value is stored back into count.',
        },
        {
          id: 'q9',
          question: 'Why prefer const by default?',
          options: [
            'const runs faster in every browser',
            'It tells readers the name will never be reassigned',
            'const works in very old browsers',
            'const allows renaming variables automatically',
          ],
          answer: 1,
          explanation:
            'const communicates intent: this binding is stable. That is why const-first is the community default.',
        },
        {
          id: 'q10',
          question: 'Which statement about var is correct?',
          options: [
            'var is the modern replacement for let',
            'var has quirky scoping rules; let and const replaced it in 2015',
            'var only works inside functions',
            'var is required for numbers',
          ],
          answer: 1,
          explanation:
            'var is legacy. New code should use const and let.',
        },
        {
          id: 'q11',
          type: 'input',
          question: 'Which keyword would you use for a value you plan to update, such as a score?',
          acceptedAnswers: ['let'],
          explanation: 'let allows later reassignment; const does not.',
        },
        {
          id: 'q12',
          question: 'What happens when you assign a new value to a const binding?',
          options: [
            'The value is quietly replaced',
            'A TypeError is thrown: assignment to a constant variable',
            'The old value is kept and a new variable is created',
            'The browser reloads the page',
          ],
          answer: 1,
          explanation: 'Reassigning a const binding throws "TypeError: Assignment to constant variable."',
        },
      ],
    },
    {
      id: 'numbers-and-strings',
      title: 'Numbers and strings',
      summary: 'Do arithmetic, join text, and use template literals for readable output.',
      minutes: 9,
      objectives: [
        'Use the arithmetic operators and follow their precedence',
        'Join strings and embed values with template literals',
        'Convert between strings and numbers safely',
      ],
      sections: [
        {
          type: 'text',
          content:
            'Two types do most of the beginner work: numbers for quantities, strings for text. The bugs to learn early are the ones where the two get confused — a "number" that is actually text will quietly ruin arithmetic.',
        },
        {
          type: 'concept',
          title: 'Arithmetic: +, -, *, / and %',
          content:
            'Multiplication and division bind tighter than addition and subtraction, exactly like school math. `%` is the **remainder** after division — invaluable for "is this number even?" and cycling through positions.',
          language: 'javascript',
          code: `console.log(2 + 3 * 4);      // 14, not 20
console.log((2 + 3) * 4);    // 20 — parentheses first
console.log(10 / 4);         // 2.5
console.log(10 % 3);         // 1 — remainder of 10 / 3
console.log(8 % 2);          // 0 — even numbers have remainder 0`,
        },
        {
          type: 'concept',
          title: 'Strings join with +',
          content:
            'The `+` operator joins strings (and coerces anything it touches into text). That makes `"Score: " + 5` possible, but long chains get hard to read fast.',
          language: 'javascript',
          code: `const user = 'Ada';
console.log('Hello, ' + user + '!');     // Hello, Ada!
console.log('Age: ' + 30 + ' next year'); // Age: 30 next year
console.log('5' + 5);                     // '55' — number dragged into text`,
        },
        {
          type: 'concept',
          title: 'Template literals read like sentences',
          content:
            'Backtick strings (`` ` ``) are **template literals**. `${...}` embeds any expression directly, which removes the plus-sign noise. Use them whenever text and values mix.',
          language: 'javascript',
          code: `const user = 'Ada';
const score = 42;
console.log(\`\${user} scored \${score} points\`);   // Ada scored 42 points
console.log(\`Next level at \${score + 10}\`);      // Next level at 52`,
        },
        {
          type: 'concept',
          title: 'Converting between the two',
          content:
            'Form inputs and URLs always give you **strings**. `Number(...)` turns a numeric string into a number; `String(...)` goes the other way. `"5" * 2` is 10 because `*` converts, but `"5" + 2` is `"52"` because `+` prefers joining — a classic trap.',
          language: 'javascript',
          code: `console.log(Number('5') + 2);    // 7 — real arithmetic
console.log('5' + 2);            // '52' — joining wins for +
console.log(String(99) + '!');   // '99!'
console.log(Number('abc'));      // NaN — not a number`,
        },
        {
          type: 'concept',
          title: 'Handy string properties and methods',
          content:
            'Strings carry ready-made tools: `.length` counts characters, `.toUpperCase()` and `.toLowerCase()` change case, `.trim()` removes stray spaces from the ends, and `.includes(...)` answers "does it contain this?".',
          language: 'javascript',
          code: `const phrase = '  JavaScript is fun  ';
console.log(phrase.trim());               // 'JavaScript is fun'
console.log(phrase.trim().length);        // 16
console.log(phrase.includes('fun'));      // true
console.log('quiet'.toUpperCase());       // 'QUIET'`,
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'NaN is a number that is not a number',
          content:
            '`Number("abc")` gives `NaN` — a special number meaning "this arithmetic made no sense". Any arithmetic with NaN stays NaN, and it silently poisons results. Validate conversions before trusting them.',
        },
        {
          type: 'concept',
          title: 'Numbers come with their own toolbox',
          content:
            'Numbers are more than arithmetic. `Math.round`, `Math.floor`, and `Math.ceil` round up or down; `.toFixed(2)` formats money with exactly two decimals; `Math.max` and `Math.min` compare a list at a glance. These live on `Math` (rounding) and on the value itself (`.toFixed`).',
          language: 'javascript',
          code: `console.log(Math.round(4.6));       // 5
console.log(Math.floor(4.9));       // 4
console.log(Math.ceil(4.1));        // 5
console.log((19.99).toFixed(2));    // '19.99' — a string!
console.log(Math.max(3, 9, 6));     // 9`,
        },
        {
          type: 'playground',
          title: 'Play with numbers and strings',
          instructions:
            'Watch each line in the Console tab. Change name, do your own arithmetic, and try to break a conversion with Number("abc").',
          html: '',
          css: '',
          js: `const name = 'Ada';
const price = 4.5;

console.log(\`Hello, \${name}!\`);
console.log(\`Two coffees: \${price * 2}\`);

console.log('5' + 2);            // joining wins
console.log(Number('5') + 2);    // real arithmetic

console.log((19.99).toFixed(2)); // money formatting

// Try: console.log(Number('abc') + 1);  — meet NaN`,
        },
      ],
      takeaways: [
        '`*` and `/` bind tighter than `+` and `-`; parentheses override',
        '`+` joins strings — and drags numbers into text: `"5" + 2` is `"52"`',
        'Template literals (backticks) with `${...}` embed values readably',
        '`Number()` and `String()` convert; `NaN` means a conversion failed',
        '`.length`, `.trim()`, `.includes()`, `.toUpperCase()` are built-in string tools',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What is the value of 2 + 3 * 4?',
          options: ['20', '14', '24', '10'],
          answer: 1,
          explanation: 'Multiplication binds first: 3 * 4 is 12, plus 2 is 14.',
        },
        {
          id: 'q2',
          question: "What is the value of '5' + 2?",
          options: ['7', "'52'", 'Error', "'5 2'"],
          answer: 1,
          explanation: '+ with a string joins: the number 2 is converted to text and appended.',
        },
        {
          id: 'q3',
          question: "What is the value of '5' * 2?",
          options: ["'55'", '10', 'NaN', 'Error'],
          answer: 1,
          explanation: '* has no joining meaning, so the string is converted to a number: 10.',
        },
        {
          id: 'q4',
          type: 'input',
          question: 'Which operator gives the remainder of a division? (single symbol)',
          acceptedAnswers: ['%', 'modulo', 'mod'],
          explanation: 'The % operator returns the remainder: 10 % 3 is 1.',
        },
        {
          id: 'q5',
          question: 'Which quotes create a template literal?',
          options: ['Single quotes', 'Double quotes', 'Backticks', 'Slashes'],
          answer: 2,
          explanation: 'Backtick strings support ${...} interpolation.',
        },
        {
          id: 'q6',
          type: 'input',
          question:
            "Given const user = 'Ada', write the template literal that prints Hi Ada (start with a backtick).",
          acceptedAnswers: ['`hi ${user}`', '`Hi ${user}`', 'hi ${user}', 'Hi ${user}'],
          explanation: 'Backticks with ${user} embed the variable into the text.',
        },
        {
          id: 'q7',
          question: 'What does Number("abc") return?',
          options: ['0', "'abc'", 'NaN', 'undefined'],
          answer: 2,
          explanation: 'NaN signals that the conversion failed.',
        },
        {
          id: 'q8',
          question: "What is 'javascript'.length?",
          options: ['9', '10', '11', 'undefined'],
          answer: 1,
          explanation: 'The string has 10 characters.',
        },
        {
          id: 'q9',
          question: 'What does "  hi  ".trim() return?',
          options: ["'hi'", "'  hi  '", "'hi  '", "'  hi'"],
          answer: 0,
          explanation: 'trim removes whitespace from both ends, keeping the middle intact.',
        },
        {
          id: 'q10',
          question: "What does 'hello world'.includes('world') return?",
          options: ['true', 'false', "'world'", '5'],
          answer: 0,
          explanation: 'includes answers whether the substring appears anywhere in the string.',
        },
        {
          id: 'q11',
          type: 'input',
          question: 'What does 10 % 3 evaluate to?',
          acceptedAnswers: ['1'],
          explanation: '10 divided by 3 is 3 remainder 1, and % gives the remainder.',
        },
        {
          id: 'q12',
          question: 'Which expression converts the string "42" into a real number?',
          options: ['"42".toNumber()', 'Number("42")', 'parseInt only', '("42").int()'],
          answer: 1,
          explanation: 'Number("42") converts a numeric string into the number 42.',
        },
        {
          id: 'q13',
          question: 'Why can "5" + 2 and "5" * 2 give different kinds of results?',
          options: [
            'They cannot; both are numbers',
            '+ prefers joining when either side is a string; * has no joining meaning and converts',
            '* always produces a string',
            'JavaScript picks randomly',
          ],
          answer: 1,
          explanation:
            '+ is overloaded for text joining; * only does arithmetic, so it coerces the string to a number.',
        },
      ],
    },
    {
      id: 'booleans-and-comparisons',
      title: 'Booleans and comparisons',
      summary: 'Ask questions with === and logical operators, and learn why == is avoided.',
      minutes: 8,
      objectives: [
        'Compare values with === and !== and explain the result',
        'Combine questions with && and ||',
        'Explain why === is preferred over ==',
      ],
      sections: [
        {
          type: 'text',
          content:
            'Every decision in a program starts with a question whose answer is `true` or `false`. JavaScript writes those questions with comparison and logical operators.',
        },
        {
          type: 'concept',
          title: '=== asks "exactly equal?"',
          content:
            '`===` compares value **and** type; `!==` is its opposite. Unlike `=`, comparison never changes anything — it only produces a boolean. `1 === "1"` is `false` because a number and a string are different types.',
          language: 'javascript',
          code: `console.log(5 === 5);        // true
console.log(5 === '5');      // false — number vs string
console.log(5 !== 6);        // true
console.log('hi' === 'hi');  // true
console.log(5 > 3);          // true
console.log(5 <= 4);         // false`,
        },
        {
          type: 'concept',
          title: 'The == trap',
          content:
            '`==` compares after converting types, so `5 == "5"` is `true` and `0 == ""` is `true` too — surprises that cause real bugs. The safe rule: **always use === and !==**. You will rarely see == outside legacy code.',
          language: 'javascript',
          code: `console.log(5 == '5');    // true — types were converted
console.log(0 == '');     // true — another surprise
console.log(5 === '5');   // false — no conversion, no surprise`,
        },
        {
          type: 'concept',
          title: '&& means both, || means either',
          content:
            '`&&` is true only when **both** sides are true; `||` is true when **at least one** side is true; `!` flips a boolean. Combine them to express rules in one line.',
          language: 'javascript',
          code: `const age = 20;
const hasTicket = true;

console.log(age >= 18 && hasTicket);   // true — both hold
console.log(age < 18 || hasTicket);    // true — one is enough
console.log(!hasTicket);               // false — flipped`,
        },
        {
          type: 'concept',
          title: 'Comparisons produce values you can store',
          content:
            'A comparison is an expression like any other: it produces a boolean you can keep in a variable, log, or pass along. Naming the question often reads better than repeating it.',
          language: 'javascript',
          code: `const temperature = 31;
const isHot = temperature > 28;

console.log(isHot);                       // true
console.log(isHot && temperature < 40);   // true — still bearable`,
        },
        {
          type: 'concept',
          title: 'Short-circuiting stops early',
          content:
            '`&&` stops as soon as one side is false (nothing can rescue it), and `||` stops at the first true. This is not just an optimisation — it is how you write "only check the second thing if the first passed".',
          language: 'javascript',
          code: `const user = null;

// && stops at null, so user.name is never read — no crash
console.log(user && user.name);     // null

// || falls back to a default when the left side is falsy
const name = user || 'Guest';
console.log(name);                  // 'Guest'`,
        },
        {
          type: 'concept',
          title: 'Falsy values: the short list worth memorising',
          content:
            'When a value is used as a question, a few specific values count as `false`: `false`, `0`, `""` (empty string), `null`, `undefined`, and `NaN`. **Everything else is truthy** — including `"0"`, `[]`, and `{}`. This list explains many surprises: `if (0)` skips, `if ("0")` runs.',
          language: 'javascript',
          code: `if (0) console.log('runs');        // skipped
if ('') console.log('runs');       // skipped
if ('0') console.log('runs!');     // runs — non-empty string
if ([]) console.log('runs too');   // runs — empty array is truthy`,
        },
        {
          type: 'playground',
          title: 'Ask questions live',
          instructions:
            'Predict each line before opening the Console tab, then check yourself. Change age to 16, or flip hasTicket, and watch the answers change.',
          html: '',
          css: '',
          js: `const age = 20;
const hasTicket = true;

console.log('adult?', age >= 18);
console.log('can enter?', age >= 18 && hasTicket);
console.log('strict 5 vs "5":', 5 === '5');
console.log('loose 5 vs "5":', 5 == '5');   // the trap

// Try: console.log(Boolean('0'), Boolean(0));`,
        },
      ],
      takeaways: [
        '`===` and `!==` compare without converting types — use them exclusively',
        'Avoid `==`: its type conversions cause silent surprises',
        '`&&` needs both sides true, `||` needs one, `!` flips',
        'Comparisons are expressions: store the boolean, name the question',
        'Short-circuiting lets later checks depend on earlier ones',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What does 5 === "5" evaluate to?',
          options: ['true', 'false', '5', 'Error'],
          answer: 1,
          explanation: '=== compares type too: number 5 and string "5" are not strictly equal.',
        },
        {
          id: 'q2',
          question: 'Which operator checks equality without converting types?',
          options: ['==', '===', '=', 'equals()'],
          answer: 1,
          explanation: '=== is strict equality: value and type must both match.',
        },
        {
          id: 'q3',
          question: 'Why is == avoided in modern code?',
          options: [
            'It is slower than ===',
            'It converts types before comparing, causing surprises like 0 == ""',
            'It only works on numbers',
            'It throws errors on strings',
          ],
          answer: 1,
          explanation:
            'The silent type conversions of == produce counter-intuitive results; === avoids them.',
        },
        {
          id: 'q4',
          question: 'What does true && false evaluate to?',
          options: ['true', 'false', 'undefined', 'null'],
          answer: 1,
          explanation: '&& requires both sides to be true.',
        },
        {
          id: 'q5',
          question: 'What does true || false evaluate to?',
          options: ['false', 'true', '0', 'null'],
          answer: 1,
          explanation: '|| is true when at least one side is true.',
        },
        {
          id: 'q6',
          type: 'input',
          question: 'Which single operator flips a boolean? (one character)',
          acceptedAnswers: ['!'],
          explanation: '! negates: !true is false.',
        },
        {
          id: 'q7',
          question: 'What does console.log(5 !== 6) print?',
          options: ['true', 'false', '5', 'Error'],
          answer: 0,
          explanation: '5 is not strictly equal to 6, so the !== question is true.',
        },
        {
          id: 'q8',
          question: 'With age = 15, what does age >= 18 && hasTicket evaluate to (any hasTicket)?',
          options: ['true', 'false — && stops at the first failed question', 'undefined', '18'],
          answer: 1,
          explanation:
            'age >= 18 is false, and && can only be true when both sides are true, so it short-circuits to false.',
        },
        {
          id: 'q9',
          question: 'What does the expression 3 <= 3 evaluate to?',
          options: ['false', 'true', '3', 'NaN'],
          answer: 1,
          explanation: '<= includes equality, and 3 equals 3.',
        },
        {
          id: 'q10',
          type: 'input',
          question: 'Write the strict-equality check for the variables a and b (symbols only, no spaces needed).',
          acceptedAnswers: ['a===b', 'a === b'],
          explanation: '=== compares value and type with no conversion.',
        },
        {
          id: 'q11',
          question: 'const isHot = temperature > 28; — what type is isHot?',
          options: ['number', 'string', 'boolean', 'undefined'],
          answer: 2,
          explanation: 'A comparison produces a boolean, which is what isHot stores.',
        },
        {
          id: 'q12',
          question: 'What does null || "Guest" evaluate to?',
          options: ['null', "'Guest'", 'false', 'Error'],
          answer: 1,
          explanation:
            '|| short-circuits: the left side (null) is falsy, so the right side becomes the result — a common default pattern.',
        },
        {
          id: 'q13',
          question: 'What is the difference between = and ===?',
          options: [
            'None; both compare',
            '= assigns a value; === asks whether two values are strictly equal',
            '= compares; === assigns',
            '=== assigns and converts types',
          ],
          answer: 1,
          explanation:
            'Mixing these up is a classic beginner bug: if (x = 5) assigns instead of comparing.',
        },
      ],
    },
    {
      id: 'making-decisions',
      title: 'Making decisions with if',
      summary: 'Branch your program with if, else if, and else.',
      minutes: 8,
      objectives: [
        'Run code only when a condition holds',
        'Choose between branches with else if',
        'Cover the fall-through case with else',
      ],
      sections: [
        {
          type: 'text',
          content:
            'Programs get interesting when they react. The `if` statement runs a block of code only when a condition is true — the same booleans you just learned become the steering wheel.',
        },
        {
          type: 'concept',
          title: 'if runs a block when the condition is true',
          content:
            'Write the condition in parentheses and the code to run inside curly braces. The braces are not decoration: they mark exactly which statements belong to the branch. Indent everything inside them.',
          language: 'javascript',
          code: `const temperature = 31;

if (temperature > 28) {
  console.log('It is hot — drink water.');
}

console.log('This line always runs.');`,
        },
        {
          type: 'concept',
          title: 'else covers the opposite',
          content:
            'An `else` block runs when the condition is false. Together the two branches cover every possible value of the condition — exactly one of them runs.',
          language: 'javascript',
          code: `const age = 15;

if (age >= 18) {
  console.log('You can vote.');
} else {
  console.log(\`You can vote in \${18 - age} years.\`);
}`,
        },
        {
          type: 'concept',
          title: 'else if chains ordered questions',
          content:
            'Chain questions from most specific to most general. JavaScript asks them top to bottom and runs the **first** branch whose condition is true — everything after is skipped, so ordering matters.',
          language: 'javascript',
          code: `const score = 83;

if (score >= 90) {
  console.log('Grade A');
} else if (score >= 80) {
  console.log('Grade B');   // this branch runs
} else if (score >= 70) {
  console.log('Grade C');
} else {
  console.log('Keep practising');
}`,
        },
        {
          type: 'concept',
          title: 'Conditions can combine comparisons',
          content:
            'Everything you learned about `&&`, `||`, and `!` works inside an `if`. Name complex questions in variables first when the line would otherwise be hard to read.',
          language: 'javascript',
          code: `const age = 20;
const hasTicket = true;

if (age >= 18 && hasTicket) {
  console.log('Enjoy the show!');
}

const isWeekend = true;
const isHoliday = false;
const canSleepIn = isWeekend || isHoliday;
if (canSleepIn) {
  console.log('No alarm needed.');
}`,
        },
        {
          type: 'practice',
          title: 'Write a graded decision',
          instructions:
            'Complete the branches so scores of 90+ print an A, 80+ a B, and everything else a retry message.',
          template: `const score = 84;

if (score >= {{topCutoff}}) {
  console.log('Grade A');
} {{keyword}} (score >= 80) {
  console.log('Grade B');
} {{fallback}} {
  console.log('Try again');
}`,
          blanks: [
            { id: 'topCutoff', answers: ['90'], hint: 'The smallest score that earns an A.' },
            { id: 'keyword', answers: ['else if', 'elseif'], hint: 'Chains the next question.' },
            { id: 'fallback', answers: ['else'], hint: 'Covers every remaining score.' },
          ],
          explanation:
            'An if / else if / else chain checks questions in order and runs the first match, with else as the catch-all.',
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'The classic bug: assigning instead of comparing',
          content:
            '`if (x = 5)` assigns 5 to x and then runs the branch (5 is truthy) — almost never what you meant. Compare with `===`, and let your editor or linter flag the mistake.',
        },
        {
          type: 'text',
          content:
            '**Nested ifs vs &&.** A common beginner shape is an if inside an if: first check one thing, then another. That works, but it nests deeper with every question. When both questions must hold, `&&` flattens the pyramid back into one line — and the early-return style you will meet in functions does the same job from the other direction. Keep nesting for the cases where the inner code genuinely depends on more than the condition.',
        },
        {
          type: 'playground',
          title: 'Branch a real grade',
          instructions:
            'Change score in the JS tab and watch which branch runs. Try 95, 84, 71, and 12 — exactly one branch answers each time.',
          html: '',
          css: '',
          js: `const score = 84;

if (score >= 90) {
  console.log('Grade A');
} else if (score >= 80) {
  console.log('Grade B');
} else if (score >= 70) {
  console.log('Grade C');
} else {
  console.log('Keep practising');
}`,
        },
      ],
      takeaways: [
        '`if` runs its block only when the condition is true',
        '`else` runs exactly when the `if` did not',
        '`else if` chains questions; the first true branch wins, so order from specific to general',
        'Combine conditions with `&&` and `||` — and compare with `===`, never `=`',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'When does an if block run?',
          options: ['Always', 'Only when its condition is true', 'Only when its condition is false', 'When the page loads'],
          answer: 1,
          explanation: 'The condition is evaluated; the block runs only for true.',
        },
        {
          id: 'q2',
          question: 'What is wrong with if (x = 5) { ... }?',
          options: [
            'Nothing; it is a common correct pattern',
            'It assigns 5 to x instead of comparing, and the branch always runs',
            'It compares x with 5 as strings',
            'Braces are not allowed there',
          ],
          answer: 1,
          explanation: '= assigns; the value 5 is truthy, so the branch runs every time.',
        },
        {
          id: 'q3',
          type: 'input',
          question: 'Which keyword covers the case where no condition matched?',
          acceptedAnswers: ['else'],
          explanation: 'else runs when every previous condition was false.',
        },
        {
          id: 'q4',
          question: 'With score = 83, which branch runs in an if/else if chain checking >= 90, >= 80, >= 70?',
          options: ['Grade A', 'Grade B', 'Grade C', 'All three run in order'],
          answer: 1,
          explanation: 'The first true condition wins: 83 fails >= 90 and passes >= 80.',
        },
        {
          id: 'q5',
          question: 'Why does order matter in an else if chain?',
          options: [
            'It does not; all branches are checked',
            'Only the first true branch runs, so later (more general) questions are never reached for earlier values',
            'The last branch always runs',
            'JavaScript sorts the branches',
          ],
          answer: 1,
          explanation:
            'The chain stops at the first match; putting the general condition first would swallow everything.',
        },
        {
          id: 'q6',
          question: 'How many branches of an if / else if / else chain run for a given value?',
          options: ['Exactly one', 'All that are true', 'At least two', 'None — chains just define functions'],
          answer: 0,
          explanation: 'Exactly one branch runs: the first whose condition is true, or the else.',
        },
        {
          id: 'q7',
          type: 'input',
          question: 'Write the condition that runs when age is at least 18 (start with age).',
          acceptedAnswers: ['age>=18', 'age >= 18'],
          explanation: '>= includes 18 itself.',
        },
        {
          id: 'q8',
          question: 'What does this print? const n = 0; if (n) { console.log("yes"); } else { console.log("no"); }',
          options: ["'yes'", "'no'", 'Error', 'nothing'],
          answer: 1,
          explanation:
            '0 is falsy, so the else branch runs. Truthiness will bite you once or twice — this is one of them.',
        },
        {
          id: 'q9',
          question: 'Which condition is true only when both hasAccount and isActive are true?',
          options: ['hasAccount || isActive', 'hasAccount && isActive', '!hasAccount', 'hasAccount = isActive'],
          answer: 1,
          explanation: '&& requires both sides to be true.',
        },
        {
          id: 'q10',
          question: 'Do if branches need curly braces?',
          options: [
            'Never; indentation is enough',
            'Always in this course — braces mark which statements belong to the branch',
            'Only for else',
            'Only when using else if',
          ],
          answer: 1,
          explanation:
            'Braces define the block. Omitting them for single statements is legal but error-prone; keep them.',
        },
        {
          id: 'q11',
          type: 'input',
          question: 'In the chain if (a) {...} else if (b) {...} else {...}, which runs when a is false and b is true?',
          acceptedAnswers: ['else if', 'the else if branch', 'b'],
          explanation: 'The first true condition after the failed if is the else if on b.',
        },
        {
          id: 'q12',
          question: 'What does if (temperature > 28) use to make its decision?',
          options: ['A string', 'The boolean result of the comparison', 'The console', 'A function'],
          answer: 1,
          explanation:
            'The comparison produces a boolean, and if reacts to it — decisions are booleans all the way down.',
        },
      ],
    },
    {
      id: 'functions',
      title: 'Functions: packaging logic',
      summary: 'Define reusable blocks, pass data in with parameters, and hand results back.',
      minutes: 9,
      objectives: [
        'Define and call a function',
        'Pass inputs through parameters and arguments',
        'Return a value and use the result',
      ],
      sections: [
        {
          type: 'text',
          content:
            'A **function** is a named block of code you can run whenever you need it. Functions are how programs stay manageable: you write a piece of logic once, give it a clear name, and reuse it instead of copy-pasting statements.',
        },
        {
          type: 'concept',
          title: 'Define once, call many times',
          content:
            'A function declaration starts with `function`, a name, and parentheses. Defining it does nothing visible — the code only runs when you **call** it with `name()`.',
          language: 'javascript',
          code: `function greet() {
  console.log('Hello!');
}

greet();   // prints Hello!
greet();   // prints Hello! again
// defining greet() alone printed nothing`,
        },
        {
          type: 'concept',
          title: 'Parameters carry data in',
          content:
            'Parameters are named slots in the definition; arguments are the actual values passed during a call. Each call can pass different values, so one function serves many cases.',
          language: 'javascript',
          code: `function greetUser(name) {
  console.log(\`Hello, \${name}!\`);
}

greetUser('Ada');    // Hello, Ada!
greetUser('Grace');  // Hello, Grace!

function area(width, height) {
  console.log(width * height);
}

area(3, 4);   // 12
area(5, 2);   // 10`,
        },
        {
          type: 'concept',
          title: 'return hands a value back',
          content:
            'Most functions should compute and **return** rather than print — returning makes the result usable by other code. Execution stops at the return statement. A function with no return gives back `undefined`.',
          language: 'javascript',
          code: `function add(a, b) {
  return a + b;
}

const total = add(2, 3);
console.log(total);            // 5
console.log(add(10, 5) * 2);   // 30 — use the result directly

function logOnly(x) {
  console.log(x);
}
console.log(logOnly(1));       // prints 1, then undefined — no return`,
        },
        {
          type: 'concept',
          title: 'Print inside, or return outside?',
          content:
            'A function that logs is a demo; a function that returns is a tool. Returning lets callers decide what to do — print it, store it, combine it. Rule of thumb: **compute in functions, decide about printing outside them**.',
          language: 'javascript',
          code: `// Less flexible: prints and returns nothing
function shoutBad(text) {
  console.log(text.toUpperCase());
}

// Flexible: returns the transformation
function shout(text) {
  return text.toUpperCase();
}

console.log(shout('careful'));        // CAREFUL
const warning = shout('watch out');   // reuse however you like`,
        },
        {
          type: 'practice',
          title: 'Build a price function',
          instructions:
            'Complete a function that returns the total for a quantity and a unit price, then use its return value.',
          template: `{{keyword}} totalPrice(quantity, unitPrice) {
  {{keywordTwo}} quantity * unitPrice;
}

const total = totalPrice(3, 4.5);
console.log(total);   // 13.5`,
          blanks: [
            { id: 'keyword', answers: ['function'], hint: 'Starts every function declaration.' },
            { id: 'keywordTwo', answers: ['return'], hint: 'Hands the computed value back to the caller.' },
          ],
          explanation:
            'function declares the block; return sends quantity * unitPrice back so it can be stored in total.',
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Arrow functions are coming',
          content:
            'You will meet arrow functions (`const add = (a, b) => a + b`) — a shorter syntax for the same idea — in real-world code. Master plain declarations first; the pieces transfer directly.',
        },
        {
          type: 'concept',
          title: 'Arrow functions: the short form',
          content:
            'The community writes small functions as **arrow functions**: `const double = (n) => n * 2`. It is the same idea with less ceremony — parameters in parentheses, an arrow, then either an expression returned directly (no braces, no return) or a normal block with braces and an explicit return. You will see both forms everywhere from now on.',
          language: 'javascript',
          code: `// These two are equivalent
function doubleLong(n) {
  return n * 2;
}
const double = (n) => n * 2;

console.log(double(21));   // 42

// With a body, braces and return come back
const greet = (name) => {
  const message = \`Hello, \${name}!\`;
  return message;
};
console.log(greet('Ada'));`,
        },
        {
          type: 'playground',
          title: 'Build and call functions',
          instructions:
            'Call each function with new arguments — add more console.log lines with different inputs and watch the results.',
          html: '',
          css: '',
          js: `function add(a, b) {
  return a + b;
}

console.log(add(2, 3));
console.log(add(10, 5) * 2);

const shout = (text) => text.toUpperCase();
console.log(shout('it works'));

// Try: write a function area(width, height) that returns width * height`,
        },
      ],
      takeaways: [
        'Defining a function stores it; calling it with `()` runs it',
        'Parameters are placeholders in the definition; arguments are the values passed in',
        '`return` sends a result back and ends the function; no return means `undefined`',
        'Prefer returning values over printing inside functions',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What happens when you only define a function and never call it?',
          options: ['It runs once at startup', 'Its body never executes', 'It throws an error', 'It runs when the page closes'],
          answer: 1,
          explanation: 'A definition stores the function; only a call executes the body.',
        },
        {
          id: 'q2',
          type: 'input',
          question: 'Write the call syntax for a function named greet (just the expression).',
          acceptedAnswers: ['greet()', 'greet( )'],
          explanation: 'Parentheses invoke the function.',
        },
        {
          id: 'q3',
          question: 'In function area(width, height), what are width and height?',
          options: ['Arguments', 'Parameters', 'Variables from the page', 'Return values'],
          answer: 1,
          explanation:
            'Parameters are the named slots in the definition; arguments are the values passed at call time.',
        },
        {
          id: 'q4',
          question: 'What does a function return when it has no return statement?',
          options: ['null', '0', 'undefined', "''"],
          answer: 2,
          explanation: 'Functions without an explicit return give back undefined.',
        },
        {
          id: 'q5',
          question: 'What does console.log(add(2, 3)) print for function add(a, b) { return a + b; }?',
          options: ['23', '5', 'undefined', 'Error'],
          answer: 1,
          explanation: 'The call returns 5, which is logged.',
        },
        {
          id: 'q6',
          question: 'Why prefer returning values over printing inside functions?',
          options: [
            'console.log is deprecated',
            'Return values let the caller decide what to do — print, store, or combine',
            'Returning is faster to type',
            'Printing only works inside loops',
          ],
          answer: 1,
          explanation:
            'A returning function is reusable in any context; a printing one is a dead-end demo.',
        },
        {
          id: 'q7',
          type: 'input',
          question: 'Which keyword sends a value back out of a function?',
          acceptedAnswers: ['return'],
          explanation: 'return hands the value to the caller and ends the function.',
        },
        {
          id: 'q8',
          question: 'How many times does the body run for greet(); greet();?',
          options: ['Once', 'Twice', 'Zero', 'Until the page closes'],
          answer: 1,
          explanation: 'Each call executes the body independently.',
        },
        {
          id: 'q9',
          question: 'What is wrong with function 2fast() { }?',
          options: [
            'Function names cannot start with a digit',
            'Nothing; digits lead fine',
            'It needs a return statement',
            'It must have parameters',
          ],
          answer: 0,
          explanation: 'The same naming rules as variables apply: no leading digits.',
        },
        {
          id: 'q10',
          question: 'Does execution continue after a return statement inside the function?',
          options: ['Yes, always', 'No — return ends the function immediately', 'Only if the value is falsy', 'Only in loops'],
          answer: 1,
          explanation: 'return exits the function at that point.',
        },
        {
          id: 'q11',
          type: 'input',
          question: 'Given function double(n) { return n * 2; }, what does double(4) evaluate to?',
          acceptedAnswers: ['8'],
          explanation: '4 * 2 is 8.',
        },
        {
          id: 'q12',
          question: 'In const total = totalPrice(3, 4.5); what is totalPrice(3, 4.5) called?',
          options: ['A definition', 'A call with two arguments', 'A parameter list', 'A comment'],
          answer: 1,
          explanation: 'Calling with arguments 3 and 4.5; the result is stored in total.',
        },
        {
          id: 'q13',
          question: 'What do parameters default to if you call greetUser() with no argument?',
          options: ['An empty string', '0', 'undefined', 'The function throws always'],
          answer: 2,
          explanation:
            'Missing arguments arrive as undefined (default parameters can change that — a later topic).',
        },
      ],
    },
    {
      id: 'arrays',
      title: 'Arrays: lists of values',
      summary: 'Store many values in order, read them by index, and grow or shrink the list.',
      minutes: 8,
      objectives: [
        'Create arrays and read items by index',
        'Use .length and the last-index shortcut',
        'Add and remove items with push and pop',
      ],
      sections: [
        {
          type: 'text',
          content:
            'So far every variable held one value. Real data comes in lists — cart items, high scores, tags on a post. An **array** is an ordered list that keeps everything under one name.',
        },
        {
          type: 'concept',
          title: 'Square brackets create an array',
          content:
            'Write items separated by commas inside square brackets. Order is preserved: the array remembers the sequence you gave it, and can hold any mix of values.',
          language: 'javascript',
          code: `const skills = ['HTML', 'CSS', 'JavaScript'];
const mixed = ['Ada', 36, true];
const empty = [];

console.log(skills);   // ['HTML', 'CSS', 'JavaScript']`,
        },
        {
          type: 'concept',
          title: 'Indexing starts at zero',
          content:
            'Read an item with its position in **square brackets**. The first index is `0`, not 1 — off-by-one thinking is the most common early bug. `array[array.length - 1]` is always the last item.',
          language: 'javascript',
          code: `const skills = ['HTML', 'CSS', 'JavaScript'];

console.log(skills[0]);   // 'HTML' — first item
console.log(skills[1]);   // 'CSS'
console.log(skills[2]);   // 'JavaScript'
console.log(skills[3]);   // undefined — no fourth item
console.log(skills[skills.length - 1]);   // 'JavaScript' — last item`,
        },
        {
          type: 'concept',
          title: '.length counts for you',
          content:
            '`.length` is the number of items — it updates automatically as the array changes. It also lets you write loops that visit every item regardless of size.',
          language: 'javascript',
          code: `const cart = ['book', 'pen'];
console.log(cart.length);   // 2

cart.push('lamp');
console.log(cart.length);   // 3`,
        },
        {
          type: 'concept',
          title: 'push adds, pop removes',
          content:
            '`.push(value)` appends to the end; `.pop()` removes and **returns** the last item. Arrays declared with const can still be changed this way — the binding is stable, the contents are not.',
          language: 'javascript',
          code: `const stack = [];
stack.push('first');
stack.push('second');
console.log(stack);          // ['first', 'second']

const removed = stack.pop();
console.log(removed);        // 'second'
console.log(stack);          // ['first']`,
        },
        {
          type: 'concept',
          title: 'Indexes can also overwrite',
          content:
            'Assigning to an existing index replaces that item. Assigning beyond the end creates holes — prefer `push` for adding, and only overwrite indexes that already exist.',
          language: 'javascript',
          code: `const scores = [10, 20, 30];
scores[1] = 25;             // replaces 20
console.log(scores);        // [10, 25, 30]

scores[5] = 99;             // legal but creates empty slots: avoid
console.log(scores.length); // 6 — with holes at 3 and 4`,
        },
        {
          type: 'practice',
          title: 'Manage a shopping list',
          instructions: 'Complete the statements so the list grows and then shrinks correctly.',
          template: `const cart = ['apple'];

cart.{{adder}}('bread');            // cart: ['apple', 'bread']
console.log(cart.{{counter}});      // 2
const taken = cart.{{remover}}();   // removes 'bread'
console.log(taken);                 // 'bread'`,
          blanks: [
            { id: 'adder', answers: ['push'], hint: 'Appends to the end.' },
            { id: 'counter', answers: ['length'], hint: 'Property holding the item count.' },
            { id: 'remover', answers: ['pop'], hint: 'Removes and returns the last item.' },
          ],
          explanation:
            'push grows the array, length reports its size, and pop removes the last item and returns it.',
        },
        {
          type: 'concept',
          title: 'More array tools you will meet',
          content:
            'Beyond push and pop, three read-only tools come up constantly: `.indexOf(value)` tells you where an item lives (`-1` when missing), `.includes(value)` answers yes/no, and `.join(separator)` glues items into one string. None of them change the array.',
          language: 'javascript',
          code: `const skills = ['HTML', 'CSS', 'JavaScript'];

console.log(skills.indexOf('CSS'));      // 1
console.log(skills.includes('CSS'));     // true
console.log(skills.includes('Rust'));    // false
console.log(skills.join(' + '));         // 'HTML + CSS + JavaScript'`,
        },
        {
          type: 'playground',
          title: 'Grow and shrink a list',
          instructions:
            'Push more items, pop a few, and log the array between steps. Try cart.includes("tea") after removing it.',
          html: '',
          css: '',
          js: `const cart = ['apple', 'bread'];

cart.push('tea');
console.log(cart);
console.log('items:', cart.length);

console.log('first:', cart[0]);
console.log('removed:', cart.pop());
console.log(cart);

// Try: console.log(cart.join(', '));`,
        },
      ],
      takeaways: [
        'Arrays are ordered lists created with `[...]`',
        'Indexes start at 0; `arr[arr.length - 1]` is the last item',
        '`.length` always reflects the current item count',
        '`.push()` appends; `.pop()` removes and returns the last item',
        'Overwriting an existing index replaces that item',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What is the index of the first item in an array?',
          options: ['1', '0', '-1', 'It depends'],
          answer: 1,
          explanation: 'Indexing starts at zero.',
        },
        {
          id: 'q2',
          type: 'input',
          question: "Given const colors = ['red', 'green'], what does colors[1] evaluate to?",
          acceptedAnswers: ['green', "'green'", '"green"'],
          explanation: 'Index 1 is the second item: green.',
        },
        {
          id: 'q3',
          question: "What does ['a', 'b', 'c'][3] evaluate to?",
          options: ["'c'", "'a'", 'undefined', 'Error'],
          answer: 2,
          explanation: 'Valid indexes are 0-2; reading past the end gives undefined.',
        },
        {
          id: 'q4',
          question: 'What does arr[arr.length - 1] give you?',
          options: ['The first item', 'The last item', 'The item count', 'undefined always'],
          answer: 1,
          explanation: 'length minus one is the final index.',
        },
        {
          id: 'q5',
          type: 'input',
          question: 'Which method appends an item to the end of an array?',
          acceptedAnswers: ['push', '.push'],
          explanation: 'push adds to the end; pop removes from the end.',
        },
        {
          id: 'q6',
          question: 'What does const removed = [1, 2, 3].pop(); store in removed?',
          options: ['1', '2', '3', 'undefined'],
          answer: 2,
          explanation: 'pop removes the last item and returns it.',
        },
        {
          id: 'q7',
          question: 'const list = []; list.push("x"); list.push("y"); — what is list.length?',
          options: ['0', '1', '2', 'undefined'],
          answer: 2,
          explanation: 'Two pushes added two items.',
        },
        {
          id: 'q8',
          question: 'Can you push to an array declared with const?',
          options: [
            'No — const arrays are frozen',
            'Yes — const locks the binding, not the contents',
            'Only once',
            'Only empty arrays',
          ],
          answer: 1,
          explanation:
            'const prevents reassigning the name; changing the array contents is allowed.',
        },
        {
          id: 'q9',
          question: 'What does nums[1] = 50 do to [10, 20, 30]?',
          options: ['Appends 50', 'Replaces 20 with 50', 'Throws an error', 'Inserts 50 at the start'],
          answer: 1,
          explanation: 'Assigning to an existing index overwrites that slot: [10, 50, 30].',
        },
        {
          id: 'q10',
          question: 'Why avoid assigning beyond the end of an array (like arr[9] on a 2-item array)?',
          options: [
            'It throws immediately',
            'It creates empty holes and a misleading length',
            'It sorts the array',
            'It converts the array to a string',
          ],
          answer: 1,
          explanation: 'The length grows to 10 with undefined holes — a common source of confusion.',
        },
        {
          id: 'q11',
          question: 'Which is a valid array with mixed value types?',
          options: ["['Ada', 36, true]", "mixed['Ada' 36 true]", '(Ada, 36, true)', "array['Ada', 36]"],
          answer: 0,
          explanation: 'Arrays hold comma-separated values of any type inside square brackets.',
        },
        {
          id: 'q12',
          type: 'input',
          question: "Given const t = ['a', 'b', 'c'], write the expression that reads the last item using length.",
          acceptedAnswers: ['t[t.length-1]', 't[t.length - 1]', 't[t.length -1]', 't[t.length- 1]'],
          explanation: 'length is 3, so index 2 — the last item.',
        },
      ],
    },
    {
      id: 'loops',
      title: 'Loops: repeating work',
      summary: 'Repeat work with for, read every item with for...of, and loop while a condition holds.',
      minutes: 9,
      objectives: [
        'Write a for loop and explain its three parts',
        'Visit every item of an array with for...of',
        'Choose while for open-ended repetition',
      ],
      sections: [
        {
          type: 'text',
          content:
            'Computers shine at doing the same thing many times without complaint. A **loop** repeats a block of code — over a list of items, a count of numbers, or as long as some condition holds.',
        },
        {
          type: 'concept',
          title: 'The for loop counts for you',
          content:
            'A `for` loop has three parts separated by semicolons: a **start** (`let i = 0`), a **condition** (keep going while true), and a **step** (run after every round). This counts 0, 1, 2 — three rounds for a length of 3.',
          language: 'javascript',
          code: `for (let i = 0; i < 3; i = i + 1) {
  console.log(\`Round \${i}\`);
}
// Round 0
// Round 1
// Round 2

// i++ is shorthand for i = i + 1
for (let i = 0; i < 3; i++) {
  console.log(i);
}`,
        },
        {
          type: 'concept',
          title: 'Loops and arrays are a pair',
          content:
            'Combine a for loop with `.length` to visit every item. The counter doubles as the index, so you can read — or with indexes, overwrite — each element.',
          language: 'javascript',
          code: `const skills = ['HTML', 'CSS', 'JavaScript'];

for (let i = 0; i < skills.length; i++) {
  console.log(\`\${i + 1}. \${skills[i]}\`);
}
// 1. HTML
// 2. CSS
// 3. JavaScript`,
        },
        {
          type: 'concept',
          title: 'for...of visits items directly',
          content:
            'When you do not need the index, `for...of` reads cleaner: it hands you each item in turn, with no counter to manage or off-by-one to get wrong. Prefer it for plain visits; use a counted `for` when you need the position.',
          language: 'javascript',
          code: `const cart = ['apple', 'bread', 'tea'];

for (const item of cart) {
  console.log(item);
}
// apple
// bread
// tea

// totals need the index? keep a manual counter alongside
let total = 0;
const prices = [4, 3, 5];
for (const price of prices) {
  total = total + price;
}
console.log(total);   // 12`,
        },
        {
          type: 'concept',
          title: 'while repeats as long as needed',
          content:
            'A `while` loop has no built-in counter — it repeats while its condition stays true. Use it when you cannot know the number of rounds in advance. Always change something inside the body that moves the condition toward false, or the loop never ends.',
          language: 'javascript',
          code: `let cups = 3;

while (cups > 0) {
  console.log(\`\${cups} cups left\`);
  cups = cups - 1;   // without this line, the loop never stops
}
// 3 cups left
// 2 cups left
// 1 cups left`,
        },
        {
          type: 'concept',
          title: 'break and continue steer a loop',
          content:
            '`break` exits the loop immediately; `continue` skips to the next round. Use them sparingly — a loop whose exit is clear from its condition is easier to read.',
          language: 'javascript',
          code: `const numbers = [4, -2, 9, -7, 3];

for (const number of numbers) {
  if (number < 0) continue;   // skip negatives
  if (number > 5) break;      // stop at the first big number
  console.log(number);
}
// 4
// (9 is big, so the loop stops before reaching 3)`,
        },
        {
          type: 'concept',
          title: 'Loops build values, not just logs',
          content:
            'Loops are not only for printing — they **accumulate**. Start a variable before the loop, add to it inside, and use the result after. That shape (accumulate over a list) powers totals, joined strings, and later, building whole page sections from data.',
          language: 'javascript',
          code: `const rows = ['HTML', 'CSS', 'JavaScript'];

let listHtml = '<ul>';
for (const row of rows) {
  listHtml = listHtml + \`  <li>\${row}</li>\\n\`;
}
listHtml = listHtml + '</ul>';

console.log(listHtml);
// <ul>
//   <li>HTML</li>
//   <li>CSS</li>
//   <li>JavaScript</li>
// </ul>`,
        },
        {
          type: 'playground',
          title: 'Repeat work live',
          instructions:
            'Count with for, visit with for...of, and total prices. Change the arrays and watch every line re-run.',
          html: '',
          css: '',
          js: `const skills = ['HTML', 'CSS', 'JavaScript'];

for (let i = 0; i < skills.length; i++) {
  console.log((i + 1) + '. ' + skills[i]);
}

let total = 0;
const prices = [4, 3, 5];
for (const price of prices) {
  total = total + price;
}
console.log('total:', total);

// Try: for (const s of skills) { console.log(s.toUpperCase()); }`,
        },
      ],
      takeaways: [
        '`for (start; condition; step)` repeats a counted number of rounds; `i++` means add 1',
        'Loop over arrays with `i < arr.length` or read items directly with `for...of`',
        '`while` repeats while its condition holds — always move toward false inside',
        '`break` exits a loop; `continue` skips to the next round',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What are the three parts of a for loop header?',
          options: [
            'start, condition, step',
            'name, value, type',
            'if, else, end',
            'index, length, item',
          ],
          answer: 0,
          explanation: 'for (let i = 0; i < n; i++) — start, condition, step, separated by semicolons.',
        },
        {
          id: 'q2',
          question: 'How many times does for (let i = 0; i < 4; i++) run its body?',
          options: ['3', '4', '5', 'Forever'],
          answer: 1,
          explanation: 'i takes 0, 1, 2, 3 — four rounds.',
        },
        {
          id: 'q3',
          type: 'input',
          question: 'Which statement is shorthand for i = i + 1?',
          acceptedAnswers: ['i++', '++i', 'i += 1'],
          explanation: 'i++ (or ++i, or i += 1) increments by one.',
        },
        {
          id: 'q4',
          question: 'Which loop is best when you only need each item of an array, not its position?',
          options: ['for with counter', 'for...of', 'while', 'do...while'],
          answer: 1,
          explanation: 'for...of hands you each item directly — no index bookkeeping.',
        },
        {
          id: 'q5',
          type: 'input',
          question: 'Write the header (just the parentheses part) of a loop visiting indexes of arr.',
          acceptedAnswers: ['(let i = 0; i < arr.length; i++)', '(i=0; i<arr.length; i++)', '(let i=0; i<arr.length; i++)', '(let i = 0; i < arr.length; i = i + 1)'],
          explanation: 'Start at 0, continue while i < length, step by one.',
        },
        {
          id: 'q6',
          question: 'What happens if you forget cups = cups - 1 inside while (cups > 0)?',
          options: [
            'The loop runs once',
            'The condition never changes, so the loop never ends',
            'JavaScript throws an error',
            'The loop runs exactly three times',
          ],
          answer: 1,
          explanation: 'while loops need something inside the body that moves the condition toward false.',
        },
        {
          id: 'q7',
          question: 'What does break do inside a loop?',
          options: [
            'Skips to the next round',
            'Exits the loop immediately',
            'Restarts the loop',
            'Pauses execution until a click',
          ],
          answer: 1,
          explanation: 'break ends the whole loop; continue skips only the current round.',
        },
        {
          id: 'q8',
          question: 'What does continue do inside a loop?',
          options: [
            'Exits the loop immediately',
            'Skips the rest of the body and starts the next round',
            'Repeats the current round forever',
            'Ends the program',
          ],
          answer: 1,
          explanation: 'continue jumps to the next iteration.',
        },
        {
          id: 'q9',
          question: 'With const nums = [1, 2, 3], how many rounds does for (const n of nums) run?',
          options: ['2', '3', '4', 'Zero'],
          answer: 1,
          explanation: 'One round per item: three.',
        },
        {
          id: 'q10',
          type: 'input',
          question: 'What is logged last by for (let i = 0; i < 3; i++) { console.log(i); }?',
          acceptedAnswers: ['2'],
          explanation: 'The rounds log 0, 1, 2 — i stops at 2 because the condition is i < 3.',
        },
        {
          id: 'q11',
          question: 'Which loop fits "keep asking until the user types stop", when you cannot know the count?',
          options: ['for with a counter', 'for...of', 'while', 'Array.length'],
          answer: 2,
          explanation: 'while is for open-ended repetition.',
        },
        {
          id: 'q12',
          question: 'Can a for loop change array items while visiting them?',
          options: [
            'No, arrays are read-only in loops',
            'Yes — with the counter as an index you can assign: arr[i] = newValue',
            'Only with while loops',
            'Only the last item',
          ],
          answer: 1,
          explanation: 'The counter indexes the array, so arr[i] = ... overwrites that slot.',
        },
      ],
    },
    {
      id: 'objects',
      title: 'Objects: values with names',
      summary: 'Group related data as properties, read and update them with dot and bracket access.',
      minutes: 8,
      objectives: [
        'Create an object with named properties',
        'Read and update properties with dot and bracket notation',
        'Describe when an object fits better than an array',
      ],
      sections: [
        {
          type: 'text',
          content:
            'Arrays order values; **objects** name them. A user is not just "three values in a row" — it is a name, an email, and a joined date, each with a meaning. Objects group that data under one variable with readable labels.',
        },
        {
          type: 'concept',
          title: 'Curly braces create an object',
          content:
            'Write properties as `name: value` pairs separated by commas. The names (keys) are typically unquoted words in camelCase; the values can be anything — strings, numbers, booleans, arrays, even other objects.',
          language: 'javascript',
          code: `const user = {
  name: 'Ada',
  email: 'ada@example.com',
  age: 36,
  isAdmin: false,
};

console.log(user);   // { name: 'Ada', email: '...', age: 36, isAdmin: false }`,
        },
        {
          type: 'concept',
          title: 'Dot access reads and updates',
          content:
            '`object.property` reads a value; assigning to it updates or creates one. Reading a missing property gives `undefined` — a gentle miss rather than an error.',
          language: 'javascript',
          code: `const user = { name: 'Ada', age: 36 };

console.log(user.name);    // 'Ada'
console.log(user.email);   // undefined — no such property yet

user.email = 'ada@example.com';   // create it
user.age = 37;                    // update it
console.log(user.email, user.age);`,
        },
        {
          type: 'concept',
          title: 'Bracket access handles dynamic names',
          content:
            '`object["property"]` does the same job with a string — use it when the property name comes from a variable or contains special characters. Prefer dot access when the name is fixed and simple.',
          language: 'javascript',
          code: `const user = { name: 'Ada' };

const field = 'name';
console.log(user[field]);      // 'Ada' — the variable chooses the property
console.log(user['name']);     // 'Ada'
console.log(user.field);       // undefined — dot looks for a property named 'field'`,
        },
        {
          type: 'concept',
          title: 'Arrays and objects work together',
          content:
            'The most common data shape on the web is an **array of objects**: many records, each with named fields. Loop it with for...of and read each record with dot access.',
          language: 'javascript',
          code: `const users = [
  { name: 'Ada', age: 36 },
  { name: 'Grace', age: 45 },
];

for (const user of users) {
  console.log(\`\${user.name} is \${user.age}\`);
}
// Ada is 36
// Grace is 45`,
        },
        {
          type: 'concept',
          title: 'Choosing between array and object',
          content:
            'Ask: is this a **list of similar things** (use an array) or **one thing with named attributes** (use an object)? A cart is an array of items; each item is an object with name, price, and quantity.',
          language: 'javascript',
          code: `// one thing with named attributes -> object
const item = { name: 'Tea', price: 3.5, quantity: 2 };

// list of similar things -> array (of objects)
const cart = [
  { name: 'Tea', price: 3.5, quantity: 2 },
  { name: 'Mug', price: 6, quantity: 1 },
];`,
        },
        {
          type: 'concept',
          title: 'Objects can hold functions too',
          content:
            'A property whose value is a function is called a **method** — behaviour attached to data. `user.speak()` calls it like any function. This is the seed of everything from array methods (`skills.push`) to full objects in frameworks.',
          language: 'javascript',
          code: `const dog = {
  name: 'Rex',
  speak() {
    return \`\${this.name} says woof\`;
  },
};

console.log(dog.speak());   // Rex says woof

// The array methods you know are methods too:
const skills = ['HTML', 'CSS'];
console.log(skills.join(' + '));   // 'HTML + CSS'`,
        },
        {
          type: 'playground',
          title: 'Group data with objects',
          instructions:
            'Read and update properties, then loop the array of objects. Try adding a new property with dot assignment.',
          html: '',
          css: '',
          js: `const user = { name: 'Ada', age: 36 };

console.log(user.name);
user.age = 37;
console.log(user);

const users = [
  { name: 'Ada', age: 36 },
  { name: 'Grace', age: 45 },
];

for (const person of users) {
  console.log(person.name + ' is ' + person.age);
}

// Try: user.city = 'London';  console.log(user.city);`,
        },
      ],
      takeaways: [
        'Objects store named properties: `{ name: value, ... }`',
        '`.property` reads and writes; a missing property reads as `undefined`',
        '`object["key"]` works with dynamic names; prefer dots for fixed names',
        'The classic web data shape is an array of objects',
        'Arrays for lists of similar things; objects for one thing with named attributes',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Which brackets create an object?',
          options: ['Square [ ]', 'Curly { }', 'Round ( )', 'Angle < >'],
          answer: 1,
          explanation: 'Objects are created with curly braces; arrays with square brackets.',
        },
        {
          id: 'q2',
          question: 'How do you read the name property of an object stored in user?',
          options: ['user->name', 'user.name', 'user::name', 'name(user)'],
          answer: 1,
          explanation: 'Dot access reads properties.',
        },
        {
          id: 'q3',
          type: 'input',
          question: 'What does reading a property that does not exist return?',
          acceptedAnswers: ['undefined'],
          explanation: 'Missing properties read as undefined instead of throwing.',
        },
        {
          id: 'q4',
          question: 'Given const user = { name: "Ada" }, what does user.age = 36 do?',
          options: [
            'Throws an error — objects are frozen',
            'Creates the age property with value 36',
            'Overwrites name',
            'Nothing — properties must exist first',
          ],
          answer: 1,
          explanation: 'Assigning to a new property name creates it.',
        },
        {
          id: 'q5',
          question: 'When is bracket access user[field] required instead of user.field?',
          options: [
            'Never',
            'When the property name comes from a variable at runtime',
            'Only for numbers',
            'Only inside loops',
          ],
          answer: 1,
          explanation:
            'user.field literally looks for a property named "field"; brackets evaluate the variable.',
        },
        {
          id: 'q6',
          type: 'input',
          question: "Given const user = { score: 10 }, write the update that doubles the score using dot access and *=",
          acceptedAnswers: ['user.score*=2', 'user.score *= 2'],
          explanation: '*= multiplies and assigns: user.score becomes 20.',
        },
        {
          id: 'q7',
          question: 'What is the most common data shape returned by web APIs?',
          options: ['A single string', 'An array of objects', 'One giant object with numbered keys', 'HTML text'],
          answer: 1,
          explanation: 'Lists of records — array of objects — is the dominant shape.',
        },
        {
          id: 'q8',
          question: 'Should a shopping cart be an array or an object?',
          options: [
            'An array — it is a list of similar items',
            'An object — it has a total',
            'A string',
            'A boolean',
          ],
          answer: 0,
          explanation:
            'The cart is a list of items (each item being an object); arrays model lists.',
        },
        {
          id: 'q9',
          question: 'Given users = [{ name: "Ada" }, { name: "Grace" }], what does users[0].name give?',
          options: ["'Ada'", "'Grace'", 'undefined', 'Error'],
          answer: 0,
          explanation: 'Index into the array first, then dot into the object.',
        },
        {
          id: 'q10',
          question: 'Which object property name follows convention?',
          options: ['First-Name', 'first_name', 'firstName', 'FIRSTNAME'],
          answer: 2,
          explanation: 'camelCase applies to object keys just like variables.',
        },
        {
          id: 'q11',
          type: 'input',
          question: 'Write bracket access that reads the property stored in variable key from obj.',
          acceptedAnswers: ['obj[key]', 'obj[ key ]'],
          explanation: 'Brackets evaluate the expression inside them.',
        },
        {
          id: 'q12',
          question: 'Can object values be arrays or other objects?',
          options: ['No, only strings', 'Yes — values can be any type', 'Only numbers and strings', 'Only inside arrays'],
          answer: 1,
          explanation: 'Properties hold any value: strings, numbers, booleans, arrays, even other objects.',
        },
      ],
    },
    {
      id: 'the-dom',
      title: 'JavaScript meets the page: the DOM',
      summary: 'Select elements, change their text and styles, and react to clicks and typing.',
      minutes: 10,
      objectives: [
        'Select elements with querySelector',
        'Change text, HTML, and styles from code',
        'Run code in response to events with addEventListener',
      ],
      sections: [
        {
          type: 'text',
          content:
            'This is where JavaScript leaves the console and touches your page. The browser turns your HTML into a live object tree called the **DOM** (Document Object Model) — and JavaScript can read and change every part of it while the page runs.',
        },
        {
          type: 'concept',
          title: 'querySelector finds elements like CSS does',
          content:
            '`document.querySelector` takes any CSS selector and returns the first matching element — or `null` when nothing matches. This one function replaces a whole zoo of older lookup methods.',
          language: 'javascript',
          code: `const heading = document.querySelector('h1');          // first h1
const button = document.querySelector('#save-btn');    // by id
const items = document.querySelectorAll('li');         // ALL matches

console.log(heading);        // the element object (or null)
console.log(items.length);   // how many matched`,
        },
        {
          type: 'concept',
          title: 'Change text and styles from code',
          content:
            'Elements are objects with properties: `.textContent` sets plain text, `.classList` manages CSS classes, and `.style` writes inline styles. Change the DOM and the page updates instantly.',
          language: 'javascript',
          code: `const heading = document.querySelector('h1');
heading.textContent = 'Hello from JavaScript!';

heading.classList.add('active');       // adds a CSS class
heading.style.color = 'hotpink';       // inline style — use classes when you can

const box = document.querySelector('.box');
box.textContent = \`Updated at \${new Date().toLocaleTimeString()}\`;`,
        },
        {
          type: 'concept',
          title: 'Events: code that waits for the user',
          content:
            '`addEventListener(event, function)` tells the browser: "when this happens, run this function." The function is a **callback** — you hand it over and the browser calls it at the right moment. Nothing happens until the user acts.',
          language: 'javascript',
          code: `const button = document.querySelector('#save-btn');

button.addEventListener('click', function () {
  console.log('Button clicked!');
});

// arrow-function style, same meaning
button.addEventListener('click', () => console.log('clicked'));`,
        },
        {
          type: 'concept',
          title: 'Read input while the user types',
          content:
            'Input elements have a `.value` property (always a string!). Listen for `input` events to react to every keystroke — this is the engine behind live search and character counters.',
          language: 'javascript',
          code: `const nameInput = document.querySelector('#name-input');
const greeting = document.querySelector('#greeting');

nameInput.addEventListener('input', () => {
  const value = nameInput.value;   // always a string
  greeting.textContent = value ? \`Hi, \${value}!\` : 'Type your name…';
});`,
        },
        {
          type: 'concept',
          title: 'The pattern behind every interactive page',
          content:
            'Select an element, listen for an event, read the current state, update the page. Every framework you will ever meet — React included — automates some slice of this loop. Learn it by hand once and frameworks become things to appreciate rather than magic.',
          language: 'javascript',
          code: `const counter = document.querySelector('#counter');
const plusBtn = document.querySelector('#plus');

let clicks = 0;

plusBtn.addEventListener('click', () => {
  clicks = clicks + 1;               // 1. update state
  counter.textContent = clicks;      // 2. render it
});`,
        },
        {
          type: 'practice',
          title: 'Wire up a counter',
          instructions:
            'Complete the code so each click increments the counter and shows it on the page.',
          template: `const button = document.querySelector('#plus');
const display = document.querySelector('#counter');

let clicks = 0;

button.addEventListener('{{eventName}}', () => {
  clicks = clicks {{plus}} 1;
  display.{{property}} = clicks;
});`,
          blanks: [
            { id: 'eventName', answers: ['click'], hint: 'The event fired when a button is pressed.' },
            { id: 'plus', answers: ['+'], hint: 'One character; increases the count.' },
            { id: 'property', answers: ['textContent', 'innerText'], hint: 'Property holding the visible text of an element.' },
          ],
          explanation:
            'addEventListener("click", ...) runs the callback on every click; updating state then rendering it is the core interactive pattern.',
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'This site sandboxes scripts',
          content:
            'The live previews in this course run with JavaScript disabled for safety. To try DOM code for real, paste it into the Console on any page — or build a tiny `index.html` with a `<script src="app.js" defer></script>` at the end of the body.',
        },
        {
          type: 'text',
          content:
            '**A word on real pages.** In the playground above, everything is wired for you. In a real project the same three pieces live in separate files: an `index.html` with the markup, a `styles.css` linked in the head, and an `app.js` loaded with `defer` at the end of the body — the exact trio from the HTML track\u2019s full-page lesson. Keep the three roles in your head (structure, style, behavior) and the playground maps one-to-one onto real projects.',
        },
        {
          type: 'playground',
          title: 'Build an interactive counter',
          instructions:
            'This playground has all three languages, each on its own tab. Switch to the Page tab, click the button, and watch the counter. Then edit the JS, CSS, or HTML and see it live.',
          html: `<h1 id="title">Click the button</h1>
<button id="plus">Click me</button>
<p id="counter">0 clicks</p>`,
          css: `body {
  font-family: sans-serif;
  padding: 24px;
}

button {
  padding: 8px 16px;
  font-size: 16px;
  cursor: pointer;
}

#counter {
  color: #0f766e;
  font-weight: bold;
}`,
          js: `const button = document.querySelector('#plus');
const counter = document.querySelector('#counter');

let clicks = 0;

button.addEventListener('click', () => {
  clicks = clicks + 1;
  counter.textContent = clicks + ' clicks';
  console.log('clicked!', clicks);
});`,
        },
      ],
      takeaways: [
        'The DOM is the live object tree of the page; JavaScript can change any of it',
        '`document.querySelector` finds elements with CSS selectors (null when none match)',
        '`.textContent`, `.classList`, and `.style` change what the user sees',
        '`addEventListener("click" | "input", callback)` runs your function when events happen',
        'The core pattern: select, listen, update state, render',
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What is the DOM?',
          options: [
            'A CSS framework',
            'The live object tree the browser builds from your HTML',
            'A JavaScript library you install',
            'The browser console',
          ],
          answer: 1,
          explanation: 'The browser parses HTML into objects JavaScript can read and change.',
        },
        {
          id: 'q2',
          type: 'input',
          question: 'Write the method that finds the first element matching a CSS selector.',
          acceptedAnswers: ['queryselector', 'document.querySelector', 'querySelector'],
          explanation: 'document.querySelector takes a CSS selector and returns the first match.',
        },
        {
          id: 'q3',
          question: 'What does querySelector return when nothing matches?',
          options: ['An empty element', 'null', 'undefined', 'It throws an error'],
          answer: 1,
          explanation: 'null is the signal that no element matched.',
        },
        {
          id: 'q4',
          question: 'Which property sets the plain text of an element?',
          options: ['.inner', '.text', '.textContent', '.value'],
          answer: 2,
          explanation: 'textContent replaces the visible text content.',
        },
        {
          id: 'q5',
          question: 'What does addEventListener("click", callback) do?',
          options: [
            'Runs the callback immediately once',
            'Registers the callback to run every time the click event happens',
            'Simulates a click',
            'Removes all click handlers',
          ],
          answer: 1,
          explanation: 'The callback waits; the browser invokes it on each matching event.',
        },
        {
          id: 'q6',
          type: 'input',
          question: 'Which event fires on every keystroke in a text input?',
          acceptedAnswers: ['input'],
          explanation: 'The input event fires as the value changes — the engine of live search.',
        },
        {
          id: 'q7',
          question: 'What type is the value of an input element\u2019s .value property?',
          options: ['number', 'string', 'boolean', 'It depends on the input type'],
          answer: 1,
          explanation:
            '.value is always a string — convert with Number() before arithmetic.',
        },
        {
          id: 'q8',
          question: 'Which selector finds the element with id="save-btn"?',
          options: ["querySelector('save-btn')", "querySelector('#save-btn')", "querySelector('.save-btn')", "querySelector('button save-btn')"],
          answer: 1,
          explanation: 'IDs are selected with a # prefix, exactly as in CSS.',
        },
        {
          id: 'q9',
          question: 'What is the difference between querySelector and querySelectorAll?',
          options: [
            'None',
            'querySelector returns the first match; querySelectorAll returns all matches',
            'querySelectorAll is faster',
            'querySelector only works with ids',
          ],
          answer: 1,
          explanation: 'All returns a list (a NodeList) of every match.',
        },
        {
          id: 'q10',
          question: 'In the counter pattern, why update the variable first and the page second?',
          options: [
            'It is required by the browser',
            'State is the source of truth; the page is a view of that state',
            'The DOM updates itself anyway',
            'Order does not matter at all',
          ],
          answer: 1,
          explanation:
            'Keeping one source of truth and rendering from it prevents the page and your data from disagreeing.',
        },
        {
          id: 'q11',
          question: 'What is a callback?',
          options: [
            'A function you hand to other code to be called later',
            'A function that calls itself',
            'An error from a failed call',
            'A CSS class',
          ],
          answer: 0,
          explanation:
            'addEventListener stores your function and calls it when the event fires.',
        },
        {
          id: 'q12',
          type: 'input',
          question: 'Write the event name for reacting to a button press.',
          acceptedAnswers: ['click'],
          explanation: 'Buttons (and most elements) fire the click event.',
        },
      ],
    },
  ],
}
