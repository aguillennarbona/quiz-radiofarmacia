
import React, { useState, useEffect, useRef } from "react";

export default function QuizRadiofarmacia() {
  const allQuestions = [
    { id: 1, q: "¿Qué es un radiofármaco?", options: ["Una sustancia química sin radiactividad.", "Un fármaco administrado por vía oral para mejorar la imagen radiográfica.", "Una molécula compuesta por un radionucleido y un fármaco portador.", "Un material utilizado para blindar fuentes radiactivas."], answer: 2 },
    { id: 2, q: "¿Qué elemento se usa habitualmente como blindaje frente a radiación gamma?", options: ["Aluminio","Plomo (Pb) o wolframio (W)","Vidrio","Plástico"], answer: 1 },
    { id: 3, q: "¿Dónde se manipulan los radiofármacos en una unidad de Medicina Nuclear?", options: ["En la sala de informes","En la gammateca o cámara caliente","En la sala de espera","En el almacén de residuos"], answer: 1 },
    { id: 4, q: "¿Qué es la capa hemirreductora (CHR)?", options: ["El grosor necesario para eliminar totalmente la radiación.","El espesor del blindaje que reduce la radiación a la mitad.","La distancia mínima de seguridad en zonas controladas.","El nivel máximo permitido de radiación ambiental."], answer: 1 },
    { id: 5, q: "El objetivo del reglamento para el transporte de materiales radiactivos es:", options: ["Garantizar que el material llegue a tiempo.","Reducir los costes de transporte.","Evitar riesgos de irradiación y contaminación.","Aumentar la actividad del radionucleido."], answer: 2 },
    { id: 6, q: "¿Qué radionucleido tiene un período de semidesintegración corto y se usa en PET?", options: ["131I","99mTc","18F","67Ga"], answer: 2 },
    { id: 7, q: "¿Qué elemento de seguridad es imprescindible al trabajar en el castillo de la gammateca?", options: ["Mascarilla quirúrgica","Gafas protectoras","Guantes (preferiblemente plomados)","Gorro desechable"], answer: 2 },
    { id: 8, q: "Los residuos radiactivos deben gestionarse:", options: ["Tirándolos con los residuos biológicos normales.","Siguiendo un protocolo según su vida media y estado físico.","Guardándolos indefinidamente en la gammateca.","Lavándolos con agua corriente."], answer: 1 },
    { id: 9, q: "Un radiofármaco ideal debe tener:", options: ["Baja especificidad y eliminación lenta.","Alta captación en todos los órganos.","Alta especificidad y excreción fácil tras obtener las imágenes.","Larga vida media para mantener actividad prolongada."], answer: 2 },
    { id: 10, q: "¿Qué parámetro indica el nivel máximo de radiación a un metro del bulto durante el transporte?", options: ["Índice de radiación","Índice de transporte (IT)","Capa hemirreductora","Factor de atenuación"], answer: 1 },
    { id: 11, q: "¿Qué es un generador de radionucleidos?", options: ["Un dispositivo que produce radiación mediante electricidad.","Un sistema que separa radionucleidos por filtración.","Un dispositivo del que se obtiene un radionucleido “hijo” a partir de la desintegración de un “padre”.","Un aparato para medir la actividad de los radionucleidos."], answer: 2 },
    { id: 12, q: "En un generador, ¿qué relación deben tener los periodos de semidesintegración del radionucleido padre e hijo?", options: ["Padre < Hijo","Padre > Hijo","Deben ser iguales","No influyen en la elución"], answer: 1 },
    { id: 13, q: "En el proceso de elución, el eluyente es:", options: ["El 99mTc que se obtiene al final.","El disolvente (suero fisiológico) que arrastra el Tc.","El Mo que permanece en la columna.","El aire que atraviesa el circuito del generador"], answer: 1 },
    { id: 14, q: "¿Qué material se utiliza en las columnas secas de los generadores Mo/Tc para retener el molibdeno?", options: ["Sílice","Alúmina (Al₂O₃)","Plomo","Tungsteno"], answer: 1 },
    { id: 15, q: "¿Cuál es el punto óptimo de pH que debe presentar el eluido final?", options: ["7,0 (neutro)","9,5 (básico)","5,5 (ligeramente ácido)","3,0 (muy ácido)"], answer: 0 },
    { id: 16, q: "¿Qué control permite comprobar si el 99Mo ha pasado al eluido final?", options: ["Control de pureza química","Control de pH","Control de pureza de radionucleidos","Control de pureza radioquímica"], answer: 2 },
    { id: 17, q: "En un reactor nuclear, el radionucleido 99Mo se obtiene al:", options: ["Bombardear el 98Mo con neutrones.","Bombardear el 98Mo con protones.","Fisionar el 238U.","Bombardear el 99Tc con electrones."], answer: 0 },
    { id: 18, q: "En el ciclotrón, las partículas cargadas se aceleran gracias a:", options: ["Un campo magnético y cambios de polaridad.","La desintegración espontánea de radionucleidos.","Corrientes de aire comprimido.","Un campo gravitacional interno."], answer: 0 },
    { id: 19, q: "¿Cuándo debe realizarse la elución para obtener el máximo rendimiento?", options: ["Cuando no existe equilibrio entre Mo y Tc.","Inmediatamente después de la anterior elución.","Cuando se alcanza el equilibrio entre el radionucleido padre (Mo) y el hijo (Tc).","Cada hora, independientemente del equilibrio."], answer: 2 },
    { id: 20, q: "Si un eluido tiene más del 5% de Tc impuro según la cromatografía, debe:", options: ["Reutilizarse.","Diluirse con suero fisiológico.","Descartarse, porque no es apto para preparar radiofármacos.","Reutilizarse tras calentar el vial."], answer: 2 },
    { id: 21, q: "¿Cuál de los siguientes es un principio básico de la protección radiológica?", options: ["Reducción energética","Justificación","Descomposición","Neutralización"], answer: 1 },
    { id: 22, q: "¿Qué significa el criterio ALARA en protección radiológica?", options: ["Tan alto como sea razonablemente aceptable","Tan bajo como sea razonablemente posible","Actividad límite ante radiación ambiental","Aplicación legal ante radiación accidental"], answer: 1 },
    { id: 23, q: "¿Qué detector utiliza un activímetro?", options: ["Cámara de ionización con gas noble","Cámara de niebla","Cristal líquido","Cámara de emulsión fotográfica"], answer: 0 },
    { id: 24, q: "¿Cada cuánto tiempo debe realizarse por ley una prueba de exactitud y precisión del activímetro?", options: ["Diariamente","Cada semana","Cada tres meses","Cada año"], answer: 2 },
    { id: 25, q: "¿Qué principio básico de protección radiológica corresponde a los técnicos en imagen?", options: ["Justificación","Optimización","Límite de dosis","Vigilancia ambiental"], answer: 1 },
    { id: 26, q: "En la prueba de exactitud del activímetro se utilizan:", options: ["10 medidas consecutivas de fondo sin fuente","10 medidas consecutivas de una fuente patrón de 137Cs","5 medidas aleatorias con diferentes radionucleidos","Una única medida promedio con 99mTc"], answer: 1 },
    { id: 27, q: "¿Qué valor de coeficiente de variación se considera aceptable en los controles de precisión?", options: ["Menor del 15 %","Menor del 10 %","Menor del 5 %","Exactamente 0 %"], answer: 2 },
    { id: 28, q: "¿Qué procedimiento se realiza para verificar el tiempo muerto de un activímetro?", options: ["Medición del gas noble tras una exposición prolongada","Diez mediciones de fondo en cada canal del equipo","Calibración con una fuente de tecnecio-99m","Medición simultánea de varias fuentes encapsuladas"], answer: 3 },
    { id: 29, q: "Si las mediciones del activímetro se desvían todas un valor constante del estándar, el equipo es:", options: ["Preciso pero no exacto","Exacto pero no preciso","Preciso y exacto","Inservible"], answer: 0 },
    { id: 30, q: "En el cálculo de la actividad de dosis, la fórmula ATc(t) = AMo nominal × F1 × F2 indica que:", options: ["ATc(t) es la actividad del molibdeno padre.","AMo nominal es la actividad de tecnecio obtenida.","F1 y F2 son factores de decaimiento y crecimiento radiactivo.","F1 y F2 representan los valores de calibración del activímetro."], answer: 2 },
    { id: 31, q: "¿Qué se marca radiactivamente en el RIA clásico?", options: ["El anticuerpo","El antígeno","El plasma","La enzima"], answer: 1 },
    { id: 32, q: "En el RIA competitivo, ¿qué relación hay entre la actividad medida y la concentración del antígeno natural?", options: ["Directamente proporcional","Inversamente proporcional","No hay relación","Depende del tipo de isótopo"], answer: 1 },
    { id: 33, q: "¿Cuál de las siguientes afirmaciones describe mejor un RIA homogéneo?", options: ["Requiere separar fracción libre y unida","El comportamiento del marcador cambia si está libre o unido","Usa dos anticuerpos","Es exclusivo del método IRMA"], answer: 1 },
    { id: 34, q: "En el método de doble anticuerpo, ¿cómo se separa el antígeno libre del unido?", options: ["Mediante adsorción química","Por precipitación del complejo con un segundo anticuerpo","Por calentamiento controlado","Por evaporación del solvente"], answer: 1 },
    { id: 35, q: "¿Qué característica del RIA le permite detectar cantidades muy pequeñas de sustancia?", options: ["Exactitud","Sensibilidad","Reproducibilidad","Homogeneidad"], answer: 1 },
    { id: 36, q: "¿Por qué se desarrolló el IRMA como alternativa al RIA?", options: ["Porque el RIA no podía detectar antígenos naturales","Porque ciertos antígenos se alteraban al ser marcados","Porque era menos costoso y más rápido","Porque el IRMA no usa radionúclidos"], answer: 1 },
    { id: 37, q: "En el IRMA no competitivo tipo “sándwich”, la actividad detectada es:", options: ["Inversamente proporcional a la concentración del antígeno","Directamente proporcional a la concentración del antígeno","Independiente de la concentración del antígeno","Negativamente proporcional al número de anticuerpos"], answer: 1 },
    { id: 38, q: "¿Qué isótopo se emplea frecuentemente como emisor gamma en RIA e IRMA?", options: ["Tritio (3H)","Carbono-14","Yodo-125","Cesio-137"], answer: 2 },
    { id: 39, q: "Si en un RIA se obtiene la misma actividad que la del antígeno marcado, ¿qué error probablemente ha ocurrido?", options: ["Error en la calibración del contador","Fallo en la etapa de separación de fracciones","Exceso de antígeno frío","Incubación insuficiente"], answer: 1 },
    { id: 40, q: "¿Qué diferencia al plasma del suero?", options: ["El plasma no contiene agua","El suero contiene fibrinógeno y el plasma no","El plasma conserva fibrinógeno; el suero no lo tiene","El suero contiene células sanguíneas"], answer: 2 },
    { id: 41, q: "¿Cuánto tiempo se pueden conservar suero o plasma refrigerados antes de sufrir alteraciones?", options: ["6 horas","12 horas","24 horas","72 horas"], answer: 2 },
    { id: 42, q: "¿Qué anticoagulante se utiliza habitualmente para obtener plasma?", options: ["EDTA","Citrato sódico","Heparina","Oxalato"], answer: 2 },
    { id: 43, q: "¿Cuál es el ligando que se usa para elaborar la curva patrón?", options: ["El antígeno natural del paciente","El antígeno marcado","El antígeno patrón en concentraciones conocidas","El anticuerpo monoclonal"], answer: 2 },
    { id: 44, q: "¿Qué isótopo se utiliza habitualmente para marcar antígenos proteicos en los radioinmunoensayos?", options: ["Tritio (3H)","Cobalto-57","Yodo-125","Carbono-14"], answer: 2 },
    { id: 45, q: "Para obtener el plasma, ¿qué pasos se siguen?", options: ["Dejar coagular la sangre y centrifugar","Añadir anticoagulante y centrifugar posteriormente","Calentar la muestra antes de separar fracciones","Utilizar un segundo anticuerpo para precipitar proteínas"], answer: 1 },
    { id: 46, q: "¿Cuál de los siguientes parámetros determina la forma final de la curva patrón?", options: ["La masa del tubo de ensayo","La energía del fotón gamma","La concentración del antígeno marcado, la concentración del antígeno patrón y la afinidad del anticuerpo","El tiempo de centrifugado"], answer: 2 },
    { id: 47, q: "¿Qué tipo de curva representa la actividad frente al logaritmo de la concentración del antígeno?", options: ["Curva directa","Curva logarítmica","Curva exponencial","Curva semilogarítmica"], answer: 3 },
    { id: 48, q: "En un ensayo, al sumar la actividad de la fracción libre y la unida, el resultado no coincide con la actividad inicial del antígeno marcado. ¿Qué significa esto?", options: ["Que la concentración del antígeno es muy alta","Que el ensayo está dentro de los límites normales","Que probablemente hay un error en el proceso y el ensayo no es válido","Que la curva patrón se debe repetir siempre"], answer: 2 },
    { id: 49, q: "En el método IRMA para medir vitamina B12, ¿cuál es el radioisótopo empleado y qué reactivo se marca?", options: ["3H; se marca el antígeno","57Co; se marcan anticuerpos","125I; se marca la vitamina directamente","99mTc; se marcan proteínas plasmáticas"], answer: 1 }
  ];

  function shuffle(a) {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const [questions, setQuestions] = useState(allQuestions);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [mode, setMode] = useState("practica");
  const [requestedCount, setRequestedCount] = useState(allQuestions.length);
  const [timerOn, setTimerOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const startTimeRef = useRef(null);
  const [avgTime, setAvgTime] = useState(0);

  useEffect(() => {
    let t;
    if (timerOn && showFeedback === false) {
      if (timeLeft <= 0) {
        handleAutoTimeout();
      } else {
        t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      }
    }
    return () => clearTimeout(t);
  }, [timeLeft, timerOn, showFeedback]);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setTimeLeft(30);
  }, [index, questions]);

  function startRandomQuiz(count) {
    const n = Math.max(1, Math.min(count, allQuestions.length));
    const pool = shuffle(allQuestions).slice(0, n);
    setQuestions(pool);
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setScore(0);
    setMode("practica");
    setRequestedCount(n);
    setShowFeedback(false);
    startTimeRef.current = Date.now();
  }

  function selectOption(i) {
    if (showFeedback) return;
    setSelected(i);
  }

  function submitAnswer() {
    if (selected === null) return;
    const q = questions[index];
    const correct = selected === q.answer;
    const elapsed = (Date.now() - (startTimeRef.current || Date.now())) / 1000;
    const newAnswers = { ...answers, [q.id]: { selected, correct, time: elapsed } };
    setAnswers(newAnswers);
    setShowFeedback(true);
    if (correct) setScore(s => s + 1);
    const times = Object.values(newAnswers).map(a => a.time);
    setAvgTime(times.reduce((s, x) => s + x, 0) / times.length);
  }

  function handleAutoTimeout() {
    const q = questions[index];
    const elapsed = (Date.now() - (startTimeRef.current || Date.now())) / 1000;
    const newAnswers = { ...answers, [q.id]: { selected: null, correct: false, time: elapsed } };
    setAnswers(newAnswers);
    setShowFeedback(true);
    const times = Object.values(newAnswers).map(a => a.time);
    setAvgTime(times.reduce((s, x) => s + x, 0) / times.length);
  }

  function nextQuestion() {
    setShowFeedback(false);
    setSelected(null);
    if (index < questions.length - 1) setIndex(index + 1);
  }

  function prevQuestion() {
    setShowFeedback(false);
    setSelected(null);
    if (index > 0) setIndex(index - 1);
  }

  function finishQuiz() {
    setMode("revision");
  }

  function restart() {
    setQuestions(allQuestions);
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setShowFeedback(false);
    setScore(0);
    setMode("practica");
    setRequestedCount(allQuestions.length);
    setAvgTime(0);
  }

  const q = questions[index];
  const answeredCount = Object.keys(answers).length;
  const accuracy = answeredCount ? Math.round((score / answeredCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-50 to-white p-6 flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Quiz interactivo — Radiofarmacia</h1>
          <div className="text-sm text-slate-600">Pregunta {index + 1} / {questions.length}</div>
        </header>

// Component truncated for brevity in source file
