# tree-sitter-lumiscript

Tree-sitter grammar for the Lumiscript language used by LumiScript.

This repository contains the parser grammar and generated parser sources for `.lumi` files.

## Generate Parser

```bash
tree-sitter generate
```

## Test Parse

```bash
tree-sitter parse path/to/file.lumi
```

## Language Coverage

The grammar covers:

- `type static` / `type animation`
- top-level `global var` and `key var`
- `init`, `update`, `render` sections
- `let`, assignments, `color`, and statement `if`
- expression `if`
- unary and binary expressions
- function calls
