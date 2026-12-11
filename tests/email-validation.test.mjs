import assert from "node:assert/strict";
import test from "node:test";
import { isValidEmail } from "../lib/email-validation.ts";

test("accepts a standard valid email address", () => {
  assert.equal(isValidEmail("name@example.com"), true);
});

test("trims surrounding whitespace before validation", () => {
  assert.equal(isValidEmail("  name@example.com  "), true);
});

test("rejects an address without an at sign", () => {
  assert.equal(isValidEmail("name.example.com"), false);
});

test("rejects an address without a domain suffix", () => {
  assert.equal(isValidEmail("name@example"), false);
});

test("rejects an address containing whitespace", () => {
  assert.equal(isValidEmail("name @example.com"), false);
});
