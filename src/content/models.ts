import type { Model3D } from '../lib/types';

export const MODELS: Model3D[] = [
  {
    id: 'rodilla', area: 'msk', builder: 'knee',
    name: { es: 'Articulación de la rodilla', en: 'Knee joint' },
    description: { es: 'Vista esquemática de la rodilla derecha: huesos, meniscos y ligamentos principales.', en: 'Schematic right knee: bones, menisci and main ligaments.' },
    parts: [
      { id: 'femur', name: { es: 'Fémur (cóndilos)', en: 'Femur (condyles)' }, desc: { es: 'Los cóndilos medial y lateral articulan con la meseta tibial. El cóndilo medial es más largo, lo que contribuye a la rotación terminal ("screw-home").', en: 'Medial and lateral condyles articulate with the tibial plateau. The longer medial condyle contributes to terminal rotation ("screw-home").' } },
      { id: 'tibia', name: { es: 'Tibia', en: 'Tibia' }, desc: { es: 'Principal hueso de carga de la pierna. Su meseta recibe a los cóndilos femorales a través de los meniscos.', en: 'Main weight-bearing bone of the leg. Its plateau receives the femoral condyles via the menisci.' } },
      { id: 'perone', name: { es: 'Peroné (fíbula)', en: 'Fibula' }, desc: { es: 'No participa en la articulación de la rodilla, pero su cabeza es inserción del ligamento colateral lateral y del bíceps femoral.', en: 'Not part of the knee joint, but its head anchors the lateral collateral ligament and biceps femoris.' } },
      { id: 'rotula', name: { es: 'Rótula (patela)', en: 'Patella' }, desc: { es: 'Hueso sesamoideo dentro del tendón del cuádriceps; aumenta el brazo de palanca del aparato extensor.', en: 'Sesamoid bone in the quadriceps tendon; increases the lever arm of the extensor mechanism.' } },
      { id: 'tendon-rot', name: { es: 'Tendón rotuliano', en: 'Patellar tendon' }, desc: { es: 'Une la rótula a la tuberosidad tibial. Sitio de tendinopatía en deportes de salto.', en: 'Connects patella to tibial tuberosity. Common site of tendinopathy in jumping sports.' } },
      { id: 'menisco-med', name: { es: 'Menisco medial', en: 'Medial meniscus' }, desc: { es: 'Fibrocartílago en forma de "C", adherido al LCM: menos móvil y más lesionado que el lateral. Distribuye carga y aumenta congruencia.', en: 'C-shaped fibrocartilage attached to the MCL: less mobile and more often injured than the lateral. Distributes load and improves congruence.' } },
      { id: 'menisco-lat', name: { es: 'Menisco lateral', en: 'Lateral meniscus' }, desc: { es: 'Más circular ("O") y móvil que el medial.', en: 'More circular ("O") and mobile than the medial.' } },
      { id: 'lca', name: { es: 'Ligamento cruzado anterior (LCA)', en: 'Anterior cruciate ligament (ACL)' }, desc: { es: 'Desde la cara medial del cóndilo femoral lateral hasta la zona intercondílea anterior de la tibia. Restringe la traslación anterior de la tibia y la rotación interna. Pruebas: Lachman, cajón anterior, pivot shift.', en: 'From the medial surface of the lateral femoral condyle to the anterior intercondylar tibia. Restrains anterior tibial translation and internal rotation. Tests: Lachman, anterior drawer, pivot shift.' } },
      { id: 'lcp', name: { es: 'Ligamento cruzado posterior (LCP)', en: 'Posterior cruciate ligament (PCL)' }, desc: { es: 'Restringe la traslación posterior de la tibia. Prueba: cajón posterior, signo de hundimiento (sag).', en: 'Restrains posterior tibial translation. Tests: posterior drawer, sag sign.' } },
      { id: 'lcm', name: { es: 'Ligamento colateral medial (LCM)', en: 'Medial collateral ligament (MCL)' }, desc: { es: 'Resiste el valgo. Se evalúa con estrés en valgo a 0° y 30° de flexión.', en: 'Resists valgus. Tested with valgus stress at 0° and 30° flexion.' } },
      { id: 'lcl', name: { es: 'Ligamento colateral lateral (LCL)', en: 'Lateral collateral ligament (LCL)' }, desc: { es: 'Del epicóndilo femoral lateral a la cabeza del peroné. Resiste el varo.', en: 'From lateral femoral epicondyle to fibular head. Resists varus.' } }
    ]
  },
  {
    id: 'pulmones', area: 'cardio', builder: 'lungs',
    name: { es: 'Pulmones y árbol bronquial', en: 'Lungs and bronchial tree' },
    description: { es: 'Vista anterior esquemática: lóbulos pulmonares, vía aérea central, corazón y diafragma. Útil para ubicar focos de auscultación y drenaje postural.', en: 'Schematic anterior view: lobes, central airway, heart and diaphragm. Useful for auscultation sites and postural drainage.' },
    parts: [
      { id: 'traquea', name: { es: 'Tráquea', en: 'Trachea' }, desc: { es: 'Se bifurca a nivel de la carina (≈ T4–T5, ángulo esternal). Auscultada normalmente da ruido traqueal intenso.', en: 'Bifurcates at the carina (≈ T4–T5, sternal angle). Normally gives loud tracheal breath sounds.' } },
      { id: 'bronquio-d', name: { es: 'Bronquio principal derecho', en: 'Right main bronchus' }, desc: { es: 'Más corto, ancho y vertical que el izquierdo: los cuerpos extraños y la intubación selectiva suelen ir a la derecha.', en: 'Shorter, wider and more vertical than the left: foreign bodies and endobronchial intubation tend to go right.' } },
      { id: 'bronquio-i', name: { es: 'Bronquio principal izquierdo', en: 'Left main bronchus' }, desc: { es: 'Más largo y horizontal; pasa bajo el arco aórtico.', en: 'Longer and more horizontal; passes under the aortic arch.' } },
      { id: 'lsd', name: { es: 'Lóbulo superior derecho', en: 'Right upper lobe' }, desc: { es: 'Segmentos apical, posterior y anterior. Se ausculta en región infraclavicular y supraescapular derecha.', en: 'Apical, posterior and anterior segments. Auscultated infraclavicular and suprascapular on the right.' } },
      { id: 'lmd', name: { es: 'Lóbulo medio derecho', en: 'Right middle lobe' }, desc: { es: 'Segmentos lateral y medial. Se proyecta en la cara anterior, entre la 4.ª y 6.ª costilla derecha.', en: 'Lateral and medial segments. Projects anteriorly between right ribs 4 and 6.' } },
      { id: 'lid', name: { es: 'Lóbulo inferior derecho', en: 'Right lower lobe' }, desc: { es: 'Ocupa la mayor parte de la cara posterior: auscultar bases por la espalda.', en: 'Occupies most of the posterior surface: auscultate the bases from behind.' } },
      { id: 'lsi', name: { es: 'Lóbulo superior izquierdo (con língula)', en: 'Left upper lobe (with lingula)' }, desc: { es: 'Incluye la língula, equivalente al lóbulo medio derecho.', en: 'Includes the lingula, equivalent to the right middle lobe.' } },
      { id: 'lii', name: { es: 'Lóbulo inferior izquierdo', en: 'Left lower lobe' }, desc: { es: 'Base posterior izquierda. Zona frecuente de atelectasia postoperatoria.', en: 'Left posterior base. Common site of postoperative atelectasis.' } },
      { id: 'corazon', name: { es: 'Corazón', en: 'Heart' }, desc: { es: 'Desplazado a la izquierda: por eso el pulmón izquierdo tiene solo dos lóbulos y la escotadura cardiaca.', en: 'Shifted left: hence the left lung has only two lobes and the cardiac notch.' } },
      { id: 'diafragma', name: { es: 'Diafragma', en: 'Diaphragm' }, desc: { es: 'Principal músculo inspiratorio (inervación frénica C3–C5). El hemidiafragma derecho está algo más alto por el hígado.', en: 'Main inspiratory muscle (phrenic nerve C3–C5). Right hemidiaphragm sits slightly higher due to the liver.' } }
    ]
  },
  {
    id: 'lumbar', area: 'msk', builder: 'spine',
    name: { es: 'Columna lumbar y sacro', en: 'Lumbar spine and sacrum' },
    description: { es: 'Cinco vértebras lumbares con sus discos intervertebrales y el sacro, con lordosis fisiológica.', en: 'Five lumbar vertebrae with intervertebral discs and sacrum, in physiological lordosis.' },
    parts: [
      ...['L1', 'L2', 'L3', 'L4', 'L5'].map((v) => ({
        id: v.toLowerCase(),
        name: { es: `Vértebra ${v}`, en: `${v} vertebra` },
        desc: {
          es: `Cuerpo vertebral grande (carga), pedículos, láminas, apófisis transversas y espinosa. ${v === 'L5' ? 'L5 es la más grande; la unión L5–S1 concentra gran parte de la carga y de las hernias discales.' : 'Las raíces nerviosas salen bajo el pedículo correspondiente.'}`,
          en: `Large vertebral body (load-bearing), pedicles, laminae, transverse and spinous processes. ${v === 'L5' ? 'L5 is the largest; the L5–S1 junction bears much of the load and many disc herniations.' : 'Nerve roots exit below the corresponding pedicle.'}`
        }
      })),
      ...['L1-L2', 'L2-L3', 'L3-L4', 'L4-L5', 'L5-S1'].map((d) => ({
        id: 'disco-' + d.toLowerCase(),
        name: { es: `Disco ${d}`, en: `${d} disc` },
        desc: {
          es: `Núcleo pulposo rodeado por anillo fibroso. ${d === 'L4-L5' || d === 'L5-S1' ? 'Nivel más frecuente de hernia discal lumbar.' : 'Absorbe y distribuye cargas axiales.'}`,
          en: `Nucleus pulposus surrounded by annulus fibrosus. ${d === 'L4-L5' || d === 'L5-S1' ? 'Most common level of lumbar disc herniation.' : 'Absorbs and distributes axial loads.'}`
        }
      })),
      { id: 'sacro', name: { es: 'Sacro', en: 'Sacrum' }, desc: { es: 'Cinco vértebras fusionadas; articula con los iliacos (articulaciones sacroiliacas).', en: 'Five fused vertebrae; articulates with the ilia (sacroiliac joints).' } }
    ]
  },
  {
    id: 'encefalo', area: 'neuro', builder: 'brain',
    name: { es: 'Encéfalo: lóbulos', en: 'Brain: lobes' },
    description: { es: 'Lóbulos cerebrales, cerebelo y tronco encefálico, con sus funciones principales.', en: 'Cerebral lobes, cerebellum and brainstem with their main functions.' },
    parts: [
      { id: 'frontal', name: { es: 'Lóbulo frontal', en: 'Frontal lobe' }, desc: { es: 'Corteza motora primaria (giro precentral), planificación motora, funciones ejecutivas y área de Broca (hemisferio dominante).', en: 'Primary motor cortex (precentral gyrus), motor planning, executive functions and Broca’s area (dominant hemisphere).' } },
      { id: 'parietal', name: { es: 'Lóbulo parietal', en: 'Parietal lobe' }, desc: { es: 'Corteza somatosensorial primaria (giro poscentral), integración sensorial y esquema corporal. Lesiones derechas pueden causar heminegligencia.', en: 'Primary somatosensory cortex (postcentral gyrus), sensory integration and body schema. Right lesions can cause hemineglect.' } },
      { id: 'temporal', name: { es: 'Lóbulo temporal', en: 'Temporal lobe' }, desc: { es: 'Audición, memoria (hipocampo) y comprensión del lenguaje (área de Wernicke).', en: 'Hearing, memory (hippocampus) and language comprehension (Wernicke’s area).' } },
      { id: 'occipital', name: { es: 'Lóbulo occipital', en: 'Occipital lobe' }, desc: { es: 'Corteza visual primaria. Lesiones producen defectos del campo visual (hemianopsia).', en: 'Primary visual cortex. Lesions cause visual field defects (hemianopia).' } },
      { id: 'cerebelo', name: { es: 'Cerebelo', en: 'Cerebellum' }, desc: { es: 'Coordinación, equilibrio y aprendizaje motor. Lesiones: ataxia, dismetría, temblor de intención (ipsilateral).', en: 'Coordination, balance and motor learning. Lesions: ataxia, dysmetria, intention tremor (ipsilateral).' } },
      { id: 'tronco', name: { es: 'Tronco encefálico', en: 'Brainstem' }, desc: { es: 'Mesencéfalo, puente y bulbo: núcleos de pares craneales, control respiratorio y cardiovascular, vías ascendentes y descendentes.', en: 'Midbrain, pons and medulla: cranial nerve nuclei, respiratory and cardiovascular control, ascending and descending tracts.' } }
    ]
  },
  {
    id: 'oido-interno', area: 'vestib', builder: 'innerEar',
    name: { es: 'Oído interno (laberinto)', en: 'Inner ear (labyrinth)' },
    description: { es: 'Canales semicirculares, vestíbulo y cóclea. Incluye otoconias desplazadas en el canal posterior, como en el VPPB.', en: 'Semicircular canals, vestibule and cochlea. Shows displaced otoconia in the posterior canal, as in BPPV.' },
    parts: [
      { id: 'canal-ant', name: { es: 'Canal semicircular anterior (superior)', en: 'Anterior (superior) semicircular canal' }, desc: { es: 'Detecta rotaciones en el plano vertical; forma par funcional con el canal posterior contralateral.', en: 'Detects rotation in a vertical plane; pairs with the contralateral posterior canal.' } },
      { id: 'canal-post', name: { es: 'Canal semicircular posterior', en: 'Posterior semicircular canal' }, desc: { es: 'El más afectado en el VPPB (≈ 80–90 %) por su posición declive. Se explora con Dix-Hallpike y se trata con Epley.', en: 'Most often affected in BPPV (≈ 80–90%) due to its dependent position. Tested with Dix-Hallpike, treated with Epley.' } },
      { id: 'canal-lat', name: { es: 'Canal semicircular lateral (horizontal)', en: 'Lateral (horizontal) semicircular canal' }, desc: { es: 'Detecta rotaciones en el plano horizontal (giro de cabeza "no"). VPPB de canal lateral: prueba de giro en supino (supine roll test).', en: 'Detects horizontal rotation ("no" head turn). Lateral canal BPPV: supine roll test.' } },
      { id: 'vestibulo', name: { es: 'Vestíbulo (utrículo y sáculo)', en: 'Vestibule (utricle and saccule)' }, desc: { es: 'Órganos otolíticos: detectan aceleración lineal y gravedad. Las otoconias del utrículo son las que se desprenden en el VPPB.', en: 'Otolith organs: detect linear acceleration and gravity. Utricular otoconia are what dislodge in BPPV.' } },
      { id: 'coclea', name: { es: 'Cóclea', en: 'Cochlea' }, desc: { es: 'Órgano de la audición (≈ 2,5 vueltas). No participa en el equilibrio.', en: 'Hearing organ (≈ 2.5 turns). Not involved in balance.' } },
      { id: 'otoconias', name: { es: 'Otoconias desplazadas (VPPB)', en: 'Displaced otoconia (BPPV)' }, desc: { es: 'Cristales de carbonato de calcio que, al moverse dentro del canal con los cambios de posición, generan vértigo posicional breve.', en: 'Calcium carbonate crystals that move within the canal with position changes, causing brief positional vertigo.' } }
    ]
  }
];

export const modelById = (id: string) => MODELS.find((m) => m.id === id);
