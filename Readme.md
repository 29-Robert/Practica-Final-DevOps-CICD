# Práctica Final DevOps CI/CD con GitHub

Aplicación web sencilla de **Hola Mundo**, desarrollada con Node.js y Express. El proyecto incluye pruebas unitarias, ejecución mediante Docker y un flujo de integración y despliegue continuo (CI/CD) con GitHub Actions.

## Enlaces del proyecto

- **Repositorio en GitHub:** https://github.com/29-Robert/Practica-Final-DevOps-CICD
- **Aplicación en producción:** https://practica-final-devops-cicd.onrender.com
- **Imagen en Docker Hub:** https://hub.docker.com/r/trebors/practica-final-devops-cicd

## Tecnologías utilizadas

- Node.js 24
- Express
- Node.js Test Runner y Supertest
- Docker
- GitHub Actions
- Docker Hub
- Render

## Requisitos previos

Para ejecutar el proyecto localmente se necesita tener instalado:

- Node.js 24 o una versión compatible.
- npm.
- Docker Desktop, si se desea ejecutar mediante un contenedor.

## Instalación y ejecución local

Clona el repositorio:

```bash
git clone https://github.com/29-Robert/Practica-Final-DevOps-CICD.git
cd Practica-Final-DevOps-CICD
```

Instala las dependencias:

```bash
npm ci
```

Inicia el servidor:

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

## Rutas disponibles

| Ruta | Descripción | Respuesta esperada |
|---|---|---|
| `/` | Página principal de Hola Mundo. | HTML con el mensaje «¡Hola Mundo!». |
| `/health` | Comprueba el estado de la aplicación. | `{"status":"ok"}` |

## Las Pruebas unitarias

El proyecto incluye dos pruebas automatizadas: una verifica la página principal y otra comprueba la ruta de salud.

Ejecuta las pruebas con:

```bash
npm test
```

## Ejecución con Docker

Construye la imagen local utilizando el archivo `dockerfile` del proyecto:

```bash
docker build -f dockerfile -t practica-final-devops:latest .
```

Ejecuta el contenedor:

```bash
docker run -d -p 3000:3000 --name practica-final-devops practica-final-devops:latest
```

Para detener y eliminar el contenedor:

```bash
docker stop practica-final-devops
docker rm practica-final-devops
```

También se puede descargar la imagen publicada en Docker Hub:

```bash
docker pull trebors/practica-final-devops-cicd:latest
docker run -d -p 3000:3000 --name practica-final-devops trebors/practica-final-devops-cicd:latest
```

## Automatización CI/CD

El flujo de GitHub Actions está definido en `.github/workflows/ci-cd.yml` y se ejecuta al realizar `push` a la rama `main`. También permite iniciarse manualmente desde la pestaña **Actions** de GitHub.

El flujo realiza estas tareas en orden:

1. Obtiene el código del repositorio.
2. Configura Node.js e instala las dependencias con `npm ci`.
3. Ejecuta las pruebas unitarias con `npm test`.
4. Construye la imagen Docker.
5. Inicia sesión en Docker Hub y publica la imagen con la etiqueta `latest`.
6. Solicita a Render un nuevo despliegue mediante el Deploy Hook.

### Secretos de GitHub

Para que el flujo pueda publicar la imagen y solicitar el despliegue, el repositorio utiliza estos secretos en **Settings → Secrets and variables → Actions**:

| Secreto | Uso |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub. |
| `DOCKERHUB_TOKEN` | Access Token de Docker Hub con permisos de lectura y escritura. |
| `RENDER_DEPLOY_HOOK_URL` | URL privada del Deploy Hook del servicio de Render. |

Los valores de estos secretos no deben incluirse en el repositorio ni compartirse públicamente.

## Despliegue en producción

La aplicación se ejecuta en Render utilizando la imagen publicada en Docker Hub. El servidor utiliza la variable de entorno `PORT` proporcionada por la plataforma y, si no está definida, utiliza el puerto `3000`.

- **URL de producción:** https://practica-final-devops-cicd.onrender.com
- **Comprobación de estado:** https://practica-final-devops-cicd.onrender.com/health

---

Proyecto realizado como práctica final de DevOps sobre integración continua y despliegue continuo (CI/CD) con GitHub.
