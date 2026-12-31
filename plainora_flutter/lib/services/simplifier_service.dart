class SimplifierService {
  static final Map<RegExp, String> _jargonMap = {
    RegExp(r'\bpursuant to\b', caseSensitive: false): 'under',
    RegExp(r'\bhereinafter\b', caseSensitive: false): 'from now on',
    RegExp(r'\baforementioned\b', caseSensitive: false): 'mentioned above',
    RegExp(r'\bnotwithstanding\b', caseSensitive: false): 'even though',
    RegExp(r'\bshall be required to\b', caseSensitive: false): 'must',
    RegExp(r'\bshall\b', caseSensitive: false): 'will',
    RegExp(r'\bcommence\b', caseSensitive: false): 'start',
    RegExp(r'\bremit\b', caseSensitive: false): 'pay or send',
    RegExp(r'\bprior to\b', caseSensitive: false): 'before',
    RegExp(r'\bhereby\b', caseSensitive: false): '',
    RegExp(r'\butilize\b', caseSensitive: false): 'use',
  };

  /// Deterministic rule-based plain-language rewriter.
  static String simplify(String rawText) {
    var result = rawText.trim();
    if (result.isEmpty) return '';
    _jargonMap.forEach((pattern, replacement) {
      result = result.replaceAll(pattern, replacement);
    });
    return result.replaceAll(RegExp(r'\s{2,}'), ' ').trim();
  }
}
