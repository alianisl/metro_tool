import sys

source = open(sys.argv[1], encoding="utf-8").read()

result = []
depth = 0
in_string = False
escaped = False
needs_indent = True

for char in source:
    if in_string:
        result.append(char)
        if escaped:
            escaped = False
        elif char == "\\":
            escaped = True
        elif char == '"':
            in_string = False
        continue

    if char == '"':
        if needs_indent:
            result.append("  " * depth)
            needs_indent = False
        in_string = True
        result.append(char)

    elif char in " \t\r\n":
        continue

    elif char in "{[":
        if needs_indent:
            result.append("  " * depth)
            needs_indent = False
        result.append(char)
        depth += 1
        result.append("\n")
        needs_indent = True

    elif char in "}]":
        depth -= 1
        if result and result[-1] not in "{[":
            if not needs_indent:
                result.append("\n")
            result.append("  " * depth)
        result.append(char)
        needs_indent = False

    elif char == ",":
        result.append(char)
        result.append("\n")
        needs_indent = True

    elif char == ":":
        result.append(": ")

    else:
        if needs_indent:
            result.append("  " * depth)
            needs_indent = False
        result.append(char)

with open(sys.argv[2], "w", encoding="utf-8", newline="\n") as f:
    f.write("".join(result) + "\n")
