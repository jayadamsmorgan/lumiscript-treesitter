package tree_sitter_lumiscript_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_lumiscript "github.com/jayadamsmorgan/lumiscript-treesitter/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_lumiscript.Language())
	if language == nil {
		t.Errorf("Error loading Lumi grammar")
	}
}
