import type { ReactNode } from 'react';
import { parseMdxBlocks } from '@/src/lib/mdx';
import { getSafeMarkdownHref } from '@/src/lib/sanitize';
import { CodeBlock } from '@/src/components/ui/CodeBlock';

function renderInlineFormatting(text: string): ReactNode[] {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
    if (linkMatch) {
      const label = linkMatch[1];
      const safeHref = getSafeMarkdownHref(linkMatch[2]);
      if (!safeHref) {
        return <span key={idx}>{label}</span>;
      }
      const isExternal = safeHref.startsWith('http://') || safeHref.startsWith('https://');
      return (
        <a
          key={idx}
          href={safeHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-[#A78BFA] underline decoration-[#8B5CF6]/50 underline-offset-4 hover:text-[#F5F5F7] transition-colors"
        >
          {label}
        </a>
      );
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#F5F5F7]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.88em] text-[#E4E4E7]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

interface MdxRendererProps {
  content: string;
}

export function MdxRenderer({ content }: MdxRendererProps) {
  const blocks = parseMdxBlocks(content);

  return (
    <div className="space-y-6 text-[15px] sm:text-base leading-[1.75] text-[#D4D4D8]">
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 1) {
            return (
              <h2
                key={index}
                className="pt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]"
              >
                {block.text}
              </h2>
            );
          }
          if (block.level === 2) {
            return (
              <h3
                key={index}
                className="pt-4 text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F7]"
              >
                {block.text}
              </h3>
            );
          }
          return (
            <h4
              key={index}
              className="pt-2 text-lg font-semibold text-[#F5F5F7]"
            >
              {block.text}
            </h4>
          );
        }

        if (block.type === 'paragraph') {
          return <p key={index}>{renderInlineFormatting(block.text)}</p>;
        }

        if (block.type === 'unordered-list') {
          return (
            <ul key={index} className="space-y-2.5 pl-5 list-disc marker:text-[#8B5CF6]">
              {block.items.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {renderInlineFormatting(item)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ordered-list') {
          return (
            <ol key={index} className="space-y-2.5 pl-5 list-decimal marker:text-[#8B5CF6] marker:font-mono">
              {block.items.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {renderInlineFormatting(item)}
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === 'blockquote') {
          return (
            <blockquote
              key={index}
              className="rounded-xl border border-white/[0.08] bg-[#111114] px-5 py-4 text-sm sm:text-base text-[#E4E4E7]"
            >
              {renderInlineFormatting(block.text)}
            </blockquote>
          );
        }

        return <CodeBlock key={index} code={block.code} language={block.language} />;
      })}
    </div>
  );
}
