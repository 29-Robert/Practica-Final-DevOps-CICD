import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo</title>
        </head>
        <body>
            <h1>¡Hola Mundo!</h1>
            <p>Mi primera aplicación con CI/CD y Docker.</p>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

export default app;
