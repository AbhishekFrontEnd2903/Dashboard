'use client';

import { useState, useMemo } from 'react';
import { programs } from '../data/syntheticData';
import { Program } from '../types';
import Filters from '../components/Filters';
import ProgramList from '../components/ProgramList';
import ProgramDetail from '../components/ProgramDetail';
import EditProgram from '../components/EditProgram';

export default function Home() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [filters, setFilters] = useState({ phase: '', therapeuticArea: '' });
  const [allPrograms, setAllPrograms] = useState(programs);

  const phases = useMemo(() => Array.from(new Set(programs.map(p => p.phase))), []);
  const therapeuticAreas = useMemo(() => Array.from(new Set(programs.map(p => p.therapeuticArea))), []);

  const filteredPrograms = useMemo(() => {
    return allPrograms.filter(program => {
      const phaseMatch = !filters.phase || program.phase === filters.phase;
      const areaMatch = !filters.therapeuticArea || program.therapeuticArea === filters.therapeuticArea;
      return phaseMatch && areaMatch;
    });
  }, [allPrograms, filters]);

  const handleFilterChange = (newFilters: { phase: string; therapeuticArea: string }) => {
    setFilters(newFilters);
  };

  const handleSelectProgram = (program: Program) => {
    setSelectedProgram(program);
    setEditingProgram(null);
  };

  const handleBack = () => {
    setSelectedProgram(null);
  };

  const handleEdit = (program: Program) => {
    setEditingProgram(program);
  };

  const handleSaveEdit = (updatedProgram: Program) => {
    setAllPrograms(prev => prev.map(p => p.id === updatedProgram.id ? updatedProgram : p));
    setSelectedProgram(updatedProgram);
    setEditingProgram(null);
  };

  const handleCancelEdit = () => {
    setEditingProgram(null);
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Drug Development Portfolio Dashboard</h1>
      {editingProgram ? (
        <EditProgram
          program={editingProgram}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
      ) : selectedProgram ? (
        <ProgramDetail
          program={selectedProgram}
          onBack={handleBack}
          onEdit={handleEdit}
        />
      ) : (
        <>
          <Filters
            phases={phases}
            therapeuticAreas={therapeuticAreas}
            onFilterChange={handleFilterChange}
          />
          <ProgramList
            programs={filteredPrograms}
            onSelectProgram={handleSelectProgram}
          />
        </>
      )}
    </main>
  );
}