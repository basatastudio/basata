# Basata

**The tools Basata Studio uses to solve brand problems. Yours, free.**

Score your brand, find what is wrong, fix it. By hand, or with your AI.

> A brand is simple when a customer can say what you are in one sentence, and it is the same sentence every time.

*Basata* is the Arabic word for simplicity, بساطة.

## Start here

| | Tool | What you get |
|---|---|---|
| 1 | [The Basata score](https://kit.basata.studio/score/) | Your brand out of 100 in about 20 minutes, and what to fix first |
| 2 | [One line](https://kit.basata.studio/line/) | Three questions, and the sentence that says what you do |
| 3 | [Name tester](https://kit.basata.studio/name/) | How strangers will say, spell and type your name, and whether to rescue it or rename |
| 4 | [Customer picker](https://kit.basata.studio/customer/) | The one kind of customer your brand should speak to first |
| 5 | [Colour check](https://kit.basata.studio/colours/) | How many colours you really use, which pairs people can read, what colour-blind customers see |
| 6 | [Small logo test](https://kit.basata.studio/logo/) | Your logo at 16 pixels, in one colour and from across the street |
| 7 | [Font pair tester](https://kit.basata.studio/fonts/) | Your two fonts on a sign, a post and an invoice, and whether they work together |
| 8 | [Word cutter](https://kit.basata.studio/words/) | Your bio or homepage with the empty words marked, and how much to cut |
| 9 | [Brand sheet](https://kit.basata.studio/sheet/) | Your whole brand on one page, to print or save as PDF |
| 10 | [Fix-it kits](kits/README.md) | The fix for each of the eight most common brand problems |
| 11 | [Basata it](skill/basata-it/SKILL.md) | The whole toolkit inside your AI, in one step |

Every tool runs in your browser. Nothing you type leaves your device.

---

## The Basata method

Every tool here follows the same four steps.

| | Step | In one line |
|---|---|---|
| 1 | [Decide](method/1-decide.md) | Choose the one thing you stand for, and what you will not be |
| 2 | [Design](method/2-design.md) | Give the decision a form in the fewest parts |
| 3 | [Remove](method/3-remove.md) | Take away everything that competes with it |
| 4 | [Refine](method/4-refine.md) | Sharpen what is left until it reads the same everywhere |

Ten [principles](principles.md) sit under every step.

## Fix a problem now

Pick what is wrong and open its kit. Each one scores the problem, gives the fix and a prompt for your AI.

| Problem | Kit |
|---|---|
| Nobody gets what we do | [Open](kits/01-nobody-gets-what-we-do.md) |
| Too many messages | [Open](kits/02-too-many-messages.md) |
| A weak or confusing name | [Open](kits/03-weak-name.md) |
| The logo fails small | [Open](kits/04-logo-fails-small.md) |
| Too many colours | [Open](kits/05-too-many-colours.md) |
| Looks different everywhere | [Open](kits/06-looks-different-everywhere.md) |
| It looks cheap | [Open](kits/07-looks-cheap.md) |
| Looks like everyone else | [Open](kits/08-looks-like-competitors.md) |

## Use it in two minutes

**With an AI: install Basata it in one step**

| Where | One step |
|---|---|
| Claude app | Download [basata-it.skill](https://basata.studio/basata-it.skill), then add it in Settings, Capabilities, Skills |
| Claude Code | `curl -fsSL https://raw.githubusercontent.com/basatastudio/basata/main/install.sh \| sh` |
| Cursor | In your project: `curl -fsSL https://raw.githubusercontent.com/basatastudio/basata/main/install.sh \| sh -s cursor` |
| ChatGPT, Gemini, any other | Paste [`skill/basata-it/SKILL.md`](skill/basata-it/SKILL.md) into the chat |

Then say: *Basata it.* Give it your website, your brief or your design.

**By hand**

1. Fill in [`templates/one-page-strategy.md`](templates/one-page-strategy.md).
2. Run the [simplicity test](method/4-refine.md#the-test).
3. Use [`templates/identity-checklist.md`](templates/identity-checklist.md) before anything ships.

## What is inside

```
score/       The Basata score: ten checks, a score out of 100
line/        One line: the sentence that says what you do
name/        Name tester: say it, spell it, find it
customer/    Customer picker: the one customer to speak to first
colours/     Colour check: count, contrast, colour-blind view
logo/        Small logo test: your logo at 16 pixels
fonts/       Font pair tester: two fonts on a sign, a post and an invoice
words/       Word cutter: empty words and what to cut
sheet/       Brand sheet: your brand on one page
assets/      What the tools share
kits/        Fix-it kits for the eight most common brand problems
method/      The four steps, with questions and tests
principles   The ten rules
skill/       Basata it: a drop-in AI skill for strategy, design and review
prompts/     Copy-paste prompts: audit, naming, positioning, identity, review
templates/   Brief, one-page strategy, identity checklist, guideline
report/      How a Basata brand review is structured
install.sh   One-step install of the skill
```

## The test

Ask three customers what your business is.
If they give you the same sentence, your brand is simple.

---

Made by [Basata Studio](https://basata.studio), a brand strategy and design studio.
Free to use and adapt under [CC BY 4.0](LICENSE). Credit: *Basata method, Basata Studio, basata.studio*
