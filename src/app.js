import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <meta name="description" content="Proyecto final DevOps CI/CD de Robert Junior Suberví Abad">
            <title>Hola Mundo | Robert Suberví</title>

            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 30px 20px;
                    font-family: Arial, sans-serif;
                    color: #f1f5f9;
                    background:
                        radial-gradient(circle at top left, #164e63, transparent 45%),
                        radial-gradient(circle at bottom right, #312e81, transparent 45%),
                        #0f172a;
                }

                .container {
                    width: 100%;
                    max-width: 850px;
                }

                .card {
                    padding: 45px;
                    border: 1px solid rgba(255,255,255,0.12);
                    border-radius: 24px;
                    background: rgba(30, 41, 59, 0.85);
                    box-shadow: 0 25px 60px rgba(0,0,0,0.3);
                }

                .top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .tag {
                    padding: 9px 15px;
                    border-radius: 30px;
                    color: #6ee7b7;
                    background: rgba(16,185,129,0.12);
                    font-size: 12px;
                    font-weight: bold;
                    letter-spacing: 1px;
                }

                .category {
                    color: #94a3b8;
                    font-size: 12px;
                    letter-spacing: 2px;
                }

                .intro {
                    margin: 65px 0 45px;
                }

                h1 {
                    margin-bottom: 15px;
                    font-size: clamp(36px, 7vw, 58px);
                    letter-spacing: -2px;
                }

                h2 {
                    margin-bottom: 20px;
                    color: #67e8f9;
                    font-size: clamp(21px, 4vw, 30px);
                    line-height: 1.3;
                }

                .description {
                    max-width: 620px;
                    color: #cbd5e1;
                    font-size: 16px;
                    line-height: 1.8;
                }

                .divider {
                    height: 1px;
                    margin-bottom: 30px;
                    background: rgba(255,255,255,0.12);
                }

                .section-title {
                    margin-bottom: 18px;
                    color: #94a3b8;
                    font-size: 12px;
                    letter-spacing: 2px;
                }

                .technologies {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 14px;
                }

                .tech {
                    padding: 22px;
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 15px;
                    background: rgba(15,23,42,0.6);
                }

                .tech h3 {
                    margin-bottom: 7px;
                    color: #f8fafc;
                    font-size: 16px;
                }

                .tech p {
                    color: #94a3b8;
                    font-size: 13px;
                }

                .status {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 30px;
                    padding: 20px;
                    border: 1px solid rgba(52,211,153,0.2);
                    border-radius: 15px;
                    background: rgba(16,185,129,0.08);
                }

                .status-dot {
                    width: 10px;
                    height: 10px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #34d399;
                    box-shadow: 0 0 12px #34d399;
                }

                .status p {
                    color: #a7f3d0;
                    font-size: 14px;
                }

                footer {
                    margin-top: 35px;
                    color: #64748b;
                    font-size: 13px;
                    text-align: center;
                }

                @media (max-width: 550px) {
                    .card {
                        padding: 28px 22px;
                    }

                    .intro {
                        margin: 45px 0 35px;
                    }

                    .technologies {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        </head>

        <body>
            <main class="container">
                <div class="card">

                    <header class="top">
                        <span class="tag">● PROYECTO EN PRODUCCIÓN</span>
                        <span class="category">DEVOPS · CI/CD</span>
                    </header>

                    <section class="intro">
                        <h1>¡Hola, mundo!</h1>

                        <h2>Soy Robert Junior Suberví Abad</h2>

                        <p class="description">
                            Bienvenido a mi proyecto final de DevOps.
                            Esta aplicación fue desarrollada con Node.js
                            y Express, utilizando Docker y automatización
                            CI/CD mediante GitHub Actions.
                        </p>
                    </section>

                    <div class="divider"></div>

                    <section>
                        <h3 class="section-title">TECNOLOGÍAS UTILIZADAS</h3>

                        <div class="technologies">
                            <article class="tech">
                                <h3>Node.js & Express</h3>
                                <p>Desarrollo de la aplicación web.</p>
                            </article>

                            <article class="tech">
                                <h3>Docker</h3>
                                <p>Contenedorización de la aplicación.</p>
                            </article>

                            <article class="tech">
                                <h3>GitHub Actions</h3>
                                <p>Integración y automatización CI/CD.</p>
                            </article>

                            <article class="tech">
                                <h3>Docker Hub</h3>
                                <p>Almacenamiento de imágenes Docker.</p>
                            </article>
                        </div>
                    </section>

                    <div class="status">
                        <span class="status-dot"></span>
                        <p>Aplicación desplegada correctamente en Render.</p>
                    </div>

                    <footer>
                        Desarrollado por Robert Junior Suberví Abad
                        <br>
                        Práctica Final DevOps CI/CD
                    </footer>

                </div>
            </main>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

export default app;
