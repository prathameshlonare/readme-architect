#!/usr/bin/env node
/**
 * Deterministic README and technical Markdown linter for readme-architect.
 * Zero external dependencies (Node.js 18+).
 *
 * Usage:
 *   node scripts/lint_readme.mjs <path/to/README.md> [--subdoc] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const BANNED_WORDS = [
  'delve', 'foster', 'leverage', 'utilize', 'facilitate', 'empower',
  'streamline', 'robust', 'cutting-edge', 'paradigm shift', 'game changer',
  'tapestry', 'realm', 'beacon', 'multifaceted', 'meticulous', 'intricate',
  'paramount', 'transformative', 'elevate', 'embark', 'supercharge',
  'harness', 'ever-evolving', 'comprehensive solution', 'seamless',
  'seamlessly', 'testament to', 'underscore', 'showcase', 'pivotal', 'crucial',
];

function stripCodeForProseScan(text) {
  // Remove fenced code blocks and inline backtick spans while keeping line numbers aligned.
  const lines = text.split(/\r?\n/);
  let inFence = false;
  return lines.map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return '';
    }
    if (inFence) return '';
    return line.replace(/`[^`]*`/g, ' ');
  });
}

function checkLocalLinks(rawLines, baseDir) {
  const missing = [];
  let inFence = false;

  rawLines.forEach((line, idx) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;

    const mdMatches = [...line.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
    const htmlMatches = [
      ...[...line.matchAll(/<(?:img|source)[^>]+(?:src|srcset)=["']([^"']+)["']/gi)].map((m) => m[1]),
      ...[...line.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)].map((m) => m[1]),
    ];

    for (const rawTarget of [...mdMatches, ...htmlMatches]) {
      const target = rawTarget.trim().split(/\s+/)[0];
      if (
        !target ||
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('#')
      ) {
        continue;
      }
      const cleanRel = decodeURIComponent(target.split('#')[0].split('?')[0]);
      if (!cleanRel) continue;
      const resolved = path.resolve(baseDir, cleanRel);
      if (!fs.existsSync(resolved)) {
        missing.push({ line: idx + 1, target: rawTarget });
      }
    }
  });

  return missing;
}

function lintMarkdown(filePath, { subdoc = false } = {}) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const rawLines = raw.split(/\r?\n/);
  const proseLines = stripCodeForProseScan(raw);
  const proseText = proseLines.join('\n');
  const baseDir = path.dirname(path.resolve(filePath));

  const errors = [];
  const warnings = [];

  // 1. Em dashes in prose
  proseLines.forEach((line, idx) => {
    if (line.includes('—')) {
      errors.push({ gate: 'no_em_dash', line: idx + 1, message: 'Em dash (—) found in prose' });
    }
  });

  // 2. Banned AI-slop words
  proseLines.forEach((line, idx) => {
    for (const word of BANNED_WORDS) {
      const re = new RegExp(`\\b${word.replace(/\s+/g, '\\s+')}\\b`, 'i');
      if (re.test(line)) {
        errors.push({ gate: 'no_banned_words', line: idx + 1, message: `Banned AI-slop term: "${word}"` });
      }
    }
  });

  // 3. Heading emojis (warning only: established projects use them deliberately)
  proseLines.forEach((line, idx) => {
    if (/^#{1,6}\s+/.test(line) && /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(line)) {
      warnings.push({ gate: 'no_heading_emojis', line: idx + 1, message: `Emoji found in heading: ${line.trim()}` });
    }
  });

  // 4. Placeholder leaks (scan prose outside inline backticks, plus fenced code blocks)
  let inFencePh = false;
  rawLines.forEach((line, idx) => {
    if (/^\s*```/.test(line)) {
      inFencePh = !inFencePh;
      return;
    }
    const targetLine = inFencePh ? line : proseLines[idx];
    const m = targetLine.match(/\b(yourusername|your-username)\b|<your-repo-url>|\{\{[A-Z0-9_]+\}\}|\bTODO\b/i);
    if (m) {
      errors.push({ gate: 'no_placeholders', line: idx + 1, message: `Unreplaced placeholder: ${m[0]}` });
    }
  });

  // 5. Deprecated dark-mode image hashes
  proseLines.forEach((line, idx) => {
    if (/#gh-(dark|light)-mode-only\b/i.test(line)) {
      errors.push({ gate: 'no_deprecated_theme_hash', line: idx + 1, message: 'Use <picture> instead of deprecated #gh-dark/light-mode-only' });
    }
  });

  // 6. Badge style & count checks
  const badgeMatches = raw.match(/https:\/\/img\.shields\.io\/[^\s)"'>]+|https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/actions\/workflows\/[^\s)"'>]+badge\.svg/g) || [];
  if (proseText.includes('style=for-the-badge')) {
    errors.push({ gate: 'flat_square_badges', line: 1, message: 'Use style=flat-square instead of style=for-the-badge' });
  }
  if (!subdoc && badgeMatches.length > 4) {
    warnings.push({ gate: 'badge_budget', line: 1, message: `${badgeMatches.length} badges found (recommended max: 4)` });
  }

  // 7. Broken local links & images
  for (const m of checkLocalLinks(rawLines, baseDir)) {
    errors.push({ gate: 'valid_local_links', line: m.line, message: `Missing local file or asset: ${m.target}` });
  }

  // 8. Root README checks (Quick Start visibility & length budget)
  if (!subdoc) {
    const quickStartIdx = proseLines.findIndex((l) => /^##\s+quick\s*start/i.test(l));
    if (quickStartIdx >= 0) {
      const beforeQuickStart = proseLines.slice(0, quickStartIdx).join('\n');
      const openDetails = (beforeQuickStart.match(/<details\b/gi) || []).length;
      const closeDetails = (beforeQuickStart.match(/<\/details>/gi) || []).length;
      if (openDetails > closeDetails) {
        errors.push({ gate: 'open_quick_start', line: quickStartIdx + 1, message: 'Quick Start must not sit inside a <details> drawer' });
      }
    }
    if (rawLines.length > 230 && !/^#{1,6}\s+.*?\b(contents|table of contents)\b/im.test(proseText)) {
      warnings.push({ gate: 'length_budget', line: rawLines.length, message: `${rawLines.length} lines exceeds 230-line target budget with no Contents heading` });
    }
  }

  // 9. Image alt text and long-page Contents (warnings only)
  rawLines.forEach((line, idx) => {
    if (/!\[\s*\](?:\(|\[)/.test(line)) {
      warnings.push({ gate: 'image_alt_text', line: idx + 1, message: 'Image has empty alt text' });
    }
  });
  for (const tag of raw.matchAll(/<img\b[^>]*>/gis)) {
    const alt = tag[0].match(/\balt\s*=\s*(["'])(.*?)\1/is);
    if (!alt || !alt[2].trim()) {
      const lineNo = raw.slice(0, tag.index).split(/\r?\n/).length;
      warnings.push({ gate: 'image_alt_text', line: lineNo, message: 'Image has empty alt text' });
    }
  }
  if (!subdoc && rawLines.length > 250 && !/^#{1,6}\s+.*?\b(contents|table of contents)\b/im.test(proseText)) {
    warnings.push({ gate: 'missing_contents', line: 1, message: `${rawLines.length} lines with no Contents heading (recommended past 250 lines)` });
  }

  // 10. Anchor links must resolve to a heading slug or an explicit id
  const slugify = (text) => text.trim().toLowerCase().replace(/<[^>]+>/g, '').replace(/[`*_~]/g, '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/\s+/g, '-');
  const anchors = new Set();
  const slugCounts = new Map();
  proseLines.forEach((line) => {
    const m = line.match(/^#{1,6}\s+(.*)$/);
    if (!m) return;
    const base = slugify(m[1]);
    if (!base) return;
    const n = slugCounts.get(base) || 0;
    slugCounts.set(base, n + 1);
    anchors.add(n === 0 ? base : `${base}-${n}`);
  });
  for (const mm of proseText.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)) {
    anchors.add(mm[1].toLowerCase());
  }
  proseLines.forEach((line, idx) => {
    for (const mm of line.matchAll(/!?\[[^\]]*\]\((#[^)]+)\)/g)) {
      let anchor = mm[1].slice(1);
      try { anchor = decodeURIComponent(anchor); } catch { /* keep raw anchor */ }
      anchor = anchor.toLowerCase();
      if (anchor && !anchors.has(anchor)) {
        errors.push({ gate: 'broken_anchor', line: idx + 1, message: `Anchor link ${mm[1]} matches no heading` });
      }
    }
  });

  return {
    file: filePath,
    mode: subdoc ? 'subdoc' : 'readme',
    lines: rawLines.length,
    prose_words: proseText.split(/\s+/).filter(Boolean).length,
    badges: badgeMatches.length,
    details_drawers: (proseText.match(/<details\b/gi) || []).length,
    passed: errors.length === 0,
    errors,
    warnings,
  };
}

function main() {
  const args = process.argv.slice(2);
  const subdoc = args.includes('--subdoc');
  const jsonOut = args.includes('--json');
  const targets = args.filter((a) => !a.startsWith('--'));

  if (!targets.length) {
    console.error('Usage: node scripts/lint_readme.mjs <path/to/file.md> [--subdoc] [--json]');
    process.exit(2);
  }

  const results = targets.map((t) => lintMarkdown(t, { subdoc }));
  const allPassed = results.every((r) => r.passed);

  if (jsonOut) {
    console.log(JSON.stringify(results.length === 1 ? results[0] : results, null, 2));
  } else {
    for (const r of results) {
      const status = r.passed ? 'PASS' : 'FAIL';
      console.log(`[${status}] ${r.file} (${r.mode}, ${r.lines} lines, ${r.prose_words} prose words, ${r.details_drawers} <details>)`);
      for (const e of r.errors) {
        console.log(`  ERROR [${e.gate}] line ${e.line}: ${e.message}`);
      }
      for (const w of r.warnings) {
        console.log(`  WARN  [${w.gate}] line ${w.line}: ${w.message}`);
      }
    }
  }

  process.exit(allPassed ? 0 : 1);
}

main();
