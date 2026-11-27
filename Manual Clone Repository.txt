# Proyecto de Desarrollo Web

Repositorio del equipo para el proyecto del curso de Entornos Web.

## Antes de empezar

1. Necesitas una cuenta de GitHub.
2. El encargado del repositorio debe invitarte como colaborador.
3. Acepta la invitación de GitHub antes de clonar el proyecto.

## Instalar Git en Windows

1. Descarga **Git for Windows** desde https://git-scm.com/install/win
2. Ejecuta el instalador y conserva las opciones predeterminadas.
3. Busca y abre **Git Bash** desde el menú Inicio.

Git Bash viene incluido con Git for Windows; no hace falta descargarlo por separado.

Comprueba que Git quedó instalado:

```bash
git --version
```

## Configurar tu nombre y correo

Haz esto una sola vez en tu computadora. Usa tu nombre y un correo asociado a tu cuenta de GitHub:

```bash
git config --global user.name "Tu nombre"
git config --global user.email "tu-correo"
```

Por ejemplo, reemplaza `Tu nombre` y `tu-correo` con tus propios datos.

Esta configuración identifica quién hizo cada commit; no inicia sesión en GitHub.

## Crear una carpeta local y clonar el repositorio

En Git Bash, ejecuta:

```bash
mkdir -p /d/ProyectosGit
cd /d/ProyectosGit
git clone https://github.com/jaramos-x/DevEntWeb.git
cd DevEntWeb
```

El proyecto quedará en:

```text
D:\ProyectosGit\DevEntWeb
```

Si Git abre una ventana del navegador para autenticarte, inicia sesión con la cuenta que aceptó la invitación. Git for Windows incluye Git Credential Manager, que permite iniciar sesión mediante el navegador. No escribas la contraseña de GitHub en la terminal.

Comprueba que estás en la carpeta correcta:

```bash
git remote -v
git status
```

El remoto debe mostrar `https://github.com/jaramos-x/DevEntWeb.git`.

## Trabajar y subir cambios

El equipo trabajará directamente en `main`. Como estamos empezando, nos organizaremos para que una persona a la vez integre y suba su parte.

Antes de empezar una tarea:

```bash
cd /d/ProyectosGit/DevEntWeb
git pull origin main
```

Edita los archivos del proyecto desde esta carpeta. Guarda los cambios y pruébalos localmente.

Cuando termines:

```bash
git status
git add .
git status
git commit -m "Describe brevemente tu cambio"
git push origin main
```

Antes del commit, revisa el segundo `git status` para confirmar qué archivos se van a subir. No subas contraseñas, claves ni archivos privados.

Cuando otra persona ya haya subido cambios, actualiza tu copia antes de empezar la siguiente tarea:

```bash
git pull origin main
```

## Si Git rechaza el envío

No uses `push --force`. Primero avisa al equipo y consulta al encargado del repositorio para actualizar la copia y resolver el conflicto con cuidado.
