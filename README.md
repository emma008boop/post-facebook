# Facebook Post Clone

Proyecto de clon de publicación deFacebook construido con React 19 + Vite.

## Características

- Componente Card con información del usuario
- Sistema de reacciones (👍 ❤️ 😄 😮 😢 😡)
- Comentarios con input y lista
- Contador de likes, comentarios y compartidos
- Menú de opciones (guardar, copiar, reportar)
- Estilos CSS organizados por componente
- Custom hooks para lógica

## Estructura del Proyecto

```
src/
├── styles/          # Variables globales
├── components/     # Componentes UI
│   └── ui/
│       ├── styles/ # Estilos por componente
│       └── *.jsx  # Componentes
├── hooks/          # Custom hooks
├── pages/          # Páginas
└── index.css      # Estilos globales
```

## Instalación

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tecnologías

- React 19
- Vite 8
- CSS Modules