import type { LungSound } from '../lib/types';

// Eventos [inicio s, fin s, etiqueta] según la anotación original de SPRSound (CC BY 4.0).
const A = (f: string) => `audio/${f}.mp3`;

export const SOUNDS: LungSound[] = [
  {
    id: 'vesicular',
    name: { es: 'Murmullo pulmonar (vesicular) normal', en: 'Normal (vesicular) breath sound' },
    family: 'normal',
    phase: { es: 'Inspiración completa y primer tercio de la espiración', en: 'Whole inspiration and early expiration' },
    pitch: { es: 'Bajo, suave', en: 'Low, soft' },
    description: {
      es: 'Ruido suave y de baja frecuencia que se escucha sobre la mayor parte de los campos pulmonares. La inspiración es más larga e intensa que la espiración.',
      en: 'Soft, low-frequency sound heard over most of the lung fields. Inspiration is longer and louder than expiration.'
    },
    mechanism: {
      es: 'Flujo turbulento en vías aéreas centrales y lobares, filtrado por el parénquima pulmonar y la pared torácica, que atenúan las frecuencias altas.',
      en: 'Turbulent flow in central and lobar airways, filtered by lung parenchyma and chest wall, which attenuate higher frequencies.'
    },
    clinical: {
      es: 'Su disminución sugiere hipoventilación, derrame pleural, neumotórax, obesidad o hiperinsuflación (EPOC). Su abolición localizada orienta a atelectasia completa o derrame masivo.',
      en: 'Reduced intensity suggests hypoventilation, pleural effusion, pneumothorax, obesity or hyperinflation (COPD). Focal absence suggests complete atelectasis or large effusion.'
    },
    tip: {
      es: 'Compara siempre de forma simétrica (derecha vs izquierda) y en la misma fase del ciclo.',
      en: 'Always compare symmetrically (right vs left) at the same phase of the cycle.'
    },
    clips: [
      { src: A('65097128_5.6_1_p1_2332'), events: [[0.3, 1.81, 'Normal'], [2.04, 3.44, 'Normal'], [3.49, 4.71, 'Normal'], [4.82, 6.08, 'Normal'], [6.11, 7.45, 'Normal'], [7.98, 9.38, 'Normal'], [9.7, 10.96, 'Normal'], [11.19, 12.17, 'Normal'], [12.45, 13.82, 'Normal'], [14.01, 15.03, 'Normal']], note: { es: '5,6 años · posterior izquierdo', en: '5.6 y · left posterior' } },
      { src: A('41273341_6.9_0_p1_2201'), events: [[0.74, 2.05, 'Normal'], [2.18, 3.54, 'Normal'], [3.67, 5.23, 'Normal'], [5.42, 6.84, 'Normal'], [6.9, 8.23, 'Normal'], [8.36, 9.71, 'Normal'], [9.8, 11.17, 'Normal'], [11.3, 12.41, 'Normal'], [12.79, 13.79, 'Normal'], [14.08, 14.95, 'Normal']], note: { es: '6,9 años · posterior izquierdo', en: '6.9 y · left posterior' } }
    ]
  },
  {
    id: 'crep-finas',
    name: { es: 'Crepitaciones finas', en: 'Fine crackles' },
    family: 'das',
    phase: { es: 'Meso-telediastólicas inspiratorias (final de la inspiración)', en: 'Mid-to-late inspiratory' },
    pitch: { es: 'Agudo, breve (< 10 ms)', en: 'High-pitched, short (< 10 ms)' },
    description: {
      es: 'Ruidos discontinuos, explosivos, cortos y de tono alto; se comparan con el sonido de frotar un mechón de pelo junto al oído o despegar velcro.',
      en: 'Discontinuous, explosive, short, high-pitched sounds, often likened to rubbing hair near the ear or pulling velcro apart.'
    },
    mechanism: {
      es: 'Apertura súbita de vías aéreas pequeñas que estaban colapsadas al final de la espiración (equilibrio brusco de presiones).',
      en: 'Sudden reopening of small airways that collapsed at end-expiration (abrupt pressure equalisation).'
    },
    clinical: {
      es: 'Fibrosis pulmonar intersticial, edema pulmonar inicial, neumonía en resolución, atelectasias basales. No se modifican con la tos.',
      en: 'Interstitial pulmonary fibrosis, early pulmonary oedema, resolving pneumonia, basal atelectasis. Not altered by coughing.'
    },
    tip: {
      es: 'Aparecen al final de la inspiración y no desaparecen al toser: eso las diferencia de las secreciones.',
      en: 'Late-inspiratory and persist after coughing — this differentiates them from secretions.'
    },
    clips: [
      { src: A('41187871_3.8_1_p1_3259'), events: [[0.58, 2.06, 'Fine Crackle'], [2.14, 3.66, 'Fine Crackle'], [4.68, 6.08, 'Fine Crackle'], [6.72, 7.8, 'Fine Crackle'], [8.15, 9.34, 'Fine Crackle'], [9.67, 10.73, 'Fine Crackle'], [11.19, 12.23, 'Fine Crackle'], [12.58, 13.6, 'Fine Crackle'], [13.89, 14.99, 'Fine Crackle']], note: { es: '3,8 años · posterior izquierdo', en: '3.8 y · left posterior' } },
      { src: A('41161556_1.7_0_p2_2315'), events: [[0.6, 1.83, 'Fine Crackle'], [2.02, 3.09, 'Fine Crackle'], [3.26, 4.46, 'Fine Crackle'], [4.59, 5.82, 'Fine Crackle'], [6.0, 7.08, 'Fine Crackle'], [7.32, 8.57, 'Fine Crackle'], [8.83, 10.05, 'Fine Crackle'], [12.99, 14.18, 'Fine Crackle'], [14.44, 15.31, 'Fine Crackle']], note: { es: '1,7 años · lateral izquierdo', en: '1.7 y · left lateral' } }
    ]
  },
  {
    id: 'crep-gruesas',
    name: { es: 'Crepitaciones gruesas', en: 'Coarse crackles' },
    family: 'das',
    phase: { es: 'Inicio de la inspiración; pueden ser espiratorias', en: 'Early inspiratory; may be expiratory' },
    pitch: { es: 'Grave, más largo (> 10 ms)', en: 'Low-pitched, longer (> 10 ms)' },
    description: {
      es: 'Ruidos discontinuos de tono más bajo y mayor duración que las finas, en menor número por ciclo; recuerdan burbujeo.',
      en: 'Discontinuous sounds, lower-pitched and longer than fine crackles, fewer per breath; bubbling in quality.'
    },
    mechanism: {
      es: 'Paso de aire a través de secreciones en vías aéreas de mayor calibre y apertura de vías aéreas proximales.',
      en: 'Air passing through secretions in larger airways and opening of proximal airways.'
    },
    clinical: {
      es: 'Bronquiectasias, bronquitis crónica/EPOC con hipersecreción, neumonía, edema pulmonar avanzado. Suelen modificarse con la tos o tras técnicas de despeje.',
      en: 'Bronchiectasis, chronic bronchitis/COPD with hypersecretion, pneumonia, advanced pulmonary oedema. Often change after coughing or airway clearance.'
    },
    tip: {
      es: 'Reevalúa tras la tos o una técnica de despeje: si cambian, sugieren secreciones (útil para medir efecto de la sesión).',
      en: 'Re-auscultate after a cough or clearance technique: change suggests secretions (useful to gauge session effect).'
    },
    clips: [
      { src: A('64913238_0.6_1_p2_2997'), events: [[3.57, 4.44, 'Coarse Crackle'], [9.27, 10.18, 'Coarse Crackle'], [10.63, 11.53, 'Coarse Crackle'], [12.01, 12.91, 'Coarse Crackle'], [13.4, 14.19, 'Coarse Crackle'], [14.76, 15.32, 'Coarse Crackle']], note: { es: '7 meses · lateral izquierdo', en: '7 mo · left lateral' } },
      { src: A('64913238_0.6_1_p3_2944'), events: [[0.55, 1.52, 'Coarse Crackle'], [2.22, 2.92, 'Coarse Crackle'], [7.53, 8.24, 'Coarse Crackle']], note: { es: '7 meses · posterior derecho', en: '7 mo · right posterior' } }
    ]
  },
  {
    id: 'sibilancias',
    name: { es: 'Sibilancias', en: 'Wheezes' },
    family: 'cas',
    phase: { es: 'Predominio espiratorio; pueden ser inspiratorias', en: 'Mainly expiratory; can be inspiratory' },
    pitch: { es: 'Agudo, musical (> 400 Hz), continuo (> 80–100 ms)', en: 'High, musical (> 400 Hz), continuous (> 80–100 ms)' },
    description: {
      es: 'Ruidos continuos, musicales, de tono alto, similares a un silbido. Pueden ser monofónicas (una nota) o polifónicas (varias notas simultáneas).',
      en: 'Continuous, musical, high-pitched whistling sounds. Monophonic (single note) or polyphonic (several notes).'
    },
    mechanism: {
      es: 'Oscilación (flutter) de las paredes de una vía aérea estrechada cuando el aire pasa a alta velocidad.',
      en: 'Flutter of narrowed airway walls as air passes at high velocity.'
    },
    clinical: {
      es: 'Asma, EPOC, bronquiolitis, cuerpo extraño (monofónica localizada), edema peribronquial. Su desaparición en crisis grave con mínimo murmullo ("tórax silente") es un signo de alarma.',
      en: 'Asthma, COPD, bronchiolitis, foreign body (localised monophonic), peribronchial oedema. Disappearance in a severe attack with minimal air entry ("silent chest") is a red flag.'
    },
    tip: {
      es: 'Musical y de tono alto. Si es grave y "ronca", la nomenclatura ERS la llama roncus (sibilancia de tono bajo).',
      en: 'Musical and high-pitched. If low and snoring-like, ERS nomenclature calls it a rhonchus (low-pitched wheeze).'
    },
    clips: [
      { src: A('41173389_4.1_1_p3_1554'), events: [[0.38, 0.95, 'Wheeze'], [2.13, 2.62, 'Wheeze'], [3.33, 4.17, 'Wheeze'], [5.3, 5.93, 'Wheeze'], [7.19, 7.73, 'Wheeze'], [8.77, 9.35, 'Wheeze'], [10.46, 11.09, 'Wheeze'], [12.17, 12.79, 'Wheeze'], [13.72, 14.39, 'Wheeze']], note: { es: '4,1 años · posterior derecho', en: '4.1 y · right posterior' } },
      { src: A('65090048_1.0_1_p2_2218'), events: [[3.35, 4.33, 'Wheeze'], [5.27, 6.34, 'Wheeze'], [7.12, 8.25, 'Wheeze'], [11.52, 12.68, 'Wheeze'], [13.51, 14.7, 'Wheeze']], note: { es: '1 año · lateral izquierdo', en: '1 y · left lateral' } }
    ]
  },
  {
    id: 'roncus',
    name: { es: 'Roncus', en: 'Rhonchi' },
    family: 'cas',
    phase: { es: 'Inspiratorio y/o espiratorio', en: 'Inspiratory and/or expiratory' },
    pitch: { es: 'Grave (< 200 Hz), continuo, tipo ronquido', en: 'Low (< 200 Hz), continuous, snoring-like' },
    description: {
      es: 'Ruido continuo de tono bajo, parecido a un ronquido. En la nomenclatura ERS 2016 se considera una sibilancia de baja frecuencia.',
      en: 'Low-pitched continuous snoring-like sound. ERS 2016 nomenclature considers it a low-frequency wheeze.'
    },
    mechanism: {
      es: 'Vibración de secreciones y paredes en vías aéreas de mayor calibre parcialmente obstruidas.',
      en: 'Vibration of secretions and walls in partially obstructed larger airways.'
    },
    clinical: {
      es: 'Secreciones en vía aérea central (bronquitis, EPOC, pacientes con tos ineficaz). Frecuentemente se modifican o desaparecen con la tos o la aspiración.',
      en: 'Secretions in central airways (bronchitis, COPD, ineffective cough). Often change or clear with coughing or suctioning.'
    },
    tip: {
      es: 'Continuo y grave; si se modifica con la tos, indica secreciones móviles: buena señal para técnicas de despeje.',
      en: 'Continuous and low; if it changes with coughing it signals mobile secretions — a cue for airway clearance.'
    },
    clips: [
      { src: A('41226005_3.9_1_p4_980'), events: [[1.12, 1.86, 'Rhonchi'], [3.78, 4.67, 'Rhonchi'], [7.15, 8.04, 'Rhonchi'], [10.04, 10.89, 'Rhonchi'], [13.08, 13.97, 'Rhonchi']], note: { es: '3,9 años · lateral derecho', en: '3.9 y · right lateral' } },
      { src: A('41274453_4.3_1_p1_1390'), events: [[3.84, 4.33, 'Rhonchi'], [6.44, 6.98, 'Rhonchi'], [8.67, 9.18, 'Rhonchi']], note: { es: '4,3 años · posterior izquierdo', en: '4.3 y · left posterior' } }
    ]
  },
  {
    id: 'estridor',
    name: { es: 'Estridor', en: 'Stridor' },
    family: 'cas',
    phase: { es: 'Predominio inspiratorio (obstrucción extratorácica)', en: 'Mainly inspiratory (extrathoracic obstruction)' },
    pitch: { es: 'Muy agudo, intenso, musical', en: 'Very high-pitched, loud, musical' },
    description: {
      es: 'Ruido continuo, intenso y agudo, audible a menudo sin estetoscopio, de máxima intensidad sobre cuello/tráquea.',
      en: 'Loud, high-pitched continuous sound, often audible without a stethoscope, loudest over the neck/trachea.'
    },
    mechanism: {
      es: 'Obstrucción de vía aérea superior o traqueal. Extratorácica → inspiratorio; intratorácica → espiratorio; fija → bifásico.',
      en: 'Upper airway or tracheal obstruction. Extrathoracic → inspiratory; intrathoracic → expiratory; fixed → biphasic.'
    },
    clinical: {
      es: 'Laringitis obstructiva (crup), laringomalacia, edema post-extubación, cuerpo extraño, epiglotitis. Es potencial urgencia: evaluar trabajo respiratorio y avisar al equipo.',
      en: 'Croup, laryngomalacia, post-extubation oedema, foreign body, epiglottitis. A potential emergency: assess work of breathing and alert the team.'
    },
    tip: {
      es: 'Se escucha más fuerte en el cuello que en el tórax. En UCI, vigílalo tras la extubación.',
      en: 'Louder over the neck than the chest. In ICU, watch for it after extubation.'
    },
    clips: [
      { src: A('41267028_0.2_0_p1_2439'), events: [[4.74, 5.51, 'Stridor'], [5.53, 6.57, 'Stridor'], [6.63, 7.54, 'Stridor'], [8.05, 8.97, 'Stridor'], [9.14, 10.07, 'Stridor'], [10.25, 11.14, 'Stridor'], [12.37, 12.98, 'Stridor']], note: { es: '2 meses · posterior izquierdo', en: '2 mo · left posterior' } },
      { src: A('41267028_0.2_0_p2_2452'), events: [[0.01, 1.18, 'Stridor'], [1.43, 2.61, 'Stridor'], [5.58, 6.76, 'Stridor']], note: { es: '2 meses · lateral izquierdo', en: '2 mo · left lateral' } }
    ]
  },
  {
    id: 'mixto',
    name: { es: 'Sibilancias + crepitaciones', en: 'Wheezes + crackles' },
    family: 'mixed',
    phase: { es: 'Variable', en: 'Variable' },
    pitch: { es: 'Mezcla de continuo musical y discontinuo', en: 'Mixed continuous musical and discontinuous' },
    description: {
      es: 'Coexistencia de ruidos continuos (sibilancias) y discontinuos (crepitaciones) en el mismo ciclo.',
      en: 'Continuous (wheezes) and discontinuous (crackles) sounds in the same breathing cycle.'
    },
    mechanism: {
      es: 'Obstrucción bronquial más secreciones y/o colapso-reapertura de vía aérea pequeña.',
      en: 'Bronchial obstruction plus secretions and/or small-airway collapse-reopening.'
    },
    clinical: {
      es: 'Típico de bronquiolitis en lactantes, exacerbaciones de EPOC y neumonías con broncoobstrucción.',
      en: 'Typical of infant bronchiolitis, COPD exacerbations and pneumonia with bronchospasm.'
    },
    tip: {
      es: 'Escucha por separado: primero busca el "silbido" y luego los "chasquidos".',
      en: 'Listen in layers: first find the "whistle", then the "clicks".'
    },
    clips: [
      { src: A('64743918_7.0_0_p2_2625'), events: [[0.55, 1.83, 'Wheeze+Crackle'], [3.04, 4.19, 'Wheeze+Crackle'], [5.94, 7.26, 'Wheeze+Crackle']], note: { es: '7 años · lateral izquierdo', en: '7 y · left lateral' } },
      { src: A('65043263_2.0_0_p2_314'), events: [[1.69, 2.73, 'Wheeze+Crackle'], [3.07, 4.13, 'Wheeze+Crackle'], [5.78, 6.81, 'Wheeze+Crackle']], note: { es: '2 años · lateral izquierdo', en: '2 y · left lateral' } }
    ]
  },
  {
    id: 'frote',
    name: { es: 'Frote pleural', en: 'Pleural friction rub' },
    family: 'other',
    phase: { es: 'Inspiración y espiración (a veces "en espejo")', en: 'Inspiration and expiration (often mirror-image)' },
    pitch: { es: 'Grave, áspero, "cuero nuevo"', en: 'Low, grating, "creaking leather"' },
    description: {
      es: 'Ruido discontinuo o crujiente, superficial, similar a frotar cuero; suele localizarse en zonas laterales basales y acompañarse de dolor.',
      en: 'Superficial creaking or grating sound like rubbing leather; usually lateral-basal and often painful.'
    },
    mechanism: {
      es: 'Roce de las hojas pleurales visceral y parietal inflamadas.',
      en: 'Friction between inflamed visceral and parietal pleura.'
    },
    clinical: {
      es: 'Pleuritis, neumonía con compromiso pleural, embolia pulmonar con infarto. Desaparece si se acumula derrame. No cambia con la tos.',
      en: 'Pleurisy, pneumonia with pleural involvement, pulmonary infarction. Disappears if effusion accumulates. Unchanged by cough.'
    },
    tip: {
      es: 'Se escucha en ambas fases y no se modifica con la tos; el paciente suele referir dolor al respirar.',
      en: 'Heard in both phases, unchanged by cough; patient usually reports pleuritic pain.'
    },
    clips: []
  },
  {
    id: 'bronquial',
    name: { es: 'Ruido bronquial / soplo tubario', en: 'Bronchial breathing' },
    family: 'other',
    phase: { es: 'Espiración igual o más larga que la inspiración, con pausa entre ambas', en: 'Expiration ≥ inspiration, with a gap between' },
    pitch: { es: 'Alto, hueco, tubular', en: 'High, hollow, tubular' },
    description: {
      es: 'Ruido normal sobre tráquea y manubrio esternal. Escuchado en la periferia del pulmón es patológico (soplo tubario).',
      en: 'Normal over trachea and manubrium. Heard over peripheral lung it is abnormal (tubular breathing).'
    },
    mechanism: {
      es: 'El parénquima consolidado transmite mejor las frecuencias altas generadas en vía aérea central.',
      en: 'Consolidated parenchyma transmits high frequencies from central airways more efficiently.'
    },
    clinical: {
      es: 'Consolidación neumónica, atelectasia con vía aérea permeable, límite superior de un derrame. Suele acompañarse de aumento de las vibraciones vocales y broncofonía.',
      en: 'Pneumonic consolidation, atelectasis with patent airway, upper border of an effusion. Often with increased vocal fremitus and bronchophony.'
    },
    tip: {
      es: 'Ausculta primero la tráquea para "calibrar" el oído y luego busca ese mismo sonido en la periferia.',
      en: 'Listen over the trachea first to "calibrate", then look for that same sound peripherally.'
    },
    clips: []
  }
];

export const soundById = (id: string) => SOUNDS.find((s) => s.id === id);
