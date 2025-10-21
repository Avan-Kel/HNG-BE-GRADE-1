// utils/nlparser.js

/**
 * Parses a simple natural language query into filters for your API
 * @param {string} query - human-readable string
 * @returns {object} parsed_filters
 */
export function parseNaturalLanguage(query) {
  query = query.toLowerCase().trim();
  const parsed_filters = {};

  // Match palindromes
  if (query.includes("palindromic") || query.includes("palindrome")) {
    parsed_filters.is_palindrome = true;
  }

  // Match single/multi word queries
  const wordMatch = query.match(/(\d+)\s*word/);
  if (wordMatch) {
    parsed_filters.word_count = parseInt(wordMatch[1]);
  } else if (query.includes("single word")) {
    parsed_filters.word_count = 1;
  }

  // Match strings longer than N characters
  const longerThanMatch = query.match(/longer than (\d+) characters/);
  if (longerThanMatch) {
    parsed_filters.min_length = parseInt(longerThanMatch[1]) + 1;
  }

  // Match strings shorter than N characters
  const shorterThanMatch = query.match(/shorter than (\d+) characters/);
  if (shorterThanMatch) {
    parsed_filters.max_length = parseInt(shorterThanMatch[1]) - 1;
  }

  // Match strings containing a specific character (simplified)
  const containsMatch = query.match(/contain(?:s|ing)? (?:the )?letter (\w)/);
  if (containsMatch) {
    parsed_filters.contains_character = containsMatch[1];
  }

  return {
    original: query,
    parsed_filters,
  };
}
