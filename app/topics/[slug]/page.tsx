"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import CodeSnippet from "@/components/CodeSnippet";
import { topics } from "@/data/topics";
import { isTopicStudied, toggleTopic } from "@/lib/progress";
import { cn } from "@/lib/utils";

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let codeLang = "";
  let blockIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("```") && !inCodeBlock) {
      inCodeBlock = true;
      codeLang = line.slice(3).trim() || "text";
      codeLines = [];
      continue;
    }
    if (line.startsWith("```") && inCodeBlock) {
      inCodeBlock = false;
      elements.push(
        <pre
          key={`code-${blockIndex++}`}
          className="bg-muted/50 rounded-lg p-4 overflow-x-auto text-sm font-mono my-3 border border-border"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }
    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-lg font-semibold mt-6 mb-2">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="text-xl font-bold mt-8 mb-3">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("| ") && line.includes("|")) {
      const cells = line
        .split("|")
        .filter((c) => c.trim())
        .map((c) => c.trim());
      const isHeader =
        i + 1 < lines.length && lines[i + 1].match(/^\|[\s-|]+\|$/);
      const isSeparator = line.match(/^\|[\s-|]+\|$/);
      if (isSeparator) continue;
      elements.push(
        <tr key={i} className={isHeader ? "font-semibold bg-muted/30" : ""}>
          {cells.map((cell, ci) => (
            <td key={ci} className="border border-border px-3 py-1.5 text-sm">
              {renderInline(cell)}
            </td>
          ))}
        </tr>
      );
    } else if (line.startsWith("- **") || line.startsWith("- ")) {
      elements.push(
        <li key={i} className="ml-4 text-sm leading-relaxed list-disc">
          {renderInline(line.slice(2))}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      elements.push(
        <li key={i} className="ml-4 text-sm leading-relaxed list-decimal">
          {renderInline(line.replace(/^\d+\.\s/, ""))}
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
    } else {
      elements.push(
        <p key={i} className="text-sm leading-relaxed">
          {renderInline(line)}
        </p>
      );
    }
  }

  const hasTable = elements.some(
    (el) => el && typeof el === "object" && "type" in (el as React.ReactElement) && (el as React.ReactElement).type === "tr"
  );

  if (hasTable) {
    const tableRows: React.ReactNode[] = [];
    const nonTableElements: React.ReactNode[] = [];
    let inTable = false;

    for (const el of elements) {
      const isRow =
        el && typeof el === "object" && "type" in (el as React.ReactElement) && (el as React.ReactElement).type === "tr";
      if (isRow) {
        if (!inTable) inTable = true;
        tableRows.push(el);
      } else {
        if (inTable) {
          nonTableElements.push(
            <div key={`table-${tableRows.length}`} className="overflow-x-auto my-3">
              <table className="w-full border-collapse border border-border rounded">
                <tbody>{[...tableRows]}</tbody>
              </table>
            </div>
          );
          tableRows.length = 0;
          inTable = false;
        }
        nonTableElements.push(el);
      }
    }
    if (tableRows.length > 0) {
      nonTableElements.push(
        <div key={`table-final`} className="overflow-x-auto my-3">
          <table className="w-full border-collapse border border-border rounded">
            <tbody>{[...tableRows]}</tbody>
          </table>
        </div>
      );
    }
    return <div className="space-y-0.5">{nonTableElements}</div>;
  }

  return <div className="space-y-0.5">{elements}</div>;
}

function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**")) {
      parts.push(
        <strong key={match.index} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`")) {
      parts.push(
        <code
          key={match.index}
          className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export default function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const topic = topics.find((t) => t.slug === slug);
  const [mounted, setMounted] = useState(false);
  const [studied, setStudied] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (topic) {
      setStudied(isTopicStudied(topic.slug));
    }
  }, [topic]);

  if (!topic) return notFound();

  const currentIndex = topics.findIndex((t) => t.slug === slug);
  const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
  const nextTopic =
    currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

  function handleToggle() {
    if (!topic) return;
    const next = toggleTopic(topic.slug);
    setStudied(next);
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/topics" className="hover:underline">
          Topics
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{topic.title}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{topic.icon}</span>
          <div>
            <h1 className="text-2xl font-bold">{topic.title}</h1>
            <Badge
              variant="secondary"
              className="mt-1 text-xs"
            >
              {topic.category}
            </Badge>
          </div>
        </div>
        {mounted && (
          <button
            onClick={handleToggle}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
              studied
                ? "bg-green-500 text-white border-green-500"
                : "border-border hover:bg-accent"
            )}
          >
            {studied ? "✓ Studied" : "Mark as Studied"}
          </button>
        )}
      </div>

      {/* Key Concepts */}
      <Card>
        <CardContent className="p-4">
          <h2 className="text-sm font-semibold uppercase text-muted-foreground mb-2">
            Key Concepts
          </h2>
          <div className="flex flex-wrap gap-2">
            {topic.keyConcepts.map((concept, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {concept}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardContent className="p-6">
          <MarkdownContent content={topic.notes} />
        </CardContent>
      </Card>

      {/* Code Blocks */}
      {topic.codeBlocks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Code Examples</h2>
          {topic.codeBlocks.map((block, i) => (
            <CodeSnippet
              key={i}
              title={block.title}
              language={block.language}
              code={block.code}
            />
          ))}
        </div>
      )}

      {/* Interview Tips */}
      {topic.interviewTips.length > 0 && (
        <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold uppercase text-amber-800 dark:text-amber-200 mb-2">
              Interview Tips
            </h2>
            <ul className="space-y-1.5">
              {topic.interviewTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-amber-600 dark:text-amber-400 shrink-0">💡</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        {prevTopic ? (
          <Link
            href={`/topics/${prevTopic.slug}`}
            className="text-sm text-primary hover:underline"
          >
            ← {prevTopic.title}
          </Link>
        ) : (
          <span />
        )}
        {nextTopic ? (
          <Link
            href={`/topics/${nextTopic.slug}`}
            className="text-sm text-primary hover:underline"
          >
            {nextTopic.title} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
