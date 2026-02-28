import React from 'react';
import { HistoryRecord } from '../types';
import { Clock, ChevronRight } from 'lucide-react';

interface HistorySidebarProps {
  history: HistoryRecord[];
  onSelect: (record: HistoryRecord) => void;
  selectedId?: string;
}

export default function HistorySidebar({ history, onSelect, selectedId }: HistorySidebarProps) {
  if (history.length === 0) {
    return (
      <div className="p-4 text-center text-zinc-500 text-sm">
        No hay proyectos en el historial.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 px-2 flex items-center gap-2">
        <Clock className="w-4 h-4" />
        Proyectos Anteriores
      </h3>
      <div className="space-y-1">
        {history.map((record) => (
          <button
            key={record.id}
            onClick={() => onSelect(record)}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between group ${
              selectedId === record.id
                ? 'bg-indigo-50 text-indigo-700 font-medium'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            <div className="truncate pr-4">
              <p className="truncate">{record.input.description}</p>
              <p className="text-xs opacity-60 mt-0.5">
                {new Date(record.createdAt).toLocaleDateString()}
              </p>
            </div>
            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
              selectedId === record.id ? 'text-indigo-400' : 'text-zinc-300 group-hover:text-zinc-400'
            }`} />
          </button>
        ))}
      </div>
    </div>
  );
}
