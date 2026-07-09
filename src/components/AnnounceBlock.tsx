import type { AnnounceData } from '../types';

interface AnnounceBlockProps {
  data: AnnounceData;
}

export function AnnounceBlock({ data }: AnnounceBlockProps) {
  return (
    <div className="announce-block">
      <p className="announce-title">{data.title}</p>
      {data.lines.map((line, idx) => (
        <p key={idx} className="announce-line" dangerouslySetInnerHTML={{ __html: line }} />
      ))}
    </div>
  );
}
