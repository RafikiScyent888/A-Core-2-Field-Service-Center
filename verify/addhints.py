#!/usr/bin/env python3
"""Insert a `hint:` field into named faults.

Reads a JSON map {faultKey: hintText} on stdin plus the target file as argv[1].
The anchor is the fault's own opening line, which carries `key:` and `part:`
together and so cannot collide with the check, reading and finding tables that
reuse the same key names.

Asserts every key matched exactly once and that the file gained exactly as many
hints as were asked for. An edit that matched nothing and reported success is
the defect this build keeps hitting, so nothing is written unless both hold.
"""
import json
import re
import sys

path = sys.argv[1]
hints = json.load(sys.stdin)

src = open(path, encoding="utf-8").read()
before = src.count('hint: "')

for key, text in hints.items():
    pat = re.compile(r'^([ \t]*)key: "' + re.escape(key) + r'", part: "[^\n]*\n', re.M)
    found = pat.findall(src)
    assert len(found) == 1, "%s: %d matches for %s" % (path, len(found), key)
    indent = found[0]
    assert '"' not in text, "%s: %s hint contains a double quote" % (path, key)
    src = pat.sub(lambda m: m.group(0) + indent + 'hint: "' + text + '",\n', src, count=1)

added = src.count('hint: "') - before
assert added == len(hints), "%s: added %d, expected %d" % (path, added, len(hints))
open(path, "w", encoding="utf-8").write(src)
print("%s: +%d hints" % (path, added))
