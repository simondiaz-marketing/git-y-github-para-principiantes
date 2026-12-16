# Git y GitHub para no programadores: guía práctica

¿Llegaste desde el video? Este recurso lo acompaña con explicaciones paso a paso, ejemplos y prompts listos para copiar y usar con OpenCode.

## El video

Mira **[Git y GitHub para no programadores con OpenCode](https://www.youtube.com/@simondiaz.marketingdigital)** en el [canal de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital). En él se muestra cómo guardar un portafolio en Git, subirlo a GitHub y sincronizar cambios remotos — sin memorizar comandos.

## Usa la guía a tu ritmo

El material está pensado para principiantes. Recorre los temas en orden o ve directamente a la sección que necesites:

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

La página principal permanece en la raíz y los recursos estáticos se agrupan en `assets/`:

```text
git-y-github-para-principiantes/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── img/
    │   └── favicon.webp
    └── js/
        └── script.js
```

Para publicar el sitio estático, configura la carpeta raíz del proyecto como directorio de publicación (Netlify, Vercel, GitHub Pages).

## Enlaces útiles

- [Git](https://git-scm.com/) · [Git para Windows](https://gitforwindows.org/)
- [GitHub CLI (gh)](https://cli.github.com/)
- [GitHub](https://github.com/)
- [OpenCode](https://opencode.ai/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Portfolio de Simón Díaz](https://simondiaz-marketing.vercel.app/)
- [Canal de YouTube de Simón Díaz](https://www.youtube.com/@simondiaz.marketingdigital)