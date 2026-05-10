/**
 * EE Repository Data - UPDATED from PDFs (creencias, rechazo, ebook)
 */

const messageRepository = {
    greetings: {
        morning: ["¡Buen día! ☀️ Empecemos hoy identificando nuestras creencias.", "¡Hola! 🌅 Que tu autodiálogo sea amable hoy.", "¡Buen lunes! 📘 Una nueva oportunidad para resignificar tu historia."],
        afternoon: ["¡Buenas tardes! 🌤️ ¿Qué 'ruidos' estás escuchando hoy?", "¡Hola! 🌿 Momento para diferenciar emoción de sentimiento."],
        evening: ["¡Buenas noches! 🌙 Aceptación incondicional antes de dormir.", "¡Hola! ✨ Gratitud por lo aprendido sobre nosotros mismos."]
    },
    modelo_abc: [
        {
            phrase: "Las emociones no surgen de los hechos, sino de cómo los interpretamos.",
            question: "¿Qué estás pensando sobre lo que te ocurrió hoy?",
            thought: "A (Hecho) + B (Creencia) = C (Sentimiento). ¡Tú controlas el B!"
        },
        {
            phrase: "El error común es esperar que el mundo cambie para sentirnos bien.",
            question: "¿Estás esperando un cambio externo o estás trabajando en tu cambio interno?",
            thought: "La estabilidad emocional depende de tu interpretación, no de la realidad."
        }
    ],
    creencias_estado: [
        {
            phrase: "A veces decimos 'me siento solo' cuando en realidad 'creemos que estamos solos'.",
            question: "¿Es una emoción de tristeza o es una creencia de soledad?",
            thought: "Identifica la creencia detrás del sentimiento para poder resolverlo."
        },
        {
            phrase: "La culpa es enojo contra uno mismo por creer que 'debimos' actuar distinto.",
            question: "¿Te estás juzgando por un 'debería' inflexible?",
            thought: "Acepta que eres un ser humano falible. El autodialogo es tu mejor herramienta."
        },
        {
            phrase: "Sentir confusión suele ser ansiedad ante la falta de control.",
            question: "¿Qué es lo que realmente temes perder?",
            thought: "Resignifica la incertidumbre como una oportunidad de aprendizaje."
        }
    ],
    dinamicas_rechazo: [
        {
            phrase: "El perfeccionismo es el miedo a no ser amado si cometemos errores.",
            question: "¿Estás buscando la excelencia o huyendo del rechazo?",
            thought: "No necesitas ser perfecto para tener valor. Eres valioso por ser tú."
        },
        {
            phrase: "La agresividad suele ser una defensa ante la percepción de injusticia o menosprecio.",
            question: "¿Te sientes atacado o estás proyectando tu propia inseguridad?",
            thought: "La confianza es el diseño de Dios; el temor es un diseño de protección primitivo."
        },
        {
            phrase: "Ser posesivo es un intento de evitar perder un ambiente de seguridad afectiva.",
            question: "¿Estás amando o estás intentando retener por miedo?",
            thought: "Suelta el control y confía en el proceso de la vida."
        },
        {
            phrase: "Autoculpabilidad: A veces nos declaramos culpables para suavizar la confrontación.",
            question: "¿Es arrepentimiento real o una estrategia de defensa?",
            thought: "La solución no es solo recordar, es necesario resignificar el pasado."
        }
    ],
    alfabetizacion: [
        {
            phrase: "Diferencia emoción de sentimiento: La emoción es biológica, el sentimiento es interpretación.",
            question: "¿Qué estás sintiendo físicamente ahora mismo?",
            thought: "Ponle nombre a la emoción básica para que no se convierta en un estado crónico."
        }
    ],
    bible: [
        {
            ref: "Salmo 23:1",
            text: "El Señor es mi pastor, nada me falta.",
            context: "En la confianza absoluta desaparece el temor al rechazo."
        },
        {
            ref: "Filipenses 4:13",
            text: "Todo lo puedo en Aquél que me fortalece.",
            context: "Tu fuerza viene de tu identidad, no de tus logros."
        },
        {
            ref: "Juan 8:32",
            text: "Y conocerán la verdad, y la verdad los hará libres.",
            context: "La verdad sobre tus creencias es el camino a la libertad emocional."
        }
    ],
    specific_thoughts: [
        "Mal o bien hago zanjas. — No te detengas, el progreso es progreso.",
        "El esfuerzo corona el éxito. — La persistencia en la salud mental da sus frutos.",
        "No mires atrás. — Resignifica el pasado y vive el presente.",
        "Ver las cosas como Dios las ve. — Amplía tu perspectiva más allá de tu dolor."
    ]
};

export default messageRepository;
