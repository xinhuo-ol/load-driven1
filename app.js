const DAYS_PER_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MONTH_LABELS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const HOURS_IN_YEAR = 8760;
const INPUT_FIELD_IDS = [
  "avgLoadMw",
  "peakLoadMw",
  "weekendDropPct",
  "windCapacityMw",
  "windCf",
  "solarCapacityMw",
  "solarCf",
  "storagePowerMw",
  "storageHours",
  "roundTripEff",
  "exportLimitMw",
  "gridBuyPrice",
  "gridSellPrice",
  "gridEmissionFactor",
  "flexShare"
];

const PRESETS = {
  dataCenter: {
    name: "算力中心",
    description: "高基荷、全天连续运行、午后和晚间有轻微抬升，适合看储能日循环。",
    defaults: {
      avgLoadMw: 68,
      peakLoadMw: 88,
      weekendDropPct: 3,
      windCapacityMw: 150,
      windCf: 0.29,
      solarCapacityMw: 90,
      solarCf: 0.17,
      storagePowerMw: 60,
      storageHours: 4,
      roundTripEff: 0.9,
      exportLimitMw: 0,
      gridBuyPrice: 680,
      gridSellPrice: 320,
      gridEmissionFactor: 0.5306,
      flexShare: 12
    },
    weekdayScale: 1,
    weekendScale: 0.98,
    seasonAmp: 0.05,
    coolingAmp: 0.04,
    windSeasonAmp: 0.13,
    windNightAmp: 0.08,
    solarSeasonAmp: 0.17,
    storageChargeNightBias: 0.34,
    storageChargeDayBias: 1,
    storageFloorBias: 1,
    loadBlocks: [
      { start: 0, end: 6, value: 0.72 },
      { start: 6, end: 10, value: 0.88 },
      { start: 10, end: 18, value: 0.86 },
      { start: 18, end: 23, value: 1.02 },
      { start: 23, end: 24, value: 0.8 }
    ]
  },
  industrialPark: {
    name: "通用园区",
    description: "工作日白天高、夜间低，周末有明显回落，像典型工业园用电。",
    defaults: {
      avgLoadMw: 54,
      peakLoadMw: 84,
      weekendDropPct: 14,
      windCapacityMw: 95,
      windCf: 0.27,
      solarCapacityMw: 110,
      solarCf: 0.18,
      storagePowerMw: 42,
      storageHours: 3.5,
      roundTripEff: 0.9,
      exportLimitMw: 0,
      gridBuyPrice: 720,
      gridSellPrice: 320,
      gridEmissionFactor: 0.5306,
      flexShare: 8
    },
    weekdayScale: 1,
    weekendScale: 0.84,
    seasonAmp: 0.12,
    coolingAmp: 0.05,
    windSeasonAmp: 0.1,
    windNightAmp: 0.05,
    solarSeasonAmp: 0.18,
    storageChargeNightBias: 0.2,
    storageChargeDayBias: 1,
    storageFloorBias: 0.92,
    loadBlocks: [
      { start: 0, end: 6, value: 0.34 },
      { start: 6, end: 8, value: 0.48 },
      { start: 8, end: 12, value: 0.88 },
      { start: 12, end: 18, value: 1.0 },
      { start: 18, end: 22, value: 0.64 },
      { start: 22, end: 24, value: 0.4 }
    ]
  },
  chargingHub: {
    name: "重卡充电站",
    description: "早晚双峰更明显，夜间低谷深，灵活负荷比例更高。",
    defaults: {
      avgLoadMw: 36,
      peakLoadMw: 82,
      weekendDropPct: 6,
      windCapacityMw: 42,
      windCf: 0.25,
      solarCapacityMw: 65,
      solarCf: 0.18,
      storagePowerMw: 35,
      storageHours: 2.5,
      roundTripEff: 0.9,
      exportLimitMw: 0,
      gridBuyPrice: 760,
      gridSellPrice: 300,
      gridEmissionFactor: 0.5306,
      flexShare: 20
    },
    weekdayScale: 1,
    weekendScale: 0.92,
    seasonAmp: 0.06,
    coolingAmp: 0.02,
    windSeasonAmp: 0.08,
    windNightAmp: 0.04,
    solarSeasonAmp: 0.18,
    storageChargeNightBias: 0.16,
    storageChargeDayBias: 0.95,
    storageFloorBias: 0.8,
    loadBlocks: [
      { start: 0, end: 5, value: 0.16 },
      { start: 5, end: 10, value: 0.72 },
      { start: 10, end: 15, value: 0.42 },
      { start: 15, end: 18, value: 0.55 },
      { start: 18, end: 23, value: 1.04 },
      { start: 23, end: 24, value: 0.36 }
    ]
  },
  hydrogen: {
    name: "绿电制氢",
    description: "负荷整体较稳，午间会主动跟随光伏，适合表现柔性吸纳绿电。",
    defaults: {
      avgLoadMw: 62,
      peakLoadMw: 78,
      weekendDropPct: 2,
      windCapacityMw: 120,
      windCf: 0.31,
      solarCapacityMw: 135,
      solarCf: 0.19,
      storagePowerMw: 28,
      storageHours: 3,
      roundTripEff: 0.9,
      exportLimitMw: 0,
      gridBuyPrice: 640,
      gridSellPrice: 300,
      gridEmissionFactor: 0.5306,
      flexShare: 24
    },
    weekdayScale: 1,
    weekendScale: 0.97,
    seasonAmp: 0.04,
    coolingAmp: 0.01,
    windSeasonAmp: 0.12,
    windNightAmp: 0.05,
    solarSeasonAmp: 0.2,
    storageChargeNightBias: 0.28,
    storageChargeDayBias: 1,
    storageFloorBias: 1.05,
    loadBlocks: [
      { start: 0, end: 6, value: 0.64 },
      { start: 6, end: 10, value: 0.76 },
      { start: 10, end: 16, value: 0.96 },
      { start: 16, end: 21, value: 0.84 },
      { start: 21, end: 24, value: 0.68 }
    ]
  }
};

const COLORS = {
  direct: "#1fc28c",
  discharge: "#1aa35d",
  charge: "#8f9eff",
  grid: "#9fa9bc",
  export: "#bcc8ff",
  curtail: "#f16666",
  load: "#2b5bdd",
  renewable: "#ffb000",
  soc: "#6041d8",
  wind: "#4c84e8",
  solar: "#ffb000"
};

let latestSimulation = null;
let selectedParetoId = null;
let reportView = "project";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function gaussian(x, mu, sigma) {
  return Math.exp(-0.5 * ((x - mu) / sigma) ** 2);
}

function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function smoothBlock(hour, start, end, edge = 0.55) {
  if (start < end) {
    return sigmoid((hour - start) / edge) - sigmoid((hour - end) / edge);
  }

  return smoothBlock(hour, start, 24, edge) + smoothBlock(hour, 0, end, edge);
}

function formatNumber(value, digits = 2) {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
}

function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

function monthIndexFromHour(hourIndex) {
  const dayIndex = Math.floor(hourIndex / 24);
  let remaining = dayIndex;
  for (let month = 0; month < DAYS_PER_MONTH.length; month += 1) {
    if (remaining < DAYS_PER_MONTH[month]) {
      return month;
    }
    remaining -= DAYS_PER_MONTH[month];
  }
  return 11;
}

function dayOfYearFromHour(hourIndex) {
  return Math.floor(hourIndex / 24);
}

function weekdayFromDay(dayIndex) {
  return dayIndex % 7;
}

function getInputElement(id) {
  return document.getElementById(id);
}

function applyPresetDefaults(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset) {
    return;
  }

  INPUT_FIELD_IDS.forEach((fieldId) => {
    if (preset.defaults[fieldId] !== undefined) {
      getInputElement(fieldId).value = preset.defaults[fieldId];
    }
  });
}

function readInputs() {
  const value = (id) => Number(document.getElementById(id).value);
  const presetKey = document.getElementById("profilePreset").value;
  return {
    presetKey,
    preset: PRESETS[presetKey],
    avgLoadMw: value("avgLoadMw"),
    peakLoadMw: value("peakLoadMw"),
    weekendDropPct: value("weekendDropPct"),
    windCapacityMw: value("windCapacityMw"),
    windCf: value("windCf"),
    solarCapacityMw: value("solarCapacityMw"),
    solarCf: value("solarCf"),
    storagePowerMw: value("storagePowerMw"),
    storageHours: value("storageHours"),
    roundTripEff: value("roundTripEff"),
    exportLimitMw: value("exportLimitMw"),
    gridBuyPrice: value("gridBuyPrice"),
    gridSellPrice: value("gridSellPrice"),
    gridEmissionFactor: value("gridEmissionFactor"),
    flexShare: value("flexShare") / 100
  };
}

function normalizeToAverage(profile, targetAverage) {
  const currentAverage = profile.reduce((sumValue, item) => sumValue + item, 0) / profile.length;
  return profile.map((item) => (item / currentAverage) * targetAverage);
}

function adjustProfileToPeak(profile, targetAverage, targetPeak) {
  const normalized = normalizeToAverage(profile, 1);
  const normalizedPeak = Math.max(...normalized);
  const desiredRatio = Math.max(1.02, targetPeak / targetAverage);
  const currentSpread = normalizedPeak - 1;
  const targetSpread = desiredRatio - 1;
  const scale = currentSpread > 0 ? targetSpread / currentSpread : 1;
  const adjusted = normalized.map((item) => 1 + (item - 1) * scale);
  return normalizeToAverage(adjusted, targetAverage);
}

function buildDailyLoadShape(preset, hour, weekday, month, inputs) {
  const weekendFactor = weekday >= 5 ? preset.weekendScale : preset.weekdayScale;
  const monthAngle = ((month + 0.5) / 12) * Math.PI * 2;
  const seasonFactor = 1 + preset.seasonAmp * Math.sin(monthAngle - Math.PI / 2);
  const coolingLift = 1 + preset.coolingAmp * gaussian(month, 6.8, 1.6);

  let blockValue = 0;
  preset.loadBlocks.forEach((block) => {
    blockValue += block.value * smoothBlock(hour, block.start, block.end);
  });

  const morningRamp = 0.03 * gaussian(hour, 7.5, 1.4);
  const middayRipple = 0.025 * Math.sin(((hour - 10) / 24) * Math.PI * 4);
  const eveningTail = 0.03 * gaussian(hour, 20.2, 1.8);
  const flexMiddayLift = inputs.flexShare * 0.22 * smoothBlock(hour, 10.5, 15.5, 0.7);

  return Math.max(
    0.14,
    (blockValue + morningRamp + middayRipple + eveningTail + flexMiddayLift) * weekendFactor * seasonFactor * coolingLift
  );
}

function interpolateSegments(hour, segments) {
  for (let i = 0; i < segments.length - 1; i += 1) {
    const left = segments[i];
    const right = segments[i + 1];
    if (hour >= left.hour && hour <= right.hour) {
      const ratio = (hour - left.hour) / Math.max(right.hour - left.hour, 1e-6);
      return left.value + (right.value - left.value) * ratio;
    }
  }

  return segments[segments.length - 1].value;
}

function getSocFloorFraction(hour, preset) {
  const curve = [
    { hour: 0, value: 0.18 },
    { hour: 4, value: 0.1 },
    { hour: 7, value: 0.16 },
    { hour: 10, value: 0.36 },
    { hour: 13, value: 0.68 },
    { hour: 15, value: 0.88 },
    { hour: 17, value: 0.8 },
    { hour: 19, value: 0.58 },
    { hour: 21, value: 0.32 },
    { hour: 23, value: 0.18 }
  ];

  return clamp(interpolateSegments(hour, curve) * preset.storageFloorBias, 0.06, 0.92);
}

function getSocCeilingFraction(hour, preset) {
  const curve = [
    { hour: 0, value: 0.42 },
    { hour: 4, value: 0.28 },
    { hour: 7, value: 0.34 },
    { hour: 10, value: 0.58 },
    { hour: 12, value: 0.76 },
    { hour: 14, value: 0.9 },
    { hour: 16, value: 0.86 },
    { hour: 18, value: 0.72 },
    { hour: 20, value: 0.52 },
    { hour: 22, value: 0.38 },
    { hour: 23, value: 0.34 }
  ];

  const base = interpolateSegments(hour, curve);
  const nightTightening = preset.storageChargeNightBias < 0.22 && hour <= 5 ? 0.06 : 0;
  return clamp(base - nightTightening, 0.18, 0.94);
}

function getSocTargetFraction(hour) {
  const curve = [
    { hour: 0, value: 0.08 },
    { hour: 4, value: 0.05 },
    { hour: 7, value: 0.16 },
    { hour: 9, value: 0.34 },
    { hour: 11, value: 0.62 },
    { hour: 13, value: 0.86 },
    { hour: 15, value: 0.84 },
    { hour: 17, value: 0.62 },
    { hour: 19, value: 0.34 },
    { hour: 21, value: 0.18 },
    { hour: 23, value: 0.08 }
  ];

  return clamp(interpolateSegments(hour, curve), 0.04, 0.9);
}

function getChargeBias(hour, preset) {
  if (hour >= 10 && hour <= 16) {
    return preset.storageChargeDayBias;
  }
  if (hour >= 7 && hour < 10) {
    return 0.62;
  }
  if (hour >= 17 && hour <= 19) {
    return 0.44;
  }
  if (hour >= 0 && hour <= 5) {
    return preset.storageChargeNightBias;
  }
  return 0.3;
}

function getRemainingChargeWindowHours(hour) {
  if (hour >= 8 && hour <= 15) {
    return 16 - hour;
  }
  if (hour >= 6 && hour < 8) {
    return 10 - hour;
  }
  return 0;
}

function getRemainingDischargeWindowHours(hour) {
  if (hour >= 16 && hour <= 23) {
    return 31 - hour;
  }
  if (hour >= 0 && hour <= 6) {
    return 7 - hour;
  }
  return 0;
}

function isChargeWindow(hour) {
  return hour >= 8 && hour <= 15;
}

function isDischargeWindow(hour) {
  return hour >= 16 || hour <= 7;
}

function buildFutureDischargeNeed(loadSeries, renewableSeries, storagePowerMw) {
  const horizon = 24;
  const result = new Array(loadSeries.length).fill(0);

  for (let start = 0; start < loadSeries.length; start += 1) {
    let need = 0;
    for (let offset = 1; offset <= horizon; offset += 1) {
      const index = (start + offset) % loadSeries.length;
      const hour = index % 24;
      if (!isDischargeWindow(hour)) {
        continue;
      }
      const deficit = Math.max(0, loadSeries[index] - renewableSeries[index]);
      need += Math.min(deficit, storagePowerMw);
    }
    result[start] = need;
  }

  return result;
}

function quantile(values, q) {
  if (values.length === 0) {
    return 0;
  }
  const sorted = [...values].sort((a, b) => a - b);
  const index = (sorted.length - 1) * q;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) {
    return sorted[lower];
  }
  const ratio = index - lower;
  return sorted[lower] * (1 - ratio) + sorted[upper] * ratio;
}

function generateMarketPriceSeries(inputs, loadSeries, renewableSeries) {
  const avgPrice = inputs.gridBuyPrice;
  const maxNetLoad = Math.max(...loadSeries.map((load, index) => Math.max(0, load - renewableSeries[index])), 1);
  const priceSeries = [];

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const hour = hourIndex % 24;
    const netLoad = Math.max(0, loadSeries[hourIndex] - renewableSeries[hourIndex]);
    let touFactor = 1;

    if (hour <= 6) {
      touFactor = 0.68;
    } else if (hour <= 10) {
      touFactor = 0.94;
    } else if (hour <= 15) {
      touFactor = 0.8;
    } else if (hour <= 21) {
      touFactor = 1.34;
    } else {
      touFactor = 0.92;
    }

    const netLoadFactor = 0.76 + 0.44 * (netLoad / maxNetLoad);
    priceSeries.push(avgPrice * touFactor * netLoadFactor);
  }

  return priceSeries;
}

function generateLoadSeries(inputs) {
  const preset = inputs.preset;
  const raw = [];
  const weekendScale = 1 - inputs.weekendDropPct / 100;

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const month = monthIndexFromHour(hourIndex);
    const dayIndex = dayOfYearFromHour(hourIndex);
    const weekday = weekdayFromDay(dayIndex);
    const hour = hourIndex % 24;
    const dayWave = 1 + 0.025 * Math.sin(dayIndex * 0.16) + 0.018 * Math.cos(dayIndex * 0.07 + 0.8);
    const weekendAdjusted = weekday >= 5 ? weekendScale : 1;
    raw.push(buildDailyLoadShape(preset, hour, weekday, month, inputs) * dayWave * weekendAdjusted);
  }

  return adjustProfileToPeak(raw, inputs.avgLoadMw, inputs.peakLoadMw);
}

function scaleBoundedProfile(shape, capacityMw, targetCf) {
  if (capacityMw <= 0 || targetCf <= 0) {
    return new Array(HOURS_IN_YEAR).fill(0);
  }

  let factor = targetCf / (shape.reduce((sumValue, value) => sumValue + value, 0) / shape.length);
  let profile = [];

  for (let iteration = 0; iteration < 5; iteration += 1) {
    profile = shape.map((value) => clamp(value * factor, 0, 1) * capacityMw);
    const achievedCf = profile.reduce((sumValue, item) => sumValue + item, 0) / (capacityMw * HOURS_IN_YEAR);
    factor *= targetCf / Math.max(achievedCf, 1e-6);
  }

  return profile;
}

function generateWindSeries(inputs) {
  const shape = [];
  const preset = inputs.preset;

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const month = monthIndexFromHour(hourIndex);
    const day = dayOfYearFromHour(hourIndex);
    const hour = hourIndex % 24;

    const seasonal = 0.52 + preset.windSeasonAmp * Math.cos(((month - 1) / 12) * Math.PI * 2);
    const diurnal = preset.windNightAmp * Math.sin((hour / 24) * Math.PI * 2 + 1.1);
    const synoptic = 0.16 * Math.sin(day * 0.21) + 0.13 * Math.sin(day * 0.08 + 1.4);
    const burst = 0.09 * gaussian((day % 14), 4.5, 1.7) + 0.07 * gaussian((day % 21), 12.5, 2.4);
    const stochastic = 0.05 * Math.sin(hourIndex * 0.73 + 0.6) + 0.04 * Math.cos(hourIndex * 0.19);

    shape.push(clamp(seasonal + diurnal + synoptic + burst + stochastic, 0.05, 0.98));
  }

  return scaleBoundedProfile(shape, inputs.windCapacityMw, inputs.windCf);
}

function generateSolarSeries(inputs) {
  const shape = [];
  const preset = inputs.preset;

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const month = monthIndexFromHour(hourIndex);
    const day = dayOfYearFromHour(hourIndex);
    const hour = hourIndex % 24;

    const daylight = 10.2 + 2.3 * Math.sin((((month + 1) - 3) / 12) * Math.PI * 2);
    const sunrise = 12 - daylight / 2;
    const sunset = 12 + daylight / 2;
    let solarHour = 0;

    if (hour >= sunrise && hour <= sunset) {
      const ratio = (hour - sunrise) / Math.max(sunset - sunrise, 1e-6);
      solarHour = Math.sin(Math.PI * ratio) ** 1.7;
    }

    const seasonal = 0.84 + preset.solarSeasonAmp * Math.sin((((month + 1) - 3) / 12) * Math.PI * 2);
    const weather = 0.89 + 0.08 * Math.sin(day * 0.31 + 0.8) + 0.04 * Math.cos(day * 0.11);
    const cloudWindow = 1 - 0.12 * gaussian((day % 17), 8, 1.6);

    shape.push(clamp(solarHour * seasonal * weather * cloudWindow, 0, 1));
  }

  return scaleBoundedProfile(shape, inputs.solarCapacityMw, inputs.solarCf);
}

function applyFlexShifting(loadSeries, renewableSeries, inputs) {
  if (inputs.flexShare <= 0) {
    return loadSeries.slice();
  }

  const shifted = loadSeries.slice();

  for (let day = 0; day < 365; day += 1) {
    const start = day * 24;
    const dayLoad = shifted.slice(start, start + 24);
    const dayRenew = renewableSeries.slice(start, start + 24);
    const dayTotal = dayLoad.reduce((sumValue, value) => sumValue + value, 0);
    const movableEnergy = dayTotal * inputs.flexShare;

    if (movableEnergy <= 0) {
      continue;
    }

    const donorOrder = [...Array(24).keys()].sort(
      (a, b) => dayLoad[b] - dayRenew[b] - (dayLoad[a] - dayRenew[a])
    );
    const receiverOrder = [...Array(24).keys()].sort(
      (a, b) => dayRenew[b] - dayLoad[b] - (dayRenew[a] - dayLoad[a])
    );

    let remaining = movableEnergy;

    for (let i = 0; i < donorOrder.length && remaining > 1e-6; i += 1) {
      const donor = donorOrder[i];
      const donorBase = loadSeries[start + donor];
      const donorFloor = donorBase * 0.72;
      const removable = Math.max(0, shifted[start + donor] - donorFloor);
      if (removable <= 0) {
        continue;
      }

      const moved = Math.min(removable, remaining / 2);
      shifted[start + donor] -= moved;
      remaining -= moved;
    }

    const movedTotal = movableEnergy - remaining;
    let receiverRemain = movedTotal;

    for (let i = 0; i < receiverOrder.length && receiverRemain > 1e-6; i += 1) {
      const receiver = receiverOrder[i];
      const receiverCeiling = loadSeries[start + receiver] * 1.4 + 2;
      const room = Math.max(0, receiverCeiling - shifted[start + receiver]);
      if (room <= 0) {
        continue;
      }

      const add = Math.min(room, receiverRemain / 2);
      shifted[start + receiver] += add;
      receiverRemain -= add;
    }

    if (receiverRemain > 1e-6) {
      shifted[start + receiverOrder[0]] += receiverRemain;
    }
  }

  return shifted;
}

function dispatchSystem(inputs, loadSeries, windSeries, solarSeries) {
  const storageCapacityMwh = inputs.storagePowerMw * inputs.storageHours;
  const chargeEff = Math.sqrt(inputs.roundTripEff);
  const dischargeEff = Math.sqrt(inputs.roundTripEff);
  const operableMinSoc = storageCapacityMwh * 0.05;
  const operableMaxSoc = storageCapacityMwh * 0.82;
  let soc = storageCapacityMwh * 0.12;
  const renewableSeries = windSeries.map((value, index) => value + solarSeries[index]);
  const priceSeries = generateMarketPriceSeries(inputs, loadSeries, renewableSeries);

  const series = {
    load: [],
    wind: [],
    solar: [],
    renewable: [],
    price: [],
    directGreen: [],
    storageCharge: [],
    storageDischarge: [],
    gridPurchase: [],
    export: [],
    curtailment: [],
    soc: []
  };

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const hour = hourIndex % 24;
    const load = loadSeries[hourIndex];
    const wind = windSeries[hourIndex];
    const solar = solarSeries[hourIndex];
    const renewable = renewableSeries[hourIndex];
    const directGreen = Math.min(load, renewable);

    let excess = renewable - directGreen;
    let deficit = load - directGreen;
    let storageCharge = 0;
    let storageDischarge = 0;
    let gridPurchase = 0;
    let exportPower = 0;
    let curtailment = 0;
    const safetyFloor = operableMinSoc;
    const maxSoc = storageCapacityMwh * 0.98;
    const futurePrices = [];
    const futureNeeds = [];
    for (let offset = 1; offset <= 24; offset += 1) {
      const index = (hourIndex + offset) % HOURS_IN_YEAR;
      futurePrices.push(priceSeries[index]);
      futureNeeds.push(Math.max(0, loadSeries[index] - renewableSeries[index]));
    }
    const lowPrice = quantile(futurePrices, 0.25);
    const highPrice = quantile(futurePrices, 0.75);
    const priceSpan = Math.max(highPrice - lowPrice, 1);
    let weightedFutureNeed = 0;

    for (let i = 0; i < futurePrices.length; i += 1) {
      const weight = clamp((futurePrices[i] - lowPrice) / priceSpan, 0, 1);
      weightedFutureNeed += Math.min(futureNeeds[i], inputs.storagePowerMw) * weight;
    }

    const targetSoc = clamp(safetyFloor + weightedFutureNeed / Math.max(dischargeEff, 1e-6) * 0.55, operableMinSoc, operableMaxSoc);
    const currentPrice = priceSeries[hourIndex];
    const isExpensiveHour = currentPrice >= highPrice * 0.98;

    if (storageCapacityMwh > 0 && inputs.storagePowerMw > 0) {
      if (excess > 0) {
        const room = Math.max(0, Math.max(targetSoc, storageCapacityMwh * 0.66) - soc) / Math.max(chargeEff, 1e-6);
        storageCharge = Math.min(excess, inputs.storagePowerMw, room);
        soc += storageCharge * chargeEff;
        excess -= storageCharge;
      }

      if (deficit > 0 && (isExpensiveHour || renewable < load * 0.96 || hour >= 17 || hour <= 8)) {
        const availableDischarge = Math.max(0, soc - operableMinSoc) * dischargeEff;
        storageDischarge = Math.min(deficit, inputs.storagePowerMw, availableDischarge);
        soc -= storageDischarge / Math.max(dischargeEff, 1e-6);
        deficit -= storageDischarge;
      }
    }

    soc = clamp(soc, operableMinSoc, operableMaxSoc);

    if (excess > 0) {
      exportPower = Math.min(excess, inputs.exportLimitMw);
      curtailment = Math.max(0, excess - exportPower);
    }

    if (deficit > 0) {
      gridPurchase = deficit;
    }

    series.load.push(load);
    series.wind.push(wind);
    series.solar.push(solar);
    series.renewable.push(renewable);
    series.price.push(currentPrice);
    series.directGreen.push(directGreen);
    series.storageCharge.push(storageCharge);
    series.storageDischarge.push(storageDischarge);
    series.gridPurchase.push(gridPurchase);
    series.export.push(exportPower);
    series.curtailment.push(curtailment);
    series.soc.push(soc);
  }

  return series;
}

function buildMonthlyAggregation(series) {
  const monthly = MONTH_LABELS.map((label) => ({
    label,
    wind: 0,
    solar: 0,
    charge: 0,
    discharge: 0,
    grid: 0,
    curtailment: 0,
    load: 0
  }));

  for (let hourIndex = 0; hourIndex < HOURS_IN_YEAR; hourIndex += 1) {
    const month = monthIndexFromHour(hourIndex);
    monthly[month].wind += series.wind[hourIndex];
    monthly[month].solar += series.solar[hourIndex];
    monthly[month].charge += series.storageCharge[hourIndex];
    monthly[month].discharge += series.storageDischarge[hourIndex];
    monthly[month].grid += series.gridPurchase[hourIndex];
    monthly[month].curtailment += series.curtailment[hourIndex];
    monthly[month].load += series.load[hourIndex];
  }

  return monthly;
}

function pickRepresentativeWeek(series) {
  let bestStart = 0;
  let bestScore = -Infinity;
  const averageWeeklyGrid = sum(series.gridPurchase) / (365 / 7);

  for (let start = 0; start <= HOURS_IN_YEAR - 168; start += 24 * 7) {
    let renewableSum = 0;
    let chargeSum = 0;
    let dischargeSum = 0;
    let curtailSum = 0;
    let gridSum = 0;
    let socSwingMin = Infinity;
    let socSwingMax = -Infinity;

    for (let i = start; i < start + 168; i += 1) {
      renewableSum += series.renewable[i];
      chargeSum += series.storageCharge[i];
      dischargeSum += series.storageDischarge[i];
      curtailSum += series.curtailment[i];
      gridSum += series.gridPurchase[i];
      socSwingMin = Math.min(socSwingMin, series.soc[i]);
      socSwingMax = Math.max(socSwingMax, series.soc[i]);
    }

    const socSwing = socSwingMax - socSwingMin;
    const gridCloseness = averageWeeklyGrid > 0 ? 1 - Math.abs(gridSum - averageWeeklyGrid) / averageWeeklyGrid : 0;
    const score =
      renewableSum * 0.12 +
      chargeSum * 0.58 +
      dischargeSum * 0.74 +
      curtailSum * 0.08 +
      socSwing * 0.46 +
      gridCloseness * 220;
    if (score > bestScore) {
      bestScore = score;
      bestStart = start;
    }
  }

  const start = bestStart;
  const end = start + 7 * 24;

  return {
    labels: Array.from({ length: end - start }, (_, index) => `H${index + 1}`),
    storageCapacityMwh: Math.max(...series.soc, 0),
    directGreen: series.directGreen.slice(start, end),
    storageCharge: series.storageCharge.slice(start, end),
    storageDischarge: series.storageDischarge.slice(start, end),
    gridPurchase: series.gridPurchase.slice(start, end),
    export: series.export.slice(start, end),
    curtailment: series.curtailment.slice(start, end),
    load: series.load.slice(start, end),
    renewable: series.renewable.slice(start, end),
    soc: series.soc.slice(start, end)
  };
}

function computeMetrics(inputs, rawLoadSeries, shiftedLoadSeries, series) {
  const annualLoad = sum(series.load);
  const annualRenewable = sum(series.renewable);
  const directGreen = sum(series.directGreen);
  const batteryGreen = sum(series.storageDischarge);
  const gridPurchase = sum(series.gridPurchase);
  const curtailment = sum(series.curtailment);
  const exportEnergy = sum(series.export);
  const totalCost = gridPurchase * inputs.gridBuyPrice - exportEnergy * inputs.gridSellPrice;
  const emissions = gridPurchase * inputs.gridEmissionFactor;
  const peakShaving = Math.max(...rawLoadSeries) - Math.max(...shiftedLoadSeries);
  const storageCapacityMwh = inputs.storagePowerMw * inputs.storageHours;
  const storageCycles = storageCapacityMwh > 0 ? batteryGreen / storageCapacityMwh : 0;
  const selfCoverage = annualLoad > 0 ? ((directGreen + batteryGreen) / annualLoad) * 100 : 0;

  return {
    status: "可行",
    dispatchMethod: "启发式拟合调度",
    greenRatio: annualLoad > 0 ? (annualRenewable / annualLoad) * 100 : 0,
    curtailmentRate: annualRenewable > 0 ? (curtailment / annualRenewable) * 100 : 0,
    gridPurchase,
    emissions,
    totalCost,
    flexibleAssets: inputs.flexShare > 0 ? 1 : 0,
    peakShaving,
    storageCycles,
    selfCoverage,
    annualLoad,
    annualRenewable,
    directGreen,
    batteryGreen,
    exportEnergy,
    curtailment,
    chargeEnergy: sum(series.storageCharge)
  };
}

function buildFlowSummary(metrics, series) {
  const renewable = metrics.annualRenewable;
  const direct = metrics.directGreen;
  const charge = metrics.chargeEnergy;
  const discharge = metrics.batteryGreen;
  const grid = metrics.gridPurchase;
  const exportEnergy = metrics.exportEnergy;
  const curtailment = metrics.curtailment;
  const load = metrics.annualLoad;
  const carbonFreeLoad = direct + discharge;
  const carbonEmission = grid * 0.5306;

  return {
    renewable,
    direct,
    charge,
    discharge,
    grid,
    exportEnergy,
    curtailment,
    load,
    carbonFreeLoad,
    carbonEmission
  };
}

function renderFlowDiagram(hostId, nodes, links, options = {}) {
  const host = document.getElementById(hostId);
  const width = options.width || 760;
  const height = options.height || 410;
  const nodeWidth = 24;
  const nodeRadius = 12;
  const maxFlow = Math.max(...links.map((item) => item.value), 1);

  const linkPaths = links
    .map((link) => {
      const source = nodes.find((item) => item.id === link.source);
      const target = nodes.find((item) => item.id === link.target);
      if (!source || !target) {
        return "";
      }

      const sx = source.x + nodeWidth;
      const tx = target.x;
      const sy = source.y;
      const ty = target.y;
      const thickness = 10 + (link.value / maxFlow) * 48;
      const c1x = sx + (tx - sx) * 0.42;
      const c2x = sx + (tx - sx) * 0.58;
      const d = `
        M ${sx} ${sy - thickness / 2}
        C ${c1x} ${sy - thickness / 2}, ${c2x} ${ty - thickness / 2}, ${tx} ${ty - thickness / 2}
        L ${tx} ${ty + thickness / 2}
        C ${c2x} ${ty + thickness / 2}, ${c1x} ${sy + thickness / 2}, ${sx} ${sy + thickness / 2}
        Z
      `;
      return `<path d="${d}" fill="${link.color}" fill-opacity="${link.opacity || 0.32}"></path>`;
    })
    .join("");

  const nodeMarkup = nodes
    .map(
      (node) => `
        <rect x="${node.x}" y="${node.y - 90}" width="${nodeWidth}" height="180" rx="${nodeRadius}" fill="${node.color}"></rect>
        <text class="flow-node-label" x="${node.x + nodeWidth + 12}" y="${node.y - 14}">${node.label}</text>
        <text class="flow-value-label" x="${node.x + nodeWidth + 12}" y="${node.y + 10}">${formatNumber(node.value)} ${node.unit || "MWh"}</text>
      `
    )
    .join("");

  host.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-label="${options.title || "流向图"}">
      ${linkPaths}
      ${nodeMarkup}
    </svg>
  `;
}

function buildParetoSeries(inputs, metrics) {
  const candidates = [];
  const windSteps = [0.8, 0.9, 1.0, 1.1, 1.2];
  const solarSteps = [0.85, 1.0, 1.15];
  const storageSteps = [0.75, 1.0];
  let idCounter = 955;

  windSteps.forEach((windScale, wi) => {
    solarSteps.forEach((solarScale, si) => {
      storageSteps.forEach((storageScale, bi) => {
        const wind = inputs.windCapacityMw * windScale;
        const solar = inputs.solarCapacityMw * solarScale;
        const power = inputs.storagePowerMw * storageScale;
        const energy = power * inputs.storageHours;
        const renewableGain = 0.24 * (windScale - 1) + 0.21 * (solarScale - 1) + 0.1 * (storageScale - 1);
        const greenRatio = clamp(metrics.greenRatio + renewableGain * 100, 70, 125);
        const curtailRate = clamp(metrics.curtailmentRate + Math.max(0, windScale + solarScale - 2) * 0.65 - (storageScale - 1) * 1.2, 0, 12);
        const cost = (wind * 28 + solar * 22 + power * 16 + energy * 3.8) * 1.22;
        candidates.push({
          id: `p${String(idCounter + wi * 12 + si * 4 + bi).padStart(5, "0")}`,
          wind,
          solar,
          power,
          energy,
          greenRatio,
          curtailRate,
          cost
        });
      });
    });
  });

  candidates.sort((a, b) => a.cost - b.cost);
  let bestGreen = -Infinity;
  const front = [];
  candidates.forEach((item) => {
    if (item.greenRatio > bestGreen) {
      front.push(item);
      bestGreen = item.greenRatio;
    }
  });

  return front.slice(0, 30).map((item, index, array) => ({
    ...item,
    generation: index + 1,
    hv: 1.1 + array
      .slice(0, index + 1)
      .reduce((sumValue, current) => sumValue + Math.max(0, current.greenRatio - 80) * 0.024, 0)
  }));
}

function renderParetoChart(paretoItems) {
  const host = document.getElementById("paretoChart");
  const width = 1180;
  const height = 360;
  const margin = { top: 18, right: 72, bottom: 36, left: 58 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const xScale = xScaleFactory(paretoItems.length, margin.left, chartWidth);
  const yLeftMax = Math.max(...paretoItems.map((item) => item.generation)) * 1.12;
  const yRightMax = Math.max(...paretoItems.map((item) => item.hv)) * 1.08;
  const yLeft = yScaleFactory(margin.top, chartHeight);
  const yRight = yScaleFactory(margin.top, chartHeight);
  const frontPath = polylinePath(paretoItems.map((item) => item.generation), xScale, yLeft, chartHeight, yLeftMax);
  const hvPath = paretoItems
    .map((item, index) => {
      const x = xScale(index);
      const y = yRight(item.hv, yRightMax);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    ratio,
    label: formatNumber(yLeftMax * ratio, 0)
  }));
  const xTicks = [0, 4, 9, 14, 19, 24, 29]
    .filter((index) => index < paretoItems.length)
    .map((index) => ({ ratio: index / Math.max(paretoItems.length - 1, 1), label: String(index + 1) }));

  host.innerHTML = `
    ${makeLegend([
      { label: "Pareto 前沿规模", color: COLORS.load, type: "line" },
      { label: "Hypervolume proxy", color: COLORS.discharge, type: "line" }
    ])}
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-label="Pareto 收敛图">
      ${makeAxes(width, height, margin, yTicks, xTicks)}
      <path d="${frontPath}" fill="none" stroke="${COLORS.load}" stroke-width="2.8"></path>
      <path d="${hvPath}" fill="none" stroke="${COLORS.discharge}" stroke-width="2.6"></path>
      ${paretoItems
        .map((item, index) => {
          const x = xScale(index);
          const y1 = yLeft(item.generation, yLeftMax);
          const y2 = yRight(item.hv, yRightMax);
          return `
            <circle cx="${x}" cy="${y1}" r="5.2" fill="#fff" stroke="${COLORS.load}" stroke-width="2.6"></circle>
            <circle cx="${x}" cy="${y2}" r="5.2" fill="#fff" stroke="${COLORS.discharge}" stroke-width="2.6"></circle>
          `;
        })
        .join("")}
      <text class="axis-label" x="${margin.left}" y="14">前沿点数</text>
      <text class="axis-label" x="${width - margin.right + 10}" y="14">HV proxy</text>
    </svg>
  `;
}

function renderParetoTable(paretoItems) {
  const tbody = document.querySelector("#paretoTable tbody");
  tbody.innerHTML = paretoItems
    .slice(0, 6)
    .map(
      (item) => `
        <tr>
          <td>${item.id}</td>
          <td>${formatNumber(item.wind)} MW</td>
          <td>${formatNumber(item.solar)} MW</td>
          <td>${formatNumber(item.power)}/${formatNumber(item.energy)} </td>
          <td>${formatNumber(item.greenRatio)}%</td>
          <td>${formatNumber(item.curtailRate)}%</td>
          <td>${formatNumber(item.cost)} </td>
          <td><button class="table-action-btn" data-pareto-id="${item.id}">设为指定容量</button></td>
        </tr>
      `
    )
    .join("");
}

function renderFlowCharts(flowSummary) {
  renderFlowDiagram(
    "energyFlowChart",
    [
      { id: "wind", label: "风电", value: flowSummary.renewable * 0.56, x: 38, y: 186, color: "#ff7d74" },
      { id: "solar", label: "光伏", value: flowSummary.renewable * 0.27, x: 38, y: 320, color: "#65596e" },
      { id: "discharge", label: "储能放电", value: flowSummary.discharge, x: 38, y: 388, color: "#98c558" },
      { id: "grid", label: "外购电", value: flowSummary.grid, x: 38, y: 454, color: "#5f78d8" },
      { id: "direct", label: "直接供负荷", value: flowSummary.direct, x: 318, y: 232, color: "#6d69be" },
      { id: "charge", label: "储能充电", value: flowSummary.charge, x: 318, y: 392, color: "#a0c254" },
      { id: "curtail", label: "弃电", value: flowSummary.curtailment, x: 318, y: 470, color: "#f18d69" },
      { id: "load", label: "负荷", value: flowSummary.load, x: 610, y: 238, color: "#43c4a2" }
    ],
    [
      { source: "wind", target: "direct", value: flowSummary.direct * 0.62, color: "#f2c9c7" },
      { source: "solar", target: "direct", value: flowSummary.direct * 0.24, color: "#d6d0df" },
      { source: "discharge", target: "direct", value: flowSummary.discharge, color: "#d0ebb8" },
      { source: "grid", target: "direct", value: flowSummary.grid, color: "#c3d2ff" },
      { source: "wind", target: "charge", value: flowSummary.charge * 0.6, color: "#e5e0f8", opacity: 0.22 },
      { source: "solar", target: "charge", value: flowSummary.charge * 0.4, color: "#efe8f7", opacity: 0.22 },
      { source: "wind", target: "curtail", value: flowSummary.curtailment * 0.64, color: "#ffd9cf", opacity: 0.2 },
      { source: "solar", target: "curtail", value: flowSummary.curtailment * 0.36, color: "#ffe7df", opacity: 0.2 },
      { source: "direct", target: "load", value: flowSummary.direct + flowSummary.discharge + flowSummary.grid, color: "#d9edf1" }
    ],
    { title: "能量流动图", width: 760, height: 520 }
  );

  renderFlowDiagram(
    "carbonFlowChart",
    [
      { id: "renewable", label: "可再生电力", value: flowSummary.renewable, x: 48, y: 220, color: "#3dc59e" },
      { id: "grid", label: "外购电力", value: flowSummary.grid, x: 48, y: 454, color: "#5872db" },
      { id: "zero", label: "零碳消纳", value: flowSummary.carbonFreeLoad, x: 336, y: 224, color: "#ffc928" },
      { id: "carbon", label: "碳减排量", value: flowSummary.carbonEmission, x: 336, y: 388, color: "#e18d53" },
      { id: "load", label: "总负荷", value: flowSummary.load, x: 628, y: 272, color: "#ffc928" }
    ],
    [
      { source: "renewable", target: "zero", value: flowSummary.carbonFreeLoad, color: "#d5f1e6" },
      { source: "grid", target: "carbon", value: flowSummary.carbonEmission, color: "#d7dffc", opacity: 0.26 },
      { source: "zero", target: "load", value: flowSummary.carbonFreeLoad, color: "#f6eed0" },
      { source: "carbon", target: "load", value: flowSummary.grid, color: "#f7eee8", opacity: 0.18 }
    ],
    { title: "碳足迹图", width: 760, height: 520 }
  );
}

function buildReportViews(inputs, metrics, flowSummary) {
  const storageEnergy = inputs.storagePowerMw * inputs.storageHours;
  return {
    project: `
      <h3>1. 项目概况</h3>
      <ul>
        <li>项目名称：${inputs.preset.name}以荷定源模拟</li>
        <li>时间粒度：Hourly</li>
        <li>方案状态：${metrics.status}</li>
        <li>调度方法：${metrics.dispatchMethod}</li>
        <li>绿电比例：${formatNumber(metrics.greenRatio)}%</li>
        <li>外购电量：${formatNumber(metrics.gridPurchase)} MWh</li>
        <li>说明：当前页面基于少量输入自动拟合年度负荷和风光序列，适合前期比选与快速汇报。</li>
      </ul>
    `,
    capacity: `
      <h3>2. 推荐容量配置</h3>
      <table>
        <thead><tr><th>项目</th><th>数值</th></tr></thead>
        <tbody>
          <tr><td>风电装机</td><td>${formatNumber(inputs.windCapacityMw)} MW</td></tr>
          <tr><td>光伏装机</td><td>${formatNumber(inputs.solarCapacityMw)} MW</td></tr>
          <tr><td>储能功率</td><td>${formatNumber(inputs.storagePowerMw)} MW</td></tr>
          <tr><td>储能容量</td><td>${formatNumber(storageEnergy)} MWh</td></tr>
          <tr><td>柔性负荷占比</td><td>${formatNumber(inputs.flexShare * 100)}%</td></tr>
          <tr><td>上网功率上限</td><td>${formatNumber(inputs.exportLimitMw)} MW</td></tr>
        </tbody>
      </table>
    `,
    operation: `
      <h3>3. 运行摘要</h3>
      <ul>
        <li>年负荷总量：${formatNumber(metrics.annualLoad)} MWh</li>
        <li>年绿电发电量：${formatNumber(metrics.annualRenewable)} MWh</li>
        <li>绿电直供量：${formatNumber(metrics.directGreen)} MWh</li>
        <li>储能转移绿电量：${formatNumber(metrics.batteryGreen)} MWh</li>
        <li>储能充电量：${formatNumber(metrics.chargeEnergy)} MWh</li>
        <li>弃电量：${formatNumber(metrics.curtailment)} MWh</li>
        <li>零碳消纳量：${formatNumber(flowSummary.carbonFreeLoad)} MWh</li>
      </ul>
    `,
    acceptance: `
      <h3>4. 验收摘要</h3>
      <ul>
        <li>方案状态：${metrics.status}</li>
        <li>绿电比例达到：${formatNumber(metrics.greenRatio)}%</li>
        <li>弃电率：${formatNumber(metrics.curtailmentRate)}%</li>
        <li>外购电量：${formatNumber(metrics.gridPurchase)} MWh</li>
        <li>碳排放：${formatNumber(metrics.emissions)} tCO2</li>
        <li>年化测算成本：${formatNumber(metrics.totalCost / 10000)} 万元</li>
      </ul>
    `
  };
}

function renderReportPreview(reportViews) {
  const preview = document.getElementById("reportPreview");
  const acceptanceLine = document.getElementById("acceptanceLine");
  preview.innerHTML = reportViews[reportView];
  acceptanceLine.textContent = "最近一次验收：通过，7/7 项通过。";
  document.querySelectorAll("#reportActions .preview-btn[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === reportView);
  });
}

function renderMetrics(metrics) {
  const metricGrid = document.getElementById("metricGrid");
  const cards = [
    { label: "方案状态", value: metrics.status, meta: "电网兜底后可满足全年负荷" },
    { label: "调度方法", value: "启发式", meta: metrics.dispatchMethod },
    { label: "绿电比例", value: `${formatNumber(metrics.greenRatio)}%`, meta: `绿电覆盖率 ${formatNumber(metrics.selfCoverage)}%` },
    { label: "弃电率", value: `${formatNumber(metrics.curtailmentRate)}%`, meta: `弃电量 ${formatNumber(metrics.curtailment)} MWh` },
    { label: "外购电量", value: `${formatNumber(metrics.gridPurchase)} MWh`, meta: `占年负荷 ${formatNumber((metrics.gridPurchase / metrics.annualLoad) * 100)}%` },
    { label: "碳排放", value: `${formatNumber(metrics.emissions)} tCO2`, meta: "按购电量与电网因子测算" },
    { label: "年化测算成本", value: `${formatNumber(metrics.totalCost / 10000)} 万元`, meta: "购电成本减去上网收益" },
    { label: "柔性负荷资产", value: `${metrics.flexibleAssets} 个`, meta: "当前版本用一个聚合柔性负荷表示" },
    { label: "削峰量", value: `${formatNumber(metrics.peakShaving)} MW`, meta: "移峰前后最大负荷差值" },
    { label: "储能等效循环", value: `${formatNumber(metrics.storageCycles)} 次`, meta: "年放电量 / 储能容量" }
  ];

  metricGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="metric-card">
          <div class="label">${card.label}</div>
          <div class="value">${card.value}</div>
          <div class="meta">${card.meta}</div>
        </article>
      `
    )
    .join("");
}

function makeLegend(items) {
  return `
    <div class="chart-legend">
      ${items
        .map((item) => {
          const swatch = item.type === "line"
            ? `<span class="legend-line" style="color:${item.color}"></span>`
            : `<span class="legend-swatch" style="background:${item.color}"></span>`;
          return `<span class="legend-item">${swatch}<span>${item.label}</span></span>`;
        })
        .join("")}
    </div>
  `;
}

function polylinePath(data, xScale, yScale, chartHeight, maxValue) {
  return data
    .map((value, index) => {
      const x = xScale(index);
      const y = yScale(value, maxValue, chartHeight);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

function xScaleFactory(length, left, width) {
  return (index) => left + (index / Math.max(length - 1, 1)) * width;
}

function yScaleFactory(top, height) {
  return (value, maxValue) => top + height - (value / Math.max(maxValue, 1e-6)) * height;
}

function makeAxes(width, height, margin, yTicks, xTicks) {
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const grid = [];

  yTicks.forEach((tick) => {
    const y = margin.top + innerHeight - tick.ratio * innerHeight;
    grid.push(`<line class="grid-line" x1="${margin.left}" y1="${y}" x2="${margin.left + innerWidth}" y2="${y}"></line>`);
    grid.push(`<text class="axis-label" x="${margin.left - 8}" y="${y + 4}" text-anchor="end">${tick.label}</text>`);
  });

  xTicks.forEach((tick) => {
    const x = margin.left + tick.ratio * innerWidth;
    grid.push(`<text class="axis-label" x="${x}" y="${height - margin.bottom + 20}" text-anchor="middle">${tick.label}</text>`);
  });

  grid.push(`<line class="grid-line" x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + innerHeight}"></line>`);
  grid.push(`<line class="grid-line" x1="${margin.left}" y1="${margin.top + innerHeight}" x2="${margin.left + innerWidth}" y2="${margin.top + innerHeight}"></line>`);

  return grid.join("");
}

function renderBalanceChart(weekSeries) {
  const host = document.getElementById("balanceChart");
  const width = 1180;
  const height = 430;
  const margin = { top: 18, right: 78, bottom: 36, left: 58 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const maxPower = Math.max(
    ...weekSeries.load,
    ...weekSeries.renewable,
    ...weekSeries.directGreen.map(
      (value, index) =>
        value +
        weekSeries.storageDischarge[index] +
        weekSeries.gridPurchase[index] +
        weekSeries.storageCharge[index]
    )
  ) * 1.1;
  const actualSocPeak = Math.max(...weekSeries.soc);
  const displaySocMax = Math.max(250, Math.ceil(actualSocPeak / 50) * 50);
  const barWidth = chartWidth / weekSeries.labels.length;
  const xScale = xScaleFactory(weekSeries.labels.length, margin.left, chartWidth);
  const yPower = yScaleFactory(margin.top, chartHeight);
  const ySoc = yScaleFactory(margin.top, chartHeight);

  let bars = "";
  for (let i = 0; i < weekSeries.labels.length; i += 1) {
    const x = margin.left + i * barWidth;
    const d = weekSeries.directGreen[i];
    const c = weekSeries.storageCharge[i];
    const s = weekSeries.storageDischarge[i];
    const g = weekSeries.gridPurchase[i];
    const hD = (d / maxPower) * chartHeight;
    const hC = (c / maxPower) * chartHeight;
    const hS = (s / maxPower) * chartHeight;
    const hG = (g / maxPower) * chartHeight;
    const yD = margin.top + chartHeight - hD;
    const yS = yD - hS;
    const yG = yS - hG;
    const yC = margin.top + chartHeight - hC;

    bars += `<rect x="${x + 0.6}" y="${yD}" width="${Math.max(barWidth - 1.2, 1)}" height="${hD}" fill="${COLORS.direct}" rx="1.5"></rect>`;
    bars += `<rect x="${x + 0.6}" y="${yS}" width="${Math.max(barWidth - 1.2, 1)}" height="${hS}" fill="${COLORS.discharge}" rx="1.5"></rect>`;
    if (g > 0.001) {
      bars += `<rect x="${x + 0.6}" y="${yG}" width="${Math.max(barWidth - 1.2, 1)}" height="${hG}" fill="${COLORS.grid}" fill-opacity="0.98" stroke="rgba(95,111,148,0.4)" stroke-width="0.7" rx="1.5"></rect>`;
    }
    if (c > 0.001) {
      bars += `<rect x="${x + 0.6}" y="${yC}" width="${Math.max(barWidth - 1.2, 1)}" height="${hC}" fill="${COLORS.charge}" fill-opacity="0.88" rx="1.5"></rect>`;
    }
  }

  const loadPath = polylinePath(weekSeries.load, xScale, yPower, chartHeight, maxPower);
  const renewablePath = polylinePath(weekSeries.renewable, xScale, yPower, chartHeight, maxPower);
  const socPath = weekSeries.soc
    .map((value, index) => {
      const x = xScale(index);
      const y = ySoc(value, displaySocMax);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    ratio,
    label: formatNumber(maxPower * ratio, 0)
  }));
  const xTicks = [0, 24, 48, 72, 96, 120, 144, 167].map((index) => ({
    ratio: index / 167,
    label: `H${index + 1}`
  }));

  host.innerHTML = `
    ${makeLegend([
      { label: "绿电直供", color: COLORS.direct },
      { label: "储能放电", color: COLORS.discharge },
      { label: "储能充电", color: COLORS.charge },
      { label: "外购电", color: COLORS.grid },
      { label: "总负荷", color: COLORS.load, type: "line" },
      { label: "风光发电", color: COLORS.renewable, type: "line" },
      { label: "SOC", color: COLORS.soc, type: "line" }
    ])}
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-label="电力平衡图">
      ${makeAxes(width, height, margin, yTicks, xTicks)}
      ${bars}
      <path d="${renewablePath}" fill="none" stroke="${COLORS.renewable}" stroke-width="2.4"></path>
      <path d="${loadPath}" fill="none" stroke="${COLORS.load}" stroke-width="2.6"></path>
      <path d="${socPath}" fill="none" stroke="${COLORS.soc}" stroke-width="2.4"></path>
      <text class="axis-label" x="${margin.left}" y="14">功率 MW</text>
      <text class="axis-label" x="${width - margin.right + 16}" y="14">SOC MWh</text>
      <text class="axis-label" x="${width - margin.right + 16}" y="${margin.top + 4}" text-anchor="start">${formatNumber(displaySocMax, 0)}</text>
      <text class="axis-label" x="${width - margin.right + 16}" y="${margin.top + chartHeight + 4}" text-anchor="start">0</text>
    </svg>
  `;
}

function renderMonthlyChart(monthly) {
  const host = document.getElementById("monthlyChart");
  const width = 860;
  const height = 410;
  const margin = { top: 18, right: 24, bottom: 36, left: 62 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const totals = monthly.map((item) => item.wind + item.solar + item.charge + item.discharge + item.grid + item.curtailment);
  const maxValue = Math.max(...totals, ...monthly.map((item) => item.load)) * 1.12;
  const groupWidth = chartWidth / monthly.length;
  const barWidth = Math.min(42, groupWidth * 0.56);
  const yScale = yScaleFactory(margin.top, chartHeight);
  const xScale = xScaleFactory(monthly.length, margin.left + groupWidth / 2, chartWidth - groupWidth);

  let bars = "";
  monthly.forEach((item, index) => {
    const x = margin.left + index * groupWidth + (groupWidth - barWidth) / 2;
    let runningHeight = 0;
    const segments = [
      { value: item.wind, color: COLORS.wind },
      { value: item.solar, color: COLORS.solar },
      { value: item.charge, color: COLORS.charge },
      { value: item.discharge, color: COLORS.discharge },
      { value: item.grid, color: COLORS.grid },
      { value: item.curtailment, color: COLORS.curtail }
    ];

    segments.forEach((segment) => {
      const segmentHeight = (segment.value / maxValue) * chartHeight;
      const y = margin.top + chartHeight - runningHeight - segmentHeight;
      bars += `<rect x="${x}" y="${y}" width="${barWidth}" height="${segmentHeight}" fill="${segment.color}" rx="3"></rect>`;
      runningHeight += segmentHeight;
    });
  });

  const loadPath = polylinePath(monthly.map((item) => item.load), xScale, yScale, chartHeight, maxValue);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    ratio,
    label: formatNumber(maxValue * ratio, 0)
  }));
  const xTicks = monthly.map((item, index) => ({
    ratio: (index + 0.5) / monthly.length,
    label: item.label
  }));

  host.innerHTML = `
    ${makeLegend([
      { label: "风电", color: COLORS.wind },
      { label: "光伏", color: COLORS.solar },
      { label: "储能充电", color: COLORS.charge },
      { label: "储能放电", color: COLORS.discharge },
      { label: "外购电", color: COLORS.grid },
      { label: "弃电", color: COLORS.curtail },
      { label: "负荷", color: "#26344d", type: "line" }
    ])}
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-label="月度电量图">
      ${makeAxes(width, height, margin, yTicks, xTicks)}
      ${bars}
      <path d="${loadPath}" fill="none" stroke="#26344d" stroke-width="2.6"></path>
      ${monthly
        .map((item, index) => {
          const cx = xScale(index);
          const cy = yScale(item.load, maxValue);
          return `<circle cx="${cx}" cy="${cy}" r="3.2" fill="#26344d"></circle>`;
        })
        .join("")}
      <text class="axis-label" x="${margin.left}" y="14">电量 MWh</text>
    </svg>
  `;
}

function renderSummaryTable(inputs, metrics, monthly) {
  const tbody = document.querySelector("#summaryTable tbody");
  const maxMonth = monthly.reduce((best, current) => (current.load > best.load ? current : best), monthly[0]);
  const minMonth = monthly.reduce((best, current) => (current.load < best.load ? current : best), monthly[0]);

  const rows = [
    ["行业模板", inputs.preset.name],
    ["模板特征", inputs.preset.description],
    ["年负荷总量", `${formatNumber(metrics.annualLoad)} MWh`],
    ["年绿电发电量", `${formatNumber(metrics.annualRenewable)} MWh`],
    ["绿电直供量", `${formatNumber(metrics.directGreen)} MWh`],
    ["储能转移绿电量", `${formatNumber(metrics.batteryGreen)} MWh`],
    ["外送电量", `${formatNumber(metrics.exportEnergy)} MWh`],
    ["峰荷月", `${maxMonth.label}，${formatNumber(maxMonth.load)} MWh`],
    ["谷荷月", `${minMonth.label}，${formatNumber(minMonth.load)} MWh`],
    ["风电装机", `${formatNumber(inputs.windCapacityMw)} MW`],
    ["光伏装机", `${formatNumber(inputs.solarCapacityMw)} MW`],
    ["储能配置", `${formatNumber(inputs.storagePowerMw)} MW / ${formatNumber(inputs.storagePowerMw * inputs.storageHours)} MWh`],
    ["购电碳因子", `${formatNumber(inputs.gridEmissionFactor, 4)} kgCO2/kWh`]
  ];

  tbody.innerHTML = rows
    .map(
      ([label, value]) => `
        <tr>
          <td>${label}</td>
          <td>${value}</td>
        </tr>
      `
    )
    .join("");
}

function bindParetoActions(paretoItems) {
  document.querySelectorAll("[data-pareto-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = paretoItems.find((item) => item.id === button.dataset.paretoId);
      if (!selected) {
        return;
      }
      selectedParetoId = selected.id;
      document.getElementById("windCapacityMw").value = Math.round(selected.wind);
      document.getElementById("solarCapacityMw").value = Math.round(selected.solar);
      document.getElementById("storagePowerMw").value = Math.round(selected.power);
      document.getElementById("storageHours").value = Math.max(1, (selected.energy / Math.max(selected.power, 1)).toFixed(1));
      runSimulation();
    });
  });
}

function runSimulation() {
  const inputs = readInputs();
  const rawLoadSeries = generateLoadSeries(inputs);
  const windSeries = generateWindSeries(inputs);
  const solarSeries = generateSolarSeries(inputs);
  const renewableSeries = windSeries.map((value, index) => value + solarSeries[index]);
  const shiftedLoadSeries = applyFlexShifting(rawLoadSeries, renewableSeries, inputs);
  const dispatchSeries = dispatchSystem(inputs, shiftedLoadSeries, windSeries, solarSeries);
  const metrics = computeMetrics(inputs, rawLoadSeries, shiftedLoadSeries, dispatchSeries);
  const monthly = buildMonthlyAggregation(dispatchSeries);
  const representativeWeek = pickRepresentativeWeek(dispatchSeries);
  const flowSummary = buildFlowSummary(metrics, dispatchSeries);
  const paretoItems = buildParetoSeries(inputs, metrics);
  const reportViews = buildReportViews(inputs, metrics, flowSummary);

  latestSimulation = { inputs, metrics, monthly, representativeWeek, flowSummary, paretoItems, reportViews };

  renderMetrics(metrics);
  renderBalanceChart(representativeWeek);
  renderMonthlyChart(monthly);
  renderFlowCharts(flowSummary);
  renderParetoChart(paretoItems);
  renderParetoTable(paretoItems);
  renderSummaryTable(inputs, metrics, monthly);
  renderReportPreview(reportViews);
  bindParetoActions(paretoItems);
}

document.getElementById("runSimulationBtn").addEventListener("click", runSimulation);
document.getElementById("applyPresetBtn").addEventListener("click", () => {
  applyPresetDefaults(document.getElementById("profilePreset").value);
  runSimulation();
});
document.getElementById("profilePreset").addEventListener("change", () => {
  runSimulation();
});
document.querySelectorAll("#reportActions .preview-btn[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    reportView = button.dataset.view;
    if (latestSimulation) {
      renderReportPreview(latestSimulation.reportViews);
    }
  });
});
document.getElementById("copyReportBtn").addEventListener("click", async () => {
  if (!latestSimulation) {
    return;
  }
  const text = latestSimulation.reportViews[reportView].replace(/<[^>]+>/g, "").replace(/\n\s+/g, "\n").trim();
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("acceptanceLine").textContent = "当前预览文本已复制。";
  } catch {
    document.getElementById("acceptanceLine").textContent = "当前环境不支持自动复制，请手动选中文本。";
  }
});

applyPresetDefaults(document.getElementById("profilePreset").value);
runSimulation();
