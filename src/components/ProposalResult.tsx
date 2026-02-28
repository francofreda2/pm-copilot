import React from 'react';
import { ProjectProposal } from '../types';
import { Target, CheckCircle2, AlertTriangle, ListTree, Flag, Activity, HelpCircle, Download } from 'lucide-react';

interface ProposalResultProps {
  proposal: ProjectProposal;
}

export default function ProposalResult({ proposal }: ProposalResultProps) {
  
  const handleExportMarkdown = () => {
    const markdown = `
# Propuesta de Proyecto: PM Copilot

## Resumen Ejecutivo
${proposal.executiveSummary}

## Objetivos
**Objetivo General:**
${proposal.generalObjective}

**Objetivos Específicos:**
${proposal.specificObjectives.map(obj => `- ${obj}`).join('\n')}

## Alcance
**Incluye:**
${proposal.scope.includes.map(item => `- ${item}`).join('\n')}

**Excluye:**
${proposal.scope.excludes.map(item => `- ${item}`).join('\n')}

## Supuestos y Restricciones
${proposal.assumptionsAndConstraints.map(item => `- ${item}`).join('\n')}

## Estructura de Desglose del Trabajo (EDT)
\`\`\`text
${proposal.wbsAscii}
\`\`\`

## Entregables Principales
${proposal.deliverables.map(item => `- ${item}`).join('\n')}

## Hitos
${proposal.milestones.map(m => `- **${m.name}**: ${m.description}`).join('\n')}

## Riesgos y Mitigaciones
${proposal.risks.map(r => `- **Riesgo**: ${r.risk}\n  - *Mitigación*: ${r.mitigation}`).join('\n')}

## KPIs Sugeridos
${proposal.kpis.map(kpi => `- ${kpi}`).join('\n')}

## Pendientes de Validación
${proposal.pendingValidation.map(item => `- ${item}`).join('\n')}
    `.trim();

    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'propuesta_proyecto.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-zinc-200 space-y-10">
      
      {/* Header / Export */}
      <div className="flex justify-between items-start border-b border-zinc-100 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Propuesta de Proyecto</h2>
          <p className="text-zinc-500 mt-1">Generada por PM Copilot</p>
        </div>
        <button 
          onClick={handleExportMarkdown}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          Exportar .md
        </button>
      </div>

      {/* Resumen Ejecutivo */}
      <section>
        <h3 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
          <Target className="w-5 h-5 text-indigo-500" />
          Resumen Ejecutivo
        </h3>
        <p className="text-zinc-700 leading-relaxed bg-zinc-50 p-4 rounded-xl border border-zinc-100">
          {proposal.executiveSummary}
        </p>
      </section>

      {/* Objetivos */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3">Objetivo General</h3>
          <p className="text-zinc-700 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50">
            {proposal.generalObjective}
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3">Objetivos Específicos</h3>
          <ul className="space-y-2">
            {proposal.specificObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2 text-zinc-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Alcance */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-50/50 p-5 rounded-xl border border-emerald-100/50">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800 mb-3">Incluye</h3>
          <ul className="space-y-2">
            {proposal.scope.includes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-emerald-900 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-rose-50/50 p-5 rounded-xl border border-rose-100/50">
          <h3 className="text-sm font-bold uppercase tracking-wider text-rose-800 mb-3">Excluye</h3>
          <ul className="space-y-2">
            {proposal.scope.excludes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-rose-900 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EDT / WBS */}
      <section>
        <h3 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
          <ListTree className="w-5 h-5 text-indigo-500" />
          Estructura de Desglose del Trabajo (EDT)
        </h3>
        <div className="bg-zinc-900 text-zinc-300 p-5 rounded-xl overflow-x-auto font-mono text-sm leading-relaxed">
          <pre>{proposal.wbsAscii}</pre>
        </div>
      </section>

      {/* Hitos y Entregables */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
            <Flag className="w-5 h-5 text-indigo-500" />
            Hitos Principales
          </h3>
          <div className="space-y-3">
            {proposal.milestones.map((milestone, idx) => (
              <div key={idx} className="bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                <p className="font-medium text-zinc-900 text-sm">{milestone.name}</p>
                <p className="text-zinc-600 text-sm mt-1">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3">Entregables</h3>
          <ul className="space-y-2">
            {proposal.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2 text-zinc-700 bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-100">
                <div className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Riesgos y KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Riesgos y Mitigaciones
          </h3>
          <div className="space-y-3">
            {proposal.risks.map((risk, idx) => (
              <div key={idx} className="bg-amber-50/50 p-3 rounded-lg border border-amber-100/50">
                <p className="font-medium text-amber-900 text-sm">Riesgo: {risk.risk}</p>
                <p className="text-amber-700 text-sm mt-1">Mitigación: {risk.mitigation}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-500" />
            KPIs Sugeridos
          </h3>
          <ul className="space-y-2">
            {proposal.kpis.map((kpi, idx) => (
              <li key={idx} className="flex items-center gap-2 text-zinc-700 bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-100">
                <span className="text-sm">{kpi}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pendientes de Validación */}
      <section className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
        <h3 className="text-lg font-semibold text-indigo-900 mb-3 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600" />
          Pendientes de Validación
        </h3>
        <ul className="space-y-2">
          {proposal.pendingValidation.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-indigo-800">
              <span className="shrink-0 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}
