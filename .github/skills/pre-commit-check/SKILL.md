---
name: pre-commit-check
description: Run tests and review the working tree for unsafe or sensitive changes before suggesting a commit message. Never commit automatically.
---

# Pre-commit check

Before suggesting a commit:

1. Run `npm test`.
2. Run `git diff` and review every changed line.
3. Search changed JavaScript and HTML files for `innerHTML`.
4. Search changed files for API keys, tokens, credentials, private data, and personal data.
5. Summarize test results and any findings from the diff and security review.
6. Suggest a concise commit message based on the actual changes.
7. Include an AI attribution line in the suggested commit message:
   `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`

Do not create a commit or run `git commit`. Leave the commit for the user.
