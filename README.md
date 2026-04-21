# BLOCK & BREW

An immersive 3D coffee-shop landing page built with React + Vite + React Three Fiber. Boxy low-poly aesthetic, flat solid colors, no gradients.

## Stack
- React 18
- Vite 5
- Three.js + @react-three/fiber + @react-three/drei

## Run locally

```bash
cd react-app
npm install
npm run dev
```

Opens on http://127.0.0.1:5174

## Build

```bash
cd react-app
npm run build
npm run preview
```

## Structure

```
react-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/        # UI sections (Nav, Hero, Menu, Story, Visit, Order, Footer)
    ├── hooks/             # scroll + pointer context
    └── three/             # R3F scene
        ├── Scene.jsx      # Canvas + lights
        ├── CameraRig.jsx  # scroll-driven camera path
        ├── Shop.jsx       # interior (counter, machine, shelves, tables, chairs)
        ├── Street.jsx     # road, sidewalk, crosswalk
        ├── Neighborhood.jsx # neighbor buildings, skyline, sun
        ├── StreetFurniture.jsx # van, lamp, bench, planters
        ├── People.jsx     # barista + customer
        ├── Box.jsx        # flat-shaded box primitive
        └── palette.js     # color tokens
```
