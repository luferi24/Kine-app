import type { Exercise } from '../lib/types';

export const EXERCISES: Exercise[] = [
  {
    id: 'diafragmatica', area: 'cardio', level: 1,
    name: { es: 'Respiración diafragmática', en: 'Diaphragmatic breathing' },
    objective: { es: 'Mejorar el patrón ventilatorio y reducir el trabajo respiratorio.', en: 'Improve breathing pattern and reduce work of breathing.' },
    indications: { es: ['EPOC estable', 'Postoperatorio abdominal/torácico', 'Ansiedad y disnea'], en: ['Stable COPD', 'Abdominal/thoracic post-op', 'Anxiety and dyspnoea'] },
    contraindications: { es: ['Precaución en hiperinsuflación severa si aumenta la disnea'], en: ['Caution in severe hyperinflation if dyspnoea increases'] },
    steps: { es: ['Semisentado, una mano en el tórax y otra en el abdomen.', 'Inspira por la nariz llevando el aire hacia el abdomen.', 'Espira lento por la boca (labios fruncidos opcional).', 'El tórax superior se mueve lo mínimo.'], en: ['Semi-reclined, one hand on chest and one on abdomen.', 'Breathe in through the nose, letting the abdomen rise.', 'Breathe out slowly through the mouth (pursed lips optional).', 'Keep upper chest movement minimal.'] },
    dosage: { sets: '3', reps: { es: '10 respiraciones', en: '10 breaths' }, rest: '30–60 s', freq: { es: '2–3 veces al día', en: '2–3 times a day' } }
  },
  {
    id: 'labios-fruncidos', area: 'cardio', level: 1,
    name: { es: 'Espiración con labios fruncidos', en: 'Pursed-lip breathing' },
    objective: { es: 'Disminuir la frecuencia respiratoria y el atrapamiento aéreo.', en: 'Reduce respiratory rate and air trapping.' },
    indications: { es: ['EPOC', 'Disnea al esfuerzo'], en: ['COPD', 'Exertional dyspnoea'] },
    contraindications: { es: ['Sin contraindicaciones relevantes'], en: ['No relevant contraindications'] },
    steps: { es: ['Inspira por la nariz contando 2.', 'Frunce los labios como para soplar una vela.', 'Espira lento contando 4 o más.'], en: ['Breathe in through the nose for a count of 2.', 'Purse your lips as if blowing a candle.', 'Breathe out slowly for a count of 4 or more.'] },
    dosage: { sets: '3', reps: { es: '10 respiraciones', en: '10 breaths' }, rest: '30 s', freq: { es: 'Durante actividades que generan disnea', en: 'During dyspnoea-provoking activities' } }
  },
  {
    id: 'acbt', area: 'cardio', level: 2,
    name: { es: 'Ciclo activo de técnicas respiratorias (ACBT)', en: 'Active cycle of breathing techniques (ACBT)' },
    objective: { es: 'Movilizar y eliminar secreciones bronquiales.', en: 'Mobilise and clear bronchial secretions.' },
    indications: { es: ['Bronquiectasias', 'Fibrosis quística', 'EPOC hipersecretor'], en: ['Bronchiectasis', 'Cystic fibrosis', 'Hypersecretory COPD'] },
    contraindications: { es: ['Hemoptisis activa', 'Neumotórax no drenado', 'Broncoespasmo severo'], en: ['Active haemoptysis', 'Undrained pneumothorax', 'Severe bronchospasm'] },
    steps: { es: ['Control respiratorio 20–30 s.', '3–4 expansiones torácicas profundas con pausa inspiratoria.', 'Control respiratorio.', '1–2 huffs (espiración forzada a boca abierta) desde volumen medio.', 'Repetir hasta que el huff sea seco.'], en: ['Breathing control 20–30 s.', '3–4 deep thoracic expansions with inspiratory hold.', 'Breathing control.', '1–2 huffs (open-mouth forced expiration) from mid volume.', 'Repeat until huff sounds dry.'] },
    dosage: { sets: { es: '3–5 ciclos', en: '3–5 cycles' }, reps: { es: '1 ciclo = secuencia completa', en: '1 cycle = full sequence' }, rest: { es: 'Control respiratorio', en: 'Breathing control' }, freq: { es: '1–2 veces al día', en: '1–2 times a day' } }
  },
  {
    id: 'emi', area: 'cardio', level: 2,
    name: { es: 'Entrenamiento muscular inspiratorio', en: 'Inspiratory muscle training' },
    objective: { es: 'Aumentar fuerza y resistencia de músculos inspiratorios.', en: 'Increase inspiratory muscle strength and endurance.' },
    indications: { es: ['Debilidad inspiratoria (PIM baja)', 'EPOC', 'Destete ventilatorio difícil'], en: ['Inspiratory weakness (low MIP)', 'COPD', 'Difficult ventilator weaning'] },
    contraindications: { es: ['Neumotórax reciente', 'Perforación timpánica', 'Inestabilidad hemodinámica'], en: ['Recent pneumothorax', 'Perforated eardrum', 'Haemodynamic instability'] },
    steps: { es: ['Mide la PIM.', 'Ajusta el dispositivo de carga umbral al 30–50 % de la PIM.', 'Inspiraciones rápidas y fuertes, espiración lenta y pasiva.', 'Reajusta la carga cada semana.'], en: ['Measure MIP.', 'Set threshold device to 30–50% of MIP.', 'Fast forceful inhalations, slow passive exhalation.', 'Readjust load weekly.'] },
    dosage: { sets: '2', reps: { es: '30 respiraciones', en: '30 breaths' }, rest: '1–2 min', freq: { es: '5–7 días/semana', en: '5–7 days/week' } }
  },
  {
    id: 'sit-to-stand', area: 'neuro', level: 1,
    name: { es: 'Sedente a bípedo con simetría', en: 'Symmetrical sit-to-stand' },
    objective: { es: 'Mejorar transferencias y carga sobre la extremidad parética.', en: 'Improve transfers and weight-bearing on the paretic limb.' },
    indications: { es: ['Hemiparesia post-ACV', 'Debilidad de extremidades inferiores'], en: ['Post-stroke hemiparesis', 'Lower-limb weakness'] },
    contraindications: { es: ['Hipotensión ortostática no controlada', 'Dolor agudo de rodilla'], en: ['Uncontrolled orthostatic hypotension', 'Acute knee pain'] },
    steps: { es: ['Pies apoyados, el parético levemente atrás.', 'Inclina el tronco adelante ("nariz sobre los pies").', 'Ponte de pie repartiendo el peso.', 'Siéntate lento, con control.'], en: ['Feet flat, paretic foot slightly behind.', 'Lean trunk forward ("nose over toes").', 'Stand up distributing weight evenly.', 'Sit down slowly with control.'] },
    dosage: { sets: '3', reps: '8–10', rest: '1 min', freq: { es: 'Diario', en: 'Daily' } }
  },
  {
    id: 'alcance', area: 'neuro', level: 2,
    name: { es: 'Alcance funcional orientado a tarea', en: 'Task-oriented reaching' },
    objective: { es: 'Recuperar control motor de extremidad superior.', en: 'Recover upper-limb motor control.' },
    indications: { es: ['Hemiparesia', 'Ataxia leve'], en: ['Hemiparesis', 'Mild ataxia'] },
    contraindications: { es: ['Dolor de hombro hemipléjico no controlado (ajustar rango)'], en: ['Uncontrolled hemiplegic shoulder pain (adjust range)'] },
    steps: { es: ['Sentado, objetos a distintas distancias y alturas.', 'Toma el objeto y trasládalo a otra posición.', 'Aumenta dificultad: distancia, tamaño o velocidad.'], en: ['Seated, objects at varied distances and heights.', 'Grasp the object and move it elsewhere.', 'Progress difficulty: distance, size or speed.'] },
    dosage: { sets: '3', reps: { es: '10–15 alcances', en: '10–15 reaches' }, rest: '1 min', freq: { es: 'Diario', en: 'Daily' } }
  },
  {
    id: 'puente', area: 'msk', level: 1,
    name: { es: 'Puente glúteo', en: 'Glute bridge' },
    objective: { es: 'Fortalecer glúteos y extensores lumbares.', en: 'Strengthen glutes and back extensors.' },
    indications: { es: ['Lumbalgia crónica', 'Artrosis de rodilla/cadera'], en: ['Chronic low back pain', 'Knee/hip OA'] },
    contraindications: { es: ['Dolor que aumenta > 5/10 durante el ejercicio'], en: ['Pain rising > 5/10 during exercise'] },
    steps: { es: ['Decúbito supino, rodillas flectadas.', 'Eleva la pelvis hasta alinear hombros, caderas y rodillas.', 'Mantén 2–3 s y baja controlado.'], en: ['Supine, knees bent.', 'Lift pelvis to align shoulders, hips and knees.', 'Hold 2–3 s and lower with control.'] },
    dosage: { sets: '3', reps: '12', rest: '60 s', freq: { es: '3 veces/semana', en: '3 times/week' } }
  },
  {
    id: 'bird-dog', area: 'msk', level: 2,
    name: { es: 'Bird-dog (cuadrupedia alterna)', en: 'Bird-dog' },
    objective: { es: 'Control motor lumbopélvico.', en: 'Lumbopelvic motor control.' },
    indications: { es: ['Lumbalgia crónica inespecífica'], en: ['Chronic non-specific low back pain'] },
    contraindications: { es: ['Dolor de muñeca/rodilla en apoyo (usar acolchado)'], en: ['Wrist/knee pain when weight-bearing (use padding)'] },
    steps: { es: ['En cuadrupedia con columna neutra.', 'Extiende brazo y pierna contrarios sin rotar la pelvis.', 'Mantén 5 s y alterna.'], en: ['On all fours with neutral spine.', 'Extend opposite arm and leg without rotating the pelvis.', 'Hold 5 s and alternate.'] },
    dosage: { sets: '3', reps: { es: '8 por lado', en: '8 per side' }, rest: '45 s', freq: { es: '3–4 veces/semana', en: '3–4 times/week' } }
  },
  {
    id: 'extension-rodilla', area: 'msk', level: 1,
    name: { es: 'Extensión de rodilla sentado', en: 'Seated knee extension' },
    objective: { es: 'Fortalecer cuádriceps.', en: 'Strengthen quadriceps.' },
    indications: { es: ['Artrosis de rodilla', 'Post-operatorio de rodilla (fase tardía)'], en: ['Knee OA', 'Post-op knee (late phase)'] },
    contraindications: { es: ['Restricciones post-quirúrgicas indicadas por el cirujano'], en: ['Post-surgical restrictions set by surgeon'] },
    steps: { es: ['Sentado, con lastre en el tobillo.', 'Extiende la rodilla por completo.', 'Mantén 2 s y baja en 3 s.'], en: ['Seated, ankle weight on.', 'Fully extend the knee.', 'Hold 2 s and lower over 3 s.'] },
    dosage: { sets: '3', reps: '10–12 (RPE 6–7/10)', rest: '90 s', freq: { es: '2–3 veces/semana', en: '2–3 times/week' } }
  },
  {
    id: 'control-cefalico', area: 'pedia', level: 1,
    name: { es: 'Control cefálico en prono', en: 'Prone head control (tummy time)' },
    objective: { es: 'Estimular control cefálico y extensores del tronco en lactantes.', en: 'Promote head control and trunk extensors in infants.' },
    indications: { es: ['Retraso del desarrollo motor', 'Plagiocefalia postural'], en: ['Motor developmental delay', 'Positional plagiocephaly'] },
    contraindications: { es: ['Siempre con supervisión de un adulto', 'Evitar justo después de alimentarse'], en: ['Always supervised by an adult', 'Avoid right after feeding'] },
    steps: { es: ['Lactante en prono sobre superficie firme o sobre el pecho del cuidador.', 'Ofrece estímulos visuales/sonoros al frente.', 'Apoyo con rollo bajo el tórax si es necesario.'], en: ['Infant prone on a firm surface or on caregiver’s chest.', 'Offer visual/auditory stimuli in front.', 'Use a small roll under the chest if needed.'] },
    dosage: { sets: { es: 'Varias sesiones', en: 'Several sessions' }, reps: '3–5 min', rest: { es: 'Según tolerancia', en: 'As tolerated' }, freq: { es: 'Varias veces al día', en: 'Several times a day' } }
  },
  {
    id: 'tandem', area: 'geria', level: 2,
    name: { es: 'Marcha en tándem', en: 'Tandem walking' },
    objective: { es: 'Mejorar equilibrio dinámico.', en: 'Improve dynamic balance.' },
    indications: { es: ['Riesgo de caídas', 'Sarcopenia'], en: ['Fall risk', 'Sarcopenia'] },
    contraindications: { es: ['Realizar junto a una pared o barra de apoyo'], en: ['Perform next to a wall or rail'] },
    steps: { es: ['Coloca el talón delante de la punta del otro pie.', 'Camina en línea recta mirando al frente.', 'Progresión: brazos cruzados, ojos cerrados (con supervisión).'], en: ['Place heel directly in front of the other foot’s toes.', 'Walk in a straight line looking ahead.', 'Progress: arms crossed, eyes closed (supervised).'] },
    dosage: { sets: '3', reps: { es: '10 pasos', en: '10 steps' }, rest: '30 s', freq: { es: '≥ 3 veces/semana', en: '≥ 3 times/week' } }
  },
  {
    id: 'silla-30', area: 'geria', level: 1,
    name: { es: 'Levantarse de la silla', en: 'Chair stand' },
    objective: { es: 'Fuerza funcional de extremidades inferiores.', en: 'Functional lower-limb strength.' },
    indications: { es: ['Sarcopenia', 'Fragilidad', 'Prevención de caídas'], en: ['Sarcopenia', 'Frailty', 'Falls prevention'] },
    contraindications: { es: ['Dolor agudo de rodilla o cadera', 'Hipotensión ortostática'], en: ['Acute knee or hip pain', 'Orthostatic hypotension'] },
    steps: { es: ['Silla firme sin ruedas, apoyada en la pared.', 'Brazos cruzados (o apoyo si es necesario).', 'Ponte de pie y siéntate lento.'], en: ['Firm chair without wheels, against a wall.', 'Arms crossed (or use support if needed).', 'Stand up and sit down slowly.'] },
    dosage: { sets: '2–3', reps: '8–12', rest: '1–2 min', freq: { es: '3 veces/semana', en: '3 times/week' } }
  },
  {
    id: 'nordico', area: 'deport', level: 3,
    name: { es: 'Nórdico de isquiotibiales', en: 'Nordic hamstring curl' },
    objective: { es: 'Fuerza excéntrica de isquiotibiales; prevención de lesiones.', en: 'Eccentric hamstring strength; injury prevention.' },
    indications: { es: ['Prevención en deportes de sprint', 'Fase final de rehabilitación de isquiotibiales'], en: ['Prevention in sprint sports', 'Late-stage hamstring rehab'] },
    contraindications: { es: ['Lesión aguda de isquiotibiales', 'Dolor de rodilla en apoyo'], en: ['Acute hamstring injury', 'Knee pain when kneeling'] },
    steps: { es: ['De rodillas, un compañero fija los tobillos.', 'Desciende el tronco recto hacia adelante lo más lento posible.', 'Amortigua con las manos y vuelve empujando.'], en: ['Kneeling, partner holds ankles.', 'Lower straight trunk forward as slowly as possible.', 'Catch with hands and push back up.'] },
    dosage: { sets: '2–3', reps: '5–8', rest: '2 min', freq: { es: '1–2 veces/semana (mantención)', en: '1–2 times/week (maintenance)' } }
  },
  {
    id: 'copenhague', area: 'deport', level: 3,
    name: { es: 'Plancha lateral de Copenhague', en: 'Copenhagen adductor plank' },
    objective: { es: 'Fuerza de aductores de cadera.', en: 'Hip adductor strength.' },
    indications: { es: ['Prevención de dolor inguinal en fútbol'], en: ['Groin pain prevention in football'] },
    contraindications: { es: ['Dolor inguinal agudo'], en: ['Acute groin pain'] },
    steps: { es: ['Plancha lateral con la pierna de arriba apoyada en un banco.', 'Eleva la cadera y mantén el cuerpo alineado.', 'Versión corta: apoyo en la rodilla.'], en: ['Side plank with top leg on a bench.', 'Lift hips and keep body aligned.', 'Short lever: support at the knee.'] },
    dosage: { sets: '2–3', reps: { es: '3–5 por lado (o 15–30 s)', en: '3–5 per side (or 15–30 s)' }, rest: '1 min', freq: { es: '2–3 veces/semana', en: '2–3 times/week' } }
  },
  {
    id: 'emsp-ex', area: 'pelvic', level: 1,
    name: { es: 'Contracciones del suelo pélvico', en: 'Pelvic floor contractions' },
    objective: { es: 'Fuerza y resistencia de la musculatura del suelo pélvico.', en: 'Pelvic floor muscle strength and endurance.' },
    indications: { es: ['Incontinencia urinaria de esfuerzo o mixta', 'Postparto'], en: ['Stress or mixed urinary incontinence', 'Postpartum'] },
    contraindications: { es: ['Verificar contracción correcta antes de pautar', 'Dolor pélvico: evaluar antes'], en: ['Verify correct contraction before prescribing', 'Pelvic pain: assess first'] },
    steps: { es: ['Contrae como si quisieras retener la orina y los gases, elevando hacia dentro.', 'Lentas: mantén 6–10 s, relaja el mismo tiempo.', 'Rápidas: 3–5 contracciones de 1 s.', 'No contengas la respiración ni contraigas glúteos.'], en: ['Squeeze as if holding urine and wind, lifting inwards.', 'Slow: hold 6–10 s, relax for the same time.', 'Fast: 3–5 one-second contractions.', 'Don’t hold your breath or squeeze buttocks.'] },
    dosage: { sets: '3', reps: { es: '8–12 lentas + rápidas', en: '8–12 slow + fast' }, rest: { es: '10 s entre contracciones', en: '10 s between contractions' }, freq: { es: '3 veces al día, ≥ 3 meses', en: '3 times a day, ≥ 3 months' } }
  },
  {
    id: 'cicloergometro-cama', area: 'uci', level: 1,
    name: { es: 'Cicloergómetro en cama', en: 'In-bed cycle ergometer' },
    objective: { es: 'Prevenir desacondicionamiento en pacientes críticos.', en: 'Prevent deconditioning in critically ill patients.' },
    indications: { es: ['Paciente en VM con criterios de seguridad cumplidos'], en: ['Ventilated patient meeting safety criteria'] },
    contraindications: { es: ['Inestabilidad hemodinámica', 'Fracturas de EEII inestables', 'Accesos femorales (evaluar)'], en: ['Haemodynamic instability', 'Unstable lower-limb fractures', 'Femoral lines (assess)'] },
    steps: { es: ['Verificar semáforo de seguridad.', 'Pedaleo pasivo → asistido → activo según nivel de conciencia.', 'Monitorizar FC, PA, SpO₂ y FR.'], en: ['Check safety traffic light.', 'Passive → assisted → active cycling as consciousness allows.', 'Monitor HR, BP, SpO₂ and RR.'] },
    dosage: { sets: '1', reps: '20 min', rest: { es: 'Según tolerancia', en: 'As tolerated' }, freq: { es: 'Diario', en: 'Daily' } }
  },
  {
    id: 'vor1', area: 'vestib', level: 2,
    name: { es: 'Adaptación VOR ×1', en: 'VOR ×1 adaptation' },
    objective: { es: 'Mejorar la estabilidad de la mirada en hipofunción vestibular.', en: 'Improve gaze stability in vestibular hypofunction.' },
    indications: { es: ['Hipofunción vestibular periférica uni o bilateral'], en: ['Unilateral or bilateral peripheral vestibular hypofunction'] },
    contraindications: { es: ['Patología cervical inestable', 'Síntomas que no ceden en 15–30 min tras el ejercicio'], en: ['Unstable cervical pathology', 'Symptoms not settling 15–30 min after exercise'] },
    steps: { es: ['Fija la mirada en una letra a la altura de los ojos.', 'Mueve la cabeza de lado a lado manteniendo la letra nítida.', 'Repite en vertical.', 'Progresión: más velocidad, fondo con patrones, de pie.'], en: ['Fix your gaze on a letter at eye level.', 'Turn your head side to side keeping the letter in focus.', 'Repeat vertically.', 'Progress: faster, busy background, standing.'] },
    dosage: { sets: { es: '3–5 veces/día', en: '3–5 times/day' }, reps: { es: '1–2 min cada dirección', en: '1–2 min each direction' }, rest: '1 min', freq: { es: 'Total 20–40 min/día', en: 'Total 20–40 min/day' } }
  }
];

export const exerciseById = (id: string) => EXERCISES.find((e) => e.id === id);
