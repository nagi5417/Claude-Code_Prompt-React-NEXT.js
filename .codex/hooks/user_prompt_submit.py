#!/usr/bin/env python3
"""ユーザープロンプト投入時に Codex 用の作業前確認を促す hooks."""

from __future__ import annotations

import json


MESSAGE = (
    "Codex 作業前確認: AGENTS.md、docs/ai/common-rules.md、"
    "tasks/lessons.md を必要に応じて確認し、実装前に既存構成を探索してください。"
)


def main() -> None:
    print(
        json.dumps(
            {
                "hookSpecificOutput": {
                    "hookEventName": "UserPromptSubmit",
                    "additionalContext": MESSAGE,
                }
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
