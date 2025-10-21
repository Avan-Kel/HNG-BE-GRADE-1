// services/analyzer.js
import crypto from "crypto";

/**
 * Computes all properties for a given string
 * @param {string} str
 * @returns {object} properties
 */
export function computeProperties(str) {
  // 1️⃣ Length
  const length = str.length;

  // 2️⃣ Palindrome check (case-insensitive)
  const normalized = str.toLowerCase().replace(/\s+/g, "");
  const is_palindrome = normalized === normalized.split("").reverse().join("");

  // 3️⃣ Unique characters
  const unique_characters = new Set(str).size;

  // 4️⃣ Word count
  const word_count = str.trim() === "" ? 0 : str.trim().split(/\s+/).length;

  // 5️⃣ SHA256 hash
  const sha256_hash = crypto.createHash("sha256").update(str).digest("hex");

  // 6️⃣ Character frequency map
  const character_frequency_map = {};
  for (const char of str) {
    if (character_frequency_map[char]) {
      character_frequency_map[char]++;
    } else {
      character_frequency_map[char] = 1;
    }
  }

  return {
    length,
    is_palindrome,
    unique_characters,
    word_count,
    sha256_hash,
    character_frequency_map,
  };
}
