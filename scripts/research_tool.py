#!/usr/bin/env python3
"""Zero-dependency Empirical Research & Documentation Tool.

Queries crates.io, npmjs, and extracts clean documentation from URLs.
"""

import argparse
from html.parser import HTMLParser
import json
import sys
import urllib.request


class HTMLTextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.result = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "noscript"}:
            self.skip = True

    def handle_endtag(self, tag):
        if tag in {"script", "style", "noscript"}:
            self.skip = False

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.result.append(data.strip())


def fetch_url(url: str, timeout: int = 10) -> str:
    headers = {"User-Agent": "markov-researcher/1.0"}
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def inspect_crate(name: str):
    url = f"https://crates.io/api/v1/crates/{name}"
    try:
        raw = fetch_url(url)
        data = json.loads(raw)
        c = data.get("crate", {})
        print(f"Crate: {c.get('name')}")
        print(f"Latest Version: {c.get('max_version')}")
        print(f"Description: {c.get('description')}")
        print(f"Documentation: {c.get('documentation') or 'N/A'}")
        print(f"Repository: {c.get('repository') or 'N/A'}")
        print(f"Downloads: {c.get('downloads')}")
    except Exception as e:
        print(f"Error querying crates.io for '{name}': {e}", file=sys.stderr)
        sys.exit(1)


def inspect_npm(name: str):
    url = f"https://registry.npmjs.org/{name}/latest"
    try:
        raw = fetch_url(url)
        data = json.loads(raw)
        print(f"NPM Package: {data.get('name')}")
        print(f"Latest Version: {data.get('version')}")
        print(f"Description: {data.get('description')}")
        print(f"License: {data.get('license')}")
        print(f"Homepage: {data.get('homepage') or 'N/A'}")
    except Exception as e:
        print(f"Error querying npmjs for '{name}': {e}", file=sys.stderr)
        sys.exit(1)


def extract_page_text(url: str, max_chars: int = 4000):
    try:
        html = fetch_url(url)
        parser = HTMLTextExtractor()
        parser.feed(html)
        text = " ".join(parser.result)
        truncated = text[:max_chars]
        print(f"--- Extracted Content from {url} ---")
        print(truncated)
        if len(text) > max_chars:
            print(f"\n[Truncated: {len(text)} total characters]")
    except Exception as e:
        print(f"Error fetching URL '{url}': {e}", file=sys.stderr)
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Markov Empirical Research Tool")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--crate", help="Query Rust crate details from crates.io")
    group.add_argument("--npm", help="Query NPM package details from npmjs.org")
    group.add_argument("--fetch", help="Extract readable text from a documentation URL")

    args = parser.parse_args()
    if args.crate:
        inspect_crate(args.crate)
    elif args.npm:
        inspect_npm(args.npm)
    elif args.fetch:
        extract_page_text(args.fetch)


if __name__ == "__main__":
    main()
