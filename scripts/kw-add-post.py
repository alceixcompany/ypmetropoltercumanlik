#!/usr/bin/env python3
"""Usage: add_post.py <repo> <site> <post.json>  — validates and appends a post."""
import json, re, sys, datetime, os
repo, site, src = sys.argv[1:4]
p = json.load(open(src, encoding="utf-8"))
need = ["slug", "title", "description", "keyword", "date", "html"]
for k in need:
    assert p.get(k), f"missing {k}"
assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", p["slug"]), "slug must be ascii kebab-case"
assert len(p["title"]) <= 65, f"title too long ({len(p['title'])})"
assert 110 <= len(p["description"]) <= 160, f"description length {len(p['description'])}"
datetime.date.fromisoformat(p["date"])
assert "<script" not in p["html"].lower() and "<h1" not in p["html"].lower(), "no script/h1 in html"
words = len(re.sub(r"<[^>]+>", " ", p["html"]).split())
assert words >= int(os.environ.get("MIN_WORDS", "800")), f"too short: {words} words"
path = f"{repo}/src/content/kw/{site}.json"
posts = json.load(open(path, encoding="utf-8"))
assert all(x["slug"] != p["slug"] for x in posts), "slug exists"
posts.append({k: p[k] for k in need})
json.dump(posts, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"ok {site} {p['slug']} {words} words, total {len(posts)}")
