import type { Topic } from '../lib/types';

// Texto: los párrafos se separan con línea en blanco; las líneas que empiezan con "• " se muestran como viñetas.
export const TOPICS: Topic[] = [
  {
    id: 'auscultacion',
    area: 'cardio',
    title: { es: 'Auscultación pulmonar: técnica y nomenclatura', en: 'Lung auscultation: technique and nomenclature' },
    summary: {
      es: 'Cómo auscultar de forma sistemática y cómo nombrar los ruidos según la nomenclatura ERS.',
      en: 'How to auscultate systematically and name sounds using ERS nomenclature.'
    },
    sections: [
      {
        h: { es: 'Técnica', en: 'Technique' },
        body: {
          es: '• Paciente sentado, tórax descubierto, respiración por boca algo más profunda de lo habitual.\n• Usa el diafragma del estetoscopio con presión firme.\n• Recorre de forma simétrica (izquierda ↔ derecha), de ápices a bases, por cara anterior, lateral y posterior.\n• Escucha al menos un ciclo completo en cada punto.',
          en: '• Patient seated, chest exposed, mouth breathing slightly deeper than usual.\n• Use the diaphragm with firm pressure.\n• Move symmetrically (left ↔ right), apex to base, anterior, lateral and posterior.\n• Listen to at least one full breath at each site.'
        }
      },
      {
        h: { es: 'Clasificación', en: 'Classification' },
        body: {
          es: 'Ruidos normales: murmullo pulmonar (vesicular), ruido traqueal y bronquial.\n\nRuidos adventicios:\n• Continuos (> 250 ms): sibilancias (agudas) y roncus (sibilancias graves), estridor.\n• Discontinuos (< 25 ms): crepitaciones finas y gruesas.\n• Otros: frote pleural, graznido (squawk).',
          en: 'Normal sounds: vesicular breath sound, tracheal and bronchial breathing.\n\nAdventitious sounds:\n• Continuous (> 250 ms): wheezes (high), rhonchi (low wheezes), stridor.\n• Discontinuous (< 25 ms): fine and coarse crackles.\n• Others: pleural rub, squawk.'
        }
      },
      {
        h: { es: 'Qué registrar', en: 'What to record' },
        body: {
          es: 'Para cada hallazgo anota: tipo de ruido, localización, fase (inspiración/espiración, precoz/tardía), intensidad y si se modifica con la tos o tras la intervención. Esto permite objetivar el efecto de la sesión.',
          en: 'For each finding note: sound type, location, phase (inspiratory/expiratory, early/late), intensity and whether it changes with coughing or after treatment. This lets you objectively track session effects.'
        }
      }
    ],
    refs: [
      'Pasterkamp H, et al. Towards the standardisation of lung sound nomenclature. Eur Respir J. 2016;47(3):724-732.',
      'Bohadana A, Izbicki G, Kraman SS. Fundamentals of lung auscultation. N Engl J Med. 2014;370(8):744-751.'
    ],
    tags: ['auscultación', 'ruidos', 'estetoscopio', 'sibilancias', 'crepitaciones']
  },
  {
    id: 'despeje',
    area: 'cardio',
    title: { es: 'Técnicas de permeabilización de la vía aérea', en: 'Airway clearance techniques' },
    summary: {
      es: 'Principios y selección de técnicas de despeje de secreciones en adultos.',
      en: 'Principles and selection of secretion clearance techniques in adults.'
    },
    sections: [
      {
        h: { es: 'Principios fisiológicos', en: 'Physiological principles' },
        body: {
          es: 'El despeje depende de la interacción entre flujo espiratorio, volumen pulmonar y reología del moco. A bajo volumen pulmonar se movilizan secreciones distales; a alto volumen, proximales. El flujo espiratorio debe superar al inspiratorio para desplazar el moco en dirección cefálica.',
          en: 'Clearance depends on expiratory flow, lung volume and mucus rheology. Low lung volumes mobilise distal secretions; high volumes, proximal ones. Expiratory flow must exceed inspiratory flow to move mucus cephalad.'
        }
      },
      {
        h: { es: 'Técnicas frecuentes', en: 'Common techniques' },
        body: {
          es: '• Ciclo activo de técnicas respiratorias (ACBT): control respiratorio + expansión torácica + espiración forzada (huff).\n• Drenaje autógeno: espiraciones lentas a distintos volúmenes.\n• Dispositivos de presión espiratoria positiva (PEP) y PEP oscilante.\n• Tos asistida y asistentes mecánicos de tos en pacientes neuromusculares.',
          en: '• Active cycle of breathing techniques (ACBT): breathing control + thoracic expansion + forced expiration (huff).\n• Autogenic drainage: slow expirations at different lung volumes.\n• Positive expiratory pressure (PEP) and oscillating PEP devices.\n• Assisted cough and mechanical insufflation-exsufflation in neuromuscular patients.'
        }
      },
      {
        h: { es: 'Selección y evaluación', en: 'Selection and evaluation' },
        body: {
          es: 'Elige según preferencia del paciente, capacidad de cooperación, volumen de secreciones y contexto. Evalúa antes y después con auscultación, SpO₂, disnea (Borg) y volumen/aspecto del esputo.',
          en: 'Choose based on patient preference, ability to cooperate, sputum volume and setting. Evaluate before and after with auscultation, SpO₂, dyspnoea (Borg) and sputum volume/appearance.'
        }
      }
    ],
    refs: [
      'Hill AT, et al. British Thoracic Society guideline for bronchiectasis in adults. Thorax. 2019;74(Suppl 1):1-69.',
      'Lee AL, Burge AT, Holland AE. Airway clearance techniques for bronchiectasis. Cochrane Database Syst Rev. 2015;(11):CD008351.'
    ],
    tags: ['secreciones', 'ACBT', 'PEP', 'drenaje autógeno', 'tos']
  },
  {
    id: 'rehab-pulmonar',
    area: 'cardio',
    title: { es: 'Rehabilitación pulmonar y prueba de caminata de 6 minutos', en: 'Pulmonary rehabilitation and 6-minute walk test' },
    summary: {
      es: 'Componentes del programa en EPOC y cómo aplicar el TC6M.',
      en: 'Programme components in COPD and how to run the 6MWT.'
    },
    sections: [
      {
        h: { es: 'Componentes', en: 'Components' },
        body: {
          es: '• Entrenamiento aeróbico (continuo o interválico) 3 veces por semana, 6–12 semanas o más.\n• Entrenamiento de fuerza de extremidades.\n• Educación, autocuidado y plan de acción.\n• Entrenamiento muscular inspiratorio en pacientes con debilidad inspiratoria.',
          en: '• Aerobic training (continuous or interval) 3 times a week, for 6–12 weeks or longer.\n• Limb strength training.\n• Education, self-management and action plan.\n• Inspiratory muscle training in patients with inspiratory weakness.'
        }
      },
      {
        h: { es: 'Prescripción de intensidad', en: 'Intensity prescription' },
        body: {
          es: 'Objetivo habitual: > 60 % de la carga máxima o del VO₂ pico, o disnea/esfuerzo de 4–6 en escala de Borg modificada (0–10). Controla SpO₂ y suspende o ajusta si hay desaturación importante o síntomas de alarma.',
          en: 'Typical target: > 60% of peak work rate or peak VO₂, or dyspnoea/effort 4–6 on the modified Borg (0–10) scale. Monitor SpO₂ and stop or adjust if there is significant desaturation or warning symptoms.'
        }
      },
      {
        h: { es: 'TC6M en breve', en: '6MWT in brief' },
        body: {
          es: 'Pasillo de 30 m, instrucciones estandarizadas, frases de estímulo estandarizadas cada minuto. Registrar distancia, SpO₂, FC, disnea y fatiga de piernas (Borg) al inicio y al final, y pausas. La diferencia mínima importante en enfermedad respiratoria crónica se sitúa en torno a 25–33 m.',
          en: '30 m corridor, standardised instructions and standardised encouragement every minute. Record distance, SpO₂, HR, dyspnoea and leg fatigue (Borg) at start and end, plus rests. Minimal important difference in chronic respiratory disease is about 25–33 m.'
        }
      }
    ],
    refs: [
      'Spruit MA, et al. An official ATS/ERS statement: key concepts and advances in pulmonary rehabilitation. Am J Respir Crit Care Med. 2013;188(8):e13-e64.',
      'Holland AE, et al. An official ERS/ATS technical standard: field walking tests in chronic respiratory disease. Eur Respir J. 2014;44(6):1428-1446.',
      'Borg GA. Psychophysical bases of perceived exertion. Med Sci Sports Exerc. 1982;14(5):377-381.',
      'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global strategy report (edición vigente).'
    ],
    tags: ['EPOC', 'TC6M', 'Borg', 'entrenamiento']
  },
  {
    id: 'acv',
    area: 'neuro',
    title: { es: 'Rehabilitación post-ACV', en: 'Post-stroke rehabilitation' },
    summary: {
      es: 'Principios de neuroplasticidad y prácticas recomendadas tras un accidente cerebrovascular.',
      en: 'Neuroplasticity principles and recommended practices after stroke.'
    },
    sections: [
      {
        h: { es: 'Principios', en: 'Principles' },
        body: {
          es: 'La recuperación motora se potencia con práctica repetitiva, orientada a tareas significativas, de intensidad progresiva y con retroalimentación. La especificidad importa: se mejora lo que se practica.',
          en: 'Motor recovery is enhanced by repetitive, meaningful task-oriented practice with progressive intensity and feedback. Specificity matters: you improve what you practise.'
        }
      },
      {
        h: { es: 'Intervenciones con mejor respaldo', en: 'Best-supported interventions' },
        body: {
          es: '• Entrenamiento de la marcha orientado a la tarea e intensivo.\n• Terapia por restricción del lado sano (CIMT) en pacientes elegibles.\n• Entrenamiento del equilibrio y de la fuerza.\n• Entrenamiento cardiovascular.\n• Estimulación eléctrica funcional como complemento.',
          en: '• Intensive task-oriented gait training.\n• Constraint-induced movement therapy (CIMT) in eligible patients.\n• Balance and strength training.\n• Cardiovascular training.\n• Functional electrical stimulation as an adjunct.'
        }
      },
      {
        h: { es: 'Evaluación', en: 'Assessment' },
        body: {
          es: 'Usa instrumentos validados: Fugl-Meyer (función motora), Escala de Berg (equilibrio), velocidad de marcha 10 m, Ashworth modificada (tono). Revalúa periódicamente para ajustar objetivos.',
          en: 'Use validated tools: Fugl-Meyer (motor function), Berg Balance Scale, 10 m walk speed, Modified Ashworth (tone). Reassess regularly to adjust goals.'
        }
      }
    ],
    refs: [
      'Winstein CJ, et al. Guidelines for adult stroke rehabilitation and recovery. Stroke. 2016;47(6):e98-e169.',
      'Fugl-Meyer AR, et al. The post-stroke hemiplegic patient. Scand J Rehabil Med. 1975;7(1):13-31.'
    ],
    tags: ['ACV', 'stroke', 'hemiparesia', 'neuroplasticidad', 'marcha']
  },
  {
    id: 'escalas-neuro',
    area: 'neuro',
    title: { es: 'Escalas: Ashworth modificada y Berg', en: 'Scales: Modified Ashworth and Berg' },
    summary: {
      es: 'Cómo puntuar el tono muscular y el equilibrio funcional.',
      en: 'How to score muscle tone and functional balance.'
    },
    sections: [
      {
        h: { es: 'Ashworth modificada (0–4)', en: 'Modified Ashworth (0–4)' },
        body: {
          es: '• 0: sin aumento del tono.\n• 1: leve aumento, "enganche y suelta" o resistencia mínima al final del rango.\n• 1+: leve aumento con enganche seguido de resistencia mínima en menos de la mitad del rango.\n• 2: aumento marcado en casi todo el rango, pero se moviliza con facilidad.\n• 3: aumento considerable, movilización pasiva difícil.\n• 4: segmento rígido en flexión o extensión.',
          en: '• 0: no increase in tone.\n• 1: slight increase, catch and release or minimal resistance at end of range.\n• 1+: slight increase, catch followed by minimal resistance through less than half the range.\n• 2: marked increase through most of the range, but easily moved.\n• 3: considerable increase, passive movement difficult.\n• 4: part rigid in flexion or extension.'
        }
      },
      {
        h: { es: 'Escala de Berg (0–56)', en: 'Berg Balance Scale (0–56)' },
        body: {
          es: '14 tareas puntuadas de 0 a 4 (sedente a bípedo, bipedestación sin apoyo, transferencias, alcance, giro 360°, apoyo unipodal, etc.). Puntajes bajos (frecuentemente < 45) se asocian a mayor riesgo de caídas en adultos mayores; interpreta según población.',
          en: '14 tasks scored 0–4 (sit-to-stand, unsupported standing, transfers, reaching, 360° turn, single-leg stance, etc.). Low scores (often < 45) are associated with higher fall risk in older adults; interpret by population.'
        }
      }
    ],
    refs: [
      'Bohannon RW, Smith MB. Interrater reliability of a modified Ashworth scale of muscle spasticity. Phys Ther. 1987;67(2):206-207.',
      'Berg KO, et al. Measuring balance in the elderly: validation of an instrument. Can J Public Health. 1992;83(Suppl 2):S7-S11.'
    ],
    tags: ['espasticidad', 'tono', 'equilibrio', 'escala']
  },
  {
    id: 'lumbalgia',
    area: 'msk',
    title: { es: 'Lumbalgia crónica inespecífica', en: 'Chronic non-specific low back pain' },
    summary: {
      es: 'Evaluación, banderas rojas y ejercicio terapéutico.',
      en: 'Assessment, red flags and therapeutic exercise.'
    },
    sections: [
      {
        h: { es: 'Banderas rojas', en: 'Red flags' },
        body: {
          es: 'Descarta patología grave: síndrome de cauda equina (anestesia en silla de montar, retención urinaria), antecedente de cáncer, fiebre, pérdida de peso inexplicada, trauma importante, déficit neurológico progresivo. Ante sospecha, derivar.',
          en: 'Rule out serious pathology: cauda equina syndrome (saddle anaesthesia, urinary retention), history of cancer, fever, unexplained weight loss, major trauma, progressive neurological deficit. Refer if suspected.'
        }
      },
      {
        h: { es: 'Manejo recomendado', en: 'Recommended management' },
        body: {
          es: '• Educación en neurociencia del dolor y mensaje de buen pronóstico.\n• Ejercicio terapéutico: no hay un tipo claramente superior; prioriza el que el paciente acepte y mantenga (control motor, fuerza, Pilates, aeróbico).\n• Mantenerse activo; evitar reposo prolongado.\n• Terapia manual solo como complemento del ejercicio.',
          en: '• Pain neuroscience education and a positive prognosis message.\n• Therapeutic exercise: no type is clearly superior; prioritise what the patient accepts and keeps doing (motor control, strength, Pilates, aerobic).\n• Stay active; avoid prolonged rest.\n• Manual therapy only as an adjunct to exercise.'
        }
      }
    ],
    refs: [
      'Hayden JA, et al. Exercise therapy for chronic low back pain. Cochrane Database Syst Rev. 2021;9:CD009790.',
      'Qaseem A, et al. Noninvasive treatments for acute, subacute, and chronic low back pain: ACP clinical practice guideline. Ann Intern Med. 2017;166(7):514-530.',
      'NICE. Low back pain and sciatica in over 16s: assessment and management (NG59). 2016, actualizada 2020.'
    ],
    tags: ['lumbago', 'columna', 'dolor', 'banderas rojas']
  },
  {
    id: 'artrosis-rodilla',
    area: 'msk',
    title: { es: 'Artrosis de rodilla', en: 'Knee osteoarthritis' },
    summary: {
      es: 'El ejercicio es tratamiento de primera línea.',
      en: 'Exercise is first-line treatment.'
    },
    sections: [
      {
        h: { es: 'Primera línea', en: 'First line' },
        body: {
          es: 'Guías internacionales recomiendan ejercicio (fortalecimiento, aeróbico, cuerpo-mente), educación y control de peso para todos los pacientes con artrosis de rodilla.',
          en: 'International guidelines recommend exercise (strengthening, aerobic, mind-body), education and weight management for all patients with knee OA.'
        }
      },
      {
        h: { es: 'Prescripción práctica', en: 'Practical prescription' },
        body: {
          es: '• Fortalecimiento de cuádriceps y abductores de cadera 2–3 veces por semana.\n• Dolor durante el ejercicio aceptable si es ≤ 5/10 y vuelve a la basal en 24 h.\n• Progresión de carga gradual; supervisión al inicio mejora adherencia.',
          en: '• Quadriceps and hip abductor strengthening 2–3 times a week.\n• Pain during exercise acceptable if ≤ 5/10 and back to baseline within 24 h.\n• Gradual load progression; early supervision improves adherence.'
        }
      }
    ],
    refs: [
      'Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage. 2019;27(11):1578-1589.',
      'Fransen M, et al. Exercise for osteoarthritis of the knee. Cochrane Database Syst Rev. 2015;1:CD004376.'
    ],
    tags: ['artrosis', 'gonartrosis', 'rodilla', 'cuádriceps']
  },
  {
    id: 'bronquiolitis',
    area: 'pedia',
    title: { es: 'Kinesiología respiratoria en bronquiolitis', en: 'Chest physiotherapy in bronchiolitis' },
    summary: {
      es: 'Qué dice la evidencia y qué evaluar en lactantes.',
      en: 'What the evidence says and what to assess in infants.'
    },
    sections: [
      {
        h: { es: 'Evidencia', en: 'Evidence' },
        body: {
          es: 'La kinesioterapia respiratoria (vibración, percusión, espiración forzada) no se recomienda de rutina en lactantes hospitalizados con bronquiolitis aguda, porque no mejora de forma consistente la gravedad ni la estadía. Puede considerarse en casos seleccionados (comorbilidad, atelectasia, retención de secreciones), con técnicas lentas y monitorización.',
          en: 'Chest physiotherapy (vibration, percussion, forced expiration) is not recommended routinely in infants hospitalised with acute bronchiolitis, as it does not consistently improve severity or length of stay. It may be considered in selected cases (comorbidity, atelectasis, retained secretions), using slow techniques with monitoring.'
        }
      },
      {
        h: { es: 'Evaluación', en: 'Assessment' },
        body: {
          es: '• Frecuencia respiratoria y cardiaca según edad, SpO₂.\n• Signos de trabajo respiratorio: retracción, aleteo nasal, quejido.\n• Auscultación: sibilancias y crepitaciones son frecuentes.\n• Alimentación y estado de alerta.\n• Signos de alarma: apneas, cianosis, agotamiento → avisar de inmediato.',
          en: '• Age-specific respiratory and heart rate, SpO₂.\n• Work of breathing: retractions, nasal flaring, grunting.\n• Auscultation: wheezes and crackles are common.\n• Feeding and alertness.\n• Red flags: apnoea, cyanosis, exhaustion → alert immediately.'
        }
      }
    ],
    refs: [
      'Roqué-Figuls M, et al. Chest physiotherapy for acute bronchiolitis in infants younger than 24 months. Cochrane Database Syst Rev. 2023;4:CD004873.'
    ],
    tags: ['lactante', 'VRS', 'bronquiolitis', 'pediatría respiratoria']
  },
  {
    id: 'caidas',
    area: 'geria',
    title: { es: 'Prevención de caídas y sarcopenia', en: 'Falls prevention and sarcopenia' },
    summary: {
      es: 'Ejercicio multicomponente para adultos mayores.',
      en: 'Multicomponent exercise for older adults.'
    },
    sections: [
      {
        h: { es: 'Sarcopenia (EWGSOP2)', en: 'Sarcopenia (EWGSOP2)' },
        body: {
          es: 'Se sospecha con baja fuerza (dinamometría de prensión o prueba de levantarse 5 veces de la silla), se confirma con baja masa muscular y la gravedad se determina con el rendimiento físico (velocidad de marcha ≤ 0,8 m/s, SPPB, TUG).',
          en: 'Suspected with low strength (grip dynamometry or 5-times chair stand), confirmed with low muscle mass, and severity determined by physical performance (gait speed ≤ 0.8 m/s, SPPB, TUG).'
        }
      },
      {
        h: { es: 'Ejercicio que previene caídas', en: 'Exercise that prevents falls' },
        body: {
          es: 'Programas que combinan equilibrio y entrenamiento funcional, idealmente con fuerza, reducen la tasa de caídas en adultos mayores en comunidad. Se recomiendan ≥ 3 horas semanales acumuladas y progresión del desafío de equilibrio.',
          en: 'Programmes combining balance and functional training, ideally with strength, reduce fall rates in community-dwelling older adults. Aim for ≥ 3 hours per week accumulated with progressive balance challenge.'
        }
      }
    ],
    refs: [
      'Cruz-Jentoft AJ, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing. 2019;48(1):16-31.',
      'Sherrington C, et al. Exercise for preventing falls in older people living in the community. Cochrane Database Syst Rev. 2019;1:CD012424.'
    ],
    tags: ['adulto mayor', 'caídas', 'sarcopenia', 'equilibrio']
  },
  {
    id: 'retorno-deportivo',
    area: 'deport',
    title: { es: 'Prevención de lesiones y retorno deportivo', en: 'Injury prevention and return to sport' },
    summary: {
      es: 'Programas preventivos y el continuo de retorno al deporte.',
      en: 'Preventive programmes and the return-to-sport continuum.'
    },
    sections: [
      {
        h: { es: 'Prevención', en: 'Prevention' },
        body: {
          es: '• Programas de calentamiento neuromuscular (p. ej., FIFA 11+) reducen lesiones en fútbol.\n• El ejercicio nórdico de isquiotibiales reduce lesiones de isquiotibiales.\n• El entrenamiento de fuerza es la estrategia preventiva con mayor efecto.',
          en: '• Neuromuscular warm-up programmes (e.g., FIFA 11+) reduce football injuries.\n• The Nordic hamstring exercise reduces hamstring injuries.\n• Strength training has the largest preventive effect.'
        }
      },
      {
        h: { es: 'Retorno al deporte (consenso de Berna)', en: 'Return to sport (Bern consensus)' },
        body: {
          es: 'Es un continuo: retorno a la participación → retorno al deporte → retorno al rendimiento. La decisión es compartida y se basa en criterios (fuerza, pruebas funcionales, preparación psicológica), no solo en el tiempo transcurrido.',
          en: 'A continuum: return to participation → return to sport → return to performance. Decision is shared and criteria-based (strength, functional tests, psychological readiness), not time-based alone.'
        }
      }
    ],
    refs: [
      'Ardern CL, et al. 2016 Consensus statement on return to sport from the First World Congress in Sports Physical Therapy, Bern. Br J Sports Med. 2016;50(14):853-864.',
      'Soligard T, et al. Comprehensive warm-up programme to prevent injuries in young female footballers. BMJ. 2008;337:a2469.',
      'van der Horst N, et al. The preventive effect of the Nordic hamstring exercise on hamstring injuries in amateur soccer players. Am J Sports Med. 2015;43(6):1316-1323.',
      'Lauersen JB, Bertelsen DM, Andersen LB. The effectiveness of exercise interventions to prevent sports injuries. Br J Sports Med. 2014;48(11):871-877.'
    ],
    tags: ['deporte', 'isquiotibiales', 'FIFA 11+', 'RTS']
  },
  {
    id: 'emsp',
    area: 'pelvic',
    title: { es: 'Entrenamiento muscular del suelo pélvico', en: 'Pelvic floor muscle training' },
    summary: {
      es: 'Primera línea en incontinencia urinaria de esfuerzo y mixta en mujeres.',
      en: 'First line for stress and mixed urinary incontinence in women.'
    },
    sections: [
      {
        h: { es: 'Evidencia', en: 'Evidence' },
        body: {
          es: 'El entrenamiento muscular del suelo pélvico (EMSP) supervisado mejora o cura la incontinencia urinaria de esfuerzo y mixta, y se recomienda como tratamiento inicial durante al menos 3 meses.',
          en: 'Supervised pelvic floor muscle training (PFMT) cures or improves stress and mixed urinary incontinence and is recommended as initial treatment for at least 3 months.'
        }
      },
      {
        h: { es: 'Programa típico', en: 'Typical programme' },
        body: {
          es: '• Verificar una contracción correcta (palpación o biofeedback) antes de prescribir.\n• Al menos 8 contracciones, 3 veces al día, combinando contracciones mantenidas (fuerza/resistencia) y rápidas.\n• Incluir "the knack": contraer antes de toser o estornudar.',
          en: '• Verify a correct contraction (palpation or biofeedback) before prescribing.\n• At least 8 contractions, 3 times a day, combining sustained (strength/endurance) and quick contractions.\n• Teach "the knack": contract before coughing or sneezing.'
        }
      }
    ],
    refs: [
      'Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654.',
      'NICE. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.'
    ],
    tags: ['incontinencia', 'Kegel', 'piso pélvico', 'periné']
  },
  {
    id: 'movilizacion-uci',
    area: 'uci',
    title: { es: 'Movilización precoz en UCI', en: 'Early mobilisation in ICU' },
    summary: {
      es: 'Criterios de seguridad y progresión de la movilización en pacientes críticos.',
      en: 'Safety criteria and progression of mobilisation in critically ill patients.'
    },
    sections: [
      {
        h: { es: 'Por qué', en: 'Why' },
        body: {
          es: 'La inmovilidad favorece la debilidad adquirida en UCI. La movilización precoz es segura en pacientes seleccionados y se asocia a mejor independencia funcional al alta.',
          en: 'Immobility promotes ICU-acquired weakness. Early mobilisation is safe in selected patients and associated with better functional independence at discharge.'
        }
      },
      {
        h: { es: 'Criterios de seguridad (semáforo)', en: 'Safety criteria (traffic light)' },
        body: {
          es: 'Revisa dominios respiratorio (FiO₂, PEEP, SpO₂, FR), cardiovascular (PAM, FC, arritmias, drogas vasoactivas), neurológico (sedación, PIC, delirium) y otros (accesos, hemorragia, fracturas). Verde: proceder; amarillo: evaluar riesgo/beneficio con el equipo; rojo: no movilizar activamente.',
          en: 'Review respiratory (FiO₂, PEEP, SpO₂, RR), cardiovascular (MAP, HR, arrhythmias, vasoactive drugs), neurological (sedation, ICP, delirium) and other domains (lines, bleeding, fractures). Green: proceed; amber: weigh risk/benefit with the team; red: do not mobilise actively.'
        }
      },
      {
        h: { es: 'Progresión', en: 'Progression' },
        body: {
          es: 'Movilización pasiva → ejercicios activos en cama → sedestación al borde → bipedestación → transferencia a silla → marcha estática → marcha asistida. Evalúa fuerza con escala MRC (< 48/60 sugiere debilidad adquirida en UCI).',
          en: 'Passive mobilisation → active bed exercises → sitting on edge of bed → standing → bed-to-chair → marching on spot → assisted walking. Assess strength with MRC sum score (< 48/60 suggests ICU-acquired weakness).'
        }
      }
    ],
    refs: [
      'Hodgson CL, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.',
      'Schweickert WD, et al. Early physical and occupational therapy in mechanically ventilated, critically ill patients: a randomised controlled trial. Lancet. 2009;373(9678):1874-1882.'
    ],
    tags: ['UCI', 'ventilación mecánica', 'debilidad adquirida', 'MRC']
  },
  {
    id: 'vppb',
    area: 'vestib',
    title: { es: 'VPPB y rehabilitación vestibular', en: 'BPPV and vestibular rehabilitation' },
    summary: {
      es: 'Diagnóstico y reposicionamiento del VPPB de canal posterior; ejercicios vestibulares.',
      en: 'Diagnosis and repositioning of posterior canal BPPV; vestibular exercises.'
    },
    sections: [
      {
        h: { es: 'Diagnóstico', en: 'Diagnosis' },
        body: {
          es: 'Maniobra de Dix-Hallpike: vértigo y nistagmo torsional-vertical hacia arriba (geotrópico torsional), con latencia breve y duración < 1 minuto, confirma VPPB de canal posterior del lado explorado.',
          en: 'Dix-Hallpike manoeuvre: vertigo with upbeating torsional nystagmus, brief latency and duration < 1 minute confirms posterior canal BPPV on the tested side.'
        }
      },
      {
        h: { es: 'Tratamiento', en: 'Treatment' },
        body: {
          es: '• Maniobra de reposicionamiento de partículas (Epley) es el tratamiento de elección; no se recomiendan restricciones posturales posteriores de rutina.\n• En hipofunción vestibular periférica, la rehabilitación vestibular (adaptación VOR ×1, habituación, equilibrio y marcha) está fuertemente recomendada.',
          en: '• Canalith repositioning (Epley) is the treatment of choice; routine post-manoeuvre postural restrictions are not recommended.\n• In peripheral vestibular hypofunction, vestibular rehabilitation (VOR ×1 adaptation, habituation, balance and gait) is strongly recommended.'
        }
      },
      {
        h: { es: 'Banderas rojas', en: 'Red flags' },
        body: {
          es: 'Nistagmo vertical puro hacia abajo sin latencia, déficit neurológico, cefalea intensa súbita o vértigo que no cede: sospechar causa central y derivar.',
          en: 'Pure downbeating nystagmus without latency, neurological deficit, sudden severe headache or unremitting vertigo: suspect central cause and refer.'
        }
      }
    ],
    refs: [
      'Bhattacharyya N, et al. Clinical practice guideline: benign paroxysmal positional vertigo (update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47.',
      'Hall CD, et al. Vestibular rehabilitation for peripheral vestibular hypofunction: an updated clinical practice guideline. J Neurol Phys Ther. 2022;46(2):118-177.'
    ],
    tags: ['vértigo', 'Epley', 'Dix-Hallpike', 'VOR']
  }
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
