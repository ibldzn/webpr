import { createElement, type ReactNode } from "react";

import { toPlainText } from "../lib/utils/format";

type NodeValue = Record<string, unknown>;

const renderNode = (node: NodeValue, index: number): ReactNode => {
  const type = typeof node.type === "string" ? node.type : "paragraph";
  const text = typeof node.text === "string" ? node.text : "";
  const children = Array.isArray(node.children)
    ? node.children.map((child, childIndex) => renderNode(child as NodeValue, childIndex))
    : null;

  if (text) {
    return text;
  }

  switch (type) {
    case "h1":
    case "heading": {
      const level =
        typeof node.tag === "number"
          ? Math.min(Math.max(node.tag, 1), 6)
          : typeof node.tag === "string" && /^h[1-6]$/i.test(node.tag)
            ? Number(node.tag.replace(/^h/i, ""))
          : typeof node.level === "number"
            ? Math.min(Math.max(node.level, 1), 6)
            : 2;

      return createElement(
        `h${level}`,
        {
          key: index,
          className: "font-serif text-3xl font-semibold text-brand-navy",
        },
        children,
      );
    }
    case "ul":
    case "unordered-list":
      return (
        <ul key={index} className="list-disc space-y-2 pl-6">
          {children}
        </ul>
      );
    case "ol":
    case "ordered-list":
      return (
        <ol key={index} className="list-decimal space-y-2 pl-6">
          {children}
        </ol>
      );
    case "listitem":
    case "list-item":
      return <li key={index}>{children}</li>;
    case "blockquote":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-brand-gold pl-6 font-serif text-xl italic text-brand-navy"
        >
          {children}
        </blockquote>
      );
    case "link":
      return (
        <a
          key={index}
          className="font-semibold text-brand-royal underline underline-offset-4"
          href={typeof node.url === "string" ? node.url : "#"}
        >
          {children}
        </a>
      );
    default:
      return (
        <p key={index} className="leading-8 text-brand-ink/80">
          {children ?? toPlainText(node)}
        </p>
      );
  }
};

export const RichText = ({ value }: { value: unknown }) => {
  if (!value) {
    return null;
  }

  if (typeof value === "string") {
    return <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: value }} />;
  }

  const nodes = Array.isArray(value)
    ? value
    : Array.isArray((value as { root?: { children?: unknown[] } }).root?.children)
      ? ((value as { root: { children: unknown[] } }).root.children)
      : [];

  return <div className="space-y-5">{nodes.map((node, index) => renderNode(node as NodeValue, index))}</div>;
};
