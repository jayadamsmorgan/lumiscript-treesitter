module.exports = grammar({
  name: "lumiscript",

  extras: ($) => [
    /\s/,
    $.comment,
  ],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => repeat($._top_level_item),

    _top_level_item: ($) => choice(
      $.type_declaration,
      $.var_declaration,
      $.section,
    ),

    type_declaration: ($) => seq(
      "type",
      field("value", choice("static", "animation")),
    ),

    var_declaration: ($) => seq(
      field("storage", choice("global", "key")),
      "var",
      field("name", $.identifier),
      optional(seq(
        "[",
        field("size", $.number),
        "]",
      )),
      "=",
      field("value", $.expression),
    ),

    section: ($) => seq(
      field("name", choice("init", "update", "render")),
      field("body", $.block),
    ),

    block: ($) => seq(
      "{",
      repeat($.statement),
      "}",
    ),

    statement: ($) => choice(
      $.let_statement,
      $.assignment_statement,
      $.color_statement,
      $.if_statement,
      $.for_statement,
    ),

    let_statement: ($) => seq(
      "let",
      field("name", $.identifier),
      "=",
      field("value", $.expression),
    ),

    assignment_statement: ($) => seq(
      field("target", choice($.identifier, $.index_expression)),
      "=",
      field("value", $.expression),
    ),

    color_statement: ($) => seq(
      "color",
      field("value", $.expression),
    ),

    if_statement: ($) => seq(
      "if",
      field("condition", $.expression),
      field("consequence", $.block),
      optional(seq(
        "else",
        field("alternative", $.block),
      )),
    ),

    for_statement: ($) => seq(
      "for",
      field("name", $.identifier),
      "in",
      field("start", $.expression),
      "..",
      field("end", $.expression),
      field("body", $.block),
    ),

    expression: ($) => choice(
      $.if_expression,
      $.binary_expression,
      $.unary_expression,
      $.call_expression,
      $.index_expression,
      $.identifier,
      $.number,
      $.parenthesized_expression,
    ),

    parenthesized_expression: ($) => seq("(", $.expression, ")"),

    if_expression: ($) => prec.right(seq(
      "if",
      field("condition", $.expression),
      "{",
      field("consequence", $.expression),
      "}",
      "else",
      "{",
      field("alternative", $.expression),
      "}",
    )),

    call_expression: ($) => prec(9, seq(
      field("function", $.identifier),
      "(",
      optional(seq(
        $.expression,
        repeat(seq(",", $.expression)),
      )),
      ")",
    )),

    index_expression: ($) => prec(9, seq(
      field("array", $.identifier),
      "[",
      field("index", $.expression),
      "]",
    )),

    unary_expression: ($) => prec.left(8, seq(
      field("operator", choice("-", "!")),
      field("operand", $.expression),
    )),

    binary_expression: ($) => choice(
      ...[
        ["||", 1],
        ["&&", 2],
        ["==", 3],
        ["!=", 3],
        ["<", 4],
        ["<=", 4],
        [">", 4],
        [">=", 4],
        ["+", 5],
        ["-", 5],
        ["*", 6],
        ["/", 6],
        ["%", 6],
      ].map(([operator, precedence]) =>
        prec.left(precedence, seq(
          field("left", $.expression),
          field("operator", operator),
          field("right", $.expression),
        )),
      ),
    ),

    identifier: () => /[A-Za-z_][A-Za-z0-9_]*/,
    number: () => /(?:\d+\.\d+|\d+|\.\d+)/,
    comment: () => token(seq("#", /.*/)),
  },
});
