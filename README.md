# Mis Cursos

App de cursos de Víctor: **Skalers (media buying)**, módulos MB100 a MB401 del Semestre Primavera 2026, con lecciones en checklist, notas por lección, XP, racha y meta diaria. Antes se llamaba Mi U / UniVic (esa versión completa, con horario, malla y notas, está en `legacy-univic/` y en el tag `legacy-univic-mi-u`).

**Abrir:** https://thorvicc02.github.io/univic/

## Instalar (iPhone, iPad, Mac)

1. Abre el enlace en Safari.
2. Compartir → **Agregar a pantalla de inicio** (en Mac: Archivo → Agregar al Dock).
3. Confirma el nombre **Mis Cursos**.

## Datos

- El avance se guarda en el equipo (localStorage, clave `miu-primavera-2026`, la misma de antes: no se pierde nada).
- Sincronización opcional: Ajustes → correo → pegar el link (igual que Inglés de Trabajo). Tabla `progress_cursos` en Supabase con RLS (una fila por usuario).
- Lecciones: se pueden agregar, renombrar y borrar desde cada módulo (botón ⋯ de la lección).
