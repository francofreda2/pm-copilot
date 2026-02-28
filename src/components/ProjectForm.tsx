import React, { useState } from 'react';
import { ProjectInput } from '../types';
import { Loader2, Send } from 'lucide-react';

interface ProjectFormProps {
  onSubmit: (data: ProjectInput) => void;
  isLoading: boolean;
}

export default function ProjectForm({ onSubmit, isLoading }: ProjectFormProps) {
  const [formData, setFormData] = useState<ProjectInput>({
    description: '',
    projectType: '',
    businessObjective: '',
    area: '',
    systems: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-zinc-200">
      <div>
        <h2 className="text-xl font-semibold text-zinc-900 mb-1">Nuevo Proyecto</h2>
        <p className="text-sm text-zinc-500 mb-6">Describe el proyecto para generar los artefactos de PM.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-zinc-700 mb-1">
            Descripción breve del proyecto *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Ej: Implementar un nuevo sistema de gestión de proveedores para automatizar el alta y validación..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="projectType" className="block text-sm font-medium text-zinc-700 mb-1">
              Tipo de Proyecto
            </label>
            <input
              type="text"
              id="projectType"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ej: Desarrollo de Software, Infraestructura..."
            />
          </div>
          <div>
            <label htmlFor="businessObjective" className="block text-sm font-medium text-zinc-700 mb-1">
              Objetivo de Negocio
            </label>
            <input
              type="text"
              id="businessObjective"
              name="businessObjective"
              value={formData.businessObjective}
              onChange={handleChange}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ej: Reducir costos operativos en un 15%"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-zinc-700 mb-1">
              Área / Departamento
            </label>
            <input
              type="text"
              id="area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ej: Finanzas, RRHH, IT..."
            />
          </div>
          <div>
            <label htmlFor="systems" className="block text-sm font-medium text-zinc-700 mb-1">
              Sistemas Involucrados
            </label>
            <input
              type="text"
              id="systems"
              name="systems"
              value={formData.systems}
              onChange={handleChange}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ej: SAP, Salesforce, AWS..."
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setFormData({
            description: '',
            projectType: '',
            businessObjective: '',
            area: '',
            systems: ''
          })}
          disabled={isLoading || (!formData.description && !formData.projectType && !formData.businessObjective && !formData.area && !formData.systems)}
          className="px-4 py-2.5 rounded-lg border border-zinc-200 text-zinc-600 font-medium hover:bg-zinc-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Limpiar
        </button>
        <button
          type="submit"
          disabled={isLoading || !formData.description.trim()}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generando Propuesta...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Generar Propuesta
            </>
          )}
        </button>
      </div>
    </form>
  );
}
