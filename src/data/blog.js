export const posts = [
    {
        slug: "electron-impresoras-termicas-websockets",
        title: "App de escritorio con Electron para impresoras térmicas en tiempo real",
        date: "2026-05-28",
        tags: ["Electron", "WebSockets", "Node.js", "ESC/POS"],
        excerpt:
            "Cómo diseñé un agente de impresión multiplataforma (Win/Mac/Linux) que escucha pedidos en tiempo real y los imprime automáticamente en impresoras térmicas via red o puerto serial.",
        content: `
## El problema

En Tastica, cada pedido recibido (web o WhatsApp) debe imprimirse automáticamente en la cocina del restaurante. El reto: los restaurantes usan impresoras térmicas con conexión de red o serial, en Windows, Mac o Linux, sin que el staff tenga que tocar nada.

## Por qué Electron

Necesitábamos una app que:
- Viviera en segundo plano (system tray)
- Conectara con impresoras via serial o red local
- Recibiera pedidos en tiempo real desde el backend
- Fuera instalable con un doble clic en cualquier OS

Electron fue la respuesta obvia: un único codebase Node.js empaquetado como app nativa.

## Arquitectura

\`\`\`
Backend (Socket.io) → Electron (main.js) → Impresora térmica
                           ↕
                    renderer.html (UI de configuración)
\`\`\`

## ESC/POS: el lenguaje de las impresoras térmicas

ESC/POS es el protocolo estándar. Con la librería escpos puedes conectarte por red (IP:puerto) o serial:

\`\`\`js
const escpos = require("escpos");
const device = new escpos.Network("192.168.1.100", 9100);
const printer = new escpos.Printer(device);

device.open(() => {
    printer
        .align("CT")
        .size(1, 1)
        .text("PEDIDO #42")
        .text("1x Hamburguesa")
        .cut()
        .close();
});
\`\`\`

## Build multiplataforma con electron-builder

\`\`\`bash
npm run dist:all
\`\`\`

Genera .exe (Windows), .dmg (macOS) y .AppImage (Linux) desde un solo comando.

## Resultado

Los pedidos aparecen impresos en cocina en menos de 2 segundos desde que llegan al backend, sin intervención humana.
        `,
    },
    {
        slug: "cineai-gemini-tmdb",
        title: "Construí un buscador de películas con IA que entiende lenguaje natural",
        date: "2026-04-15",
        tags: ["IA", "Gemini", "React", "Node.js", "TMDB"],
        excerpt:
            "Cómo integré Google Gemini AI con la API de TMDB para crear un buscador que entiende frases como 'quiero ver algo triste pero con final feliz' y devuelve las mejores películas.",
        content: `
## La idea

Las búsquedas de películas tradicionales requieren que sepas el título o el actor. Quería construir algo diferente: escribes cómo te sientes o qué tipo de historia quieres, y la IA hace el resto.

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | React 19 + Vite + Framer Motion |
| Backend | Node.js + Express |
| Base de datos | MySQL + Sequelize |
| IA | Google Gemini API |
| Películas | TMDB API |
| Auth | JWT + bcryptjs |

## El flujo de búsqueda inteligente

1. El usuario escribe: "algo de ciencia ficción que me haga pensar pero sin mucha acción"
2. Gemini interpreta la intención y extrae keywords para TMDB
3. Se consultan los resultados en TMDB
4. Gemini rankea y filtra según la petición original
5. Se devuelven las 10 mejores opciones

\`\`\`js
const prompt =
    "El usuario busca: " + userQuery + ". " +
    "Extrae 3-5 keywords para buscar en TMDB. " +
    "Responde SOLO con JSON: { keywords: [...] }";

const result = await geminiModel.generateContent(prompt);
\`\`\`

## Lo más difícil

Hacer que Gemini responda siempre en JSON válido. La solución: instrucciones muy explícitas en el prompt y un try/catch que reintenta si el JSON es inválido.

## El código está en GitHub

Puedes ver el proyecto completo en [github.com/Jamie026/RecomendacionesPeliculas](https://github.com/Jamie026/RecomendacionesPeliculas).
        `,
    },
    {
        slug: "seguridad-web-churn-bancario",
        title: "Seguridad en capas: lo que aprendí construyendo un sistema bancario",
        date: "2026-03-02",
        tags: ["Seguridad", "MFA", "AES", "Node.js", "RBAC"],
        excerpt:
            "El proyecto académico que me hizo entender seguridad web en serio: MFA, cifrado AES, RBAC, prevención de SQL injection, anonimización de datos y cookies cifradas en un sistema de análisis de churn bancario.",
        content: `
## Contexto

Para el curso de Ética y Seguridad en UTEC, construimos una aplicación real para empleados bancarios: un sistema de análisis de churn con gestión interna de empleados. El requisito era implementar seguridad de nivel producción.

## Las capas de seguridad implementadas

### 1. Autenticación MFA
Registro y login requieren verificación por código de email con expiración de 5 minutos.

### 2. Control de acceso basado en roles (RBAC)
Solo administradores pueden ver datos completos de empleados. El middleware valida el rol desde el JWT antes de cada ruta sensible:

\`\`\`js
const requireAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Acceso denegado" });
    }
    next();
};
\`\`\`

### 3. Cifrado AES para datos sensibles
Los campos críticos se almacenan cifrados con AES-256 y solo se descifran en el endpoint que lo requiere explícitamente.

### 4. Prevención de SQL Injection
Todas las queries usan parámetros preparados, sin excepción.

### 5. Anonimización de datos para análisis de churn
- Hashing de IDs de cliente
- Binning de edades (rangos, no la edad exacta)
- Privacidad diferencial en estadísticas agregadas
- Enmascaramiento parcial de emails y teléfonos

## Lo que me llevé

La seguridad no es un feature que se agrega al final, es una restricción de diseño desde el día uno.

El código está disponible en [GitHub](https://github.com/Jamie026/Proyecto-Etica-y-Seguridad).
        `,
    },
]
