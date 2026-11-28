export interface QueueData {
  cola: string;
  totWOAbier: number;
  recActivo: number;
  entEjec: number;
  denominacion: string;
  prio1: number;
  prio2: number;
  prio3: number;
  prio4: number;
  prio5: number;
  z310: number;
  recursosActivos: string;
}

export const RAW_DATA = `Cola,TotWOAbier,Rec.activo,Ent.ejec,Denominación,TotWTPrio1,TotWTPrio2,TotWTPrio3,TotWTPrio4,TotWTPrio5,TotZ310,Recursos activos
ANL3_COLEC,1,0,3,NL3 - Aprov Zona prep Colectiva Dinamic,0,0,0,0,0,1,
ANL3_CRIS,2,0,3,NL3 - AprovZona preparación Cristales,0,0,0,15,0,1,
ANL3_F,13,2,3,NL3 -  Aprov Zona preparación F,0,0,0,0,39,0,
ANL3_FALCA,21,0,3,NL3 - AprovZona preparación Faldon-Canal,0,2,0,7,61,0,
ANL3_K,7,0,3,NL3 -  Aprov Zona preparación K,0,0,0,7,0,0,
ANL3_LONG,9,0,3,NL3 - Aprov Zona preparación Longo,0,0,0,61,11,0,
ANL3_NP1,21,0,3,NL3 - Aprov Nave 1,0,4,1,5,23,2,
ANL3_PP,7,0,3,NL3 - Aprov Puntos de pedido,0,0,0,0,0,7,
ANL3_PRIS,13,0,3,NL3 - AprovZona preparación Prisma,0,0,0,0,48,0,
ANL3_RETRA,170,0,3,NL3 - AprovZona preparación Retractil,0,3,0,132,309,2,
ANL3_TABU,16,2,3,NL3 - AprovZona preparación Tabula,2,7,0,10,51,0,489
ANL3_TALE,9,0,3,NL3 - AprovZona preparación Talent,0,0,0,1,28,1,
ANL3_TWARK,11,2,3,NL3 - AprovZona preparación Twist Arkite,15,0,0,0,70,0,"149,195"
ANL3_URG,1,1,3,N3 - Mov. Urgentes,0,0,0,0,0,0,709
ANL3_VITAL,11,1,3,NL3 - AprovZona preparación Vital,0,0,0,1,48,0,604
ANL3_VPRO,1,0,3,NL3 - AprovZona preparación Vital Pro,0,0,0,0,3,0,
ANL3_WSNM,15,0,3,NL3 - AprovZona preparación Whas Noom,0,0,0,0,39,3,
ANP1_COL,3,0,3,Aprovisionamiento colectivas,0,0,2,15,0,0,
ANP1_COS,2,0,3,Aprovisionamiento cosido,0,0,2,0,0,0,
ANP1_DIV,37,0,3,Aprovisionamiento tapizado y divisorias,2,0,48,44,0,0,
ANP1_GLO,4,0,3,Aprovisionamiento globb,0,0,5,4,0,0,
ANP1_OP,7,0,3,Aprovisionamiento operariva,7,16,0,32,0,0,
ANP1_PAN,1,0,3,Aprovisionamiento paneles,0,0,3,0,0,0,
ANP1_SOF,24,0,3,Aprovisionamiento sofás,4,23,0,34,11,0,
ANP1_TAP,29,0,3,Aprovisionamiento tapizado,14,14,8,29,4,0,
ANP2_ATT,3,0,3,Aprovsionamiento talent y trama,0,0,17,7,0,0,
ANP2_BUC,15,1,3,Aprovisionamiento bucks,0,25,12,36,114,0,264
ANP2_EMB10,2,0,3,Aprovisionamiento embalado 10,0,0,0,17,0,0,
ANP2_EMB3,3,0,3,Aprovisionamiento embalado 3,0,0,23,0,12,0,
ANP2_EMB6,1,1,3,Aprovisionamiento embalado 6,0,2,0,0,0,0,111
ANP2_EMB9,1,0,3,Aprovisionamiento embalado 9,0,0,0,9,0,0,
ANP2_MECA,6,0,3,Aprovisionamiento mecanismos,0,0,3,8,0,0,
ANP2_PREM,63,1,3,Aprovisionamiento premontajes,0,0,77,13,0,0,446
ANP2_REPDE,1,0,3,Aprovisionamiento respuestos y desguace,2,0,0,0,0,0,
ANP2_RETR,4,1,3,Aprovisionamiento retractiladora,0,25,0,0,0,0,
ANP2_TNKF,6,1,3,Aprovisionamiento tnlflex,0,0,0,67,0,0,
ANP2_URB,9,0,3,Aprovisionamiento urban,0,0,0,34,17,0,
ANP2_URG,1,0,3,N2 - Mov. Urgentes,0,0,0,0,0,0,
ANP7_BUC,25,4,3,Aprovisionamiento bucks,0,35,10,165,28,0,360
ANP7_EMB1,36,3,3,Aprovisionamiento embalado,0,5,19,48,29,0,
ANP7_RETR,242,2,3,Aprovisionamiento retractiladora,1,13,1,296,237,0,
ANP8_EMB1,17,1,3,Aprovisionamiento tapizado,0,0,12,28,40,0,
APL3,18,0,3,Aprovisionamiento Nave 3,0,0,0,0,0,0,
APN1,12,1,3,Aprovisionamiento Nave 1,2,0,0,4,0,6,
APN2,12,3,3,Aprovisionamiento Nave 2,1,2,0,1,1,11,
APN7,26,2,3,Aprovisionamiento Nave 7,0,1,0,24,15,1,
APROV,230,0,1,Aprovisionamiento Misma Nave,0,0,0,0,0,0,
INT,6,4,3,"Inventarios. ,mov. internos, etc.",0,0,0,0,0,0,107
PAL,92,38,3,Palets Completos,0,0,0,0,0,17,"158,192,436,44,447,511,64,690"
SNL3_O,12,0,3,Salidas picking por el muelle oeste,3,0,0,0,0,0,
SNL3_PAL_O,31,0,3,Salidas Palet por el muelle oeste,0,0,0,0,0,0,
SNL3_P_TIC,33,0,3,Salidas palet completo Tica,0,0,0,0,0,0,
SNL3_TICA,16,1,3,Salidas a Tica,1,0,0,0,0,0,696
SNL4_2,1,2,3,NL4 - Expediciones 2,0,0,0,0,0,0,
SNL4_5,4,4,3,NL4 - Expediciones 5,0,0,0,0,0,0,"324,673"
SNL4_7,1,2,3,NL4 - Expediciones 7,0,0,0,0,0,0,327
SNP8,1,0,3,NP8 - Salidas por el muelle,0,0,0,0,0,0,`;

function splitCSVLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function detectDelimiter(headerLine: string): string {
  const semicolons = (headerLine.match(/;/g) || []).length;
  const commas = (headerLine.match(/,/g) || []).length;
  const tabs = (headerLine.match(/\t/g) || []).length;
  if (tabs >= semicolons && tabs >= commas && tabs > 0) return '\t';
  if (semicolons >= commas && semicolons > 0) return ';';
  return ',';
}

export function parseCSV(csv: string): QueueData[] {
  const cleaned = csv.replace(/^\uFEFF/, '').trim();
  if (!cleaned) return [];

  const lines = cleaned.split(/\r?\n/);
  if (lines.length < 2) return [];

  const delimiter = detectDelimiter(lines[0]);
  const rawHeaders = splitCSVLine(lines[0], delimiter).map(h =>
    h.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')
  );

  const findIdx = (patterns: string[], fallback: number): number => {
    const found = rawHeaders.findIndex(h => patterns.some(p => h === p || h.includes(p)));
    return found !== -1 ? found : fallback;
  };

  const idxCola = findIdx(['cola'], 0);
  const idxTotWO = findIdx(['totwoabier', 'woabier'], 1);
  const idxRecActivo = findIdx(['recactivo'], 2);
  const idxEntEjec = findIdx(['entejec'], 3);
  const idxDenom = findIdx(['denominacion'], 4);
  const idxPrio1 = findIdx(['totwtprio1', 'prio1'], 5);
  const idxPrio2 = findIdx(['totwtprio2', 'prio2'], 6);
  const idxPrio3 = findIdx(['totwtprio3', 'prio3'], 7);
  const idxPrio4 = findIdx(['totwtprio4', 'prio4'], 8);
  const idxPrio5 = findIdx(['totwtprio5', 'prio5'], 9);
  const idxZ310 = findIdx(['totz310', 'z310'], 10);
  const idxRecursos = findIdx(['recursosactivos', 'recursos'], 11);

  const data: QueueData[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;

    const values = splitCSVLine(line, delimiter);
    if (values.length < 11) continue;

    data.push({
      cola: (values[idxCola] || '').trim(),
      totWOAbier: parseInt(values[idxTotWO], 10) || 0,
      recActivo: parseInt(values[idxRecActivo], 10) || 0,
      entEjec: parseInt(values[idxEntEjec], 10) || 0,
      denominacion: (values[idxDenom] || '').trim(),
      prio1: parseInt(values[idxPrio1], 10) || 0,
      prio2: parseInt(values[idxPrio2], 10) || 0,
      prio3: parseInt(values[idxPrio3], 10) || 0,
      prio4: parseInt(values[idxPrio4], 10) || 0,
      prio5: parseInt(values[idxPrio5], 10) || 0,
      z310: parseInt(values[idxZ310], 10) || 0,
      recursosActivos: (values[idxRecursos] || '').trim(),
    });
  }

  return data;
}
