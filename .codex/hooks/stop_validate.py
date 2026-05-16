#!/usr/bin/env python3
"""Stop 時に軽い状態確認を行う hooks."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path


def main() -> None:
    reminders: list[str] = []

    if Path("package.json").exists():
        result = subprocess.run(
            ["npx", "tsc", "--noEmit"],
            check=False,
            text=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
        )
        if result.returncode == 0:
            reminders.append("npx tsc --noEmit: OK")
        else:
            reminders.append("npx tsc --noEmit: エラーがあります。出力を確認して修正してください。")
            reminders.append(result.stdout.strip()[:4000])
    else:
        reminders.append(
            "package.json がないため、コード系検証ではなく Markdown / JSON / TOML の構文整合性を確認してください。"
        )

    git_status = subprocess.run(
        ["git", "status", "--short"],
        check=False,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
    )
    if git_status.stdout.strip():
        reminders.append("未コミット変更があります。完了報告では変更ファイルと検証結果を明記してください。")

    print(
        json.dumps(
            {
                "hookSpecificOutput": {
                    "hookEventName": "Stop",
                    "additionalContext": "\n".join(reminders),
                }
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
