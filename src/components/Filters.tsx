'use client';

import { useState } from 'react';

interface FiltersProps {
  phases: string[];
  therapeuticAreas: string[];
  onFilterChange: (filters: { phase: string; therapeuticArea: string }) => void;
}

export default function Filters({ phases, therapeuticAreas, onFilterChange }: FiltersProps) {
  const [selectedPhase, setSelectedPhase] = useState('');
  const [selectedArea, setSelectedArea] = useState('');

  const handlePhaseChange = (phase: string) => {
    setSelectedPhase(phase);
    onFilterChange({ phase, therapeuticArea: selectedArea });
  };

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    onFilterChange({ phase: selectedPhase, therapeuticArea: area });
  };

  return (
    <div className="mb-4 flex gap-4">
      <div>
        <label className="block text-sm font-medium">Phase</label>
        <select
          value={selectedPhase}
          onChange={(e) => handlePhaseChange(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="">All</option>
          {phases.map((phase) => (
            <option key={phase} value={phase}>
              {phase}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Therapeutic Area</label>
        <select
          value={selectedArea}
          onChange={(e) => handleAreaChange(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="">All</option>
          {therapeuticAreas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}