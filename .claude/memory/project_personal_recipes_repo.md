---
name: project_personal_recipes_repo
description: "Ben's personal recipe repo — location, format rules, how AI should add recipes"
metadata: 
  node_type: memory
  type: project
  originSessionId: 3c699c6d-eb09-4082-b7db-2e7e56634eac
  modified: 2026-09-27T05:23:23.285Z
---

Ben keeps personal cooking/baking recipes in `~/Github/recipes`, pushed to https://github.com/kenkoshaw/recipes (personal GitHub account **kenkoshaw**, private as of 2026-09-27 — not the work account).

**Format contract:** README.md has an "Instructions for AI" section — always read and follow it when adding/updating recipes. Key rules: one MD file per recipe in `bread/`, `breakfast/`, `dinner/`, or `dessert/`; all quantities in grams; grams restated inline in every method step; source URL in frontmatter; Tips section for AI suggestions actually used; dated Adjustment Log entry for every change (never silently change quantities).

**How to apply:** recipe requests → write file following README template, commit + push to main. Website plan: flip repo public + enable GitHub Pages when Ben asks.

**Downloads intake:** recipes from Claude chat land in `~/Downloads` named `recipe-<kebab-title>.md` with mandatory `category:` frontmatter (bread/breakfast/dinner/dessert = destination folder). When Ben says "file the recipe(s) in downloads" (or similar): scan `~/Downloads` for `recipe-*.md` or `.md` with `category:` frontmatter, reformat to template if needed, rename to kebab title, move to category folder, add to README Index, commit + push, delete Downloads copy. Full steps in repo README "Intake from Downloads".
