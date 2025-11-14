/**
 * Tests para CarbonFootprintCalculator
 * Desarrollado con TDD
 */

const CarbonFootprintCalculator = require('./CarbonFootprintCalculator');

describe('CarbonFootprintCalculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new CarbonFootprintCalculator();
  });

  describe('Cálculo de Transporte', () => {
    test('debe calcular emisiones de auto a gasolina correctamente', () => {
      const emissions = calculator.calculateTransport('car_gasoline', 20, 30);
      expect(emissions).toBe(115.2); // 20 * 30 * 0.192
    });

    test('debe calcular emisiones de auto eléctrico correctamente', () => {
      const emissions = calculator.calculateTransport('car_electric', 30, 30);
      expect(emissions).toBe(47.7); // 30 * 30 * 0.053
    });

    test('debe calcular emisiones de bicicleta como cero', () => {
      const emissions = calculator.calculateTransport('bicycle', 10, 30);
      expect(emissions).toBe(0);
    });

    test('debe lanzar error con tipo de vehículo inválido', () => {
      expect(() => {
        calculator.calculateTransport('spaceship', 10, 30);
      }).toThrow('Tipo de vehículo no válido');
    });

    test('debe lanzar error con kilómetros negativos', () => {
      expect(() => {
        calculator.calculateTransport('car_gasoline', -10, 30);
      }).toThrow('Los valores no pueden ser negativos');
    });

    test('debe usar 30 días por defecto', () => {
      const emissions = calculator.calculateTransport('bus', 15);
      expect(emissions).toBe(40.05); // 15 * 30 * 0.089
    });
  });

  describe('Cálculo de Dieta', () => {
    test('debe calcular emisiones de dieta vegana correctamente', () => {
      const emissions = calculator.calculateDiet('diet_vegan', 30);
      expect(emissions).toBe(86.7); // 30 * 2.89
    });

    test('debe calcular emisiones de dieta carnívora correctamente', () => {
      const emissions = calculator.calculateDiet('diet_meat_lover', 30);
      expect(emissions).toBe(215.7); // 30 * 7.19
    });

    test('debe calcular emisiones de dieta vegetariana correctamente', () => {
      const emissions = calculator.calculateDiet('diet_vegetarian', 30);
      expect(emissions).toBe(114.3); // 30 * 3.81
    });

    test('debe lanzar error con tipo de dieta inválido', () => {
      expect(() => {
        calculator.calculateDiet('diet_alien', 30);
      }).toThrow('Tipo de dieta no válido');
    });

    test('debe lanzar error con días negativos', () => {
      expect(() => {
        calculator.calculateDiet('diet_vegan', -5);
      }).toThrow('Los días no pueden ser negativos');
    });
  });

  describe('Cálculo de Electricidad', () => {
    test('debe calcular emisiones eléctricas correctamente', () => {
      const emissions = calculator.calculateElectricity(300);
      expect(emissions).toBe(69.9); // 300 * 0.233
    });

    test('debe calcular cero emisiones con cero consumo', () => {
      const emissions = calculator.calculateElectricity(0);
      expect(emissions).toBe(0);
    });

    test('debe lanzar error con consumo negativo', () => {
      expect(() => {
        calculator.calculateElectricity(-100);
      }).toThrow('El consumo no puede ser negativo');
    });
  });

  describe('Total de Emisiones', () => {
    test('debe sumar todas las emisiones correctamente', () => {
      calculator.calculateTransport('car_gasoline', 20, 30);
      calculator.calculateDiet('diet_vegetarian', 30);
      calculator.calculateElectricity(300);
      
      const total = calculator.getTotalEmissions();
      expect(total).toBe(299.4); // 115.2 + 114.3 + 69.9
    });

    test('debe retornar cero si no hay cálculos', () => {
      const total = calculator.getTotalEmissions();
      expect(total).toBe(0);
    });
  });

  describe('Sistema de Clasificación', () => {
    test('debe clasificar como Excelente para emisiones < 200', () => {
      calculator.calculateTransport('bicycle', 10, 30);
      calculator.calculateDiet('diet_vegan', 30);
      calculator.calculateElectricity(200);
      
      expect(calculator.getRating()).toBe('Excelente 🌟');
    });

    test('debe clasificar como Bueno para emisiones entre 200-400', () => {
      calculator.calculateTransport('metro', 20, 30);
      calculator.calculateDiet('diet_vegetarian', 30);
      calculator.calculateElectricity(400);
      
      expect(calculator.getRating()).toBe('Bueno 🌱');
    });

    test('debe clasificar como Promedio para emisiones entre 400-600', () => {
      calculator.calculateTransport('bus', 25, 30);
      calculator.calculateDiet('diet_average', 30);
      calculator.calculateElectricity(500);
      
      expect(calculator.getRating()).toBe('Promedio ⚠️');
    });

    test('debe clasificar como Alto para emisiones entre 600-800', () => {
      calculator.calculateTransport('car_diesel', 30, 30);
      calculator.calculateDiet('diet_meat_lover', 30);
      calculator.calculateElectricity(600);
      
      expect(calculator.getRating()).toBe('Alto 🔴');
    });

    test('debe clasificar como Muy Alto para emisiones > 800', () => {
      calculator.calculateTransport('car_gasoline', 50, 30);
      calculator.calculateDiet('diet_meat_lover', 30);
      calculator.calculateElectricity(800);
      
      expect(calculator.getRating()).toBe('Muy Alto 🚨');
    });
  });

  describe('Reset', () => {
    test('debe reiniciar todos los valores a cero', () => {
      calculator.calculateTransport('car_gasoline', 20, 30);
      calculator.calculateDiet('diet_vegetarian', 30);
      calculator.calculateElectricity(300);
      
      calculator.reset();
      
      expect(calculator.getTotalEmissions()).toBe(0);
      expect(calculator.transportEmissions).toBe(0);
      expect(calculator.dietEmissions).toBe(0);
      expect(calculator.electricityEmissions).toBe(0);
    });
  });
});