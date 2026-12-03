// Copy the generated bundle-schema reference from a Loom checkout, at the version in `loom.ref`.
// The site never hand-writes the schema: Loom generates it from its Pydantic models, and this
// script brings it over. Usage: node scripts/sync-loom.mjs [path-to-loom]  (default ../loom)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const loom = process.argv[2] ?? '../loom';
const ref = readFileSync('loom.ref', 'utf8').trim();
const show = (path) => execFileSync('git', ['-C', loom, 'show', `${ref}:${path}`], { encoding: 'utf8' });

// Internal decision records are pointers for Loom's maintainers, not for readers of the site.
const clean = (text) =>
  text
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/ \(ADR \d{4}(?: §\d+)?[: ][^()]*\)/g, '')
    .replace(/^# .*\n+/, '')
    .replace(/\s*\((?:v0: [^()]*, )?ADR \d{4}(?: §\d+)?(?:[,;] ADR \d{4}(?: §\d+)?)*\)/g, '')
    .replace(/,? (?:per|see) ADR \d{4}(?: §\d+)?/gi, '')
    .replace(/ ?See ADR \d{4}(?: §\d+)?(?: and DESIGN\.md §\d+)?\./g, '')
    .replace(/ the failure\/park dispositions ADR \d{4} §\d+ names for/g, ' the failure and park dispositions for')
    .replace(/, ADR \d{4}(?: §\d+)?/g, '')
    .replace(/ ADR \d{4}(?: §\d+)?/g, '');

const schema = clean(show('docs/schema.md'));
const front = `---
title: Bundle schema
description: Every field a bundle can set, generated from Loom's own models.
sidebar: { order: 1 }
---

:::note
Generated from Loom's Pydantic models at \`${ref}\`. A bundle with an unknown field is refused at load.
:::

`;
writeFileSync('src/content/docs/reference/bundle-schema.md', front + schema);
const left = (schema.match(/ADR/g) ?? []).length;
console.log(`bundle-schema.md written from ${ref}${left ? `; ${left} ADR mention(s) left` : ''}`);
