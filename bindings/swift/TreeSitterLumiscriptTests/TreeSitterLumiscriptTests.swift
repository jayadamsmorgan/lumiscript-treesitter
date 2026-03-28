import XCTest
import SwiftTreeSitter
import TreeSitterLumiscript

final class TreeSitterLumiscriptTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_lumiscript())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Lumi grammar")
    }
}
