# Restart Required to Update: The Honest One-Line Popup

[![make.fun](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/KarinAryani/restart-required-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/KarinAryani/restart-required-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

One line for
[make.fun's "Restart Required to Update: The Honest One-Line Popup" bounty](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7):
the "restart required to install updates" notification, rewritten as
brutally honest and as painfully funny as possible, in at most 199 characters.

## The line

> Restart required to install updates. Your 40 unsaved tabs close now — the resignation letter, the invoice, the tab open since March. All so we can move one icon. [Restart now] [Lie to me later]

193 characters, one line. The popup talks in its own voice: it announces
the restart, names exactly what dies with it — the resignation letter,
the unpaid invoice, the tab open since March — and confesses the update's
whole payoff is moving one icon. The joke lands on the last words, and
the sting is the part everyone who has ever lost work to an update
recognises. The fake buttons offer the only choice the popup ever really
gives: now, or a lie about later.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`:

```sh
node main.ts --output out
cat out/entry.txt
```

The program refuses to write anything outside the gate: it checks the
line is one non-blank line of 1–199 characters before writing.
