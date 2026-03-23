'use client';

import { useState } from 'react';
import { Program } from '../types';

interface EditProgramProps {
  program: Program;
  onSave: (updatedProgram: Program) => void;
  onCancel: () => void;
}

export default function EditProgram({ program, onSave, onCancel }: EditProgramProps) {
  const [name, setName] = useState(program.name);
  const [description, setDescription] = useState(program.description);

  const handleSave = () => {
    onSave({ ...program, name, description });
  };

  return (
    <div className="rounded-lg border p-6 shadow">
      <h2 className="text-2xl font-bold">Edit Program</h2>
      <div className="mt-4">
        <label className="block text-sm font-medium">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
      <div className="mt-4 flex gap-2">
        <button
          onClick={handleSave}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="rounded bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}