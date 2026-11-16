import React from 'react';

interface AiMarkdownContentProps {
  content: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-[#26352D]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${keyIdx++}`} className="italic font-serif text-[#174D35]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1.5 py-0.5 rounded bg-[#F5F3E8] text-[#174D35] font-mono text-xs border border-[#E5E8DD]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : [text];
}

export const AiMarkdownContent: React.FC<AiMarkdownContentProps> = ({ content }) => {
  const lines = (content || '').replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: Array<{ ordered: boolean; text: string }> = [];
  let listType: 'ul' | 'ol' | null = null;
  let blockIdx = 0;

  const flushList = () => {
    if (listItems.length === 0 || !listType) return;
    if (listType === 'ol') {
      blocks.push(
        <ol
          key={`ol-${blockIdx++}`}
          className="list-decimal pl-5 space-y-1.5 text-sm text-[#26352D]/90 leading-relaxed"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item.text)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul
          key={`ul-${blockIdx++}`}
          className="list-disc pl-5 space-y-1.5 text-sm text-[#26352D]/90 leading-relaxed marker:text-[#72A85B]"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item.text)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      continue;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      flushList();
      blocks.push(<hr key={`hr-${blockIdx++}`} className="border-t border-[#E5E8DD] my-2" />);
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList();
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      blocks.push(
        <h4
          key={`h-${blockIdx++}`}
          className={`font-display font-bold text-[#174D35] pt-1 ${
            level <= 2 ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
          }`}
        >
          {renderInlineFormatting(headingText)}
        </h4>
      );
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (listType === 'ol') flushList();
      listType = 'ul';
      listItems.push({ ordered: false, text: bulletMatch[1] });
      continue;
    }

    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (listType === 'ul') flushList();
      listType = 'ol';
      listItems.push({ ordered: true, text: orderedMatch[1] });
      continue;
    }

    flushList();
    blocks.push(
      <p key={`p-${blockIdx++}`} className="text-sm text-[#26352D]/90 leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  }

  flushList();

  return <div className="space-y-2.5">{blocks}</div>;
};
