# Dedoseando la Guitarra

App web para aprender **guitarra eléctrica desde cero**, en español, con pasos cortos y una progresión suave.

## Qué puedes encontrar en el programa

### Inicio
- Pantalla de bienvenida con el logo de **Dedoseando la Guitarra**
- Accesos rápidos para **empezar a aprender** o **afinar**
- Barra de progreso si ya has avanzado en las lecciones

### Splash al arrancar
- Al abrir la app aparece un splash con el logo y una barra de carga (máximo 3 segundos)

### Afinar (`/afinar`)
- Guía pensada para quien usa un **afinador de pinza** en el clavijero
- Indica qué nota debe marcar cada cuerda (E A D G B E) y cómo leer aguja / ♭ / ♯
- Pasos: colocar la pinza → tocar una cuerda → ajustar clavija → checklist
- Muestras de audio opcionales para comparar de oído
- Consejos sobre clavijas (tensar si está baja, aflojar si está alta)

### Aprender (`/aprender`)
Camino de **15 lecciones** con desbloqueo secuencial (completas una para abrir la siguiente):

1. Conoce tu guitarra  
2. Cómo afinar  
3. Notas al aire  
4. Mano izquierda: un dedo  
5. Cambios lentos  
6. Acorde básico: **Em**  
7. Acorde básico: **Am**  
8. Acorde básico: **E**  
9. Acorde básico: **A**  
10. Acorde básico: **D**  
11. Acorde básico: **C**  
12. Acorde básico: **G**  
13. Cambios entre acordes  
14. Ritmo con acordes  
15. Canción mínima  

Cada lección incluye:
- Objetivo claro  
- Explicación sencilla  
- Ejercicio práctico  
- Consejo “Si te cuesta…”  
- Botón para marcarla como completada  
- **Diagramas de acordes** (digitación) en las lecciones de acordes  
- **Metrónomo** en las lecciones de ritmo / canción  

### Progreso (`/progreso`)
- Resumen de lecciones completadas y porcentaje de avance  
- Acceso a la siguiente lección  
- Opción para reiniciar el progreso  

El progreso se guarda en el navegador (`localStorage`); no hace falta cuenta ni servidor.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```
