import { useState } from 'react';
import type { SolutionFilterData } from '../types';

interface SolutionFilterProps {
  data: SolutionFilterData;
}

export function SolutionFilter({ data }: SolutionFilterProps) {
  const [activeSolution, setActiveSolution] = useState(data.solutions[0]);
  const [activeScene, setActiveScene] = useState(data.scenes[0]);
  const [version, setVersion] = useState(data.version);

  return (
    <div className="solution-filter">
      <div className="filter-row">
        <span className="filter-label">解决方案：</span>
        <div className="filter-tags">
          {data.solutions.map((s) => (
            <span
              key={s}
              className={`filter-tag${s === activeSolution ? ' active' : ''}`}
              onClick={() => setActiveSolution(s)}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <span className="filter-label">场景：</span>
        <div className="filter-tags">
          {data.scenes.map((s) => (
            <span
              key={s}
              className={`filter-tag${s === activeScene ? ' active' : ''}`}
              onClick={() => setActiveScene(s)}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <span className="filter-label">版本：</span>
        <select className="version-select" value={version} onChange={(e) => setVersion(e.target.value)}>
          <option>{data.version}</option>
        </select>
      </div>
    </div>
  );
}
