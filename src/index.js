/**
 * Ejemplo de uso de la Calculadora de Huella de Carbono
 */

const CarbonFootprintCalculator = require('./CarbonFootprintCalculator');

console.log('🌱 Calculadora de Huella de Carbono Personal\n');
console.log('='.repeat(50));

// Crear instancia del calculador
const calculator = new CarbonFootprintCalculator();

// Escenario 1: Usuario con auto a gasolina
console.log('\n📊 Escenario 1: Usuario promedio con auto');
console.log('-'.repeat(50));

const transport1 = calculator.calculateTransport('car_gasoline', 25, 30);
console.log(`🚗 Transporte (auto gasolina, 25km/día): ${transport1} kg CO2`);

const diet1 = calculator.calculateDiet('diet_average', 30);
console.log(`🍽️  Dieta (promedio): ${diet1} kg CO2`);

const electricity1 = calculator.calculateElectricity(350);
console.log(`⚡ Electricidad (350 kWh): ${electricity1} kg CO2`);

const total1 = calculator.getTotalEmissions();
const rating1 = calculator.getRating();
console.log(`\n📈 Total mensual: ${total1} kg CO2`);
console.log(`🏆 Clasificación: ${rating1}`);

// Escenario 2: Usuario ecológico
calculator.reset();
console.log('\n\n📊 Escenario 2: Usuario ecológico');
console.log('-'.repeat(50));

const transport2 = calculator.calculateTransport('bicycle', 10, 30);
console.log(`🚴 Transporte (bicicleta, 10km/día): ${transport2} kg CO2`);

const diet2 = calculator.calculateDiet('diet_vegan', 30);
console.log(`🥗 Dieta (vegana): ${diet2} kg CO2`);

const electricity2 = calculator.calculateElectricity(180);
console.log(`⚡ Electricidad (180 kWh): ${electricity2} kg CO2`);

const total2 = calculator.getTotalEmissions();
const rating2 = calculator.getRating();
console.log(`\n📈 Total mensual: ${total2} kg CO2`);
console.log(`🏆 Clasificación: ${rating2}`);

// Comparación
console.log('\n\n🔍 Comparación de Escenarios');
console.log('='.repeat(50));
console.log(`Usuario promedio: ${total1} kg CO2/mes`);
console.log(`Usuario ecológico: ${total2} kg CO2/mes`);
console.log(`Diferencia: ${(total1 - total2).toFixed(2)} kg CO2/mes`);
console.log(`Reducción: ${((1 - total2/total1) * 100).toFixed(1)}%`);

console.log('\n✅ Cálculos completados correctamente\n');