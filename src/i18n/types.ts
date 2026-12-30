import type { FoodKey, FrozenFoodKey } from '../lib/converter';
import type { TempLandingF, CTempLandingC } from '../lib/temp-landings';
import type { PresetCategory, PresetSizeId, PresetSlug } from '../data/presets';
import type { TariffId, WhichFood } from '../data/energy';

/** One food preset page's own copy (Dictionary['presets'].pages). Numbers are {KEY} placeholders from presetValues. */
export interface PresetCopy {
  /** Food name as used in the answer line, cards and links. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heading: string;
  subDesc: string;
  /** One line under the card on the homepage and /presets. */
  cardDesc: string;
  /** Sizing-table row labels for this preset's PresetSizeIds. */
  sizeLabels: Partial<Record<PresetSizeId, string>>;
  /** Replaces the shared internalTemplate on this page ({INT_F}, {INT_C}): e.g. nuggets are a heated-through check, not a kill step. */
  internalLine?: string;
  /** Second internal-temperature line, required when the preset has internalAlt ({INT_ALT_F}, {INT_ALT_C}, {INT_ALT_TO_F}, {INT_ALT_TO_C}). */
  internalAltLine?: string;
  failureHeading: string;
  failureBody: string;
  workedExampleHeading: string;
  workedExampleTemplate: string;
  donenessHeading: string;
  donenessBody: string;
  prepHeading: string;
  prepBody: string;
  faqs: { q: string; a: string }[];
}

/** One temperature landing page's own copy (Dictionary['tempLanding'].pages). */
export interface TempLandingCopy {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heading: string;
  subDesc: string;
  recipesHeading: string;
  recipesBody: string;
  failureHeading: string;
  failureBody: string;
  workedExampleHeading: string;
  /** {EX_OVEN_MIN}, {EX_F}, {EX_C}, {EX_MIN}, {EX_CHECK}, {EX_OS_F}, {EX_OS_MIN}: TEMP_LANDINGS example food, basket and oven-style. */
  workedExampleTemplate: string;
  styleHeading: string;
  styleBody: string;
  faqs: { q: string; a: string }[];
}

/** One °C temperature landing page's own copy (Dictionary['cTempLanding'].pages). */
export interface CTempLandingCopy {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heading: string;
  subDesc: string;
  recipesHeading: string;
  recipesBody: string;
  failureHeading: string;
  failureBody: string;
  workedExampleHeading: string;
  /** Conventional example: {EX_OVEN_MIN}, {EX_F}, {EX_C}, {EX_MIN}, {EX_CHECK}, {EX_OS_F}, {EX_OS_MIN}, {EX_OS_C}. */
  workedExampleTemplate: string;
  /** Fan example: {EX_FAN_C}, {EX_FAN_F}, {EX_FAN_MIN}, {EX_FAN_CHECK}, {EX_FAN_OS_C}, {EX_FAN_OS_F}, {EX_FAN_OS_MIN}. */
  fanWorkedExampleHeading: string;
  fanWorkedExampleTemplate: string;
  styleHeading: string;
  styleBody: string;
  /** Widget intro text for this specific temperature (optional; dictionary-level widgetHeading/widgetNote used if omitted). */
  widgetHeading?: string;
  widgetNote?: string;
  faqs: { q: string; a: string }[];
}

/**
 * /air-fryer-vs-oven-cost copy (Dictionary['cost']). Every number is a {KEY} placeholder filled by
 * costValues() in src/lib/cost-page.ts from src/data/energy.ts and the engine; widget strings take
 * the live values the same way.
 */
export interface CostCopy {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  backLink: string;
  heading: string;
  subDesc: string;
  widgetLabel: string;
  live: string;
  ovenTemperature: string;
  ovenTime: string;
  foodType: string;
  airFryerStyle: string;
  basket: string;
  ovenStyle: string;
  min: string;
  tariffLabel: string;
  /** Unit after the tariff input: {MINOR}. */
  tariffUnit: string;
  /** English only (UK / US switch); other locales leave it out. */
  region?: { label: string; uk: string; us: string };
  /** Under the tariff field: {COUNTRY}, {PERIOD}, {SOURCE}. Custom value: tariffCustom. */
  tariffDefaultTemplate: string;
  tariffCustom: string;
  countries: Record<TariffId, string>;
  /** Minor-unit symbol per currency, and how a cost is written: {N}, {MINOR}. */
  minor: { GBP: string; USD: string; EUR: string };
  costTemplate: string;
  preheatOven: string;
  preheatAirFryer: string;
  assumptionsSummary: string;
  assumptionsIntro: string;
  ovenWarmUpLabel: string;
  ovenHoldLabel: string;
  airFryerKwLabel: string;
  ovenWattsLabel: string;
  airFryerWattsLabel: string;
  resetLabel: string;
  resultAirFryer: string;
  resultOven: string;
  /** {AF_TEMP} (°F or °C, as the oven input), {AF_MIN}, {PRE}, {TOTAL}. */
  airFryerSettingTemplate: string;
  /** {MIN}, {PRE}, {TOTAL}. */
  ovenSettingTemplate: string;
  /** {LOW}, {HIGH}: likely cost range. */
  rangeTemplate: string;
  /** {SAVING}, {PCT}. */
  savingTemplate: string;
  /** Air fryer not cheaper: {DIFF}. */
  ovenCheaperTemplate: string;
  /** {AF_RATED}, {OV_RATED}, {AF_RATIO}, {OV_RATIO}. */
  ratedTemplate: string;
  /** {WHICH_DATE}. */
  estimateNote: string;
  invalid: string;
  /** Eurostat half-year: {N}, {YEAR}. */
  halfYearTemplate: string;
  leadHeading: string;
  leadBody: string;
  modelHeading: string;
  modelBody: string;
  exampleHeading: string;
  exampleBody: string;
  ovenWinsHeading: string;
  ovenWinsBody: string;
  referenceHeading: string;
  referenceIntro: string;
  referenceHeaders: { food: string; airFryer: string; oven: string };
  /** One cell: {MIN}, {KWH}. */
  referenceCell: string;
  foods: Record<WhichFood, string>;
  referenceSource: string;
  tariffHeading: string;
  tariffIntro: string;
  tariffHeaders: { country: string; rate: string; period: string; source: string };
  /** {RATE}, {MINOR}. */
  tariffRateCell: string;
  /** {CHECKED}. */
  tariffChecked: string;
  /** UK row: {FROM}, {TO}. */
  vatNote: string;
  relatedHeading: string;
  relatedFlagshipLink: string;
  relatedMaxTempLink: string;
  relatedCosoriLink: string;
  faqHeading: string;
  /** `link: 'preheat'` adds a link to /preheat under the answer. */
  faqs: { q: string; a: string; link?: 'preheat' }[];
}

/**
 * /preheat copy (Dictionary['preheat'], all 5 locales). Every number is a {KEY} placeholder filled by
 * preheatValues() in src/lib/preheat-page.ts from src/data/preheat.ts. The model picker and per-model
 * table copy is PreheatModelCopy (src/i18n/dictionaries/preheat/{locale}.ts, read via ./preheat/models.ts).
 */
export interface PreheatCopy {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heading: string;
  intro: string;
  widgetLabel: string;
  temperature: string;
  style: string;
  basket: string;
  ovenStyle: string;
  answerLabel: string;
  /** {MIN}, {TEMP}: the default for a basket at this temperature. */
  answerBasket: string;
  answerOvenStyle: string;
  /** {MIN_F}, {MAX_F}, {MIN_C}, {MAX_C}: the charted range. */
  answerOutOfRange: string;
  answerInvalid: string;
  /** {PRO}, {TB}: each chart's minutes at this temperature. */
  sourceBasket: string;
  sourceOvenStyle: string;
  leadHeading: string;
  leadBody: string;
  defaultHeading: string;
  defaultBody: string;
  chartsHeading: string;
  chartsBody: string;
  /** {MODEL}, {PAGE}. */
  chartCaption: string;
  tableTemp: string;
  tableMinutes: string;
  styleHeading: string;
  styleBody: string;
  skipHeading: string;
  skipBody: string;
  relatedHeading: string;
  relatedFlagshipLink: string;
  relatedCostLink: string;
  relatedPresetsLink: string;
  faqHeading: string;
  faqs: { q: string; a: string }[];
}

interface TourStep {
  title: string;
  text: string;
}

export interface Dictionary {
  nav: {
    /** Breadcrumb name of the homepage (not a nav item). */
    home: string;
    convert: string;
    reverse: string;
    foodPresets: string;
    brands: string;
    chart: string;
    guide: string;
  };
  footer: {
    converter: string;
    foodPresets: string;
    frozen: string;
    conversionChart: string;
    about: string;
    contact: string;
    privacyPolicy: string;
    termsConditions: string;
    maker: { heading: string; cta: string; hooks: { quickmeasure: string; snapimage: string; recipe: string } };
    copyrightSuffix: string;
  };
  converter: {
    widgetLabel: string;
    live: string;
    ovenTemperature: string;
    ovenTime: string;
    min: string;
    foodType: string;
    airFryerStyle: string;
    basket: string;
    ovenStyle: string;
    airFryerSetting: string;
    checkAt: string;
    preheat: string;
    /** Result panel, oven-style: the unit preheats on its own (no minutes stated by any manual read). */
    preheatAuto: string;
    gasMark: string;
    gasMarkDash: string;
    unitBasket: string;
    unitOven: string;
    cappedNoteTemplate: string;
    foods: Record<FoodKey, { label: string; tip: string }>;
  };
  /** Share link, input limits and cook timer, shared by both converter widgets. */
  widgetTools: {
    /** The guided tour of a converter, opened from its own button. */
    tour: {
      open: string;
      /** {n} of {total}. */
      stepTemplate: string;
      back: string;
      next: string;
      finish: string;
      input: TourStep;
      inputReverse: TourStep;
      food: TourStep;
      result: TourStep;
      resultReverse: TourStep;
      timer: TourStep;
      /** {copy} is the copy-link button's own label. */
      save: TourStep;
    };
    copyLink: string;
    linkCopied: string;
    /** Shown when the clipboard is blocked: the link is put in the address bar instead. */
    linkManual: string;
    temperatureUnit: string;
    /** {min}, {max} and {unit} come from the engine's tempRange(). */
    tempRangeTemplate: string;
    /** {min} and {max} come from the engine's MINUTES_RANGE. */
    timeRangeTemplate: string;
    /** {n} is a number of minutes in every timer template. */
    timer: {
      startTemplate: string;
      heading: string;
      nextCheckTemplate: string;
      nextShakeTemplate: string;
      nextFlipTemplate: string;
      nextDone: string;
      check: string;
      shake: string;
      flip: string;
      done: string;
      /** Marks the cue on screen as done. */
      ack: string;
      pause: string;
      resume: string;
      addMinuteTemplate: string;
      stop: string;
      close: string;
      keepOpen: string;
      /** Shown while the browser holds the alarm silent, which it does after a reload until the page is touched. */
      soundOff: string;
    };
  };
  reverseConverter: {
    widgetLabel: string;
    airFryerTemperature: string;
    airFryerTime: string;
    ovenSetting: string;
    stepNote: string;
    ovenCaveat: string;
    /** {unit} and {ceiling} (with its °F or °C) are replaced the same way as converter.cappedNoteTemplate, via cappedNote(). */
    ambiguousCeilingNoteTemplate: string;
  };
  /** Overrides merged over `converter` when ConverterWidget runs in convection mode. */
  convectionConverter: Pick<Dictionary['converter'], 'widgetLabel' | 'ovenTemperature' | 'ovenTime'>;
  /** Same shape as `reverseConverter`, used when ReverseConverterWidget runs in convection mode. */
  reverseConvectionConverter: Dictionary['reverseConverter'];
  /** Widget labels when ConverterWidget runs in frozen-pack mode. */
  frozenConverter: Pick<Dictionary['converter'], 'widgetLabel' | 'ovenTemperature' | 'ovenTime'> & {
    packType: string;
    packConventional: string;
    packFan: string;
    shake: string;
    flip: string;
    /** {action} is shake/flip, {times} the joined minute marks. */
    turnAtTemplate: string;
    noTurn: string;
    /** Joins the last two minute marks, e.g. " and ". */
    listJoin: string;
    /** {f} and {c} are the internal target. */
    internalTemplate: string;
    /** {f} and {c} are the internal target; shown for raw chicken. */
    rawWarningTemplate: string;
    foods: Record<FrozenFoodKey, { label: string; tip: string }>;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    eyebrow: string;
    heroTitle: string;
    heroSub: string;
    ctaLabel: string;
    /** The guided tour of the whole website; its Back, Next and Finish come from widgetTools.tour. */
    tour: {
      open: string;
      converter: TourStep;
      chart: TourStep;
      frozen: TourStep;
      /** {go} is the label of the button beside the food list. */
      foods: TourStep;
      brands: TourStep;
    };
    commonConversionsHeading: string;
    /** Rail note per landing temperature: the time cut ({PCT}), or the ceiling label where the output is capped. */
    commonConversions: { timeCut: string; ceiling: string };
    railFootnote: string;
    comingSoon: string;
    sectionTitles: {
      convert: string;
      reverse: string;
      frozen: string;
      presets: string;
      brands: string;
    };
    convertCards: { title: string; desc: string }[];
    reverseCards: { title: string; desc: string }[];
    frozenTeaser: { heading: string; desc: string; selectLabel: string; options: string[]; goLabel: string };
    frozenCards: { title: string; desc: string }[];
    /**
     * Frozen card spec line, filled from the engine: template {AF_F}, {MIN}, {EXTRA}. EXTRA is
     * `internal` ({INT_F}) for raw foods, else the turn phrase ({N} = count) or noTurn.
     */
    frozenCardSpec: { template: string; shake: string; shakeOnce: string; flip: string; flipOnce: string; noTurn: string; internal: string };
    presetsTeaser: { heading: string; desc: string; selectLabel: string; goLabel: string };
    allPresetsCard: { title: string; desc: string };
    /** Brand cards: the spec line is built from src/data/models.ts (brandCardSpec / modelTableSpec), never typed in. */
    brandCards: Record<'ninja' | 'cosori' | 'philips' | 'instant' | 'modelMaxTemp', { title: string; desc: string }>;
    brandCardSpec: string;
    modelTableSpec: string;
    frozenCallout: { heading: string; desc: string; cta: string };
    flagshipBadge: string;
    chartStrip: [string, string, string, string];
    /** Seasonal: Holiday card (shown when any holiday preset is live). */
    holidayCard: { heading: string; desc: string; cta: string };
    guide: { heading: string; body: string }[];
  };
  tool: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    subDesc: string;
    aboutHeading: string;
    aboutBody: string;
    multipliersHeading: string;
    multipliersBody: string;
    basketVsOvenHeading: string;
    basketVsOvenBody: string;
    whatHappensHeading: string;
    whatHappensBody: string;
    relatedChartLink: string;
    relatedReverseLink: string;
    relatedConvectionLink: string;
    relatedFrozenLink: string;
    faqHeading: string;
    /** Numbers are {KEY} placeholders filled by flagshipValues() (src/lib/flagship-copy.ts). `link: 'cost'` adds a link to the cost page under the answer. */
    faqs: { q: string; a: string; link?: 'cost' | 'preheat' }[];
  };
  reverseTool: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    subDesc: string;
    aboutHeading: string;
    aboutBody: string;
    roundingHeading: string;
    roundingBody: string;
    workedExampleHeading: string;
    /** {GENERAL_OVEN_F}, {GENERAL_OVEN_MIN}, {FRIES_OVEN_F}, {FRIES_OVEN_MIN} are replaced with computeOvenSetting() output. */
    workedExampleTemplate: string;
    whenOvenBetterHeading: string;
    whenOvenBetterBody: string;
    ovenCaveatHeading: string;
    ovenCaveatBody: string;
    relatedFlagshipLink: string;
    relatedChartLink: string;
    relatedConvectionLink: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  convectionTool: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    subDesc: string;
    aboutHeading: string;
    aboutBody: string;
    whyGentlerHeading: string;
    whyGentlerBody: string;
    workedExampleHeading: string;
    /**
     * {GENERAL_AF_F}, {GENERAL_AF_MIN} (computeAirFryerSettingFromConvection, general 350°F/30 min),
     * {FLAGSHIP_AF_F}, {FLAGSHIP_AF_MIN} (computeAirFryerSetting, same input),
     * {WINGS_AF_F}, {WINGS_AF_MIN} (computeAirFryerSettingFromConvection, wings 425°F/40 min, capped).
     */
    workedExampleTemplate: string;
    spotHeading: string;
    spotBody: string;
    conventionalHeading: string;
    conventionalBody: string;
    relatedFlagshipLink: string;
    relatedReverseLink: string;
    relatedSiblingLink: string;
    relatedChartLink: string;
    relatedFrozenLink: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  reverseConvectionTool: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    subDesc: string;
    aboutHeading: string;
    aboutBody: string;
    whenConvectionHeading: string;
    whenConvectionBody: string;
    roundingHeading: string;
    roundingBody: string;
    workedExampleHeading: string;
    /** {GENERAL_CONV_F}, {GENERAL_CONV_MIN} (general 340°F/27 min), {FRIES_CONV_F}, {FRIES_CONV_MIN} (fries 390°F/18 min) from computeConvectionSetting(). */
    workedExampleTemplate: string;
    ceilingHeading: string;
    ceilingBody: string;
    relatedFlagshipLink: string;
    relatedReverseLink: string;
    relatedSiblingLink: string;
    relatedChartLink: string;
    relatedFrozenLink: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  frozenTool: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    subDesc: string;
    aboutHeading: string;
    aboutBody: string;
    packHeading: string;
    packBody: string;
    workedExampleHeading: string;
    /**
     * {US_AF_F}, {US_AF_MIN} (computeAirFryerSettingFromFrozen: fries, 425°F conventional pack, 20 min, basket — capped);
     * {UK_AF_F}, {UK_AF_C}, {UK_AF_MIN} (fries, 200°C fan pack, 20 min, basket).
     */
    workedExampleTemplate: string;
    crowdingHeading: string;
    crowdingBody: string;
    rawHeading: string;
    rawBody: string;
    relatedFlagshipLink: string;
    relatedConvectionLink: string;
    relatedReverseConvectionLink: string;
    relatedChartLink: string;
    presetsHeading: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  presets: {
    backLink: string;
    pageTag: string;
    /** {LABEL}, {AF_F}, {AF_C}, {MIN}; followed by answerFlipSuffix / answerShakeSuffix when the preset has them. */
    answerTemplate: string;
    answerFlipSuffix: string;
    answerShakeSuffix: string;
    /** {INT_F}, {INT_C}. */
    internalTemplate: string;
    /** Shown instead of internalTemplate for doneBy: 'crisp'. */
    internalCrisp: string;
    /** Cakes and bakes (doneBy 'toothpick'). */
    internalToothpick: string;
    ovenHeading: string;
    /** {OVEN_F}, {OVEN_C}, {OVEN_MARK}, {OVEN_MIN}. */
    ovenTemplate: string;
    /** {FAN_F}, {FAN_C}, {FAN_MIN}. */
    fanTemplate: string;
    ovenNote: string;
    sizingHeading: string;
    sizingIntro: string;
    sizingHeaders: { size: string; airFryer: string; oven: string };
    /** {MIN}. */
    minutesTemplate: string;
    /** Card / index spec line: {AF_F}, {MIN}, plus the flip/shake suffix. */
    specTemplate: string;
    specFlipSuffix: string;
    specShakeSuffix: string;
    relatedPresetsHeading: string;
    /** {OVEN_F}: link to the nearest /[temp]-to-air-fryer page. */
    tempLandingLinkTemplate: string;
    relatedFlagshipLink: string;
    relatedIndexLink: string;
    relatedChartLink: string;
    /** {RECIPE}: link to the matching full recipe on the recipe site (lib/recipe-links.ts). */
    recipeLinkTemplate: string;
    faqHeading: string;
    /** Frozen presets (engine.kind 'frozen') read these instead: the equivalent is the pack instruction, not an oven recipe. Same placeholders. */
    frozen: {
      ovenHeading: string;
      ovenTemplate: string;
      fanTemplate: string;
      ovenNote: string;
      sizingHeaders: { size: string; airFryer: string; oven: string };
      /** Link to /frozen with this food preselected (replaces the flagship link). */
      relatedFlagshipLink: string;
    };
    /**
     * Reheat presets (engine.kind 'reheat') read these instead: the equivalent is the oven reheat,
     * and the converter (which converts cooking recipes) sits in its default state under its own intro.
     */
    reheat: {
      ovenHeading: string;
      ovenTemplate: string;
      fanTemplate: string;
      ovenNote: string;
      sizingHeaders: { size: string; airFryer: string; oven: string };
      relatedFlagshipLink: string;
      widgetHeading: string;
      widgetNote: string;
    };
    pages: Record<PresetSlug, PresetCopy>;
  };
  presetsIndex: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    heading: string;
    intro: string;
    categories: Record<PresetCategory, string>;
    howHeading: string;
    howBody: string;
    relatedFlagshipLink: string;
    relatedChartLink: string;
    holidayGroupHeading: string;
  };
  tempLanding: {
    backLink: string;
    pageTag: string;
    /** Direct answer above the widget. {OVEN_F}, {AF_F}, {AF_C}, {PCT} from tempLandingValues (general, basket). */
    answerTemplate: string;
    /** Same, when the basket result is clamped: adds {CEILING}. */
    answerCappedTemplate: string;
    /** {OS_F}, {OS_C}, {OS_PCT} (general, oven-style). */
    answerOvenStyleTemplate: string;
    /** {OVEN_F}. */
    tableHeading: string;
    tableIntro: string;
    tableHeaders: { food: string; basket: string; ovenStyle: string };
    /** {PCT}: share of the oven time saved for that cell. */
    timeLessTemplate: string;
    cappedCell: string;
    /** Shown under the table when any cell is clamped. {CEILING}, {OS_CEILING}. */
    cappedFootnote: string;
    neighboursHeading: string;
    /** {OVEN_F} is the neighbouring page's temperature. */
    neighbourLinkTemplate: string;
    relatedFlagshipLink: string;
    relatedChartLink: string;
    relatedFrozenLink: string;
    faqHeading: string;
    /** Copy written per temperature; every engine number is a {KEY} placeholder filled by tempLandingValues. */
    pages: Record<TempLandingF, TempLandingCopy>;
  };
  cTempLanding: {
    backLink: string;
    pageTag: string;
    /** Conventional direct answer. {OVEN_C}, {OVEN_F}, {OVEN_MARK}, {AF_C}, {AF_F}, {AF_MARK}, {PCT}. */
    answerTemplate: string;
    /** Conventional, when clamped. Adds {CEILING}. */
    answerCappedTemplate: string;
    /** Fan direct answer. {FAN_C}, {FAN_F}, {FAN_AF_C}, {FAN_AF_F}, {FAN_AF_MARK}, {FAN_PCT}. */
    answerFanTemplate: string;
    /** Fan, when clamped. Adds {CEILING}. */
    answerFanCappedTemplate: string;
    /** Oven-style. {OS_F}, {OS_C}, {OS_PCT}. */
    answerOvenStyleTemplate: string;
    /** {OVEN_C}. */
    tableHeading: string;
    tableIntro: string;
    tableHeaders: { food: string; conventional: string; fan: string; basket: string; ovenStyle: string };
    /** {PCT}: share of the oven time saved for that cell. */
    timeLessTemplate: string;
    cappedCell: string;
    /** Shown under the table when any cell is clamped. {CEILING}, {OS_CEILING}. */
    cappedFootnote: string;
    neighboursHeading: string;
    /** {OVEN_C} is the neighbouring page's temperature. */
    neighbourLinkTemplate: string;
    relatedFlagshipLink: string;
    relatedChartLink: string;
    relatedFrozenLink: string;
    relatedConvectionLink: string;
    relatedNearestFLink: string;
    faqHeading: string;
    widgetHeading: string;
    widgetNote: string;
    pages: Record<CTempLandingC, CTempLandingCopy>;
  };
  cost: CostCopy;
  preheat: PreheatCopy;
  chart: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    backLink: string;
    pageTag: string;
    heading: string;
    lead: string;
    printButton: string;
    tempTableHeading: string;
    tempHeaders: { ovenF: string; airFryerF: string; airFryerC: string; gasMark: string };
    tempFootnote: string;
    timeTableHeading: string;
    timeHeaders: { ovenTime: string; airFryerTime: string };
    foodTableHeading: string;
    foodHeaders: { food: string; tempAdjustment: string; timeMultiplier: string; note: string };
    /** {link} is replaced with an anchor to /oven-to-air-fryer using liveConverterLabel as its text. */
    ceilingNoteTemplate: string;
    liveConverterLabel: string;
    howToReadHeading: string;
    howToReadBody: string;
    whyFlatRuleHeading: string;
    whyFlatRuleBody: string;
    /** {FLAT_F}, {FLAT_MIN}, {BAKED_F}, {BAKED_MIN} are replaced with computeAirFryerSetting() output. */
    workedExampleTemplate: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
    relatedHeading: string;
    relatedConverterLabel: string;
    relatedConverterDesc: string;
    relatedGasMarkLabel: string;
    relatedGasMarkDesc: string;
    relatedReverseLabel: string;
    relatedReverseDesc: string;
    relatedConvectionLabel: string;
    relatedConvectionDesc: string;
    relatedReverseConvectionLabel: string;
    relatedReverseConvectionDesc: string;
    relatedFrozenLabel: string;
    relatedFrozenDesc: string;
  };
}
