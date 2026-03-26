# sc-react-flux-libdesignsystem

Migracion progresiva del design system desde `sc-ang-libdesignsystem` hacia una base en React + Vite + TypeScript, manteniendo la integracion con tokens provenientes de Figma/CDN y una app de demos para validar paridad visual y funcional.

## Estado actual

Actualmente el proyecto ya cuenta con infraestructura base migrada, estilos globales alineados con Angular y un primer grupo de atomos operativos con demo integrada.

### Componentes migrados

- `Button`
- `TextField`
- `Avatar`
- `IconButton`
- `Badge`
- `CheckBox`
- `Tooltip`

### Capas migradas

- `config`
- `infrastructure/models`
- `infrastructure/orchestrator`
- `infrastructure/propertiesCdnExtractor`
- `infrastructure/baseUiLeaf`
- `infrastructure/uiComponentEditor`
- `infrastructure/iconService`
- `hooks/useDesignTokens`

### Pendiente

- Migracion del resto del catalogo de atomos
- Migracion de moleculas y organismos
- Tests unitarios y visuales
- Documentacion tecnica por componente

## Scripts

```bash
npm install
npm run dev      # inicia Vite en http://localhost:5173
npm run build    # compila TypeScript y genera dist/
npm run lint     # ejecuta ESLint
npm run preview  # sirve el build generado
npm run storybook # inicia Storybook en http://localhost:6007
npm run build-storybook # genera el Storybook estatico en storybook-static/
```

## Storybook en Vercel

El proyecto ya puede desplegar Storybook como sitio estatico en Vercel usando la carpeta `storybook-static/` como salida.

### Opcion 1: importar el repositorio en Vercel

1. Crear un nuevo proyecto en Vercel apuntando a este repositorio.
2. Verificar que Vercel detecte el archivo `vercel.json`.
3. Confirmar estos valores:
	- Build Command: `npm run build-storybook`
	- Output Directory: `storybook-static`
4. Ejecutar el deploy.

### Opcion 2: deploy por CLI

```bash
npm i -g vercel
vercel
```

Si Vercel pide confirmacion manual durante el primer deploy, usa estos valores:

- Build Command: `npm run build-storybook`
- Output Directory: `storybook-static`

### Verificacion local previa

```bash
npm run build-storybook
```

Si el comando termina correctamente, Vercel deberia publicar el Storybook sin necesidad de exponer tu maquina local.

## Estructura del proyecto

```text
src/
├── components/
│   └── atoms/
│       ├── avatar/
│       ├── badge/
│       ├── button/
│       ├── check-box/
│       ├── icon-button/
│       ├── text-field/
│       └── tooltip/
├── config/                    # configuracion de CDN, entorno y design system
├── demos/components/          # playground visual por componente migrado
├── hooks/                     # hooks de consumo de tokens y estado UI
├── infrastructure/
│   ├── baseUiLeaf/            # helpers que convierten tokens a estilos React
│   ├── iconService/           # carga y resolucion de iconografia
│   ├── models/                # modelos tipados para tokens y componentes
│   ├── orchestrator/          # fetch + cache en IndexedDB
│   ├── propertiesCdnExtractor/# extraccion de propiedades por estado
│   └── uiComponentEditor/     # ensamblado final de estilos por componente
├── styles/                    # estilos globales y tipografia base
├── utils/                     # constantes y helpers compartidos
├── App.tsx                    # shell principal de demos
└── main.tsx                   # entrypoint
```

## Demos disponibles

La app principal permite navegar y validar los componentes migrados desde un header comun. Hoy incluye demos para:

- `Button`
- `TextField`
- `Avatar`
- `IconButton`
- `Badge`
- `CheckBox`
- `Tooltip`

## Exportaciones actuales

El barrel de `src/components/atoms` expone hoy los siguientes componentes y tipos:

```ts
export { Button } from './button';
export type { ButtonProps } from './button';
export { TextField } from './text-field';
export type { TextFieldProps } from './text-field';
export { Avatar } from './avatar';
export type { AvatarProps } from './avatar';
export { IconButton } from './icon-button';
export type { IconButtonProps } from './icon-button';
export { Badge } from './badge';
export type { BadgeProps, BadgeColor } from './badge';
export { CheckBox } from './check-box';
export type { CheckBoxProps, CheckBoxValueChange } from './check-box';
export { Tooltip } from './tooltip';
export type { TooltipProps } from './tooltip';
```

## Flujo de tokens

1. El componente renderiza y consume `useDesignTokens` o la funcion ensambladora correspondiente.
2. `orchestrator` intenta resolver tokens desde cache en IndexedDB.
3. Si no existe cache, consulta la fuente CDN del design system.
4. `propertiesCdnExtractor` filtra y organiza el JSON por modo, variante, tamano y estado.
5. `uiComponentEditor` compone el contrato visual del componente.
6. `baseUiLeaf` transforma el resultado en `CSSProperties` y variables CSS compatibles con React.

## Variables de entorno

| Variable | Default | Descripcion |
|---|---|---|
| `VITE_DS_ENV` | `production` | Cambiar a `dev` para usar la ruta de CDN de desarrollo |

## Notas de desarrollo

- La fuente `Red Hat Display` ya esta integrada dentro de `public/assets/fonts`.
- La aplicacion funciona como entorno de validacion incremental mientras continua la migracion desde Angular.
- La estrategia actual sigue el patron: migracion del componente, demo visual, validacion de build y actualizacion de documentacion.

## Siguientes pasos sugeridos

1. Migrar el siguiente bloque de atomos prioritarios.
2. Incorporar tests por variantes, estados y contratos de props.
3. Documentar el uso de cada componente migrado con ejemplos de integracion.
