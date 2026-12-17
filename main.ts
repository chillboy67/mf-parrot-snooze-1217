// The Funniest Excuse for Being Late to Work — one line, sayable to a manager.
const line =
  "Sorry I'm late — my neighbour's parrot learned my alarm sound and has been snoozing me for sport all week.";

// Self-check: exactly one line, short enough to say out loud (108 chars).
if (line.includes("\n")) throw new Error("must be one line");
if (line.length > 140) throw new Error(`too long: ${line.length} chars`);

console.log(line);
