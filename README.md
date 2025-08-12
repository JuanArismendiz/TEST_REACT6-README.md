
# Prueba con JEST en REACT

## Crear un proyecto de React

```bash
npx create-react-app test-react
cd test-react
```

## Instalar Librerías

```bash
npm list
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

| Comando                              | Descripción                                      |
|--------------------------------------|--------------------------------------------------|
| npm list                             | Lista las dependencias del package.json          |
| npm install jest                     | Librería principal para pruebas unitarias        |
| npm install @testing-library/react   | Utilidades para testear componentes React        |
| npm install @testing-library/jest-dom| Matchers extra para Jest                         |
| node -v                              | Ver la versión de Node.js                        |
| npm install                          | Instalar dependencias del package.json           |

## Crear un archivo para probar

`src/Example.js`
```jsx
export function Suma({ a, b }) {
  return <div>{a + b}</div>;
}
```

## Crear un archivo de prueba

Es recomendable que el archivo de prueba termine con `.test.js` para que Jest lo reconozca automáticamente.

`src/Example.test.js`
```jsx
import { render, screen } from '@testing-library/react';
import { Suma } from './Example';

test('muestra la suma de 1 + 2 como 3', () => {
  render(<Suma a={1} b={2} />);
  expect(screen.getByText('3')).toBeInTheDocument();
});

test('muestra la suma de -1 + 1 como 0', () => {
  render(<Suma a={-1} b={1} />);
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('muestra la suma de 0 + 0 como 0', () => {
  render(<Suma a={0} b={0} />);
  expect(screen.getByText('0')).toBeInTheDocument();
});
```

## Ejecutar los tests

Para ejecutar la prueba, abre un terminal y navega hasta el directorio del proyecto y ejecuta:

```bash
npm test
```