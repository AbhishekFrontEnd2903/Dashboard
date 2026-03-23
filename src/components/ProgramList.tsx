'use client';

import { Program } from '../types';

interface ProgramListProps {
  programs: Program[];
  onSelectProgram: (program: Program) => void;
}

export default function ProgramList({ programs, onSelectProgram }: ProgramListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <div
          key={program.id}
          className="cursor-pointer rounded-lg border p-4 shadow hover:shadow-md"
          onClick={() => onSelectProgram(program)}
        >
          <h3 className="text-lg font-semibold">{program.name}</h3>
          <p className="text-sm text-gray-600">{program.phase} - {program.therapeuticArea}</p>
          <p className="text-sm">{program.description}</p>
          <p className="text-sm">Studies: {program.studies.length}</p>
        </div>
      ))}
    </div>
  );
}