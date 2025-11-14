# 🌱 Calculadora de Huella de Carbono Personal

Aplicación desarrollada con **TDD (Test-Driven Development)** en JavaScript.

## 📋 Descripción

Sistema que calcula las emisiones de CO2 personales basándose en:
- 🚗 **Transporte**: Kilómetros recorridos por tipo de vehículo
- 🍽️ **Alimentación**: Tipo de dieta (carnívora, promedio, vegetariana, vegana)
- ⚡ **Electricidad**: Consumo mensual en kWh

## 🚀 Instalación

```bash
# 1. Crear carpeta del proyecto
mkdir carbon-footprint-calculator
cd carbon-footprint-calculator

# 2. Inicializar proyecto Node.js
npm init -y

# 3. Instalar Jest para testing
npm install --save-dev jest

# 4. Crear estructura de carpetas
mkdir src

# 5. Copiar los archivos proporcionados en sus ubicaciones
```

## 📁 Estructura del Proyecto

```
carbon-footprint-calculator/
├── src/
│   ├── CarbonFootprintCalculator.js    # Código principal
│   ├── CarbonFootprintCalculator.test.js # Tests
│   └── index.js                         # Ejemplo de uso
├── package.json
├── .gitignore
└── README.md
```

## 🧪 Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm test -- --watch

# Ejecutar tests con cobertura
npm test -- --coverage
```

## ▶️ Ejecutar la Aplicación

```bash
node src/index.js
```

## 📊 Ejemplo de Uso

```javascript
const CarbonFootprintCalculator = require('./CarbonFootprintCalculator');

const calculator = new CarbonFootprintCalculator();

// Calcular transporte
const transport = calculator.calculateTransport('car_gasoline', 25, 30);
console.log(`Transporte: ${transport} kg CO2`);

// Calcular dieta
const diet = calculator.calculateDiet('diet_vegetarian', 30);
console.log(`Dieta: ${diet} kg CO2`);

// Calcular electricidad
const electricity = calculator.calculateElectricity(350);
console.log(`Electricidad: ${electricity} kg CO2`);

// Total mensual
const total = calculator.getTotalEmissions();
console.log(`Total: ${total} kg CO2/mes`);

// Obtener clasificación
const rating = calculator.getRating();
console.log(`Clasificación: ${rating}`);
```

## ✅ Tests Implementados

- ✓ Cálculo de emisiones de transporte por tipo de vehículo
- ✓ Cálculo de emisiones de dieta
- ✓ Cálculo de emisiones eléctricas
- ✓ Suma total de emisiones
- ✓ Sistema de clasificación ambiental
- ✓ Validación de entradas negativas
- ✓ Validación de tipos de vehículo/dieta inválidos
- ✓ Manejo de valores por defecto

## 🎯 Metodología TDD

Este proyecto sigue el ciclo TDD:
1. 🔴 **Red**: Escribir test que falla
2. 🟢 **Green**: Escribir código mínimo para pasar el test
3. 🔵 **Refactor**: Mejorar el código manteniendo tests verdes

## 👤 Autor

Proyecto educativo de TDD - JavaScript
