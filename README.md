# Git y GitHub para no programadores: guía práctica

¿Llegaste desde el video? Este recurso lo acompaña con explicaciones paso a paso, ejemplos y prompts listos para copiar y usar con OpenCode.

## El video

Mira **[Git y GitHub para no programadores con OpenCode](https://www.youtube.com/@simondiaz.marketingdigital)** en el [canal de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital). En él se muestra cómo guardar un portafolio en Git, subirlo a GitHub y sincronizar cambios remotos - sin memorizar comandos.

## Usa la guía a tu ritmo

El material está pensado para principiantes. El menú superior agrupa el contenido en **Inicio**, **Asistente**, **Preparar**, **Practicar** y **Referencia** para que vayas directo a la sección que necesites:

- **Asistente interactivo de configuración**: elige tu sistema operativo, instala Git y GitHub CLI, registra tu nombre y correo de autor, inicia sesión con `gh auth login`, pega lo que muestra la terminal para verificar cada paso y guarda el avance en el navegador.
- Mira el video que acompaña la guía.
- Entiende la diferencia entre Git, GitHub, Git Bash, `gh` y OpenCode.
- Instalación breve de Git y verificación.
- Identidad de autor (Git) vs. cuenta autenticada (GitHub).
- Crea tu repositorio local y el primer commit.
- Conecta un repositorio privado en GitHub y haz tu primer push.
- Haz un cambio local, revisa el diff, commit y push.
- Simula un cambio remoto en GitHub.
- Fetch para consultar, compara, y pull para integrar (fast-forward).
- Lista de comprobación final y recursos oficiales.

## Ten en cuenta

Esta guía usa **OpenCode** como agente que ejecuta los pasos, pero **vos decidís qué se guarda, en qué cuenta y cuándo se sube**. No des contraseñas, tokens ni códigos de verificación al agente.

El recurso complementario cubre instalación detallada, autenticación, configuración de identidad, prompts, errores y recuperación.

## Prompt extra: configuración inicial

En la sección **Recursos** de la guía tenés un prompt listo para copiar que le dice a OpenCode:

> *"Quiero que me ayudes a configurar Git y GitHub CLI (gh) por primera vez en esta computadora."*

El prompt revisa: instalación, versiones, identidad de autor, autenticación `gh`, y que Git pueda pushear a GitHub — todo pidiendo confirmación en cada paso y sin mostrar credenciales.

## Estructura del proyecto

La portada queda en la raíz, cada sección vive en su propia carpeta con un `index.html` (URLs limpias, sin `.html` visibles) y los recursos estáticos se agrupan en `assets/`:

```text
git-y-github-para-principiantes/
├── index.html                 # Inicio y recorrido
├── asistente/index.html       # Asistente interactivo
├── herramientas/index.html    # 01
├── instalacion/index.html     # 02
├── preparacion/index.html     # 03
├── identidad/index.html       # 04
├── local/index.html           # 05
├── remoto/index.html          # 06
├── cambio-local/index.html    # 07
├── cambio-remoto/index.html   # 08
├── fetch-pull/index.html      # 09
├── vscode/index.html          # 10
├── checklist/index.html       # 11
├── comandos/index.html        # 12
├── prompts/index.html         # 13
├── recursos/index.html        # 14
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── img/
    │   └── favicon.webp
    └── js/
        ├── script.js
        └── setup.js
```

Cada sección es una página independiente con el mismo menú fijo en la parte superior, sus grupos desplegables y botones de anterior/siguiente. Las rutas son relativas para funcionar tanto en la raíz del dominio como en un subdirectorio (por ejemplo, GitHub Pages). El asistente interactivo se carga solo en `asistente/index.html`. Para publicar el sitio estático, configura la carpeta raíz del proyecto como directorio de publicación (Netlify, Vercel, GitHub Pages).

## Enlaces útiles

- [Git](https://git-scm.com/) · [Git para Windows](https://gitforwindows.org/)
- [GitHub CLI (gh)](https://cli.github.com/)
- [GitHub](https://github.com/)
- [OpenCode](https://opencode.ai/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Portfolio de Simón Díaz](https://simondiaz-marketing.vercel.app/)
- [Canal de YouTube de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital)