#!/usr/bin/env python3
"""Codex の編集後に Prettier / ESLint を実行する hooks."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from typing import Any


FORMAT_EXTENSIONS = {".ts", ".tsx", ".js", ".jsx", ".json", ".css", ".md"}
LINT_EXTENSIONS = {".ts", ".tsx", ".js", ".jsx"}


def read_payload() -> dict[str, Any]:
    try:
        return json.load(sys.stdin)
    except json.JSONDecodeError:
        return {}


def find_path(payload: dict[str, Any]) -> Path | None:
    tool_input = payload.get("tool_input")
    if not isinstance(tool_input, dict):
        return None

    for key in ("file_path", "path"):
        value = tool_input.get(key)
        if isinstance(value, str):
            return Path(value)
    return None


def run(command: list[str]) -> str:
    result = subprocess.run(
        command,
        check=False,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    if result.returncode == 0:
        return ""
    return result.stdout.strip()


def main() -> None:
    file_path = find_path(read_payload())
    if file_path is None or not file_path.exists() or not Path("package.json").exists():
        return

    messages: list[str] = []
    suffix = file_path.suffix

    if suffix in FORMAT_EXTENSIONS:
        output = run(["npx", "prettier", "--write", str(file_path)])
        if output:
            messages.append(f"Prettier: {output}")

    if suffix in LINT_EXTENSIONS:
        output = run(["npx", "eslint", "--fix", str(file_path)])
        if output:
            messages.append(f"ESLint: {output}")

    if messages:
        print(
            json.dumps(
                {
                    "hookSpecificOutput": {
                        "hookEventName": "PostToolUse",
                        "additionalContext": "\n".join(messages),
                    }
                },
                ensure_ascii=False,
            )
        )


if __name__ == "__main__":
    main()
