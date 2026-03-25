# FinEdu | Juego de Educación Financiera 8-bit

Juego educativo interactivo estilo 8-bit para aprender conceptos financieros fundamentales tomando decisiones que afectan tu fortuna virtual.

## 🎮 Cómo Jugar

1. **Comenzás** con $100,000 virtuales
2. **Tomás decisiones** financieras en cada escenario
3. **Aumentás tu fortuna** con elecciones inteligentes
4. **Llegás a $5,000,000** para ganar
5. **Evitá decisiones catastróficas** (game over)

## 📚 Conceptos que Enseña

- Ahorro y presupuesto
- Inversión y diversificación
- Crédito y deudas
- Fondo de emergencia
- Educación financiera
- Vivienda y alquiler
- Jubilación e interés compuesto
- Seguros y protección
- Impuestos y planificación fiscal
- Evaluación de riesgos

## 🚀 Instalación y Desarrollo

```bash
cd "f:\2026\Web animadas\Fin Edu"

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Vista previa de producción
npm run preview
```

## 🎨 Estilo Visual

- **Gráficos 8-bit** estilo retro
- **Paleta de colores**: Verde (dinero), Dorado (éxito), Rojo (peligro), Azul (información)
- **Tipografía**: Press Start 2P (fuente pixelada)
- **Animaciones**: Efectos de scanlines, coins flotantes, pixel bounce

## 🛠️ Stack Tecnológico

- **React 19** - Framework UI
- **Vite 6** - Build tool
- **TailwindCSS 3.4.17** - Estilos
- **Lucide React** - Iconos
- **Google Fonts** - Press Start 2P

## 📁 Estructura del Proyecto

```
Fin Edu/
├── src/
│   ├── components/
│   │   ├── StartScreen.jsx
│   │   ├── GameScreen.jsx
│   │   └── GameOverScreen.jsx
│   ├── pixelArt.js
│   ├── gameData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── coin.svg
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## 🎯 Escenarios del Juego

El juego incluye 12 categorías de decisiones financieras:

1. **Ingresos** - Administración del salario
2. **Inversión** - Dónde colocar tu dinero
3. **Deudas** - Uso responsable del crédito
4. **Emergencias** - Fondo de emergencia
5. **Educación** - Inversión en conocimiento
6. **Vivienda** - Alquiler vs compra
7. **Jubilación** - Ahorro a largo plazo
8. **Seguros** - Protección patrimonial
9. **Ingresos Extra** - Bonos y oportunidades
10. **Negocios** - Evaluación de riesgos
11. **Impuestos** - Planificación fiscal
12. **Meta Final** - Independencia financiera

## 🏆 Sistema de Juego

- **Fortuna inicial**: $100,000
- **Meta**: $5,000,000
- **High Score**: Se guarda en localStorage
- **Decisiones catastróficas**: Game over inmediato
- **Escenarios aleatorios**: Cada partida es diferente

## 📱 Responsive

Totalmente responsive. Optimizado para desktop, tablet y mobile.

## 🎓 Uso Educativo

Ideal para:
- Escuelas secundarias
- Universidades
- Talleres de educación financiera
- Aprendizaje autodidacta

## 🔐 Privacidad

- No recoge datos personales
- High score se guarda localmente
- Sin cookies de terceros

---

**Hecho con pixels y ❤️ para la educación financiera.**
