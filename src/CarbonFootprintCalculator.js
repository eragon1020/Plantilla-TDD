/**
 * Calculadora de Huella de Carbono Personal
 * Desarrollado con TDD (Test-Driven Development)
 */

class CarbonFootprintCalculator {
  /**
   * Factores de emisión en kg CO2 por unidad
   */
  static EMISSION_FACTORS = {
    // Transporte (kg CO2 por km)
    car_gasoline: 0.192,
    car_diesel: 0.171,
    car_electric: 0.053,
    bus: 0.089,
    metro: 0.041,
    bicycle: 0.0,
    walking: 0.0,
    
    // Dieta (kg CO2 por día)
    diet_meat_lover: 7.19,
    diet_average: 5.63,
    diet_vegetarian: 3.81,
    diet_vegan: 2.89,
    
    // Electricidad (kg CO2 por kWh)
    electricity: 0.233
  };

  constructor() {
    this.transportEmissions = 0;
    this.dietEmissions = 0;
    this.electricityEmissions = 0;
  }

  /**
   * Calcula emisiones de transporte mensual
   * @param {string} vehicleType - Tipo de vehículo
   * @param {number} kmPerDay - Kilómetros por día
   * @param {number} days - Días del mes (default: 30)
   * @returns {number} Emisiones en kg CO2
   */
  calculateTransport(vehicleType, kmPerDay, days = 30) {
    if (!CarbonFootprintCalculator.EMISSION_FACTORS.hasOwnProperty(vehicleType)) {
      throw new Error(`Tipo de vehículo no válido: ${vehicleType}`);
    }

    if (kmPerDay < 0 || days < 0) {
      throw new Error('Los valores no pueden ser negativos');
    }

    const totalKm = kmPerDay * days;
    this.transportEmissions = totalKm * CarbonFootprintCalculator.EMISSION_FACTORS[vehicleType];
    return Math.round(this.transportEmissions * 100) / 100;
  }

  /**
   * Calcula emisiones de alimentación mensual
   * @param {string} dietType - Tipo de dieta
   * @param {number} days - Días del mes (default: 30)
   * @returns {number} Emisiones en kg CO2
   */
  calculateDiet(dietType, days = 30) {
    if (!CarbonFootprintCalculator.EMISSION_FACTORS.hasOwnProperty(dietType)) {
      throw new Error(`Tipo de dieta no válido: ${dietType}`);
    }

    if (days < 0) {
      throw new Error('Los días no pueden ser negativos');
    }

    this.dietEmissions = days * CarbonFootprintCalculator.EMISSION_FACTORS[dietType];
    return Math.round(this.dietEmissions * 100) / 100;
  }

  /**
   * Calcula emisiones de electricidad mensual
   * @param {number} kwhPerMonth - Consumo en kWh por mes
   * @returns {number} Emisiones en kg CO2
   */
  calculateElectricity(kwhPerMonth) {
    if (kwhPerMonth < 0) {
      throw new Error('El consumo no puede ser negativo');
    }

    this.electricityEmissions = kwhPerMonth * CarbonFootprintCalculator.EMISSION_FACTORS.electricity;
    return Math.round(this.electricityEmissions * 100) / 100;
  }

  /**
   * Obtiene el total de emisiones mensuales
   * @returns {number} Total en kg CO2
   */
  getTotalEmissions() {
    const total = this.transportEmissions + this.dietEmissions + this.electricityEmissions;
    return Math.round(total * 100) / 100;
  }

  /**
   * Obtiene una clasificación según las emisiones totales
   * @returns {string} Clasificación ambiental
   */
  getRating() {
    const total = this.getTotalEmissions();

    if (total < 200) return 'Excelente 🌟';
    if (total < 400) return 'Bueno 🌱';
    if (total < 600) return 'Promedio ⚠️';
    if (total < 800) return 'Alto 🔴';
    return 'Muy Alto 🚨';
  }

  /**
   * Reinicia todos los cálculos
   */
  reset() {
    this.transportEmissions = 0;
    this.dietEmissions = 0;
    this.electricityEmissions = 0;
  }
}

module.exports = CarbonFootprintCalculator;