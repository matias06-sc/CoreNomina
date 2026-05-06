# CoreNomina

Proyecto con **frontend (React + Vite)** y **backend (Node + Express)**.

## Requisitos

- **Node.js** (recomendado: versión LTS)
- **npm** (incluido con Node)

## Cómo correr el proyecto (después de clonarlo desde GitHub)

Clona el repositorio y entra a la carpeta del proyecto:

```bash
git clone <URL_DEL_REPO>
cd CoreNomina
```

### 1) Levantar el Backend (API)

En una terminal:

```bash
cd backend
npm install
npm run dev
```

- La API quedará en: `http://localhost:3000`

### 2) Levantar el Frontend (Landing / UI)

En **otra** terminal:

```bash
cd frontend
npm install
npm run dev
```

- Vite normalmente levanta en: `http://localhost:5173`

## Scripts útiles

### Frontend (`/frontend`)

- `npm run dev`: modo desarrollo
- `npm run build`: build de producción
- `npm run preview`: previsualizar build
- `npm run lint`: lint

### Backend (`/backend`)

- `npm run dev`: modo desarrollo con Nodemon

## Troubleshooting

- **No corre `npm run dev` en backend**: asegúrate de estar dentro de `backend/` y haber ejecutado `npm install`.
- **Puerto ocupado (3000 o 5173)**: cierra el proceso que lo usa o cambia el puerto en tu entorno.