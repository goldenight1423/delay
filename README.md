# n8n Delay App

Micro app para usar con n8n:

- Recibe un numero de segundos por HTTP (`POST /wait`)
- Espera ese tiempo
- Responde `ok`

## Request esperado

Endpoint:

`POST /wait`

Body JSON:

```json
{
  "seconds": 10
}
```

Respuesta:

```json
{
  "ok": true,
  "message": "ok",
  "waitedSeconds": 10
}
```

Si no mandas `seconds`, usa 5 por defecto.

## Correr local

```bash
npm install
npm start
```

Healthcheck:

`GET /health`

## Ejemplo para n8n (HTTP Request)

- Method: `POST`
- URL: `https://tu-dominio/wait`
- Send Body: `JSON`
- Body:

```json
{
  "seconds": {{$json["seconds"]}}
}
```

## Deploy en Easypanel

1. Crea una App nueva desde GitHub.
2. Selecciona este repo.
3. Build usando `Dockerfile`.
4. Puerto de la app: `3000`.
5. Easypanel inyecta `PORT`; la app ya lo soporta.

## Subir a GitHub

```bash
git init
git add .
git commit -m "feat: add n8n delay HTTP app"
git branch -M main
git remote add origin <TU_REPO_URL>
git push -u origin main
```
