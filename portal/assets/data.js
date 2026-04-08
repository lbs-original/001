/* ═══════════════════════════════════════════
   ACERTIK · PORTAL DO CLIENTE · MOCK DATA
   ───────────────────────────────────────────
   Este arquivo simula a estrutura de dados que
   virá do banco de dados de clientes.
   Substituir `window.ACERTIK_DB` por uma camada
   que busca os dados via API quando integrar.
═══════════════════════════════════════════ */

(function () {
  'use strict';

  const MONTHS = ['Abr/25', 'Mai/25', 'Jun/25', 'Jul/25', 'Ago/25', 'Set/25',
                  'Out/25', 'Nov/25', 'Dez/25', 'Jan/26', 'Fev/26', 'Mar/26'];

  /** Clientes pré-cadastrados (no futuro virá do DB) */
  const clients = {
    'alpha': {
      id: 'alpha',
      accessCode: 'ALPHA-2026',
      name: 'Alpha Indústria Metalúrgica Ltda',
      shortName: 'Alpha Indústria',
      cnpj: '12.345.678/0001-90',
      regime: 'Lucro Real',
      sector: 'Indústria · Metalurgia',
      contact: {
        responsible: 'Dir. Financeiro',
        email: 'financeiro@alpha.com.br'
      },
      period: 'Abr/2025 — Mar/2026',

      kpis: {
        savings: {
          label: 'Economia tributária (12m)',
          value: 3_845_200,
          format: 'currency',
          trend: +18.4,
          trendLabel: 'vs ano anterior',
          icon: 'savings'
        },
        credits: {
          label: 'Créditos a recuperar',
          value: 1_280_600,
          format: 'currency',
          trend: +6.2,
          trendLabel: 'últimos 90 dias',
          icon: 'credits'
        },
        compliance: {
          label: 'Compliance fiscal',
          value: 98,
          format: 'percent',
          trend: +2,
          trendLabel: 'obrigações em dia',
          icon: 'shield',
          variant: 'default'
        },
        nextObligation: {
          label: 'Próxima obrigação',
          value: 'EFD-Contribuições',
          subvalue: 'em 6 dias · 15/abr',
          format: 'text',
          icon: 'calendar',
          variant: 'warm'
        }
      },

      // Carga tributária mensal (R$) — últimos 12 meses
      taxBurden: {
        months: MONTHS,
        values: [412000, 438000, 421000, 405000, 398000, 389000,
                 402000, 415000, 428000, 392000, 378000, 365000]
      },

      // Composição dos tributos (últimos 12 meses)
      taxComposition: [
        { label: 'ICMS',     value: 38.2, color: '#3ecf8e' },
        { label: 'PIS/COFINS', value: 22.5, color: '#2a9b66' },
        { label: 'IRPJ',     value: 14.8, color: '#d4a853' },
        { label: 'CSLL',     value: 9.3,  color: '#b88d3f' },
        { label: 'IPI',      value: 8.7,  color: '#6ab8e8' },
        { label: 'Outros',   value: 6.5,  color: '#5a6b64' }
      ],

      // Economia mês a mês (R$)
      savingsMonthly: {
        months: MONTHS,
        values: [242000, 268000, 278000, 295000, 310000, 322000,
                 335000, 348000, 352000, 365000, 372000, 358200]
      },

      // Recuperação de créditos por linha
      creditRecovery: [
        { label: 'PIS/COFINS sobre insumos',  value: 485000 },
        { label: 'ICMS sobre energia',         value: 312000 },
        { label: 'ICMS-ST recuperável',        value: 248000 },
        { label: 'INSS sobre verbas indenizatórias', value: 142000 },
        { label: 'IPI recuperável',            value: 93600 }
      ],

      // Próximas obrigações fiscais
      obligations: [
        { date: '15/04/2026', name: 'EFD-Contribuições',  period: 'mar/2026', status: 'warn' },
        { date: '20/04/2026', name: 'DCTF Mensal',        period: 'mar/2026', status: 'info' },
        { date: '25/04/2026', name: 'EFD-ICMS/IPI',       period: 'mar/2026', status: 'info' },
        { date: '30/04/2026', name: 'DIRF Retificadora',  period: '2025',     status: 'info' },
        { date: '10/05/2026', name: 'ECD',                period: '2025',     status: 'ok' }
      ],

      // Oportunidades identificadas pela consultoria
      opportunities: [
        {
          title: 'Recuperação de créditos de PIS/COFINS',
          desc: 'Identificamos créditos de insumos não aproveitados nos últimos 5 anos passíveis de recuperação via PER/DCOMP.',
          value: 'R$ 485.000',
          marker: '01'
        },
        {
          title: 'Revisão de benefícios fiscais de ICMS',
          desc: 'Operações interestaduais elegíveis a benefícios fiscais não utilizados. Potencial de redução de 12% na carga de ICMS.',
          value: 'R$ 320.000/ano',
          marker: '02'
        },
        {
          title: 'Reorganização societária',
          desc: 'Estudo aponta que a segregação de atividades em duas filiais reduziria a base de CSLL em aproximadamente 18%.',
          value: 'R$ 215.000/ano',
          marker: '03'
        }
      ],

      // Histórico de ações recentes
      timeline: [
        { date: '02/04/2026', title: 'PER/DCOMP protocolado',
          desc: 'Pedido de ressarcimento de PIS/COFINS referente a Q1/2026 — R$ 124.500.' },
        { date: '27/03/2026', title: 'Consultoria · reunião mensal',
          desc: 'Apresentação do relatório trimestral e revisão de oportunidades fiscais.' },
        { date: '18/03/2026', title: 'EFD-Contribuições validada',
          desc: 'Transmissão bem-sucedida para o período fev/2026.' },
        { date: '05/03/2026', title: 'Parecer técnico emitido',
          desc: 'Análise de elegibilidade para o PERSE — setor industrial.' }
      ]
    },

    'beta': {
      id: 'beta',
      accessCode: 'BETA-2026',
      name: 'Beta Distribuidora e Comércio S.A.',
      shortName: 'Beta Distribuidora',
      cnpj: '98.765.432/0001-10',
      regime: 'Lucro Presumido',
      sector: 'Comércio · Distribuição',
      contact: {
        responsible: 'Controller',
        email: 'controller@beta.com.br'
      },
      period: 'Abr/2025 — Mar/2026',

      kpis: {
        savings: {
          label: 'Economia tributária (12m)',
          value: 1_285_400,
          format: 'currency',
          trend: +12.1,
          trendLabel: 'vs ano anterior',
          icon: 'savings'
        },
        credits: {
          label: 'Créditos a recuperar',
          value: 432_800,
          format: 'currency',
          trend: +3.8,
          trendLabel: 'últimos 90 dias',
          icon: 'credits'
        },
        compliance: {
          label: 'Compliance fiscal',
          value: 95,
          format: 'percent',
          trend: 0,
          trendLabel: 'obrigações em dia',
          icon: 'shield'
        },
        nextObligation: {
          label: 'Próxima obrigação',
          value: 'DCTF Mensal',
          subvalue: 'em 11 dias · 20/abr',
          format: 'text',
          icon: 'calendar',
          variant: 'warm'
        }
      },

      taxBurden: {
        months: MONTHS,
        values: [145000, 152000, 148000, 156000, 162000, 158000,
                 164000, 171000, 178000, 164000, 158000, 151000]
      },

      taxComposition: [
        { label: 'ICMS',     value: 44.8, color: '#3ecf8e' },
        { label: 'PIS/COFINS', value: 18.2, color: '#2a9b66' },
        { label: 'IRPJ',     value: 13.5, color: '#d4a853' },
        { label: 'CSLL',     value: 8.8,  color: '#b88d3f' },
        { label: 'ISS',      value: 7.2,  color: '#6ab8e8' },
        { label: 'Outros',   value: 7.5,  color: '#5a6b64' }
      ],

      savingsMonthly: {
        months: MONTHS,
        values: [82000, 89000, 94000, 98000, 102000, 105000,
                 110000, 114000, 118000, 122000, 125000, 126400]
      },

      creditRecovery: [
        { label: 'ICMS-ST ressarcimento', value: 198000 },
        { label: 'PIS/COFINS insumos',     value: 124000 },
        { label: 'IRRF a compensar',       value: 68000 },
        { label: 'ISS retido',             value: 42800 }
      ],

      obligations: [
        { date: '20/04/2026', name: 'DCTF Mensal',        period: 'mar/2026', status: 'warn' },
        { date: '25/04/2026', name: 'EFD-ICMS/IPI',       period: 'mar/2026', status: 'info' },
        { date: '30/04/2026', name: 'EFD-Contribuições',  period: 'mar/2026', status: 'info' },
        { date: '30/04/2026', name: 'DIRBI',              period: 'mar/2026', status: 'info' }
      ],

      opportunities: [
        {
          title: 'Revisão de substituição tributária',
          desc: 'Há produtos classificados incorretamente em ST. Reclassificação permite aproveitamento direto de créditos.',
          value: 'R$ 148.000',
          marker: '01'
        },
        {
          title: 'Adesão a programa de regularização',
          desc: 'Elegível ao parcelamento especial de ICMS-SP com desconto de 60% em juros e multas.',
          value: 'Economia de R$ 85.000',
          marker: '02'
        },
        {
          title: 'Mudança de regime tributário',
          desc: 'Simulação indica que migração para Lucro Real com aproveitamento pleno de créditos resultaria em economia anual.',
          value: 'R$ 196.000/ano',
          marker: '03'
        }
      ],

      timeline: [
        { date: '30/03/2026', title: 'Reunião mensal',
          desc: 'Apresentação de relatório e alinhamento sobre migração de regime.' },
        { date: '22/03/2026', title: 'EFD transmitida',
          desc: 'Período fev/2026 validado sem inconsistências.' },
        { date: '12/03/2026', title: 'Notificação Sefaz respondida',
          desc: 'Resposta protocolada para malha fiscal ICMS jan/2026.' }
      ]
    },

    'gamma': {
      id: 'gamma',
      accessCode: 'GAMMA-2026',
      name: 'Gamma Serviços Empresariais ME',
      shortName: 'Gamma Serviços',
      cnpj: '45.678.912/0001-33',
      regime: 'Simples Nacional',
      sector: 'Serviços · Consultoria',
      contact: {
        responsible: 'Sócio-Administrador',
        email: 'contato@gammaservicos.com.br'
      },
      period: 'Abr/2025 — Mar/2026',

      kpis: {
        savings: {
          label: 'Economia tributária (12m)',
          value: 184_750,
          format: 'currency',
          trend: +9.2,
          trendLabel: 'vs ano anterior',
          icon: 'savings'
        },
        credits: {
          label: 'Créditos a recuperar',
          value: 28_400,
          format: 'currency',
          trend: -1.8,
          trendLabel: 'últimos 90 dias',
          icon: 'credits'
        },
        compliance: {
          label: 'Compliance fiscal',
          value: 100,
          format: 'percent',
          trend: +5,
          trendLabel: 'obrigações em dia',
          icon: 'shield'
        },
        nextObligation: {
          label: 'Próxima obrigação',
          value: 'DAS Simples',
          subvalue: 'em 12 dias · 20/abr',
          format: 'text',
          icon: 'calendar',
          variant: 'warm'
        }
      },

      taxBurden: {
        months: MONTHS,
        values: [28000, 29500, 31000, 30500, 32000, 33500,
                 34000, 35500, 36800, 35200, 34100, 33800]
      },

      taxComposition: [
        { label: 'DAS (Simples)', value: 72.5, color: '#3ecf8e' },
        { label: 'ISS retido',    value: 12.4, color: '#2a9b66' },
        { label: 'IRRF',          value: 8.3,  color: '#d4a853' },
        { label: 'INSS',          value: 4.2,  color: '#b88d3f' },
        { label: 'Outros',        value: 2.6,  color: '#5a6b64' }
      ],

      savingsMonthly: {
        months: MONTHS,
        values: [11200, 12400, 13200, 13800, 14500, 15200,
                 15800, 16400, 17000, 17800, 18400, 19050]
      },

      creditRecovery: [
        { label: 'IRRF a compensar',      value: 18400 },
        { label: 'ISS retido na fonte',   value: 10000 }
      ],

      obligations: [
        { date: '20/04/2026', name: 'DAS Simples Nacional', period: 'mar/2026', status: 'warn' },
        { date: '30/04/2026', name: 'DEFIS',                period: '2025',     status: 'info' },
        { date: '31/05/2026', name: 'ECD dispensada',       period: '2025',     status: 'ok' }
      ],

      opportunities: [
        {
          title: 'Enquadramento em anexo mais favorável',
          desc: 'Análise da composição de receitas indica possibilidade de reenquadramento no Anexo III, reduzindo alíquota efetiva.',
          value: 'R$ 22.000/ano',
          marker: '01'
        },
        {
          title: 'Fator R otimizado',
          desc: 'Ajuste da folha de pagamento para manter o Fator R acima de 28% garante permanência em faixa mais vantajosa.',
          value: 'R$ 14.500/ano',
          marker: '02'
        }
      ],

      timeline: [
        { date: '28/03/2026', title: 'DAS transmitido',
          desc: 'Pagamento referente a fev/2026 processado com sucesso.' },
        { date: '15/03/2026', title: 'Consultoria · revisão trimestral',
          desc: 'Análise de enquadramento e projeção de fechamento do ano.' }
      ]
    }
  };

  // ─────────────────────────────────────────────
  // API pública (camada de acesso)
  // Futuramente substituir por chamadas HTTP reais
  // ─────────────────────────────────────────────
  const DB = {
    authenticate(accessCode, password) {
      const code = (accessCode || '').trim().toUpperCase();
      // Autenticação mockada: senha "demo" para todos os clientes de demonstração.
      // Futuramente substituir por autenticação real via API.
      if (password !== 'demo') return null;
      for (const key in clients) {
        if (clients[key].accessCode === code) return clients[key].id;
      }
      return null;
    },

    getClientById(id) {
      return clients[id] || null;
    },

    listClients() {
      return Object.values(clients).map(c => ({
        id: c.id,
        name: c.name,
        accessCode: c.accessCode
      }));
    }
  };

  // Formatadores de apoio (compartilhados com app.js)
  const fmt = {
    currency(value) {
      if (Math.abs(value) >= 1_000_000) {
        return 'R$ ' + (value / 1_000_000).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' mi';
      }
      if (Math.abs(value) >= 1_000) {
        return 'R$ ' + (value / 1_000).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' mil';
      }
      return 'R$ ' + value.toLocaleString('pt-BR');
    },
    currencyFull(value) {
      return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    },
    percent(value) {
      return value + '%';
    },
    signedPercent(value) {
      const sign = value > 0 ? '+' : (value < 0 ? '' : '');
      return sign + value + '%';
    }
  };

  window.ACERTIK_DB = DB;
  window.ACERTIK_FMT = fmt;
})();
