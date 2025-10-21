// routes/strings.js
import express from "express";
import { computeProperties } from "../services/analyzer.js";
import {
  getAllStrings,
  getStringByValue,
  insertString,
  deleteStringByValue,
} from "../db/store.js";
import { parseNaturalLanguage } from "../utils/nlparser.js";

const router = express.Router();

// POST /strings
router.post("/", async (req, res) => {
  const { value } = req.body || {};
  if (value === undefined)
    return res.status(400).json({ message: 'Missing "value" field' });
  if (typeof value !== "string")
    return res.status(422).json({ message: '"value" must be a string' });

  const properties = computeProperties(value);
  const record = {
    id: properties.sha256_hash,
    value,
    properties,
    created_at: new Date().toISOString(),
  };

  try {
    await insertString(record);
    res.status(201).json(record);
  } catch (err) {
    if (err.message === "exists")
      return res.status(409).json({ message: "String already exists" });
    res.status(500).json({ message: "Server error" });
  }
});

// GET /strings/:value
router.get("/:value", async (req, res) => {
  const record = await getStringByValue(req.params.value);
  if (!record) return res.status(404).json({ message: "Not found" });
  res.json(record);
});

// GET /strings (with filters)
router.get("/", async (req, res) => {
  let data = await getAllStrings();
  const q = req.query;

  const filters = {
    is_palindrome:
      q.is_palindrome === "true"
        ? true
        : q.is_palindrome === "false"
        ? false
        : undefined,
    min_length: q.min_length ? parseInt(q.min_length) : undefined,
    max_length: q.max_length ? parseInt(q.max_length) : undefined,
    word_count: q.word_count ? parseInt(q.word_count) : undefined,
    contains_character: q.contains_character,
  };

  if (filters.is_palindrome !== undefined)
    data = data.filter((d) => d.properties.is_palindrome === filters.is_palindrome);
  if (filters.min_length)
    data = data.filter((d) => d.properties.length >= filters.min_length);
  if (filters.max_length)
    data = data.filter((d) => d.properties.length <= filters.max_length);
  if (filters.word_count)
    data = data.filter((d) => d.properties.word_count === filters.word_count);
  if (filters.contains_character)
    data = data.filter((d) =>
      Object.keys(d.properties.character_frequency_map).includes(
        filters.contains_character
      )
    );

  res.json({
    data,
    count: data.length,
    filters_applied: Object.fromEntries(
      Object.entries(filters).filter(([_, v]) => v !== undefined)
    ),
  });
});

// GET /strings/filter-by-natural-language
router.get("/filter-by-natural-language", async (req, res) => {
  const q = req.query.query;
  if (!q) return res.status(400).json({ message: "Missing query param" });

  try {
    const parsed = parseNaturalLanguage(decodeURIComponent(q));
    const filters = parsed.parsed_filters;
    let data = await getAllStrings();

    if (filters.is_palindrome !== undefined)
      data = data.filter((d) => d.properties.is_palindrome === filters.is_palindrome);
    if (filters.min_length)
      data = data.filter((d) => d.properties.length >= filters.min_length);
    if (filters.word_count)
      data = data.filter((d) => d.properties.word_count === filters.word_count);
    if (filters.contains_character)
      data = data.filter((d) =>
        Object.keys(d.properties.character_frequency_map).includes(
          filters.contains_character
        )
      );

    res.json({
      data,
      count: data.length,
      interpreted_query: parsed,
    });
  } catch (err) {
    res.status(400).json({ message: "Unable to parse natural language query" });
  }
});

// DELETE /strings/:value
router.delete("/:value", async (req, res) => {
  const deleted = await deleteStringByValue(req.params.value);
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.status(204).send();
});

export default router;
