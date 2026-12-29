#!/usr/bin/env node
// 新規記事のひな形を src/content/blog/<yyyy>/<slug>.md に作成する(<yyyy>は今年)。
//
// 使い方(app/ ディレクトリで実行):
//   pnpm new:article <slug>
//
// <slug>がそのまま記事のURL(/blog/<slug>)になる。使えるのは英小文字・数字・ハイフン・アンダースコア。
// ひな形は下書き(published: false)で作られ、本番ビルドには含まれない。公開するときにtrueへ変える。

import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { CATEGORIES } from "../src/constants/index.ts";

const CONTENT_DIR = path.resolve(import.meta.dirname, "..", "src", "content", "blog");

const slug = process.argv[2];
if (!slug || !/^[a-z0-9][a-z0-9_-]*$/.test(slug)) {
  console.error("使い方: pnpm new:article <slug>  (slugは英小文字・数字・ハイフン・アンダースコアのみ)");
  process.exit(1);
}

// URLに年は含まれないので、別の年のフォルダにある同名の記事とも重複できない
const existing = (await readdir(CONTENT_DIR, { recursive: true })).find((f) => path.basename(f) === `${slug}.md`);
if (existing) {
  console.error(`すでに存在します: ${path.relative(process.cwd(), path.join(CONTENT_DIR, existing))}`);
  process.exit(1);
}

const today = new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD(ローカル時刻)
const file = path.join(CONTENT_DIR, today.slice(0, 4), `${slug}.md`);
const template = `---
title: "TODO: タイトル"
description: "TODO: 概要(120文字以内。一覧のカードとmeta descriptionに使う)"
category: [] # ${Object.keys(CATEGORIES).join(" / ")}
icon: "📝"
publishedAt: ${today}
published: false # trueにすると公開される。falseの間は本番ビルドに含まれない
---

## はじめに
`;

await mkdir(path.dirname(file), { recursive: true });
await writeFile(file, template);
console.log(`作成しました: ${path.relative(process.cwd(), file)}`);
