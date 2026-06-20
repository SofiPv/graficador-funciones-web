# Graficador de Funciones Matemáticas

Aplicación web desarrollada con HTML, CSS y JavaScript para graficar funciones matemáticas en el plano cartesiano.

El proyecto transforma ejercicios hechos a mano de graficación en una herramienta visual e interactiva. Permite observar dominio, rango, intersecciones, máximos, mínimos, pendiente y comportamiento general de distintas funciones.

---

## Objetivo del proyecto

Crear una herramienta didáctica para visualizar funciones matemáticas básicas y reforzar la interpretación de sus elementos principales.

El sistema permite trabajar con:

- Plano cartesiano.
- Ejes X y Y.
- Cuadrícula.
- Funciones con raíz.
- Funciones cúbicas.
- Funciones con valor absoluto.
- Funciones lineales.
- Rectas personalizadas.
- Parábolas personalizadas.
- Intersecciones.
- Dominio y rango.
- Máximos y mínimos.
- Exportación de la gráfica en imagen PNG.

---

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Canvas API
- GitHub Pages

---

## Estructura del repositorio

```text
graficador-funciones-web/
├── index.html
├── styles.css
├── app.js
├── README.md
└── .gitignore
```

---

## Funciones incluidas

### y = √(9 - x²)

Representa una semicircunferencia superior.

Elementos mostrados:

- Dominio: `[-3, 3]`
- Rango: `[0, 3]`
- Intersecciones con X: `(-3, 0)` y `(3, 0)`
- Intersección con Y: `(0, 3)`
- Máximo: `(0, 3)`

---

### y = x³ - 4x

Representa una función cúbica.

Elementos mostrados:

- Dominio: `(-∞, ∞)`
- Rango: `(-∞, ∞)`
- Intersecciones con X: `(-2, 0)`, `(0, 0)` y `(2, 0)`
- Máximo local
- Mínimo local

---

### y = |6 - x|

Representa una función de valor absoluto.

Elementos mostrados:

- Dominio: `(-∞, ∞)`
- Rango: `[0, ∞)`
- Intersección con X: `(6, 0)`
- Intersección con Y: `(0, 6)`
- Mínimo: `(6, 0)`

---

### y = -1/2x + 2

Representa una función lineal.

Elementos mostrados:

- Dominio: `(-∞, ∞)`
- Rango: `(-∞, ∞)`
- Pendiente: `-1/2`
- Intersección con X: `(4, 0)`
- Intersección con Y: `(0, 2)`

---

## Funciones personalizadas

El sistema también permite graficar:

```text
y = ax + b
```

y

```text
y = ax² + bx + c
```

El usuario puede modificar los coeficientes desde la interfaz.

---

## Cómo usar el proyecto

Abre el archivo:

```text
index.html
```

en cualquier navegador moderno.

No requiere instalación de dependencias.

---

## Publicación en GitHub Pages

Este proyecto puede publicarse como sitio estático desde GitHub Pages.

Pasos generales:

1. Subir los archivos al repositorio.
2. Entrar a **Settings**.
3. Abrir la sección **Pages**.
4. Seleccionar la rama `main`.
5. Guardar los cambios.
6. Abrir el enlace publicado por GitHub.

---

## Enfoque académico

Este proyecto toma ejercicios de graficación matemática y los convierte en una herramienta interactiva para reforzar conceptos visuales.

El objetivo es que el usuario pueda observar la relación entre una función y su representación gráfica, identificando elementos clave como dominio, rango, intersecciones y puntos importantes.

---

## Autora

**Sofía Pacheco**  
GitHub: [SofiPv](https://github.com/SofiPv)

---

## Licencia

Este proyecto se distribuye bajo licencia MIT.
