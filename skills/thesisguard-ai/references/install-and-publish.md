# Installation and publication
## Claude app (web or desktop)
Enable code execution and file creation, open Plugins > Add > Upload plugin, choose the ZIP, and turn the skill on. Some organizations use Customize > Skills.
## Claude Code
Place the folder so that SKILL.md is at `~/.claude/skills/thesisguard-ai/SKILL.md`.
## Skills.sh
Add a license of your choice; put the folder in a public GitHub repository under `skills/`; run `npx skills add . --list`; after pushing, test `npx skills add OWNER/REPO --skill thesisguard-ai`. Listing is reported by community documentation to follow CLI installs; check the current rules.
## Limitations
No plagiarism database or AI-authorship detection. No automated scripts. Source verification needs web search or the source text. Layout in scans or pasted text cannot be measured. No university guideline is bundled. Progress persists only with storage or a saved file. It does not replace supervisors, examiners or ethics boards.
