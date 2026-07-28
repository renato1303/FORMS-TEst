import React from 'react';
import { LeadData } from '../types';
import { 
  User, Mail, Phone, Building2, Briefcase, DollarSign, BarChart2, 
  TrendingUp, Calendar, ShieldAlert, Zap, Globe, Cpu, Users, Target, Activity
} from 'lucide-react';

interface SummaryProps {
  lead: LeadData;
}

export default function LeadSummary({ lead }: SummaryProps) {
  // Safe extraction of multiselect array
  const oportunidadesArray = Array.isArray(lead.origemLeads) 
    ? lead.origemLeads 
    : [lead.origemLeads || 'Não informado'];

  const summaryFields = [
    { label: 'Nome Completo', value: lead.nome, icon: User, color: 'text-brand-cyan' },
    { label: 'WhatsApp / Telefone', value: lead.whatsapp || lead.telefone, icon: Phone, color: 'text-brand-cyan' },
    { label: 'E-mail', value: lead.email, icon: Mail, color: 'text-brand-cyan' },
    { label: 'Segmento da Empresa', value: lead.segmento, icon: Briefcase, color: 'text-brand-green' },
    { label: 'Papel na Empresa', value: lead.papelEmpresa, icon: User, color: 'text-brand-cyan' },
    { label: 'Receita Mensal', value: lead.faturamento, icon: DollarSign, color: 'text-brand-green' },
    { label: 'Tamanho da Equipe', value: lead.tamanhoEquipe, icon: Users, color: 'text-brand-cyan' },
  ].filter(f => f.value && f.value !== 'Não informado' && f.value !== '');

  return (
    <div className="w-full text-left mt-6" id="lead-diagnostico-summary">
      <div className="flex items-center gap-2 mb-4 bg-brand-green/10 border border-brand-green/20 rounded-xl px-4 py-3">
        <Zap className="w-5 h-5 text-brand-green shrink-0 animate-pulse" />
        <p className="text-xs text-white tracking-wide leading-relaxed font-sans font-medium">
          Diagnóstico pronto para a sua operação estratégica. Com base nos seus dados de faturamento (<span className="text-brand-green font-bold">{lead.faturamento}</span>) e processos, preparamos um plano de crescimento sob medida.
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-5 shadow-2xl relative overflow-hidden border border-white/5 bg-[#0D0D0D]/90">
        {/* Futuristic decor corner lines */}
        <div className="absolute top-0 right-0 w-8 h-[1px] bg-brand-green/30" />
        <div className="absolute top-0 right-0 w-[1px] h-8 bg-brand-green/30" />
        <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-brand-cyan/30" />
        <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-brand-cyan/30" />

        <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
          <h3 className="font-display font-medium text-xs tracking-widest text-[#A1A1AA] uppercase flex items-center gap-2">
            <span>DIAGNÓSTICO E QUALIFICAÇÃO SALES LAB COMPANY</span>
          </h3>
          <span className="text-[10px] font-mono text-brand-green bg-brand-green/10 border border-brand-green/20 rounded px-2 py-0.5 animate-pulse">
            ANALISADO
          </span>
        </div>

        {/* Bento Grid layout for response review */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
          {summaryFields.map((field, idx) => {
            const IconComponent = field.icon;
            return (
              <div 
                key={idx} 
                className="flex items-start gap-3 bg-[#050505]/75 border border-white/5 hover:border-white/10 rounded-xl p-3 transition-colors group"
                id={`summary-item-${idx}`}
              >
                <div className={`p-1.5 rounded-lg bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors ${field.color}`}>
                  <IconComponent className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-0.5">
                    {field.label}
                  </p>
                  <p className="text-xs font-sans font-medium text-white truncate whitespace-normal leading-tight">
                    {field.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* LGPD validation flag indicator */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5 text-[10px] font-mono text-brand-green">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>AUTORIZAÇÃO DE TRATAMENTO DE DADOS COMERCIAIS ATIVA (LGPD)</span>
        </div>
      </div>
    </div>
  );
}
