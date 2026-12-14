# Basata

**Basata** is the Arabic word for simplicity, بساطة.
It is also a way to build brands: decide one thing, design it in the fewest parts, remove what competes with it, refine what is left.

This repository is the Basata method, open. Use it with your own hands, or hand it to your AI.

> A brand is simple when a customer can say what you are in one sentence, and it is the same sentence every time.

---

## The method

| | Step | In one line |
|---|---|---|
| 1 | [Decide](method/1-decide.md) | Choose the one thing you stand for, and what you will not be |
| 2 | [Design](method/2-design.md) | Give the decision a form in the fewest parts |
| 3 | [Remove](method/3-remove.md) | Take away everything that competes with it |
| 4 | [Refine](method/4-refine.md) | Sharpen what is left until it reads the same everywhere |

Then read [the principles](principles.md): ten rules that sit under every step.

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
