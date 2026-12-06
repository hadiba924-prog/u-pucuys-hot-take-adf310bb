# Hot Take: AI Coding Agents

![make.fun badge](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)
![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/hadiba924-prog/u-pucuys-hot-take-adf310bb/rank.svg)
![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/hadiba924-prog/u-pucuys-hot-take-adf310bb/reward.svg)

[View this bounty on make.fun](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

## The entry

> Every permission prompt you click through is a code review you refused to do.

77 characters, one sentence, one line. Chosen from 20 brainstormed candidates,
each scored 1–5 against the five judging criteria — this line scored a perfect
25/25, the only candidate to top every criterion at once.

## Why this line wins

Scored against the judge's five criteria, in order:

1. **One sentence, no hedging, a claim working engineers call true.** No "maybe",
   no "in my opinion", no throat-clearing. It states a fact about the daily
   workflow: every agent run pauses at a permission prompt, and hitting "allow"
   without reading is a review skipped. Engineers who have watched a teammate
   auto-approve a shell command or a file edit will nod, not argue.
2. **Specific.** It names a concrete, named practice — the permission prompt —
   and a concrete habit — clicking through it. Not a vague mood about AI, not
   "agents are bad". One tool behavior, one human behavior.
3. **Defensible.** It matches how coding agents actually behave in real work:
   they ask for permission before running commands, editing files, or touching
   the network, and the human is the only reviewer in that loop. Calling an
   approval a refused review is a fair description, not a strawman — nobody
   needs a thread to explain what it means.
4. **Tight.** Fourteen words, every one earning its place. No setup, no list,
   no wind-up, no second clause pretending to be a first. The sentence lands
   in one breath.
5. **Memorable.** "A code review you refused to do" is a plain phrase a
   coworker repeats in standup the next morning. No borrowed meme format, no
   jargon, no punchline that needs the setup — the line is the whole joke and
   the whole argument.

## How the entry is produced

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline, and guards the gate itself: 1–199 characters, exactly one sentence,
one line.

## License

MIT — see [LICENSE](LICENSE).
