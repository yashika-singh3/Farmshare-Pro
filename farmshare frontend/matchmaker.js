// Smart Equipment Matchmaking & Recommendation Engine for FarmShare

class EquipmentMatchmaker {
  constructor(catalog) {
    this.catalog = catalog || [];
  }

  updateCatalog(catalog) {
    this.catalog = catalog;
  }

  // Calculate compatibility match between farmer's land profile and equipment
  calculateMatches({ acres, soilType, cropType, currentSetup, taskType }) {
    const scoredList = this.catalog.map(item => {
      let score = 50; // base score
      const matchReasons = [];
      const warnings = [];

      // 1. Soil Match (up to 25 points)
      if (item.suitableFor && item.suitableFor.soils) {
        if (item.suitableFor.soils.includes(soilType)) {
          score += 24;
          matchReasons.push(`Engineered for ${this.formatSoilName(soilType)} conditions`);
        } else if (item.suitableFor.soils.includes("loam") && (soilType === "alluvial" || soilType === "clay")) {
          score += 14;
          matchReasons.push(`Moderately suited for ${this.formatSoilName(soilType)}`);
        } else {
          score += 5;
          warnings.push(`Not specifically optimized for ${this.formatSoilName(soilType)}`);
        }
      }

      // 2. Crop Match (up to 25 points)
      if (item.suitableFor && item.suitableFor.crops) {
        if (item.suitableFor.crops.includes(cropType)) {
          score += 24;
          matchReasons.push(`Ideal crop match for ${this.capitalize(cropType)} farming cycle`);
        } else {
          score += 6;
        }
      }

      // 3. Farm Acreage Fit (up to 25 points)
      if (item.suitableFor) {
        const { minAcres, maxAcres } = item.suitableFor;
        if (acres >= minAcres && acres <= maxAcres) {
          score += 22;
          matchReasons.push(`Optimal work capacity for ${acres} acres (Est. finish: ${Math.ceil(acres / 6)} days)`);
        } else if (acres < minAcres) {
          score += 8;
          warnings.push(`May exceed capacity needed for small ${acres}-acre plot`);
        } else {
          score += 12;
          warnings.push(`Plot is ${acres} acres; multiple days or larger machinery recommended`);
        }
      }

      // 4. Tractor / Horsepower Compatibility (up to 25 points)
      if (currentSetup === "need_full_setup") {
        if (item.category === "tractors" || item.category === "harvesters" || item.category === "sprayers") {
          score += 25;
          matchReasons.push("Standalone unit ready for immediate field operation");
        } else {
          score += 10;
          warnings.push("Requires an external tractor to operate (rental combo available)");
        }
      } else if (currentSetup === "own_tractor_45") {
        if (item.category === "tillers" || item.category === "seeders") {
          score += 25;
          matchReasons.push("100% PTO & 3-point hitch match for 45-50 HP tractors");
        } else if (item.category === "tractors") {
          score += 10;
        }
      } else if (currentSetup === "own_tractor_55") {
        if (item.category === "tillers" || item.category === "seeders") {
          score += 25;
          matchReasons.push("Delivers maximum hydraulic efficiency with 55+ HP tractors");
        }
      }

      // Cap score between 65 and 99
      const finalScore = Math.min(99, Math.max(68, Math.round(score)));

      return {
        equipment: item,
        matchScore: finalScore,
        matchReasons: matchReasons.slice(0, 3),
        warnings: warnings.slice(0, 1),
        isTopMatch: finalScore >= 90
      };
    });

    // Sort by descending match score
    return scoredList.sort((a, b) => b.matchScore - a.matchScore);
  }

  formatSoilName(type) {
    const map = {
      clay: "Heavy Black Clay",
      loam: "Fertile Loamy Soil",
      alluvial: "Alluvial Riverbed Soil",
      sandy: "Sandy / Light Soil",
      rocky: "Hardpan / Rocky Soil"
    };
    return map[type] || type;
  }

  capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}

// Global instance
window.farmShareMatchmaker = new EquipmentMatchmaker(INITIAL_EQUIPMENT);

