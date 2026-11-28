import { useState, useMemo, useEffect, useCallback, type ChangeEvent } from 'react';
import { RAW_DATA, parseCSV, QueueData } from './data';
import { 
  Users, 
  AlertCircle, 
  Info,
  Settings,
  Upload
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [data, setData] = useState<QueueData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [driveAuthError, setDriveAuthError] = useState(false);
  const [scriptUrl, setScriptUrl] = useState(() => localStorage.getItem('appScriptUrl') || '');
  const [dataSource, setDataSource] = useState<string>('Cargando...');
  const [totalParsedCount, setTotalParsedCount] = useState<number>(0);
  const [sampleQueues, setSampleQueues] = useState<string[]>([]);
  const [showSourceConfig, setShowSourceConfig] = useState(false);

  const saveScriptUrl = (url: string) => {
    const trimmed = url.trim();
    localStorage.setItem('appScriptUrl', trimmed);
    setScriptUrl(trimmed);
  };

  const applyParsedData = useCallback((text: string, sourceLabel: string) => {
    const allData = parseCSV(text);
    const filtered = allData.filter(item =>
      item.cola.trim().toUpperCase().startsWith('ANL3_')
    );
    setTotalParsedCount(allData.length);
    setSampleQueues(allData.slice(0, 5).map(d => d.cola).filter(Boolean));
    setData(filtered);
    setDataSource(sourceLabel);
    setLastUpdate(new Date());
  }, []);

  const fetchData = useCallback(async () => {
    const activeUrl = localStorage.getItem('appScriptUrl') || '';
    const isAppsScript = Boolean(activeUrl);
    const fetchTarget = activeUrl || '/api/colas';
    const sourceLabel = isAppsScript
      ? 'Google Apps Script'
      : 'Google Drive (1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE)';

    try {
      setDriveAuthError(false);
      const response = await fetch(fetchTarget);

      if (response.status === 403 || response.status === 401) {
        setDriveAuthError(true);
        setDataSource(`${sourceLabel} (Acceso denegado ${response.status})`);
        return;
      }

      let textData = RAW_DATA;
      let finalLabel = 'Datos de prueba locales (RAW_DATA)';

      if (response.ok) {
        const fetchedText = await response.text();
        if (fetchedText.includes('<!DOCTYPE html>') || fetchedText.includes('<!doctype html>')) {
          setDriveAuthError(true);
          setDataSource(`${sourceLabel} (Requiere inicio de sesión)`);
          return;
        }

        if (fetchedText.trim().length > 20) {
          textData = fetchedText;
          finalLabel = sourceLabel;
        } else {
          console.warn("Archivo recibido vacío o formato incorrecto. Usando datos de prueba.");
        }
      }

      applyParsedData(textData, finalLabel);
    } catch (err) {
      console.warn("No se pudo cargar el origen remoto, usando fallback.", err);
      applyParsedData(RAW_DATA, 'Datos de prueba locales (fallback)');
    }
  }, [applyParsedData]);

  useEffect(() => {
    fetchData();
    const intervalId = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, [fetchData]);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        applyParsedData(text, `Archivo local: ${file.name}`);
        setDriveAuthError(false);
        setShowSourceConfig(false);
      };
      reader.readAsText(file);
    }
  };

  const priorities = [
    { id: 'z310', label: 'Z310', color: '#ff4d4d', textColor: '#fff' },
    { id: 'prio1', label: 'PRIO 1', color: '#ffd11a', textColor: '#000' },
    { id: 'prio2', label: 'PRIO 2', color: '#7cfc00', textColor: '#000' },
    { id: 'prio3', label: 'PRIO 3', color: '#32cd32', textColor: '#fff' },
    { id: 'prio4', label: 'PRIO 4', color: '#9370db', textColor: '#fff' },
    { id: 'prio5', label: 'PRIO 5', color: '#4b0082', textColor: '#fff' },
  ];

  const activeResources = useMemo(() => {
    const list: (QueueData & { resourceId: string })[] = [];
    data.forEach(d => {
      if (d.recActivo > 0 || d.recursosActivos !== '') {
        const ids = d.recursosActivos.split(',').map(s => s.trim()).filter(s => s !== '');
        if (ids.length > 0) {
          ids.forEach(id => {
            list.push({ ...d, resourceId: id });
          });
        } else if (d.recActivo > 0) {
          list.push({ ...d, resourceId: '-' });
        }
      }
    });
    return list;
  }, [data]);

  const totals = useMemo(() => {
    return {
      z310: data.reduce((acc, curr) => acc + curr.z310, 0),
      prio1: data.reduce((acc, curr) => acc + curr.prio1, 0),
      prio2: data.reduce((acc, curr) => acc + curr.prio2, 0),
      prio3: data.reduce((acc, curr) => acc + curr.prio3, 0),
      prio4: data.reduce((acc, curr) => acc + curr.prio4, 0),
      prio5: data.reduce((acc, curr) => acc + curr.prio5, 0),
    };
  }, [data]);

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#141414] font-sans p-4">
      <div className="max-w-[1920px] mx-auto space-y-4">
        
        {/* Header Title */}
        <div className="bg-[#1A1A1A] text-white py-4 px-6 text-center shadow-xl rounded-sm border-b-4 border-black relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-30"></div>
          <div className="flex items-center justify-center gap-4">
            <motion.div 
               animate={{ opacity: [1, 0.4, 1] }} 
               transition={{ duration: 2, repeat: Infinity }}
               className="w-3 h-3 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]"
            />
            <h1 className="text-2xl md:text-4xl font-black uppercase tracking-[0.2em]">
              COLAS CON TAREAS SIN RECURSO ASIGNADO
            </h1>
          </div>
          <div className="text-[10px] text-gray-400 mt-2 flex flex-wrap items-center justify-center gap-4 font-mono font-bold tracking-widest">
            <span>FILTRO: ANL3_* ({data.length} colas)</span>
            <span>ORIGEN: {dataSource}</span>
            <span>ACTUALIZACIÓN: {lastUpdate.toLocaleTimeString()}</span>
            <button
              onClick={() => setShowSourceConfig(prev => !prev)}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded border border-gray-600 transition-colors cursor-pointer"
            >
              <Settings size={11} />
              CONFIGURAR ORIGEN
            </button>
          </div>
        </div>

        {/* Source Configuration Drawer */}
        {showSourceConfig && (
          <div className="bg-white border border-gray-300 p-4 rounded-sm shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase text-gray-800">
                Configuración de archivo / origen de datos
              </span>
              <span className="text-xs font-mono text-gray-600">
                Origen actual: <strong>{dataSource}</strong>
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="URL de Google Apps Script (https://script.google.com/macros/s/.../exec)"
                className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-700"
                value={scriptUrl}
                onChange={(e) => saveScriptUrl(e.target.value)}
              />
              <button
                onClick={() => fetchData()}
                className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-bold uppercase rounded hover:bg-black transition cursor-pointer"
              >
                Aplicar y Recargar
              </button>
              <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold uppercase rounded border border-gray-300 cursor-pointer transition">
                <Upload size={14} />
                Cargar CSV Manual
                <input type="file" accept=".csv,.txt,.tsv" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          </div>
        )}

        {/* Filter Mismatch / Empty Parse Banner */}
        {!driveAuthError && dataSource !== 'Cargando...' && data.length === 0 && (
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 shadow-sm text-sm text-amber-900">
            {totalParsedCount === 0 ? (
              <p className="font-bold">
                No se pudieron leer filas válidas desde "{dataSource}". Comprueba que el archivo sea un CSV/TSV con al menos 11 columnas y cabecera.
              </p>
            ) : (
              <>
                <p className="font-bold">
                  Se leyeron {totalParsedCount} filas desde "{dataSource}", pero ninguna columna "Cola" empieza por "ANL3_".
                </p>
                {sampleQueues.length > 0 && (
                  <p className="text-xs mt-1 font-mono">
                    Primeras colas detectadas en el archivo: {sampleQueues.join(', ')}
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Warning Banner */}
        {driveAuthError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 shadow-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-6 w-6 text-red-500" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-bold text-red-800 uppercase">
                  Acceso denegado a Google Drive (por eso los totales están a 0)
                </h3>
                <div className="mt-2 text-sm text-red-700 space-y-2">
                  <p>
                    El archivo de Drive (<span className="font-mono">1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE</span>) requiere inicio de sesión. Para automatizar la pantalla sin hacerlo público, pega la URL de tu <strong>Google Apps Script</strong> o carga el CSV manualmente.
                  </p>
                  
                  <div className="bg-red-100 p-3 rounded text-xs text-red-900 border border-red-200 mt-2">
                    <h4 className="font-bold mb-1">Pasos para crear el puente (Apps Script):</h4>
                    <ol className="list-decimal pl-4 space-y-1">
                      <li>Ve a <a href="https://script.google.com/" target="_blank" rel="noreferrer" className="underline font-bold">script.google.com</a> y crea un <strong>Nuevo proyecto</strong>.</li>
                      <li>Pega el código del puente en el editor.</li>
                      <li>Dale a <strong>Implementar &gt; Nueva implementación</strong> (Tipo: Aplicación Web).</li>
                      <li>Ejecutar como: <strong>Tú</strong> | Quién tiene acceso: <strong>Cualquier persona</strong>.</li>
                      <li>Copia la "URL de la aplicación web" que se genera.</li>
                    </ol>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 bg-white/50 p-2 border border-red-200 rounded">
                    <label className="font-bold text-xs text-red-800">
                      Pega aquí la URL de tu Google Apps Script generada:
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="https://script.google.com/macros/s/.../exec"
                        className="flex-1 px-3 py-2 border border-red-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
                        value={scriptUrl}
                        onChange={(e) => saveScriptUrl(e.target.value)}
                      />
                      <button 
                         onClick={() => fetchData()}
                         className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded shadow hover:bg-red-700 transition cursor-pointer"
                      >
                         Guardar y Recargar
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                   <label className="text-xs bg-red-100 text-red-800 px-3 py-2 rounded-sm font-bold cursor-pointer hover:bg-red-200 border border-red-300 inline-block transition-colors">
                     CARGA MANUAL DE EMERGENCIA
                     <input type="file" accept=".csv,.txt,.tsv" className="hidden" onChange={handleFileUpload} />
                   </label>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Grid Columns */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
            {priorities.map((prio) => (
              <div key={prio.id} className="flex flex-col bg-white border border-gray-200 shadow-sm rounded-sm">
                {/* Column Header */}
                <div 
                  className="flex justify-between items-center px-3 py-2 text-sm font-bold uppercase"
                  style={{ backgroundColor: prio.color, color: prio.textColor }}
                >
                  <span>{prio.label}</span>
                  <span className="opacity-70 text-xs">TA</span>
                </div>

                {/* Queue List */}
                <div className="flex-1 overflow-y-auto max-h-[600px] scrollbar-thin">
                  {data.map((item, idx) => {
                    const count = item[prio.id as keyof QueueData] as number;
                    // Only show if count > 0 to match UI pattern in image (mostly showing populated ones or specific lists)
                    // But in the image it seems they show the queue name anyway even if TA is empty for some.
                    // Let's filter to only show queues that have AT LEAST one task in ANY priority to keep it clean.
                    if (item.z310 + item.prio1 + item.prio2 + item.prio3 + item.prio4 + item.prio5 === 0) return null;

                    return (
                      <div key={idx} className="flex justify-between items-center px-2 py-1.5 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <span className="text-[11px] font-bold truncate pr-1" title={item.cola}>
                          {item.cola}
                        </span>
                        <span className={`text-[12px] font-mono font-black ${count > 0 ? 'text-black' : 'text-transparent'}`}>
                          {count > 0 ? count : '0'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Total Box */}
                <div className="mt-auto border-t-2 border-gray-300 p-2 text-center bg-gray-50">
                  <div className="text-[10px] text-gray-500 uppercase font-bold mb-1">
                    Total Tareas Prior {prio.label}
                  </div>
                  <div className="text-3xl font-black" style={{ color: prio.color }}>
                    {totals[prio.id as keyof typeof totals]}
                  </div>
                </div>

                {/* Sub-label footer */}
                <div className="p-2 text-center text-[10px] font-bold text-gray-800 border-t border-gray-200 uppercase bg-white h-12 flex items-center justify-center leading-tight">
                  {prio.id === 'z310' && "PUNTOS DE PEDIDO"}
                  {prio.id === 'prio1' && "INCIDENCIAS/ROTURAS"}
                  {prio.id === 'prio2' && "ATP <= HOY\nEMBALADO Y SEMIS"}
                  {prio.id === 'prio3' && "EMB. ATP = MAÑANA\nEMBALADO Y SEMIS"}
                  {prio.id === 'prio4' && "EMB. F.INI. <= MAÑANA\nEMBALADO Y SEMIS"}
                  {prio.id === 'prio5' && "EMB. F.INI. > MAÑANA\nEMBALADO Y SEMIS"}
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-[450px] space-y-4">
            {/* Recursos Activos Section */}
            <div className="bg-white border border-gray-300 shadow-sm rounded-sm">
              <div className="bg-[#404040] text-white py-2 px-4 font-bold flex items-center justify-between uppercase">
                <span className="flex items-center gap-2"><Users size={18} /> RECURSOS ACTIVOS</span>
              </div>
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-100 border-b border-gray-300 text-[10px] uppercase font-bold">
                    <tr>
                      <th className="px-2 py-2 border-r border-gray-300 text-center w-8">R</th>
                      <th className="px-2 py-2 border-r border-gray-300">Cola</th>
                      <th className="px-1 py-2 text-center border-r border-gray-300 text-red-600">Z</th>
                      <th className="px-1 py-1 text-center border-r border-gray-300 text-yellow-600">P1</th>
                      <th className="px-1 py-1 text-center border-r border-gray-300 text-green-600">P2</th>
                      <th className="px-1 py-1 text-center border-r border-gray-300 text-blue-600">P3</th>
                      <th className="px-1 py-1 text-center border-r border-gray-300 text-purple-600">P4</th>
                      <th className="px-1 py-2 text-center text-indigo-900">P5</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {activeResources.map((res, i) => (
                      <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-2 py-2 text-center font-bold text-red-600 border-r border-gray-200">
                          {res.resourceId === '-' ? 'X' : res.resourceId}
                        </td>
                        <td className="px-2 py-2 font-bold text-[10px] border-r border-gray-200">{res.cola}</td>
                        <td className="px-1 py-2 text-center border-r border-gray-200">{res.z310 || '0'}</td>
                        <td className="px-1 py-2 text-center border-r border-gray-200">{res.prio1 || '0'}</td>
                        <td className="px-1 py-2 text-center border-r border-gray-200 font-bold bg-green-50">{res.prio2 || '0'}</td>
                        <td className="px-1 py-2 text-center border-r border-gray-200 font-bold bg-blue-50">{res.prio3 || '0'}</td>
                        <td className="px-1 py-2 text-center border-r border-gray-200 font-bold bg-purple-50">{res.prio4 || '0'}</td>
                        <td className="px-1 py-2 text-center">{res.prio5 || '0'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Instruction Box */}
            <div className="bg-white border-2 border-gray-300 rounded-sm overflow-hidden text-[#1a1a1a]">
              <div className="bg-blue-50 p-3 border-b-2 border-blue-100 flex items-center justify-center gap-2">
                <Info size={18} className="text-blue-600" />
                <h3 className="font-bold text-[10px] text-blue-800 uppercase tracking-wider text-center">
                  Procedimiento de Preparación de Primera Milla
                </h3>
              </div>
              <div className="p-4 text-[9px] leading-relaxed font-semibold italic text-gray-700 bg-white">
                <ol className="space-y-3 list-decimal pl-4">
                  <li>CADA PREPARADOR DEBERÁ MOVERSE SOLO POR LAS COLAS ASIGNADAS POR EL SUPERVISOR DE PLANTA.</li>
                  <li>UNA VEZ ASIGNADAS LAS COLAS, EL ORDEN DE PREPARACIÓN DEBERA SEGUIR LOS SIGUIENTES CRITERIOS:
                    <ul className="mt-2 space-y-1 list-none pl-0">
                      <li>2.1. EL ORDEN DE PRIORIDAD SERÁ SIEMPRE 1º Z310, 2º PRIO 1, 3º PRIO 2, 4º PRIO 3...</li>
                      <li>2.2. SIEMPRE QUE APAREZCA <span className="font-black text-black">TAREAS CON UNA PRIORIZACIÓN MÁS ALTA</span> RESPECTO DE LA QUE SE ESTÁ PREPARANDO, DEBERÁ FINALIZARLA Y ATENDER INMEDIATAMENTE A LA COLA DE NUEVA PRIORIDAD.</li>
                    </ul>
                  </li>
                  <li>SOLO EN LOS CASOS EN LOS QUE NO PUEDA CONTINUAR EN LAS COLAS ASIGNADAS, EL SUPERVISOR PODRÁ ELEGIR LA COLA...</li>
                  <li>EN EL CASO DE QUE UN RECURSO ACTIVO APAREZCA EN MÁS DE UNA COLA, HABLARÁ CON EL SUPERVISOR.</li>
                </ol>
              </div>
            </div>

            {/* Status Legend or Additional Info */}
            <div className="grid grid-cols-2 gap-3 text-[10px] font-bold uppercase">
               <div className="bg-[#E9ECEF] border border-gray-300 p-2 flex items-center gap-2">
                 <div className="w-4 h-4 bg-red-500 rounded-sm"></div>
                 <span>Urgencia Máxima</span>
               </div>
               <div className="bg-[#E9ECEF] border border-gray-300 p-2 flex items-center gap-2">
                 <div className="w-4 h-4 bg-green-500 rounded-sm"></div>
                 <span>En Proceso</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
