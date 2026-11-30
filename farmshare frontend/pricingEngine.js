// Dynamic Rental Pricing Engine & Chart Generator for FarmShare

const SEASON_FACTORS = {
  peak: { name: "Peak Harvest Rush", factor: 1.30, tag: "+30% High Demand", color: "#ef4444", desc: "Highest seasonal demand during grain/paddy harvest" },
  sowing: { name: "Sowing & Tillage Period", factor: 1.15, tag: "+15% Moderate Surge", color: "#f59e0b", desc: "Active soil preparation & seed planting window" },
  standard: { name: "Mid-Season Standard", factor: 1.00, tag: "Standard Rate", color: "#10b981", desc: "Balanced equipment availability & field activity" },
  monsoon: { name: "Off-Season / Monsoon", factor: 0.85, tag: "15% Special Discount", color: "#3b82f6", desc: "Low field demand, discounted to maximize utilization" }
};

class PricingEngine {
  constructor() {
    this.chartInstance = null;
  }

  // Calculate duration discount tier
  getDurationDiscountPercent(days) {
    if (days >= 30) return 0.35; // 35% off for month+
    if (days >= 15) return 0.28; // 28% off
    if (days >= 7) return 0.20;  // 20% off
    if (days >= 3) return 0.10;  // 10% off
    return 0.00;
  }

  // Full dynamic rental breakdown calculation
  calculateRental({ baseDailyRate, days, seasonKey, includeOperator, includeInsurance, deliveryDistanceKm }) {
    const season = SEASON_FACTORS[seasonKey] || SEASON_FACTORS.standard;
    const seasonMultiplier = season.factor;

    // Seasonal adjusted daily rate
    const seasonDailyRate = Math.round(baseDailyRate * seasonMultiplier);

    // Duration discount
    const discountPercent = this.getDurationDiscountPercent(days);
    const discountedDailyRate = Math.round(seasonDailyRate * (1 - discountPercent));

    // Base equipment rental total
    const totalEquipmentRent = discountedDailyRate * days;
    const originalUndiscountedTotal = baseDailyRate * days;

    // Addons
    const operatorDaily = 650;
    const insuranceDaily = 220;
    const operatorTotal = includeOperator ? operatorDaily * days : 0;
    const insuranceTotal = includeInsurance ? insuranceDaily * days : 0;

    // Delivery transport (₹25/km flat after first 5km)
    let deliveryFee = 0;
    if (deliveryDistanceKm > 0) {
      deliveryFee = Math.max(350, Math.round(deliveryDistanceKm * 28));
    }

    // Refundable Security Deposit (in escrow, 25% of base equipment cost)
    const securityDeposit = Math.round(totalEquipmentRent * 0.20);

    const grandTotal = totalEquipmentRent + operatorTotal + insuranceTotal + deliveryFee;
    const savings = Math.max(0, (baseDailyRate * seasonMultiplier * days) - totalEquipmentRent);

    return {
      baseDailyRate,
      seasonKey,
      seasonName: season.name,
      seasonTag: season.tag,
      seasonMultiplier,
      days,
      discountPercent: Math.round(discountPercent * 100),
      discountedDailyRate,
      totalEquipmentRent,
      operatorTotal,
      insuranceTotal,
      deliveryFee,
      securityDeposit,
      grandTotal,
      savings,
      effectivePerDay: Math.round(grandTotal / days)
    };
  }

  // Render or update Chart.js curve
  renderPricingChart(canvasId, baseDailyRate, selectedDays, currentSeasonKey) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const daysRange = [1, 2, 3, 5, 7, 10, 14, 21, 30, 45];
    const season = SEASON_FACTORS[currentSeasonKey] || SEASON_FACTORS.standard;

    const dynamicDailyRates = daysRange.map(d => {
      const disc = this.getDurationDiscountPercent(d);
      return Math.round((baseDailyRate * season.factor) * (1 - disc));
    });

    const standardBaseline = daysRange.map(() => baseDailyRate);

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    const ctx = canvas.getContext("2d");
    this.chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: daysRange.map(d => `${d}d`),
        datasets: [
          {
            label: `Dynamic Rate (${season.name})`,
            data: dynamicDailyRates,
            borderColor: "#166534",
            backgroundColor: "rgba(22, 101, 52, 0.12)",
            fill: true,
            tension: 0.35,
            borderWidth: 3,
            pointBackgroundColor: daysRange.map(d => d === selectedDays ? "#eab308" : "#166534"),
            pointRadius: daysRange.map(d => d === selectedDays ? 8 : 4),
            pointHoverRadius: 9
          },
          {
            label: "Base Off-Peak Rate (No Discounts)",
            data: standardBaseline,
            borderColor: "#94a3b8",
            borderDash: [5, 5],
            borderWidth: 2,
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: {
              boxWidth: 12,
              font: { family: "system-ui", size: 12, weight: "bold" }
            }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ₹${ctx.raw.toLocaleString("en-IN")}/day (${ctx.dataset.label})`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            title: {
              display: true,
              text: "Effective Rate (₹ / day)",
              font: { weight: "600" }
            },
            ticks: {
              callback: (val) => `₹${val}`
            },
            grid: { color: "rgba(0,0,0,0.05)" }
          },
          x: {
            title: {
              display: true,
              text: "Rental Duration (Days)",
              font: { weight: "600" }
            },
            grid: { display: false }
          }
        }
      }
    });
  }

  // Owner Monthly Revenue Estimator
  calculateOwnerEarnings({ dailyRate, daysRentedPerMonth, maintenanceCut = 0.10 }) {
    const gross = dailyRate * daysRentedPerMonth;
    const platformFee = gross * 0.05; // 5% FarmShare community fee
    const maintenanceReserve = gross * maintenanceCut;
    const netEarning = gross - platformFee - maintenanceReserve;

    return {
      gross,
      platformFee,
      maintenanceReserve,
      netEarning,
      annualProjected: netEarning * 8 // active 8 months
    };
  }
}

// Global instance
window.farmSharePricing = new PricingEngine();

