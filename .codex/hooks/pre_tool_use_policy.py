#!/usr/bin/env python3
"""Codex の tool 実行前に危険操作を検知する hooks."""

from __future__ import annotations

import json
import re
import sys
from typing import Any


DENY_COMMAND_PATTERNS = [
    (re.compile(r"\brm\s+-rf\b"), "rm -rf は破壊的なため、ユーザー承認なしでは実行しないでください。"),
    (re.compile(r"\bgit\s+reset\s+--hard\b"), "git reset --hard は既存変更を失うため禁止です。"),
    (re.compile(r"\bgit\s+checkout\s+--\b"), "git checkout -- は既存変更を戻すため禁止です。"),
    (re.compile(r"\bgit\s+push\b.*\b(origin\s+)?(main|master)\b"), "main/master への直接 push は禁止です。"),
    (re.compile(r"\bgit\s+push\b.*\$\("), "push コマンド内のコマンド置換は危険です。ブランチ名を明示してください。"),
    (re.compile(r"\bprisma\s+migrate\s+reset\b"), "prisma migrate reset は破壊的な DB 操作のため禁止です。"),
    (re.compile(r"\bnpx\s+prisma\s+migrate\s+reset\b"), "npx prisma migrate reset は破壊的な DB 操作のため禁止です。"),
]

DENY_PATH_PATTERNS = [
    (re.compile(r"(^|/)\.env(\.|$)"), ".env ファイルは編集・参照しないでください。"),
    (re.compile(r"(^|/)secrets/"), "secrets 配下は編集・参照しないでください。"),
    (re.compile(r"(^|/)\.git/"), ".git 配下は直接編集しないでください。"),
    (re.compile(r"(^|/)node_modules/"), "node_modules 配下は直接編集しないでください。"),
    (re.compile(r"(^|/)package-lock\.json$"), "このテンプレートは pnpm 前提のため package-lock.json は編集しないでください。"),
]


def read_payload() -> dict[str, Any]:
    try:
        return json.load(sys.stdin)
    except json.JSONDecodeError:
        return {}


def deny(message: str) -> None:
    print(
        json.dumps(
            {
                "hookSpecificOutput": {
                    "hookEventName": "PreToolUse",
                    "permissionDecision": "deny",
                    "permissionDecisionReason": message,
                }
            },
            ensure_ascii=False,
        )
    )
    sys.exit(0)


def extract_text(payload: dict[str, Any]) -> str:
    tool_input = payload.get("tool_input")
    if not isinstance(tool_input, dict):
        return json.dumps(payload, ensure_ascii=False)

    values: list[str] = []
    for key in ("cmd", "command", "workdir", "path", "file_path"):
        value = tool_input.get(key)
        if isinstance(value, str):
            values.append(value)

    # パッチ本文やドキュメント内の危険コマンド例を、実行コマンドとして誤検知しない。
    # Codex が実際に実行する shell 文字列は cmd/command に入る想定。
    return "\n".join(values)


def main() -> None:
    payload = read_payload()
    text = extract_text(payload)

    if text.startswith("*** Begin Patch"):
        return

    for pattern, message in DENY_COMMAND_PATTERNS:
        if pattern.search(text):
            deny(message)

    for pattern, message in DENY_PATH_PATTERNS:
        if pattern.search(text):
            deny(message)


if __name__ == "__main__":
    main()
