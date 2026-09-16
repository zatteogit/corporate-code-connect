#!/usr/bin/env node

/**
 * Corporate design-token pipeline.
 *
 * Source of truth: html kit/dist/assets/core/scss/dls/_variables.scss
 * Generated artifact: knowledge/dtcg-tokens.json
 *
 * Usage:
 *   node scripts/design-tokens.mjs --check
 *   node scripts/design-tokens.mjs --write
 *   node scripts/design-tokens.mjs --self-test
 *
 * The guard deliberately refuses unresolved aliases and failing contrast pairs.
 * It does not approximate unsupported SCSS expressions.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const scssPath = path.join(
  repoRoot,
  "html kit/dist/assets/core/scss/dls/_variables.scss",
);
const outputPath = path.join(repoRoot, "knowledge/dtcg-tokens.json");
const schema = "https://design-tokens.github.io/community-group/format/";

function fail(message) {
  throw new Error(message);
}

function normalizeHex(value) {
  const raw = value.toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(raw)) {
    return `#${raw[1]}${raw[1]}${raw[2]}${raw[2]}${raw[3]}${raw[3]}`;
  }
  if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(raw)) return raw;
  fail(`Unsupported colour literal: ${value}`);
}

function dimension(px) {
  const value = Number(px.toFixed(4));
  return `${value}px`;
}

function parseRem(expression, basePx = 16) {
  const source = expression.trim();
  if (source === "0") return 0;
  const rem = source.match(/^(-?(?:\d+|\d*\.\d+))rem$/);
  if (rem) return Number(rem[1]) * basePx;
  fail(`Unsupported dimension expression: ${expression}`);
}

function parseScss(source) {
  const colors = {};
  const colorPattern = /\$(color_[a-z0-9_]+)\s*:\s*(#[0-9a-f]{3,8})\s*;/gi;
  for (const match of source.matchAll(colorPattern)) {
    colors[match[1]] = normalizeHex(match[2]);
  }
  if (!Object.keys(colors).length) fail("No SCSS colour tokens were parsed");

  const spacerBase = source.match(/\$spacer\s*:\s*([^;]+);/);
  if (!spacerBase) fail("Missing $spacer");
  const spacerPx = parseRem(spacerBase[1]);
  const spacerMap = source.match(/\$spacers\s*:\s*\(([\s\S]*?)\);/);
  if (!spacerMap) fail("Missing $spacers map");
  const spaces = {};
  const entryPattern = /^\s*(\d+)\s*:\s*([^,\n]+),?/gm;
  for (const match of spacerMap[1].matchAll(entryPattern)) {
    const expression = match[2].trim();
    if (expression === "0") {
      spaces[match[1]] = 0;
      continue;
    }
    const multiplier = expression.match(/^\$spacer(?:\s*\*\s*(\d*\.?\d+))?$/);
    if (!multiplier) fail(`Unsupported spacer expression: ${expression}`);
    spaces[match[1]] = spacerPx * Number(multiplier[1] ?? 1);
  }
  if (!Object.keys(spaces).length) fail("No SCSS spacers were parsed");

  const radii = {};
  const radiusPattern =
    /\$(border-radius(?:-(?:sm|lg|xl|xxl|pill))?)\s*:\s*([^;]+);/g;
  for (const match of source.matchAll(radiusPattern)) {
    const key = match[1] === "border-radius"
      ? "default"
      : match[1].replace("border-radius-", "");
    radii[key] = parseRem(match[2]);
  }
  if (!Object.keys(radii).length) fail("No SCSS radii were parsed");

  return { colors, spaces, radii };
}

function colorPath(scssName) {
  const raw = scssName.replace(/^color_/, "");
  if (raw === "base") return ["base", "default"];
  const parts = raw.split("_");
  const last = parts.at(-1);
  if (/^\d+$/.test(last)) {
    return [parts.slice(0, -1).join("-"), last];
  }
  return [parts.slice(0, -1).join("-") || parts[0], last];
}

function setNested(target, keys, value) {
  let cursor = target;
  for (const key of keys.slice(0, -1)) cursor = cursor[key] ??= {};
  cursor[keys.at(-1)] = value;
}

const alias = (target, description) => ({
  $value: `{${target}}`,
  $description: description,
});

function generateTokens(parsed) {
  const primitiveColors = {};
  for (const [name, value] of Object.entries(parsed.colors)) {
    setNested(primitiveColors, colorPath(name), {
      $type: "color",
      $value: value,
      $description: `Generated from $${name} in _variables.scss.`,
    });
  }

  const space = {};
  for (const [step, value] of Object.entries(parsed.spaces)) {
    space[step] = {
      $type: "dimension",
      $value: dimension(value),
      $description: `Bootstrap spacer ${step}, generated from $spacers.`,
    };
  }

  const radius = {};
  for (const [step, value] of Object.entries(parsed.radii)) {
    radius[step] = {
      $type: "dimension",
      $value: dimension(value),
      $description: `Generated from $border-radius${step === "default" ? "" : `-${step}`}.`,
    };
  }

  return {
    $schema: schema,
    $description:
      "Generated from html kit/dist/assets/core/scss/dls/_variables.scss. Do not edit by hand.",
    primitive: {
      color: primitiveColors,
      dimension: { space, radius },
    },
    semantic: {
      color: {
        background: {
          default: alias(
            "primitive.color.neutral.100",
            "Default light body and component surface.",
          ),
          subtle: alias(
            "primitive.color.neutral.98",
            "Subtle light surface used by navigation rows and cards.",
          ),
          brand: alias(
            "primitive.color.primary.25",
            "Dark brand surface.",
          ),
        },
        text: {
          default: alias(
            "primitive.color.neutral.10",
            "Default body text on light surfaces.",
          ),
          secondary: alias(
            "primitive.color.neutral.40",
            "Secondary text and captions.",
          ),
          link: alias(
            "primitive.color.primary.33",
            "Default interactive text.",
          ),
          inverted: alias(
            "primitive.color.neutral.100",
            "Text on dark brand surfaces.",
          ),
        },
        border: {
          default: alias(
            "primitive.color.neutral.90",
            "Default divider and component border.",
          ),
        },
        accent: {
          default: alias(
            "primitive.color.secondary.87",
            "Default yellow accent surface.",
          ),
          hover: alias(
            "primitive.color.secondary.95",
            "Hover yellow accent surface.",
          ),
          active: alias(
            "primitive.color.secondary.90",
            "Active yellow accent surface.",
          ),
        },
      },
      space: {
        cardPadding: alias(
          "primitive.dimension.space.3",
          "Default 16px card padding.",
        ),
        stackGap: alias(
          "primitive.dimension.space.3",
          "Default 16px vertical content rhythm.",
        ),
        inlineGap: alias(
          "primitive.dimension.space.2",
          "Default 8px inline gap.",
        ),
      },
      radius: {
        card: alias(
          "primitive.dimension.radius.lg",
          "Default 16px card radius.",
        ),
        control: alias(
          "primitive.dimension.radius.sm",
          "Default 8px control radius.",
        ),
        button: alias(
          "primitive.dimension.radius.xxl",
          "Default 32px pill-button radius.",
        ),
      },
    },
    component: {
      button: {
        primary: {
          background: alias(
            "primitive.color.primary.25",
            "Primary button surface.",
          ),
          text: alias(
            "primitive.color.neutral.100",
            "Primary button label.",
          ),
        },
        accent: {
          background: alias(
            "semantic.color.accent.default",
            "Accent button surface.",
          ),
          text: alias(
            "primitive.color.primary.25",
            "Accent button label.",
          ),
          hoverBackground: alias(
            "semantic.color.accent.hover",
            "Accent button hover surface.",
          ),
          hoverText: alias(
            "primitive.color.primary.50",
            "Mirrors the frozen SCSS hover label/icon; tracked as an explicit AA exception.",
          ),
          activeBackground: alias(
            "semantic.color.accent.active",
            "Accent button active surface.",
          ),
          activeText: alias(
            "primitive.color.primary.25",
            "Accent button active label and icon.",
          ),
        },
      },
      card: {
        paddingInline: alias(
          "semantic.space.cardPadding",
          "Horizontal card content padding.",
        ),
        border: alias(
          "primitive.color.neutral.97",
          "Subtle card boundary.",
        ),
      },
    },
  };
}

function flattenTokens(node, prefix = [], output = new Map()) {
  if (node && typeof node === "object" && "$value" in node) {
    output.set(prefix.join("."), node);
    return output;
  }
  for (const [key, value] of Object.entries(node ?? {})) {
    if (!key.startsWith("$")) flattenTokens(value, [...prefix, key], output);
  }
  return output;
}

function resolveToken(name, flat, stack = []) {
  if (stack.includes(name)) fail(`Token alias cycle: ${[...stack, name].join(" -> ")}`);
  const token = flat.get(name);
  if (!token) fail(`Unresolved token alias: ${name}`);
  const value = token.$value;
  const match = typeof value === "string" && value.match(/^\{([^}]+)\}$/);
  return match ? resolveToken(match[1], flat, [...stack, name]) : value;
}

function rgb(hex) {
  const value = normalizeHex(hex);
  const channels = value.slice(1, 7).match(/.{2}/g).map((part) => parseInt(part, 16) / 255);
  return channels.map((channel) =>
    channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  );
}

function contrast(a, b) {
  const luminance = (hex) => {
    const [r, g, blue] = rgb(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * blue;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const contrastPairs = [
  ["component.button.primary.text", "component.button.primary.background"],
  ["component.button.accent.text", "component.button.accent.background"],
  ["component.button.accent.hoverText", "component.button.accent.hoverBackground"],
  ["component.button.accent.activeText", "component.button.accent.activeBackground"],
  ["semantic.color.text.default", "semantic.color.background.default"],
];

const contrastExceptions = new Map([
  [
    "component.button.accent.hoverText|component.button.accent.hoverBackground",
    "Existing SCSS is frozen by project instruction; primary-50 on secondary-95 is 4.00:1.",
  ],
]);

function validateTokens(tokens, { allowExceptions = true } = {}) {
  const flat = flattenTokens(tokens);
  const errors = [];
  const warnings = [];
  for (const name of flat.keys()) {
    try {
      resolveToken(name, flat);
    } catch (error) {
      errors.push(error.message);
    }
  }
  const ratios = [];
  for (const [foreground, background] of contrastPairs) {
    try {
      const fg = resolveToken(foreground, flat);
      const bg = resolveToken(background, flat);
      const ratio = contrast(fg, bg);
      ratios.push({ foreground, background, ratio: Number(ratio.toFixed(2)) });
      if (ratio < 4.5) {
        const key = `${foreground}|${background}`;
        if (allowExceptions && contrastExceptions.has(key)) {
          warnings.push(
            `Contrast exception ${foreground} on ${background} is ${ratio.toFixed(2)}:1: ${contrastExceptions.get(key)}`,
          );
        } else {
          errors.push(
            `Contrast ${foreground} on ${background} is ${ratio.toFixed(2)}:1`,
          );
        }
      }
    } catch (error) {
      errors.push(`Contrast pair unresolved: ${foreground} on ${background}: ${error.message}`);
    }
  }
  return {
    errors: [...new Set(errors)],
    warnings: [...new Set(warnings)],
    ratios,
    tokenCount: flat.size,
  };
}

function serialize(tokens) {
  return `${JSON.stringify(tokens, null, 2)}\n`;
}

function currentTokens() {
  const source = fs.readFileSync(scssPath, "utf8");
  return generateTokens(parseScss(source));
}

function runSelfTest() {
  const generated = currentTokens();
  const valid = validateTokens(generated);
  if (valid.errors.length) fail(`Valid fixture failed: ${valid.errors.join("; ")}`);

  const mutated = structuredClone(generated);
  mutated.component.button.accent.text.$value =
    "{primitive.color.primary.50}";
  const mutation = validateTokens(mutated, { allowExceptions: false });
  if (!mutation.errors.some((entry) => entry.startsWith("Contrast "))) {
    fail("Mutation probe failed: an AA contrast regression was not detected");
  }

  const unresolved = structuredClone(generated);
  unresolved.semantic.color.text.default.$value = "{primitive.color.missing.1}";
  const unresolvedResult = validateTokens(unresolved);
  if (!unresolvedResult.errors.some((entry) => entry.includes("Unresolved token alias"))) {
    fail("Mutation probe failed: an unresolved alias was not detected");
  }

  return {
    ok: true,
    tokenCount: valid.tokenCount,
    mutationFailuresDetected: 2,
  };
}

const args = new Set(process.argv.slice(2));
try {
  if (args.has("--self-test")) {
    console.log(JSON.stringify(runSelfTest(), null, 2));
    process.exit(0);
  }

  const tokens = currentTokens();
  const validation = validateTokens(tokens);
  if (validation.errors.length) {
    fail(validation.errors.join("\n"));
  }

  const expected = serialize(tokens);
  if (args.has("--write")) {
    fs.writeFileSync(outputPath, expected);
    console.log(
      `Wrote ${validation.tokenCount} tokens to ${path.relative(repoRoot, outputPath)}`,
    );
    console.log(JSON.stringify({ contrast: validation.ratios }, null, 2));
    process.exit(0);
  }

  if (!fs.existsSync(outputPath)) {
    fail(`${path.relative(repoRoot, outputPath)} does not exist; run with --write`);
  }
  const actual = fs.readFileSync(outputPath, "utf8");
  if (actual !== expected) {
    fail(
      `${path.relative(repoRoot, outputPath)} is stale; run node scripts/design-tokens.mjs --write`,
    );
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        source: path.relative(repoRoot, scssPath),
        generated: path.relative(repoRoot, outputPath),
        tokenCount: validation.tokenCount,
        contrast: validation.ratios,
        warnings: validation.warnings,
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
