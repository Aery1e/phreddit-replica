import React from "react";

const markdownLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

export default function parseLinks(text) {
  if (!text) return "";

  const content = [];
  let lastIndex = 0;
  let match;

  while ((match = markdownLinkPattern.exec(text)) !== null) {
    let url;
    try {
      url = new URL(match[2]);
    } catch {
      continue;
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") continue;

    content.push(text.slice(lastIndex, match.index));
    content.push(
      <a
        key={`${match.index}-${match[2]}`}
        href={url.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {match[1]}
      </a>
    );
    lastIndex = markdownLinkPattern.lastIndex;
  }

  content.push(text.slice(lastIndex));
  return content;
}
