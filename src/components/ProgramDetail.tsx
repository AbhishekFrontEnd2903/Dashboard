'use client';

import { Program } from '../types';

interface ProgramDetailProps {
  program: Program | null;
  onBack: () => void;
  onEdit: (program: Program) => void;
}

export default function ProgramDetail({ program, onBack, onEdit }: ProgramDetailProps) {
  if (!program) return null;

  return (
    <div className="rounded-lg border p-6 shadow">
      <button onClick={onBack} className="mb-4 text-blue-600 hover:underline">
        Back to Programs
      </button>
      <h2 className="text-2xl font-bold">{program.name}</h2>
      <p className="text-gray-600">{program.phase} - {program.therapeuticArea}</p>
      <p className="mt-2">{program.description}</p>
      <button
        onClick={() => onEdit(program)}
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Edit Metadata
      </button>

      <div className="mt-6">
        <h3 className="text-xl font-semibold">Milestones</h3>
        <ul className="mt-2 space-y-2">
          {program.milestones.map((milestone) => (
            <li key={milestone.id} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${milestone.status === 'completed' ? 'bg-green-500' : milestone.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-500'}`}></span>
              <span>{milestone.date}: {milestone.description}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold">Studies</h3>
        <div className="mt-2 space-y-4">
          {program.studies.map((study) => (
            <div key={study.id} className="rounded border p-4">
              <h4 className="font-medium">{study.name}</h4>
              <p>Status: {study.status}</p>
              <p>Enrollment: {study.enrollment.current} / {study.enrollment.target}</p>
              <div className="mt-2 h-2 bg-gray-200 rounded">
                <div
                  className="h-2 bg-blue-500 rounded"
                  style={{ width: `${(study.enrollment.current / study.enrollment.target) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}