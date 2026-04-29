'use strict';

// allow-test-rule: source-text-is-the-product
// commands/gsd/*.md files ARE what the runtime loads — testing their
// frontmatter content tests the deployed system-prompt contract.

const { describe, test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const COMMANDS_DIR = path.join(__dirname, '../commands/gsd');

const NAMESPACE_SKILLS = [
  { file: 'ns-workflow.md', name: 'gsd:workflow' },
  { file: 'ns-project.md',  name: 'gsd:project' },
  { file: 'ns-review.md',   name: 'gsd:review' },
  { file: 'ns-context.md',  name: 'gsd:context' },
  { file: 'ns-manage.md',   name: 'gsd:manage' },
  { file: 'ns-ideate.md',   name: 'gsd:ideate' },
];

/**
 * Parse frontmatter from a markdown file.
 * Splits on '---' delimiters, then parses key: value pairs.
 * Returns an object with all scalar frontmatter fields.
 */
function parseFrontmatter(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const parts = raw.split(/^---\s*$/m);
  // parts[0] may be empty if file starts with ---
  // frontmatter block is between first and second ---
  const fmBlock = parts.length >= 3 ? parts[1] : (parts.length === 2 ? parts[0] : '');
  const fm = {};
  for (const line of fmBlock.split('\n')) {
    const m = line.match(/^(\w[\w-]*):\s*(.*)$/);
    if (m) {
      fm[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  // body = everything after the second ---
  fm._body = parts.slice(2).join('---');
  return fm;
}

// ── All 6 namespace skill files exist ─────────────────────────────────────────

describe('Namespace skill files exist', () => {
  for (const { file, name } of NAMESPACE_SKILLS) {
    test([file, 'exists with correct name field'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      assert.ok(fs.existsSync(filePath), [file, 'must exist at', filePath].join(' '));
      const fm = parseFrontmatter(filePath);
      assert.strictEqual(
        fm.name,
        name,
        ['name: field in', file, 'must be', name, 'got', fm.name].join(' ')
      );
    });
  }
});

// ── Namespace skill descriptions are in keyword-tag format ────────────────────

describe('Namespace skill descriptions are keyword-tag format', () => {
  for (const { file } of NAMESPACE_SKILLS) {
    test([file, 'description <= 60 chars'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      const fm = parseFrontmatter(filePath);
      assert.ok(
        fm.description.length <= 60,
        [file, 'description must be <= 60 chars, got', fm.description.length, ':', fm.description].join(' ')
      );
    });

    test([file, 'description contains at least one pipe separator'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      const fm = parseFrontmatter(filePath);
      assert.ok(
        fm.description.includes('|'),
        [file, 'description must contain | pipe separator, got:', fm.description].join(' ')
      );
    });

    test([file, 'description does not start with "Use " or "This skill"'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      const fm = parseFrontmatter(filePath);
      const desc = fm.description;
      assert.ok(
        !desc.startsWith('Use ') && !desc.startsWith('This skill'),
        [file, 'description must not start with "Use " or "This skill", got:', desc].join(' ')
      );
    });
  }
});

// ── Each namespace body contains a routing table ──────────────────────────────

describe('Namespace skill bodies contain routing tables', () => {
  for (const { file } of NAMESPACE_SKILLS) {
    test([file, 'body contains "| User wants" table header'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      const fm = parseFrontmatter(filePath);
      const body = fm._body;
      const lines = body.split('\n');
      const hasUserWantsHeader = lines.some(l => l.includes('| User wants'));
      assert.ok(
        hasUserWantsHeader,
        [file, 'body must contain a markdown table with "| User wants" header'].join(' ')
      );
    });

    test([file, 'body contains at least one Invoke reference'].join(' — '), () => {
      const filePath = path.join(COMMANDS_DIR, file);
      const fm = parseFrontmatter(filePath);
      const body = fm._body;
      const lines = body.split('\n');
      const hasInvoke = lines.some(l => l.includes('Invoke') || l.includes('gsd-') || l.includes('gsd:'));
      assert.ok(
        hasInvoke,
        [file, 'body must contain at least one Invoke reference or skill name'].join(' ')
      );
    });
  }
});

// ── Context guard in health skill ─────────────────────────────────────────────

describe('Context guard in gsd-health', () => {
  const HEALTH_FILE = path.join(COMMANDS_DIR, 'health.md');

  test('health.md exists', () => {
    assert.ok(fs.existsSync(HEALTH_FILE), 'commands/gsd/health.md must exist');
  });

  test('health.md argument-hint or body contains --context', () => {
    const fm = parseFrontmatter(HEALTH_FILE);
    const hint = fm['argument-hint'] || '';
    const body = fm._body || '';
    assert.ok(
      hint.includes('--context') || body.includes('--context'),
      'health.md must contain --context in argument-hint or body'
    );
  });

  test('health.md body contains context utilization guard content', () => {
    const fm = parseFrontmatter(HEALTH_FILE);
    const body = fm._body || '';
    const hasContextContent = (
      body.toLowerCase().includes('context utilization') ||
      body.includes('70%') ||
      body.toLowerCase().includes('fracture')
    );
    assert.ok(
      hasContextContent,
      'health.md body must contain "context utilization", "70%", or "fracture"'
    );
  });
});
