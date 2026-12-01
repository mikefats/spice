import React, { useState, useMemo, useEffect, useRef, useId } from 'react';
import {
  Flame,
  BookOpen,
  Sparkles,
  Search,
  Check,
  Plus,
  AlertTriangle,
  RefreshCw,
  ShoppingBag,
  X,
  ChevronLeft,
  ChevronRight,
  Info,
  HelpCircle,
  Camera,
  CheckCircle2,
  Clock,
  Sliders,
  Award,
  LifeBuoy,
  Droplets,
  Wind,
  Sun,
  Layers,
  ThumbsDown,
  Ban,
  Eye,
  EyeOff,
  ArrowLeftRight,
  Link2,
  Copy
} from 'lucide-react';

// --- BOTANICAL SPICE ILLUSTRATIONS (MERGED FROM SpiceIllustration.jsx) ---
const SPICE_ILLUSTRATIONS = {
  cumin: [
    'M10 74C13 55 16 34 17 12M15 49C13 39 9 34 5 33m10 12c5-12 8-13 13-17M17 19c-4-6-8-7-12-8m12 8c1-7 6-10 11-11M17 17l-2-11m4 13 6-6',
    'M4 10l3 2m7-7 2 2m11 0 2 2M7 62q-4-5 0-12 4 7 0 12Zm15 0q-4-6 2-13 3 8-2 13Zm-2 12q-3-5 2-10 3 6-2 10Z'
  ],
  coriander: [
    'M12 75c2-19 6-45 6-61m0 8C16 14 9 11 5 12m13 9c3-8 6-10 11-11m-11 7-2-10M15 56c-3-8-7-12-12-12 6-3 7-7 9-9 4 7 5 13 3 21Zm1 5c4-7 6-8 13-11-1 7-6 13-13 11Z',
    'M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm11-6a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm12 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM7 46l8 10m3 3 8-6'
  ],
  turmeric: [
    'M14 41C8 30 8 15 14 6c6 11 6 23 0 35Zm3-3C20 24 24 18 30 15c0 13-5 20-13 23Zm-4 1C6 35 3 29 3 21c6 3 9 9 10 18Zm1 2 1 10m-2 3c-3 1-6 5-7 10-2 5 3 8 6 5l5-8c1 5 3 11 7 11 6-1 1-10 0-12 8-1 6-8 1-8l-7 1c-1-4-6-3-5 1Z',
    'M14 12v24m8-4 5-11M8 62l3 1m10-1 4-1m-3 6 3-1m-9-11 3 2'
  ],
  paprika: [
    'M16 25c1-9-1-16-7-19m7 17c4-6 9-8 13-7-2 6-7 9-13 9Zm-1-4C9 18 6 15 4 11c7-1 11 2 11 8Zm1 11c-5-5-11 0-12 7-2 9 1 28 7 34 2 2 5 2 7 0 4 2 8-3 9-11 3-11 3-23-3-29-2-2-5-2-8-1Z',
    'M15 32c-5 11-4 30 0 38m6-37c4 7 4 22 1 31m-6-36 2-4'
  ],
  garlic_powder: [
    'M13 41c0-13 3-23-1-35 9 7 7 23 6 36m-5-7C5 30 4 20 4 13c7 6 9 14 9 22Zm5-3c3-9 7-15 12-16-2 8-6 13-12 16Zm-5 8c-1 6-9 9-10 17-2 10 5 14 13 14s15-4 13-13c-1-9-10-12-11-18Zm3 31-3 5m5-5 2 5m-4-4v5',
    'M11 50c-4 6-4 13 0 17m5-24c-3 9-4 19 0 27m4-20c5 6 5 13 1 17'
  ],
  onion_powder: [
    'M14 37C11 26 12 15 8 7c9 8 10 17 9 30m0-5c1-13 6-21 12-25-5 8-7 17-8 29M12 34C6 29 4 20 3 15c6 5 8 10 9 19Zm1 2c0 9-11 12-11 23 0 9 7 14 14 14 8 0 14-5 14-14 0-10-9-13-10-23Zm3 37-4 4m5-3v3m1-4 4 3',
    'M15 41C12 49 6 53 7 62c1 4 3 7 6 8m4-28c4 10 8 13 8 20 0 4-2 7-6 8m-2-24c-3 8-4 16-1 22'
  ],
  oregano: [
    'M13 75c6-22 5-45 4-64m0 12C9 24 5 19 4 14c7-1 12 2 13 9Zm1 8c3-8 7-10 12-9-1 6-5 11-12 9Zm0 12C9 45 4 42 3 35c7-1 13 2 15 8Zm-1 9c2-6 7-10 13-9-1 6-7 11-13 9Zm-1 11c-7 1-12-3-13-8 7-1 11 2 13 8ZM17 16c-4-3-4-9 1-12 3 6 2 9-1 12Z',
    'M8 17l9 6m1 8 8-6M7 38l11 5m-1 9 9-6M7 57l9 6'
  ],
  basil: [
    'M13 75c5-18 6-41 5-60m0 16C9 26 9 15 20 5c6 9 6 18-2 26Zm0 15C6 46 2 35 3 23c8 3 16 12 15 23Zm0 12c1-12 4-18 12-22 2 10-1 20-12 22Zm-2 9c-8 0-13-5-13-14 7 2 12 6 13 14Z',
    'M20 12l-2 19M6 29l12 17m-5-16v9m-6 1 8 2m11 0-8 16m7-7 3-3M6 57l10 10'
  ],
  thyme: [
    'M10 75c8-19 12-40 10-65m-2 44C10 42 8 33 7 21m11 38c5-8 8-16 10-24M20 13c-4-1-4-6-1-9 3 2 4 6 1 9Zm0 13c-5-1-7-5-6-9 4 1 6 5 6 9Zm0 8c0-7 3-11 7-11-1 5-3 9-7 11Zm-1 12c-5-1-7-6-6-10 4 2 6 5 6 10ZM9 32c-5-1-7-5-6-9 4 1 6 5 6 9Zm3 8c1-5-1-9-3-10m16 16c0-5-1-7-3-9m2 13c3 0 5-2 6-6'
  ],
  rosemary: [
    'M11 76C17 58 19 31 18 7m-1 54C9 52 6 47 4 41m13 21c6-9 9-17 10-26M18 19 11 8m7 17L9 13m9 19L6 19m12 19L7 25m11 20L8 32m10 20L8 41m10-26L23 4m-5 20 9-13m-9 21 11-13m-11 21 12-13M10 51 3 47m10 8-9-3m7-2L9 39m13 14 8-7m-10 12 9-5m-5-4 1-11',
    'M19 12 17 4m1 43 9-9m-14 24-8-5'
  ],
  parsley: [
    'M14 76c4-18 4-31 2-44m0 22-7-11m8 16 8-11M16 34c-7 1-12-4-12-8l4 1-4-7 6 1-1-7 5 3 3-11 4 9 5-2-1 8 5-1-3 7 3-1c-1 6-7 10-14 8ZM9 43c-6 1-8-4-7-8l4 1v-5l4 3 3-1c2 4 0 8-4 10Zm16 5c-4-2-5-6-2-10l2 1 3-5 1 4 2-1c1 6-1 10-6 11Z',
    'M16 34l1-19m-1 16-7-6m8 4 7-7M9 43l-3-6m19 11 3-7'
  ],
  cilantro: [
    'M12 75c5-12 6-26 5-47m0 24-8-9m8 14 8-12M17 29c-5 3-11 0-12-4-1-3 2-4 4-3-6-5-2-10 3-8 1-2 0-8 5-8s4 6 5 8c5-2 8 3 3 7 7-1 7 6 1 8-3 2-6 2-9 0ZM9 43c-6 0-8-7-3-7-1-6 6-6 7-2 5 1 4 7-4 9Zm16 2c-7-2-7-7-2-8 0-4 5-5 6-1 4 1 2 8-4 9Z',
    'M17 29V13m0 12-7-5m7 5 7-5M9 43l-1-6m17 8 2-7'
  ],
  cayenne: [
    'M14 26c1-8 1-14-3-20m4 14c5-6 10-7 15-6-3 7-9 8-15 6Zm-1-3C8 17 5 13 3 8c6 1 10 4 11 9Zm0 10c-6-2-11 4-10 11 2 12 12 17 9 35 9-8 12-20 9-35-1-7-4-12-8-11Z',
    'M8 35c-1 9 6 15 8 22m2-23c4 10 4 18 2 24m-9-30 2 3 4-3'
  ],
  black_pepper: [
    'M11 75c6-18 8-38 5-57m0 1C8 23 3 18 3 9c1-5 12-4 13 10Zm1 10c2-7 6-14 12-14 2 8-1 14-12 14Zm0 8c7 4 9 12 8 24M15 46c-6 1-9 6-10 16',
    'M6 12l10 7m2 9 8-9M21 44a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0Zm-1 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Zm3 9a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM4 56a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Zm-2 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0Z'
  ],
  lemon_zest: [
    'M18 29c-1-8 0-16 5-23m-4 14C11 21 5 16 4 9c8 0 14 3 15 11Zm1-2c5-7 8-8 10-8-1 6-5 10-10 8ZM14 31c3-5 6-4 8-1 7 3 10 13 7 23-2 8-9 18-15 20-2 3-4 3-5-1C2 66 1 55 4 46c2-7 5-11 10-15Z',
    'M9 50c-3 6-1 14 2 18m3-27h.1m5-5h.1m4 4h.1m1 6h.1m-6-2h.1m5 8h.1m-7 10h.1m-4-7h.1m-5-43 9 5'
  ],
  cinnamon: [
    'M5 22c-1-6 6-11 12-7 3 2 4 5 1 7-2 2-6 1-7-1-1-2 2-4 4-2m-9 3v47c2 5 10 7 14 1V20m-1 47c-2-3-7-4-10-1m12-44V12c0-4 5-7 8-4 3 3 0 6-3 5m3-3v51c0 4-5 7-9 5',
    'M10 28v31m5-31v23m10-32v30m1 5v6m-11-2v4'
  ],
  ginger: [
    'M16 40c4-12 5-25 4-35m0 17C12 21 7 14 6 8c8 3 13 8 14 14Zm0 8c2-8 6-12 11-15-1 7-5 12-11 15Zm-5 16c-4-3-8 0-9 6l-2 8c-3 7 4 12 8 6l4-7 1 11c1 6 8 6 9 0l-2-13 3 2c5 2 7-4 3-7l-6-5-4 1c-1-4-4-9-5-2Z',
    'M7 53l5 3m-7 4 5 3m9-3 5-1m-4 7 4-1M9 13l10 8m5 2-4 7'
  ],
  clove: [
    'M9 73c0-16-1-27-5-43l10-2c-2 16-1 29-2 45Zm-5-43c-4-4-3-10 2-13 5-3 11 1 11 7 0 2-1 3-3 4m5 39c3-16 3-24 2-36l8 1c-4 11-5 22-8 35Zm2-36c-3-4-1-9 3-11s8 1 8 5c0 3-1 6-3 7',
    'M5 26l4-2 5 1m-7 9 3 22M22 28l4-2 3 2m-4 7-2 17'
  ],
  allspice: [
    'M12 75c3-16 4-33 4-49m0 14c-9-1-14-8-13-15 8 0 13 6 13 15Zm1-11C9 24 10 13 17 6c7 8 7 16 0 23Zm0 17c5-10 10-12 13-11 0 7-5 13-13 11Zm-1 8c-3-4-6-5-9-5m9 8 8-5m-9 11-4 3',
    'M17 13v15M6 29l10 11m9-1-8 7M3 51a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0-6.4 0Zm19 1a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0ZM6 67a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0Z'
  ],
  nutmeg: [
    'M16 38c1-9 1-23 6-32m-4 19C11 26 7 22 5 15c7 0 12 4 13 10Zm1-4c2-5 5-8 10-8-1 5-5 9-10 8ZM16 38c7-2 13 5 13 15s-5 20-13 22C7 72 3 65 3 55c0-9 5-15 13-17Z',
    'M16 40c-4 6-6 11-3 17s0 12 3 16m-7-26c-4 6-4 14 0 19m12-22c5 5 6 14 1 23m-4-19 3 2m-4 10 3 4'
  ],
  cocoa_powder: [
    'M15 26c2-7 3-14 1-20m2 13c6-5 10-6 13-4-3 6-7 8-13 7Zm-1 1C9 21 5 18 2 12c7-2 12 1 15 8ZM15 26c7 0 13 10 14 21 1 13-4 23-13 28C7 72 3 63 3 51c0-13 6-24 12-25Z',
    'M15 28C8 40 7 62 16 74m0-47c6 14 7 35 0 47m0-44c-2 12-3 31 0 41m-9-55 10 4m3 1 8-4'
  ],
  cardamom: [
    'M13 76c3-15 3-32 4-51m0 13C7 32 5 23 6 13c9 5 12 14 11 25Zm0-6c0-14 3-22 12-27 1 13-3 22-12 27Zm-1 20c9-5 13 5 12 11-1 6-4 10-7 12-7-5-8-15-5-23Zm-3 2c-6-8-12 0-11 6 1 5 3 9 6 11 5-4 7-12 5-17Z',
    'M9 19l8 18M25 12l-8 20m3 23c-2 6-1 13 1 18m3-17c2 5 1 11-2 15m-13-17c-3 4-3 10-1 15'
  ],
  mustard_seeds: [
    'M13 75c5-19 5-42 4-56m0 22c-4-7-8-11-12-14m12 7c4-6 7-8 11-9M16 54c-7 0-12-4-13-10 7-1 12 3 13 10Zm0 7c3-6 7-9 13-9-1 6-7 10-13 9Zm1-42c-3 0-5-2-5-4 0-1 1-2 3-2-3-5 3-8 4-3 3-3 7 1 3 4 5 2 0 6-5 5Z',
    'M5 27c-3 0-4-2-3-4s4-2 5 0c4-3 6 1 3 3l-5 1Zm23-2c-3-2-3-5 0-5 2-2 5 1 2 3l-2 2ZM6 47l10 7m1 7 8-6m-4-14 5-7m-14 9-4-7'
  ],
  salt: [
    'M5 21 11 15l8 4v9l-7 5-7-4Zm12 18 6-6 7 4v10l-6 4-7-4ZM3 49l7-6 7 4v10l-7 5-7-4Zm11 16 5-5 7 3v8l-6 4-6-3Z',
    'm5 21 7 4 7-6m-7 6v8m5 6 7 4 6-6m-6 6v8M3 49l7 4 7-6m-7 6v9m4 3 6 3 6-5m-6 5v7M22 13l4 2 3-2v-4l-4-2-3 2Z'
  ],
  fenugreek: [
    'M13 76c4-20 6-37 5-52m0 2C11 20 12 13 17 6c7 7 8 14 1 20Zm0 8C7 35 2 30 3 22c9 0 15 4 15 12Zm0 4c2-8 6-12 12-11 0 8-5 12-12 11Zm-2 9c9-5 14 0 14 8-1 9-4 14-10 18 4-9 4-15-4-26Z',
    'M18 12v14M7 26l11 8m0 4 8-7m-6 19c6 6 6 13 2 20m2-14 3-1m-3 6 3-1'
  ],
  annatto: [
    'M14 75c3-12 4-23 3-34m0 8C8 48 3 42 4 34c8 0 13 7 13 15Zm0 7c6-6 9-6 13-4-3 6-7 8-13 4Zm0-15C5 38 5 25 17 9c14 13 13 28 0 32Z',
    'M17 12c-2 9-3 20 0 29m-6-23-4-2m2 9-5-1m5 8-4 2m15-15 5-3m-4 10 6-1m-6 8 4 2M8 39l9 10'
  ],
  sumac: [
    'M12 75c5-16 5-32 4-46m0 10C8 40 5 36 3 31c6-1 11 2 13 8Zm1 8c4-8 8-10 13-10-1 7-6 11-13 10Zm0 8C9 56 5 52 3 47c6-1 12 2 14 8Zm-1 9c5-6 9-8 14-8-3 7-8 9-14 8Zm0-34c-13-4-9-14 0-25 10 11 13 21 0 25Z',
    'M13 14h.2m5-1h.2m3 5h.2m-6 1h.2m-4 4h.2m7 1h.2m-3 3h.2m-9 6 10 6m1 8 9-7m-20 9 11 6m-1 9 9-5'
  ],
  amchur: [
    'M16 36c5-12 6-21 4-30m1 16C12 20 7 15 6 8c9 1 15 7 15 14Zm-1 9c4-7 7-9 10-9-1 5-5 9-10 9ZM16 36c10-3 14 7 14 16 0 13-9 23-20 20-7-2-9-9-6-15 4-7 2-16 12-21Z',
    'M13 41c-4 5-4 12-7 18m15-19c5 2 7 9 7 14M9 12l11 9'
  ],
  asafoetida: [
    'M15 60c2-15 3-33 1-46m1 8C13 13 8 10 3 11m14 8c2-7 6-9 13-8M16 17 15 5m2 32c4-5 7-7 11-8m-11 17c-6-3-10-5-14-4m12 16c-5 3-8 9-7 17 4-3 5-10 8-12 3 5 5 11 9 12 0-8-4-15-10-17Z',
    'M4 10l3 2m7-7 3 1m9 5 3 1m-10 9 5-7M5 42l4-4 2 4 3-3 3 7m2-9 2-5 2 2 3-5 2 1'
  ],
  caraway: [
    'M12 75c5-21 8-40 7-59m0 7c-3-7-7-12-12-11m12 10c3-8 7-11 11-10m-11 6 1-13m-3 41C9 37 6 35 2 35m15 17c5-8 9-11 13-11',
    'M7 12c-3 1-5-1-4-4 3-1 5 1 4 4Zm23 0c-3 2-5-1-4-3 2-1 5 0 4 3ZM5 67c-4-7-1-13 3-16-2 4-1 10-3 16Zm16 1c-2-6 1-12 6-14-3 5-3 11-6 14Z'
  ],
  celery_seed: [
    'M12 75c6-22 7-41 5-57m0 7C10 16 6 15 3 14m14 8c3-8 7-10 13-11m-13 7-1-12m1 46c-1-12-5-17-13-18 0 8 6 16 13 18Zm-1 10c4-11 8-14 14-15-1 9-7 15-14 15Z',
    'M2 13l3 2m2 1 2 3m5-14 4 1m6 7 2-3m2 3 3-2M7 38l10 14m-1 10 10-11m-8-23 6-9'
  ],
  black_cardamom: [
    'M15 29c5-9 4-16 0-23m3 15c-7-1-11-6-12-12 6 0 11 5 12 12Zm0 0c3-7 7-9 12-8-1 6-6 9-12 8Zm-3 8c10 1 15 11 14 24-1 10-6 16-12 22C8 69 3 62 3 51c0-9 4-19 12-22Z',
    'M15 31c-5 9-6 22-3 33m4-32c5 13 4 28 1 41m5-38c5 9 6 18 1 29M8 42l4 2m-5 8 4 2m10-7 5 1m-5 9 4 1m-5 8 2 1'
  ],
  tarragon: [
    'M11 76c5-19 10-41 9-66m0 22C10 26 7 16 6 7c8 5 13 14 14 25Zm0 10c1-14 5-23 10-29 0 13-4 23-10 29Zm-1 5C8 44 5 36 3 28c9 3 14 11 16 19Zm-2 8c4-12 8-17 13-20-2 11-6 17-13 20Zm-1 8C9 61 5 55 4 50c6 2 11 7 12 13Z',
    'M9 14l11 18m0 10 8-22M7 34l12 13m-2 8 10-15'
  ],
  sage: [
    'M12 75c6-18 7-42 5-60m1 18C9 30 8 16 15 7c7 2 10 18 3 26Zm0 15C9 49 3 39 3 24c8-1 16 11 15 24Zm0 10c0-12 4-20 11-25 4 10 0 22-11 25Zm-2 8C8 68 3 61 3 51c7 0 12 8 13 15Z',
    'M16 12l2 21m0 15L7 30m11 28 9-19m-12-11 3 1m-4-9 3 3m-7 12v6m3-1h3m7 6 4-2m-6 7 5-1M7 55l9 11'
  ],
  bay_leaf: [
    'M12 75c4-17 5-34 5-54m-2 43C-2 57 1 42 9 29 14 21 18 13 19 5c6 11 10 22 10 32 0 13-6 23-14 27Z',
    'M16 59c6-11 9-22 7-34m-7 30-7-8m8 1 8-7m-8 1-6-6m6 0 8-7m-8 1-3-4m1 36-7-6m8 4 8-6'
  ],
  lemongrass: [
    'M9 75c2-21 3-39 1-60 7 9 7 28 5 60Zm6 0c8-27 10-43 7-66 8 14 7 41-1 66Zm-5-20C6 43 4 27 2 10c9 9 10 27 8 45Zm6 0c3-17 1-33-4-49 11 9 10 28 4 49Zm7 11c1-13 4-25 8-33-1 14-3 27-8 33Z',
    'M10 64h6m-6 5h5m4-5 5 1m-6 4 5 1'
  ],
  horseradish_powder: [
    'M16 34C5 31 4 18 8 7c10 5 14 15 8 27Zm1 3c1-14 5-24 13-28 0 13-5 23-13 28Zm-1 4C8 42 3 36 2 28c7 0 11 5 14 13Zm-3 2c-4 5-4 10-3 16l3 17c5-3 10-16 11-26 0-6-7-8-11-7Z',
    'M10 14l6 20m11-19-10 22M5 32l11 9m-4 10 4 1m-5 5 5 1m5-4 2-1m-10 11 5 1'
  ],
  sichuan_peppercorn: [
    'M13 75c2-18 3-36 5-53m0 5C9 27 5 19 5 11c8 1 13 9 13 16Zm0 5c2-8 6-13 12-13-1 7-5 12-12 13Zm-2 12c4-5 8-5 11-3m-11 8c-4-5-7-5-11-3m10 11c5-2 8-1 11 3',
    'M23 42c2-5 8-4 8 1 0 4-5 5-7 2l3-1m-24 4c-2-4 3-8 7-5l-2 3c2 4-2 7-5 2Zm18 13c-1-4 4-6 7-4 3 3 0 8-4 8l2-4Zm-11-44 7 9m2 6 9-10'
  ],
  grains_of_paradise: [
    'M15 31c2-11 0-18-4-25m4 16c4-6 9-7 14-6-3 6-8 8-14 6Zm0 9c5-2 12 5 13 12 2 11-5 19-11 22-7-2-14-10-14-19 0-8 5-14 12-15Z',
    'M15 32c-6 8-6 22 2 32m0-32c7 9 7 23 0 32M8 43l3 2m11-1 3-2M4 70l3-2 3 3-2 3-3-1Zm18 1 4-2 2 3-2 3-4-1Z'
  ],
  star_anise: [
    'M13 74c3-13 5-28 4-40m0 22C9 53 6 48 4 42c7 0 12 5 13 14Zm0 6c5-7 9-8 13-8-3 6-7 8-13 8ZM17 20c-4-4-4-10-2-15 4 3 5 7 4 12 3-5 7-7 11-6-1 4-4 8-9 10 5 0 8 3 10 7-6 2-10 0-12-3 1 6-1 10-5 13-2-5-1-9 0-13-5 2-9 1-12-3 3-3 7-4 12-2-4-3-6-7-6-11 4 1 7 5 9 11Z',
    'M16 21h.2m4-6 4-2m-2 12 5 1m-12 1-1 6m-6-11 4 1m-4 24 9 9'
  ],
  dill_weed: [
    'M10 76c4-18 9-40 10-58m0 3c-5-8-9-10-14-10m14 9c3-8 6-10 11-11M20 18l-1-13M16 49C10 41 7 38 2 38m14 17c4-7 10-10 14-10m-17 18C9 56 5 54 2 53',
    'M6 11 4 7m2 4 3-4m4 7 1-5m5-4 3 2m-3-2-3 1m9 8 1-6m2 4 3-1M5 39l1-5m2 7 2-6m1 9 3-5m7 11 1-6m3 3 1-6m-21 13v-4m4 8 2-5'
  ],
  fennel_seeds: [
    'M12 76c4-20 6-40 5-57m0 7C13 15 8 12 3 12m14 11c3-9 7-11 13-12M17 20l-1-14m1 30-7-15m8 11 9-12M6 65c-5-7-3-14 2-19 3 6 1 13-2 19Zm16 3c-3-7-1-14 5-19 2 7-1 14-5 19Z',
    'M3 12l2 2m10-9 2 1m12 4 2 2m-22 8 2 2m15-3 2 2M6 62l2-13m14 16 4-13'
  ],
  saffron: [
    'M14 76c2-16 4-32 2-47m-3 44C7 62 5 51 5 41c6 7 9 16 8 32Zm3-3c4-12 7-19 14-23-1 9-7 19-14 23Zm0-41C7 30 1 21 3 10c4 1 8 4 10 8-2-7 1-12 4-15 4 3 6 9 4 15 2-4 6-7 10-8 1 11-5 20-15 19Z',
    'M6 16c2 6 7 11 10 13m12-13c-2 6-7 11-12 13m0-7-2-11m3 12 1-14m0 14 4-9'
  ],
  mace: [
    'M16 30c2-8 4-17 3-24m1 14C13 21 8 18 5 11c8-1 12 3 15 9Zm-4 10c8 0 13 10 13 21 0 12-5 20-12 24C8 72 3 63 3 53c0-12 5-23 13-23Z',
    'M16 32c-5 6 3 9 1 15s-7 7-6 16c1 5 4 7 6 11m1-41c4 8 1 10 5 15 4 6-2 7-3 13-1 4 3 5-3 12m-5-36c-4 4-4 9-2 13s-4 7-2 12m13-20 4-1m-9 20c-1 4 0 7 1 9'
  ],
  vanilla_bean: [
    'M8 73c7-11 10-25 10-42m0 9C9 37 4 29 4 23c7 2 13 8 14 17Zm0 8c4-7 7-8 12-9-2 6-6 10-12 9ZM17 28c-4 2-8 0-8-4l4-5C5 18 3 12 4 8c5 0 9 2 12 7-2-6-1-9 2-12 3 3 4 7 2 12 3-5 7-7 11-6 0 5-3 9-8 10l3 5c-1 4-5 6-9 4Zm3 23c-1 11-3 17-6 22-2 4 0 5 3 2 6-5 9-14 8-24-1-4-4-4-5 0Z',
    'M13 22c1-3 6-5 9 0l-4 3-5-3ZM6 27l12 13m4 11c0 8-3 17-5 20'
  ],
  tonka_or_mahlab: [
    'M13 75c6-15 6-35 4-50m0 12C9 35 5 28 6 20c8 2 12 10 11 17Zm1 9c3-8 7-9 12-10 0 7-6 11-12 10Zm0 4c-6 1-11 5-12 12m12-8c7 3 10 7 10 13M17 25c-5-7-3-15 2-19 4 7 3 15-2 19ZM7 59c5 0 7 5 5 9-2 5-8 6-10 2-2-5 0-10 5-11Zm20 5c5 0 6 5 4 9s-7 5-9 1c-2-4 1-9 5-10Z',
    'M19 11l-2 14M9 25l8 12m1 9 8-6m-20 24-2 4m23 0-2 4'
  ],
  juniper_berries: [
    'M12 75c5-20 8-41 7-67m0 15-9-9m9 11 9-12m-9 19L8 21m11 13 11-14m-12 22L6 30m12 15 11-13m-12 22c-5-8-9-10-14-11m13 16c4-6 9-9 14-10m-20 3-5 1m7 2-7 2m18-6 3-9m-6 13 1-8',
    'M6 64a4 4 0 1 0 8 0 4 4 0 1 0-8 0Zm13-4a4 4 0 1 0 8 0 4 4 0 1 0-8 0Zm-9 2 1 2-2 1m14-7 1 2-2 1M19 11l4-6m-4 9-6-8'
  ],
  ancho_chili: [
    'M15 27c3-9 4-15 0-21m2 15C9 22 5 17 3 11c7-1 12 3 14 10Zm0-1c4-6 9-8 13-7-2 6-8 9-13 7Zm-2 7c-8-3-13 5-12 15 1 13 7 23 14 32 7-10 12-22 12-34 0-10-6-16-14-13Z',
    'M7 34c1 4 4 6 3 13-1 9 3 17 7 24m5-36c3 7 1 18-1 23m-6-26 2 6-1 11m-7-34 8 6'
  ]
};

const SHARED_ILLUSTRATIONS = {
  smoked_paprika: 'paprika',
  chili_powder: 'cayenne',
  zaatar: 'thyme',
  herbes_de_provence: 'rosemary',
  marjoram: 'oregano',
  fenugreek_leaves: 'fenugreek',
  dry_mustard: 'mustard_seeds',
  aleppo_pepper: 'cayenne',
  urfa_biber: 'ancho_chili',
  gochugaru: 'cayenne',
  white_pepper: 'black_pepper',
  galangal: 'ginger'
};

function SpiceIllustration({ id, className = 'h-[60px] w-6' }) {
  const illustrationId = SHARED_ILLUSTRATIONS[id] ?? id;
  const [outline, detail] = Object.hasOwn(SPICE_ILLUSTRATIONS, illustrationId)
    ? SPICE_ILLUSTRATIONS[illustrationId]
    : SPICE_ILLUSTRATIONS.oregano;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 80"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 text-[#0B58A8] ${className}`}
    >
      <path d={outline} strokeWidth="1.55" />
      {detail && <path d={detail} strokeWidth="1.1" opacity="0.8" />}
    </svg>
  );
}

// --- INJECTED WATERCOLOR WASH STYLES (MERGED FROM index.css) ---
const SPICECRAFT_WASH_CSS = `
.base-wash {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.72;
  transform: rotate(var(--wash-turn, -8deg)) scale(var(--wash-width, 1), var(--wash-height, 0.96));
}

.base-choice:nth-child(2) { --wash-turn: 66deg; --wash-width: 0.94; --wash-height: 1; }
.base-choice:nth-child(3) { --wash-turn: 144deg; --wash-width: 0.97; --wash-height: 1.03; }
.base-choice:nth-child(4) { --wash-turn: 215deg; --wash-width: 1.03; --wash-height: 0.94; }
.base-choice:nth-child(5) { --wash-turn: 292deg; --wash-width: 0.96; --wash-height: 1; }

.base-choice:is(:hover, [aria-pressed="true"]) .base-wash {
  opacity: 1;
}

.base-wash-outline {
  opacity: 0;
}

.base-choice[aria-pressed="true"] .base-wash-outline {
  opacity: 0.85;
}

.spice-wash {
  --wash-light: color-mix(in oklab, var(--spice-family-bg), white 45%);
  --wash-mid: var(--spice-family-bg);
  --wash-edge: var(--spice-family-edge);
  --wash-layer: var(--spice-family-edge);
  --wash-shadow: color-mix(in oklab, var(--spice-family-edge), #51483f 20%);
}

.spice-wash .base-wash {
  opacity: 1;
}

.ingredient-info-hint {
  opacity: 0;
}

.ingredient-info:is(:hover, :focus-visible) .ingredient-info-hint {
  opacity: 1;
}

.ingredient-info:is(:hover, :focus-visible) .ingredient-info-name {
  text-decoration-line: underline;
  text-underline-offset: 0.18em;
}

.ingredient-info:is(:hover, :focus-visible) .ingredient-info-name.line-through {
  text-decoration-line: underline line-through;
}

@media (hover: none) {
  .ingredient-info-hint {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .base-wash {
    transition: opacity 150ms ease-out;
  }
}
`;

// --- NETLIFY BLOBS BACKEND ENDPOINT ---
// Pairs with `netlify/functions/rack.mjs` using @netlify/blobs
// Uses the full Netlify URL when hosted on GitHub Pages so cross-device rack sync keeps working
const RACK_API_ENDPOINT =
  typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')
    ? 'https://effervescent-rugelach-31469a.netlify.app/.netlify/functions/rack'
    : '/.netlify/functions/rack';

const LOCAL_RACK_STORAGE_PREFIX = 'spicecraft_rack_';

// Generate a clean, unambiguous 5-character rack code (avoids 0/O and 1/I confusion)
function generateRackCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function getInitialRackCode() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlCode = params.get('rack')?.trim().toUpperCase();
    if (urlCode && /^[A-Z0-9]{5}$/.test(urlCode)) {
      return urlCode;
    }
  } catch {
    // Fallback below
  }
  const freshCode = generateRackCode();
  try {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('rack', freshCode);
    window.history.replaceState({}, '', nextUrl.toString());
  } catch {
    // Ignore history restrictions in sandboxed iframes
  }
  return freshCode;
}

// --- INITIAL DATA: SPICE PANTRY & HERBS ---
const INITIAL_SPICES = [
  {
    id: 'cumin',
    name: 'Cumin',
    form: 'Ground / Seed',
    role: 'Earthy & Base',
    owned: true,
    disliked: true, // Pre-populated dislike
    stock: 25,
    monthsOld: 11,
    profile: 'Warm, earthy, nutty, pungent',
    dislikeAlt: 'Use Ground Coriander + Smoked Paprika for warmth and body without cumin’s musky note.',
    tip: 'Toast dry or bloom in warm oil for 20s—just watch carefully so ground cumin does not scorch.'
  },
  {
    id: 'coriander',
    name: 'Coriander',
    form: 'Ground / Seed',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 80,
    monthsOld: 3,
    profile: 'Bright, citrusy, floral, mild warmth',
    dislikeAlt: 'Use Caraway or Fennel seeds for gentle sweet-citrus depth.',
    tip: 'Made from seeds, not leaves—tastes warm and citrusy (safe even if you dislike cilantro leaves!).'
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    form: 'Ground',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 90,
    monthsOld: 2,
    profile: 'Earthy, musky, subtly bitter, golden',
    dislikeAlt: 'Use Sweet Paprika or Saffron for golden color and gentle earthiness.',
    tip: 'Fat-soluble! Always cook in oil or butter, and add a pinch of black pepper to boost absorption.'
  },
  {
    id: 'paprika',
    name: 'Sweet Paprika',
    form: 'Ground',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 70,
    monthsOld: 4,
    profile: 'Mild, sweet pepper, vibrant red color',
    dislikeAlt: 'Use Ancho chili powder or mild tomato paste for sweet red depth.',
    tip: 'High sugar content means it burns fast. Stir into warm oil off-heat or add with liquids.'
  },
  {
    id: 'smoked_paprika',
    name: 'Smoked Paprika',
    form: 'Ground',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 60,
    monthsOld: 5,
    profile: 'Wood-fired smoke, rich, savory depth',
    dislikeAlt: 'Use Sweet Paprika + a tiny drop of liquid smoke or chipotle.',
    tip: 'A little goes a long way—use to give vegetarian or pan-seared dishes a grilled flavor.'
  },
  {
    id: 'garlic_powder',
    name: 'Garlic Powder',
    form: 'Ground',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 85,
    monthsOld: 2,
    profile: 'Savory, sweet-allium, even coating',
    dislikeAlt: 'Use Onion Powder or Asafoetida (Hing) for savory umami.',
    tip: 'Unlike fresh garlic, garlic powder won’t burn as fast in dry rubs—ideal for roasting & searing.'
  },
  {
    id: 'onion_powder',
    name: 'Onion Powder',
    form: 'Ground',
    role: 'Earthy & Base',
    owned: true,
    disliked: false,
    stock: 50,
    monthsOld: 6,
    profile: 'Sweet, umami-rich, savory backbone',
    dislikeAlt: 'Use Shallot powder or toasted sesame for sweet savory lift.',
    tip: 'Keep lid tightly sealed; absorbs moisture quickly. Great for dry seasoning blends.'
  },
  {
    id: 'oregano',
    name: 'Dried Oregano',
    form: 'Dried Herb',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 65,
    monthsOld: 4,
    profile: 'Pungent, peppery, Mediterranean herbal',
    dislikeAlt: 'Use Dried Marjoram or Thyme for a softer herbal note.',
    tip: 'Rub between your palms over the pan to crush the leaves and wake up dormant essential oils.'
  },
  {
    id: 'basil',
    name: 'Dried Basil',
    form: 'Dried Herb',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 40,
    monthsOld: 7,
    profile: 'Minty, sweet, mild anise notes',
    dislikeAlt: 'Use Dried Oregano or Tarragon for sweet herbal aroma.',
    tip: 'Add early in simmered sauces so dried leaves have time to rehydrate and soften.'
  },
  {
    id: 'thyme',
    name: 'Dried Thyme',
    form: 'Dried Herb',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 75,
    monthsOld: 3,
    profile: 'Woody, lemony, subtle mint & clove',
    dislikeAlt: 'Use Dried Savory or Oregano for earthy herbal structure.',
    tip: 'One of the few herbs that holds up to long roasting and slow braises without losing character.'
  },
  {
    id: 'rosemary',
    name: 'Dried Rosemary',
    form: 'Dried Herb',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 85,
    monthsOld: 4,
    profile: 'Piney, resinous, bold & aromatic',
    dislikeAlt: 'Use Dried Thyme or Sage for woodsy roasting aromatics.',
    tip: 'Chop finely or crush before using so woody needles don’t stay tough in your finished dish.'
  },
  {
    id: 'parsley',
    name: 'Dried Parsley',
    form: 'Dried Herb',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 70,
    monthsOld: 3,
    profile: 'Mild, grassy, clean herbal lift',
    dislikeAlt: 'Use Chives or Basil for fresh green color.',
    tip: 'Great fresh-herb stand-in for finishing soups, butter sauces, and dry Mediterranean mixes.'
  },
  {
    id: 'cilantro',
    name: 'Cilantro (Fresh / Dried)',
    form: 'Leaf Herb',
    role: 'Aromatic & Herbal',
    owned: false,
    disliked: true, // Pre-populated dislike
    stock: 0,
    monthsOld: 0,
    profile: 'Bright, citrusy, soapy to OR6A2 gene carriers',
    dislikeAlt: 'Swap 1:1 with Flat-Leaf Parsley + a squeeze of fresh Lime Zest for clean brightness.',
    tip: 'If cilantro tastes soapy, fresh parsley + lime juice replicates its bright herbal lift without the aldehydes.'
  },
  {
    id: 'cayenne',
    name: 'Cayenne Pepper',
    form: 'Ground',
    role: 'Heat & Pungency',
    owned: true,
    disliked: false,
    stock: 90,
    monthsOld: 3,
    profile: 'Clean, sharp, direct capsaicin heat',
    dislikeAlt: 'Use Black Pepper or Smoked Paprika for gentle warmth without sharp heat.',
    tip: 'Adds pure heat without changing flavor—start with 1/8 tsp and build gradually.'
  },
  {
    id: 'black_pepper',
    name: 'Black Pepper',
    form: 'Whole / Cracked',
    role: 'Heat & Pungency',
    owned: true,
    disliked: false,
    stock: 75,
    monthsOld: 2,
    profile: 'Sharp, woody, fruity warmth',
    dislikeAlt: 'Use White Pepper or Grains of Paradise for clean warmth.',
    tip: 'Freshly cracked pepper loses volatile aromatics in high heat—finish dishes with an extra grind.'
  },
  {
    id: 'chili_powder',
    name: 'Chili Powder',
    form: 'Ground',
    role: 'Heat & Pungency',
    owned: true,
    disliked: false,
    stock: 55,
    monthsOld: 5,
    profile: 'Mild chile fruitiness, earthy, rich',
    dislikeAlt: 'Use Smoked Paprika + Cayenne + Garlic Powder (check labels—some store chili powders include cumin!).',
    tip: 'Bloom in fat with tomato paste or onions for 30 seconds to deepen its brick-red flavor.'
  },
  {
    id: 'lemon_zest',
    name: 'Lemon Zest / Peel',
    form: 'Citrus',
    role: 'Aromatic & Herbal',
    owned: true,
    disliked: false,
    stock: 85,
    monthsOld: 1,
    profile: 'Bright, fragrant citrus oils',
    dislikeAlt: 'Use Sumac or Lime Zest for tangy brightness.',
    tip: 'Zest only the yellow outer layer—the white pith underneath is bitter.'
  },
  {
    id: 'cinnamon',
    name: 'Ground Cinnamon',
    form: 'Ground',
    role: 'Warm & Sweet',
    owned: true,
    disliked: false,
    stock: 80,
    monthsOld: 4,
    profile: 'Sweet, woody, warming, aromatic',
    dislikeAlt: 'Use Allspice or Cardamom for sweet warmth.',
    tip: 'A tiny pinch in savory tomato, chili, or Italian blends adds mysterious warmth without tasting like dessert.'
  },
  {
    id: 'ginger',
    name: 'Ground Ginger',
    form: 'Ground',
    role: 'Warm & Sweet',
    owned: true,
    disliked: false,
    stock: 70,
    monthsOld: 3,
    profile: 'Zesty, peppery-sweet, warm bite',
    dislikeAlt: 'Use Cardamom or White Pepper for bright warmth.',
    tip: 'More concentrated and less sharp than fresh ginger; great in dry rubs and baking.'
  },
  {
    id: 'clove',
    name: 'Ground Cloves',
    form: 'Ground / Whole',
    role: 'Warm & Sweet',
    owned: false,
    disliked: true, // Pre-populated dislike
    stock: 0,
    monthsOld: 0,
    profile: 'Intense, numbing, sweet-medicinal eugenol',
    dislikeAlt: 'Use Allspice + a pinch of Cinnamon or Nutmeg for warm depth without clove’s sharpness.',
    tip: 'Cloves are dominated by eugenol—very potent and easily overpowers blends if you are sensitive to it.'
  },
  {
    id: 'allspice',
    name: 'Ground Allspice',
    form: 'Ground',
    role: 'Warm & Sweet',
    owned: true,
    disliked: false,
    stock: 75,
    monthsOld: 3,
    profile: 'Warm blend of cinnamon, nutmeg & pepper',
    dislikeAlt: 'Use Cinnamon + Nutmeg.',
    tip: 'A single berry with natural cinnamon-nutmeg notes—ideal replacement when avoiding cloves.'
  },
  {
    id: 'nutmeg',
    name: 'Ground Nutmeg',
    form: 'Ground',
    role: 'Warm & Sweet',
    owned: true,
    disliked: false,
    stock: 80,
    monthsOld: 4,
    profile: 'Nutty, warm, bittersweet',
    dislikeAlt: 'Use Mace or Cinnamon.',
    tip: 'Magic in cream sauces, spinach, and warm baking blends.'
  },
  {
    id: 'cocoa_powder',
    name: 'Unsweetened Cocoa',
    form: 'Powder',
    role: 'Warm & Sweet',
    owned: false,
    stock: 0,
    monthsOld: 0,
    profile: 'Bitter, roasted, velvety umami depth',
    dislikeAlt: 'Use ½ tsp espresso powder or a pinch of cinnamon.',
    tip: 'Secret weapon in chili! Adds dark roasted complexity and rounds out acidic tomatoes.'
  },
  {
    id: 'cardamom',
    name: 'Ground Cardamom',
    form: 'Ground',
    role: 'Warm & Sweet',
    owned: true,
    disliked: false,
    stock: 65,
    monthsOld: 3,
    profile: 'Floral, eucalyptus, citrusy-sweet',
    dislikeAlt: 'Use Ground Ginger + Cinnamon.',
    tip: 'Intensely aromatic—use sparingly to lift curries and warm spice blends.'
  },
  {
    id: 'mustard_seeds',
    name: 'Mustard Seeds',
    form: 'Whole Seed',
    role: 'Heat & Pungency',
    owned: true,
    disliked: false,
    stock: 80,
    monthsOld: 5,
    profile: 'Nutty, sharp, toasted warmth',
    dislikeAlt: 'Use Black Pepper or Ground Ginger.',
    tip: 'Pop in hot oil for 15 seconds until nutty and fragrant.'
  },
  {
    id: 'salt',
    name: 'Kosher / Sea Salt',
    form: 'Crystal',
    role: 'Earthy & Base',
    owned: true,
    stock: 95,
    monthsOld: 1,
    profile: 'Flavor amplifier, suppresses bitterness',
    dislikeAlt: 'Use flaky sea salt or soy/tamari for umami.',
    tip: 'Season in layers as you cook rather than all at the end so flavors penetrate the food.'
  }
];

// --- COMPACT SPECIALTY & EXOTIC SPICES CATALOG (TAP TO PROMOTE INTO RACK) ---
const EXOTIC_SPICE_CATALOG = {
  'Earthy & Base': [
    {
      id: 'fenugreek',
      name: 'Fenugreek',
      form: 'Seed / Ground',
      profile: 'Maple-like, nutty, bittersweet depth',
      dislikeAlt: 'Use Celery Seed + a drop of maple syrup.',
      tip: 'Toast seeds gently until golden—over-toasting turns them bitter.'
    },
    {
      id: 'annatto',
      name: 'Annatto (Achiote)',
      form: 'Seed / Ground',
      profile: 'Earthy, peppery, vibrant sunset red-orange',
      dislikeAlt: 'Use Sweet Paprika + Turmeric.',
      tip: 'Steep seeds in warm oil to extract rich color and subtle nutty aroma.'
    },
    {
      id: 'sumac',
      name: 'Sumac',
      form: 'Ground Berry',
      profile: 'Tart, lemony, fruity, astringent brightness',
      dislikeAlt: 'Use Lemon Zest + a pinch of salt.',
      tip: 'Sprinkle over grilled meats, hummus, and roasted vegetables right before serving.'
    },
    {
      id: 'amchur',
      name: 'Amchur (Mango Powder)',
      form: 'Ground',
      profile: 'Tangy, sour-fruity, dry citrus lift',
      dislikeAlt: 'Use Sumac or Lime Zest.',
      tip: 'Adds bright acidity to dry spice rubs and curries without adding moisture.'
    },
    {
      id: 'asafoetida',
      name: 'Asafoetida (Hing)',
      form: 'Ground Resin',
      profile: 'Deep savory leek-garlic umami when cooked',
      dislikeAlt: 'Use Garlic Powder + Onion Powder.',
      tip: 'Use just a tiny pinch in hot oil—its pungent raw scent transforms into rich savory depth.'
    },
    {
      id: 'caraway',
      name: 'Caraway Seeds',
      form: 'Whole Seed',
      profile: 'Earthy, nutty, mild anise & citrus',
      dislikeAlt: 'Use Fennel Seeds or Coriander.',
      tip: 'Classic with roasted cabbage, potatoes, rye bread, and pork.'
    },
    {
      id: 'celery_seed',
      name: 'Celery Seed',
      form: 'Whole / Ground',
      profile: 'Grassy, savory, concentrated celery umami',
      dislikeAlt: 'Use Dried Parsley + a pinch of salt.',
      tip: 'Essential in potato salads, slaws, pickling brines, and bloody mary rims.'
    },
    {
      id: 'black_cardamom',
      name: 'Black Cardamom',
      form: 'Whole Pod',
      profile: 'Smoky, camphor-like, campfire resinous',
      dislikeAlt: 'Use Smoked Paprika + Green Cardamom.',
      tip: 'Crack the pod lightly before simmering in stews and braises—discard before serving.'
    }
  ],
  'Aromatic & Herbal': [
    {
      id: 'zaatar',
      name: "Za'atar",
      form: 'Herb Blend',
      profile: 'Herbal, tangy sumac, toasted sesame nuttiness',
      dislikeAlt: 'Use Dried Oregano + Thyme + Lemon Zest.',
      tip: 'Mix with olive oil to brush on flatbreads or sprinkle over labneh and roasted veggies.'
    },
    {
      id: 'herbes_de_provence',
      name: 'Herbes de Provence',
      form: 'Dried Blend',
      profile: 'Floral lavender-thyme, savory Mediterranean',
      dislikeAlt: 'Use Thyme + Rosemary + Oregano.',
      tip: 'Rub onto roast chicken, lamb, or ratatouille vegetables before roasting.'
    },
    {
      id: 'tarragon',
      name: 'Tarragon',
      form: 'Dried Leaf',
      profile: 'Sweet anise, delicate vanilla-herbal',
      dislikeAlt: 'Use Dried Basil + Fennel.',
      tip: 'Pairs effortlessly with eggs, chicken, fish, and creamy pan sauces.'
    },
    {
      id: 'marjoram',
      name: 'Marjoram',
      form: 'Dried Leaf',
      profile: 'Sweet, floral, gentler cousin of oregano',
      dislikeAlt: 'Use Dried Oregano or Thyme.',
      tip: 'Add near the end of cooking to preserve its delicate sweet-citrus aroma.'
    },
    {
      id: 'dill_weed',
      name: 'Dill Weed',
      form: 'Dried Fronds',
      profile: 'Fresh, grassy, mild lemon-anise',
      dislikeAlt: 'Use Dried Parsley + Lemon Zest.',
      tip: 'Stir into yogurt sauces, salmon glazes, cucumber salads, and new potatoes.'
    },
    {
      id: 'sage',
      name: 'Rubbed Sage',
      form: 'Dried Leaf',
      profile: 'Savory, piney, velvety peppery warmth',
      dislikeAlt: 'Use Dried Rosemary + Thyme.',
      tip: 'Bloom in browned butter for gnocchi, squash, turkey, and stuffing.'
    },
    {
      id: 'bay_leaf',
      name: 'Bay Leaves',
      form: 'Whole Leaf',
      profile: 'Subtle eucalyptus, tea-like herbal depth',
      dislikeAlt: 'Use a pinch of Dried Thyme.',
      tip: 'Simmer whole in soups, beans, and rice—remove before serving.'
    },
    {
      id: 'fenugreek_leaves',
      name: 'Kasuri Methi (Fenugreek Leaves)',
      form: 'Dried Leaf',
      profile: 'Bittersweet, savory, maple-herbal aroma',
      dislikeAlt: 'Use Dried Celery Leaf or Oregano.',
      tip: 'Crush between your palms into simmering tomato or cream curries at the finish.'
    },
    {
      id: 'lemongrass',
      name: 'Dried Lemongrass',
      form: 'Cut / Ground',
      profile: 'Bright, floral, sweet lemon-ginger',
      dislikeAlt: 'Use Lemon Zest + Ground Ginger.',
      tip: 'Steep in broths, coconut soups, and marinades for bright Southeast Asian lift.'
    }
  ],
  'Heat & Pungency': [
    {
      id: 'horseradish_powder',
      name: 'Horseradish Powder',
      form: 'Ground Root',
      profile: 'Sharp, nasal, sinus-clearing pungent heat',
      dislikeAlt: 'Use Dry Mustard Powder or Wasabi powder.',
      tip: 'Mix with cool water and let sit 5 minutes to activate its pungent enzymes before folding into sauces or rubs.'
    },
    {
      id: 'dry_mustard',
      name: 'Dry Mustard Powder',
      form: 'Ground Seed',
      profile: 'Sharp, tangy, brisk pungent warmth',
      dislikeAlt: 'Use Horseradish Powder or Black Pepper.',
      tip: 'Cold liquid unlocks its fiery bite; acidic vinegar locks in the heat.'
    },
    {
      id: 'aleppo_pepper',
      name: 'Aleppo Pepper',
      form: 'Crushed Flake',
      profile: 'Fruity, sun-dried tomato, moderate oily warmth',
      dislikeAlt: 'Use Sweet Paprika + a pinch of Cayenne.',
      tip: 'Sprinkle generously over eggs, hummus, roasted vegetables, and grilled meats.'
    },
    {
      id: 'urfa_biber',
      name: 'Urfa Biber',
      form: 'Cured Flake',
      profile: 'Smoky, raisin-like, earthy, slow-building heat',
      dislikeAlt: 'Use Smoked Paprika + Black Pepper.',
      tip: 'Cured in the sun by day and wrapped at night—magic on roasted eggplant and lamb.'
    },
    {
      id: 'gochugaru',
      name: 'Gochugaru',
      form: 'Coarse Flake',
      profile: 'Vibrant, sweet-fruity, clean medium heat',
      dislikeAlt: 'Use Aleppo Pepper or Sweet Paprika + Cayenne.',
      tip: 'Key for kimchi, spicy cucumber salads, stews, and glossy glazes.'
    },
    {
      id: 'sichuan_peppercorn',
      name: 'Sichuan Peppercorn',
      form: 'Whole Husk',
      profile: 'Citrusy, floral, electric tingling numbing sensation',
      dislikeAlt: 'Use Black Pepper + Coriander + Lemon Zest.',
      tip: 'Toast dry, discard shiny black seeds, and grind husks fresh for stir-fries.'
    },
    {
      id: 'white_pepper',
      name: 'White Pepper',
      form: 'Ground',
      profile: 'Earthy, fermented, sharp direct heat',
      dislikeAlt: 'Use Black Pepper.',
      tip: 'Ideal in light-colored cream sauces, mashed potatoes, and hot-and-sour soups.'
    },
    {
      id: 'grains_of_paradise',
      name: 'Grains of Paradise',
      form: 'Whole Seed',
      profile: 'Peppery, citrusy, subtle cardamom & ginger notes',
      dislikeAlt: 'Use Black Pepper + Cardamom.',
      tip: 'Grind in a pepper mill over grilled steak, roasted root veggies, or seafood.'
    },
    {
      id: 'ancho_chili',
      name: 'Ancho Chili Powder',
      form: 'Ground Chile',
      profile: 'Sweet, dried plum-raisin, mild smoky warmth',
      dislikeAlt: 'Use Sweet Paprika + a pinch of Cocoa Powder.',
      tip: 'Dried poblano chile—adds rich mole-like fruitiness without overwhelming heat.'
    }
  ],
  'Warm & Sweet': [
    {
      id: 'star_anise',
      name: 'Star Anise',
      form: 'Whole Pod',
      profile: 'Sweet licorice, warming, deeply aromatic',
      dislikeAlt: 'Use Fennel Seeds or Allspice.',
      tip: 'Simmer 1 whole pod in pho broth, braised meats, or spiced chai.'
    },
    {
      id: 'fennel_seeds',
      name: 'Fennel Seeds',
      form: 'Whole Seed',
      profile: 'Sweet, mild licorice, fresh herbal warmth',
      dislikeAlt: 'Use Caraway or Star Anise.',
      tip: 'Toast and crush for Italian sausage, tomato sauces, and roasted pork.'
    },
    {
      id: 'saffron',
      name: 'Saffron Threads',
      form: 'Stigma Threads',
      profile: 'Honeyed, floral, hay-like luxury & golden hue',
      dislikeAlt: 'Use a tiny pinch of Turmeric + Sweet Paprika.',
      tip: 'Steep threads in 2 Tbsp warm broth or water for 10 minutes before adding to rice or seafood.'
    },
    {
      id: 'mace',
      name: 'Ground Mace',
      form: 'Ground Aril',
      profile: 'Brighter, lighter, more citrusy cousin of nutmeg',
      dislikeAlt: 'Use Ground Nutmeg.',
      tip: 'Wonderful in custards, pound cakes, sausages, and creamy soups.'
    },
    {
      id: 'vanilla_bean',
      name: 'Vanilla Bean / Powder',
      form: 'Pod / Powder',
      profile: 'Creamy, floral, sweet balsamic warmth',
      dislikeAlt: 'Use Ground Cinnamon + Cardamom.',
      tip: 'Pairs unexpectedly well with scallops, lobster, sweet potatoes, and baking.'
    },
    {
      id: 'tonka_or_mahlab',
      name: 'Mahlab (Cherry Kernel)',
      form: 'Ground Seed',
      profile: 'Sweet almond, sour cherry, rosewater warmth',
      dislikeAlt: 'Use Almond extract + Cardamom.',
      tip: 'Traditional Mediterranean baking spice—store in the freezer to keep oils fresh.'
    },
    {
      id: 'juniper_berries',
      name: 'Juniper Berries',
      form: 'Whole Berry',
      profile: 'Crisp pine, resinous citrus, gin-like aroma',
      dislikeAlt: 'Use Dried Rosemary + Black Pepper.',
      tip: 'Crush lightly with the flat of a knife before braising cabbage, venison, or pork.'
    },
    {
      id: 'galangal',
      name: 'Galangal Powder',
      form: 'Ground Root',
      profile: 'Piney, sharp citrus-ginger, earthy warmth',
      dislikeAlt: 'Use Ground Ginger + Lemon Zest.',
      tip: 'Essential in Thai curries and tom kha soup for bright aromatic depth.'
    }
  ]
};

// --- ALL 9 EASY DIY SPICE BLENDS (FROM USER'S INFOGRAPHIC CHART) ---
const SPICE_BLENDS = [
  {
    id: 'greek',
    name: 'Greek Spice Blend',
    vibe: 'Bright • Mediterranean • Herbal',
    bestFor: ['Poultry', 'Fish', 'Veggies'],
    bestMethods: ['Grill', 'Roast', 'Pan-Sear'],
    ingredients: [
      { spiceId: 'garlic_powder', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'basil', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'oregano', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'salt', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'black_pepper', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'parsley', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'rosemary', amountTsp: 1.5, displayBase: '1½ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {},
    coachSteps: [
      {
        title: '1. Pair With Olive Oil & Lemon',
        body: 'Whisk 1 Tbsp of this blend with 2 Tbsp olive oil and fresh lemon juice for an instant marinade—acid helps tenderize chicken and fish.'
      },
      {
        title: '2. Rehydrate Before High Heat',
        body: 'Letting dried herbs sit in oil/lemon for 10 minutes softens the rosemary needles so they don’t burn on the grill.'
      }
    ]
  },
  {
    id: 'italian',
    name: 'Italian Spice Blend',
    vibe: 'Herbal • Aromatic • Hidden Warmth',
    bestFor: ['Poultry', 'Veggies', 'Beef/Beans'],
    bestMethods: ['Roast', 'Simmer/Soup', 'Pan-Sear'],
    ingredients: [
      { spiceId: 'basil', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'oregano', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'thyme', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'rosemary', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'garlic_powder', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'cinnamon', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'cayenne', amountTsp: 0.5, displayBase: '½ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {},
    coachSteps: [
      {
        title: '1. Crush Between Your Palms',
        body: 'Dried basil, oregano, and rosemary lock their oils inside brittle leaves. Rub the measured blend briskly between your palms right over the pot.'
      },
      {
        title: '2. Why Cinnamon Is In Here',
        body: 'That ½ tsp of cinnamon is an old Mediterranean secret—it tames the sharp acidity of tomatoes and adds subtle richness.'
      }
    ]
  },
  {
    id: 'lemon_pepper',
    name: 'Lemon Pepper Blend',
    vibe: 'Zesty • Crisp • Bright',
    bestFor: ['Poultry', 'Fish', 'Veggies', 'Eggs'],
    bestMethods: ['Pan-Sear', 'Roast', 'Grill'],
    ingredients: [
      { spiceId: 'lemon_zest', amountTsp: 9, displayBase: 'Zest of 3 lemons' },
      { spiceId: 'black_pepper', amountTsp: 8, displayBase: '2 Tbsp + 2 tsp' },
      { spiceId: 'salt', amountTsp: 6, displayBase: '2 Tbsp' }
    ],
    substitutes: {},
    dislikeSwaps: {},
    coachSteps: [
      {
        title: '1. Dry the Zest for Storage',
        body: 'Bake fresh lemon zest at 200°F for 20 minutes until crisp before mixing with cracked pepper and salt so it stays shelf-stable.'
      },
      {
        title: '2. Finish With Extra Brightness',
        body: 'Because citrus oils are volatile, season before cooking and add a pinch right after pulling fish or chicken off the heat.'
      }
    ]
  },
  {
    id: 'cajun',
    name: 'Cajun Spice Blend',
    vibe: 'Smoky • Bold • Savory Heat',
    bestFor: ['Poultry', 'Fish', 'Veggies'],
    bestMethods: ['Pan-Sear', 'Grill', 'Roast'],
    ingredients: [
      { spiceId: 'cumin', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'coriander', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'paprika', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'oregano', amountTsp: 3, displayBase: '1 Tbsp' },
      { spiceId: 'salt', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'black_pepper', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'cayenne', amountTsp: 0.75, displayBase: '¾ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {
      cumin: {
        replacementLabel: 'Smoked Paprika + Extra Coriander',
        ratioNote: 'Replace Cumin with equal parts Smoked Paprika & Coriander for smoky-earthy body with zero cumin musk.'
      }
    },
    coachSteps: [
      {
        title: '1. Coat with Oil First',
        body: 'Because Cajun blend is heavy in paprika and dried oregano, toss your protein or veggies in oil first so the spices toast rather than scorch directly on a dry pan.'
      },
      {
        title: '2. Medium-High, Not Smoking Hot',
        body: 'Paprika turns bitter if burned. Sear over medium-high heat for 3–4 minutes per side to build a rich mahogany crust.'
      }
    ]
  },
  {
    id: 'curry',
    name: 'Golden Curry Blend',
    vibe: 'Warm • Earthy • Fragrant',
    bestFor: ['Poultry', 'Veggies', 'Eggs', 'Fish'],
    bestMethods: ['Simmer/Soup', 'Pan-Sear', 'Roast'],
    ingredients: [
      { spiceId: 'cumin', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'coriander', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'turmeric', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'cardamom', amountTsp: 1.5, displayBase: '1½ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {
      cumin: {
        replacementLabel: 'Ground Ginger + Extra Coriander',
        ratioNote: 'Swap Cumin for Ground Ginger + extra Coriander to keep bright, warm curry complexity without cumin.'
      }
    },
    coachSteps: [
      {
        title: '1. Never Add Raw Turmeric at the End',
        body: 'Raw turmeric tastes chalky and bitter. Always cook this blend in oil, ghee, or coconut milk for 1–2 minutes to mellow its raw edge.'
      },
      {
        title: '2. Add Black Pepper',
        body: 'Grind fresh black pepper into your curry—piperine in pepper increases turmeric’s bioavailability and adds gentle back-heat.'
      }
    ]
  },
  {
    id: 'taco',
    name: 'Taco Seasoning',
    vibe: 'Earthy • Smoky • Zesty',
    bestFor: ['Beef/Beans', 'Poultry', 'Veggies'],
    bestMethods: ['Pan-Sear', 'Simmer/Soup'],
    ingredients: [
      { spiceId: 'chili_powder', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'cumin', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'onion_powder', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'garlic_powder', amountTsp: 1.5, displayBase: '1½ tsp' },
      { spiceId: 'paprika', amountTsp: 1, displayBase: '1 tsp' },
      { spiceId: 'smoked_paprika', amountTsp: 1, displayBase: '1 tsp' },
      { spiceId: 'salt', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'cayenne', amountTsp: 0.25, displayBase: '¼ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {
      cumin: {
        replacementLabel: 'Coriander + Smoked Paprika + Oregano',
        ratioNote: 'Replace Cumin with Coriander, Smoked Paprika, and a pinch of Dried Oregano for classic Tex-Mex warmth without cumin.'
      }
    },
    coachSteps: [
      {
        title: '1. Bloom After Browning',
        body: 'Brown your meat or beans first, drain excess fat, then stir in the spice blend for 45 seconds before adding a splash of water or broth.'
      },
      {
        title: '2. Finish With Parsley + Lime (No Cilantro!)',
        body: 'Top tacos with fresh flat-leaf parsley and lime juice instead of cilantro for crisp, citrusy freshness.'
      }
    ]
  },
  {
    id: 'chili',
    name: 'Chili Seasoning',
    vibe: 'Deep • Smoky • Rich Umami',
    bestFor: ['Beef/Beans', 'Poultry', 'Veggies'],
    bestMethods: ['Simmer/Soup', 'Roast'],
    ingredients: [
      { spiceId: 'chili_powder', amountTsp: 6, displayBase: '2 Tbsp' },
      { spiceId: 'cumin', amountTsp: 3, displayBase: '1 tsp' },
      { spiceId: 'coriander', amountTsp: 3, displayBase: '1 tsp' },
      { spiceId: 'cocoa_powder', amountTsp: 1, displayBase: '1 tsp' },
      { spiceId: 'garlic_powder', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'onion_powder', amountTsp: 0.25, displayBase: '¼ tsp' },
      { spiceId: 'salt', amountTsp: 0.25, displayBase: '¼ tsp' }
    ],
    substitutes: {
      cocoa_powder: {
        why: 'Unsweetened cocoa adds dark, roasted bitterness and body—giving a 30-minute chili the depth of a 4-hour simmer.',
        swap: 'Use ½ tsp instant espresso powder or a pinch of cinnamon.'
      }
    },
    dislikeSwaps: {
      cumin: {
        replacementLabel: 'Smoked Paprika + Coriander',
        ratioNote: 'Swap Cumin for Smoked Paprika + extra Coriander to preserve roasted depth.'
      }
    },
    coachSteps: [
      {
        title: '1. Toast With Aromatics',
        body: 'Add this blend right after your onions soften—cooking the spices in oil for 60 seconds unlocks fat-soluble flavor compounds.'
      },
      {
        title: '2. Simmer to Meld',
        body: 'Give the spices at least 15–20 minutes in liquid so the cocoa, coriander, and chili powder marry into one cohesive flavor.'
      }
    ]
  },
  {
    id: 'pumpkin_pie',
    name: 'Pumpkin Pie Spice Blend',
    vibe: 'Cozy • Sweet • Baking & Squash',
    bestFor: ['Veggies', 'Eggs'],
    bestMethods: ['Roast', 'Simmer/Soup'],
    ingredients: [
      { spiceId: 'cinnamon', amountTsp: 12, displayBase: '¼ cup' },
      { spiceId: 'ginger', amountTsp: 2, displayBase: '2 tsp' },
      { spiceId: 'nutmeg', amountTsp: 2, displayBase: '2 tsp' },
      { spiceId: 'allspice', amountTsp: 2, displayBase: '2 tsp' },
      { spiceId: 'clove', amountTsp: 1, displayBase: '1 tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {
      clove: {
        replacementLabel: 'Extra Allspice + Cardamom',
        ratioNote: 'Omit Cloves and bump Allspice + a pinch of Cardamom—you get all the cozy warmth without clove’s sharp eugenol bite.'
      }
    },
    coachSteps: [
      {
        title: '1. Great on Roasted Squash & Sweet Potatoes',
        body: 'Not just for pie! Toss cubed butternut squash with olive oil, salt, and ½ tsp of this clove-free blend before roasting.'
      },
      {
        title: '2. Bloom in Butter',
        body: 'Warming cinnamon, ginger, and nutmeg in melted butter unlocks sweet aromatics in 15 seconds.'
      }
    ]
  },
  {
    id: 'indian_sweet',
    name: 'Indian Sweet Spice Blend',
    vibe: 'Toasted • Aromatic • Golden',
    bestFor: ['Veggies', 'Poultry', 'Eggs'],
    bestMethods: ['Pan-Sear', 'Simmer/Soup'],
    ingredients: [
      { spiceId: 'mustard_seeds', amountTsp: 1, displayBase: '1 tsp' },
      { spiceId: 'cumin', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'turmeric', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'coriander', amountTsp: 0.5, displayBase: '½ tsp' },
      { spiceId: 'salt', amountTsp: 0.5, displayBase: '½ tsp' }
    ],
    substitutes: {},
    dislikeSwaps: {
      cumin: {
        replacementLabel: 'Coriander + Mustard Seeds',
        ratioNote: 'Double the Coriander and rely on toasted Mustard Seeds for nutty warmth without cumin.'
      }
    },
    coachSteps: [
      {
        title: '1. Temper Seeds in Hot Ghee or Oil',
        body: 'Drop mustard seeds into shimmering oil first—once they pop (15–20s), lower heat and stir in turmeric and coriander.'
      },
      {
        title: '2. Finish With Fresh Parsley & Lemon',
        body: 'Instead of traditional cilantro garnish, finish with chopped flat-leaf parsley and lemon juice.'
      }
    ]
  }
];

// --- CLEAN SINGLE SPICE SPOTLIGHTS (FILTERED BY DISLIKES) ---
const SPOTLIGHT_CANDIDATES = {
  Poultry: [
    {
      title: 'Smoked Paprika + Garlic Powder',
      spiceIds: ['smoked_paprika', 'garlic_powder'],
      headline: 'Crispy, golden skin with smoky depth—no marinade required.',
      lesson: 'Pat poultry completely dry first. Toss with 1 tsp Smoked Paprika, ½ tsp Garlic Powder, salt, and oil. Roast at 425°F so the paprika oils caramelize without burning.'
    },
    {
      title: 'Oregano + Lemon Zest + Thyme',
      spiceIds: ['oregano', 'lemon_zest', 'thyme'],
      headline: 'Bright Mediterranean herb crust that keeps poultry juicy.',
      lesson: 'Rub dried oregano and thyme between your palms, mix with lemon zest and olive oil, and roast until golden.'
    }
  ],
  Veggies: [
    {
      title: 'Oregano + Lemon Zest + Thyme',
      spiceIds: ['oregano', 'lemon_zest', 'thyme'],
      headline: 'Bright, savory herbal lift for roasted broccoli, zucchini, or carrots.',
      lesson: 'Toss vegetables with olive oil, crushed oregano, and thyme before roasting; grate fresh lemon zest on right out of the oven.'
    },
    {
      title: 'Turmeric + Ginger + Cardamom',
      spiceIds: ['turmeric', 'ginger', 'cardamom'],
      headline: 'Warm, golden spiced cauliflower or sweet potatoes—100% cumin-free.',
      lesson: 'Coriander, turmeric, and ginger create rich golden warmth without needing cumin. Roast at 425°F until edges caramelize.'
    }
  ],
  Fish: [
    {
      title: 'Turmeric + Black Pepper + Lemon',
      spiceIds: ['turmeric', 'black_pepper', 'lemon_zest'],
      headline: 'Vibrant golden crust that pairs effortlessly with flaky fish.',
      lesson: 'Rub fillets lightly with turmeric, cracked black pepper, and salt. Pan-sear in butter or olive oil for 3 minutes per side and finish with lemon.'
    },
    {
      title: 'Garlic Powder + Dried Parsley',
      spiceIds: ['garlic_powder', 'parsley'],
      headline: 'Classic clean garlic-herb butter finish for salmon or cod.',
      lesson: 'Season fillets with garlic powder and salt, sear, and baste with melted butter and parsley.'
    }
  ],
  'Beef/Beans': [
    {
      title: 'Smoked Paprika + Coriander + Oregano',
      spiceIds: ['smoked_paprika', 'coriander', 'oregano'],
      headline: 'Rich, smoky, citrusy warmth for black beans or beef—zero cumin.',
      lesson: 'Coriander and smoked paprika build a deep, savory backbone without cumin’s musky note. Bloom in pan drippings for 30 seconds before adding broth.'
    },
    {
      title: 'Chili Powder + Garlic Powder',
      spiceIds: ['chili_powder', 'garlic_powder'],
      headline: 'Deep, savory richness for hearty stews and skillet meals.',
      lesson: 'Bloom both spices in warm oil for 30 seconds before adding tomatoes or broth so they lose their raw dusty texture.'
    }
  ],
  Eggs: [
    {
      title: 'Smoked Paprika + Dried Thyme',
      spiceIds: ['smoked_paprika', 'thyme'],
      headline: 'Elevates simple scrambled eggs, frittatas, or shakshuka.',
      lesson: 'Warm the thyme in butter before pouring in eggs so the oil becomes herb-infused, then dust with smoked paprika right before serving.'
    },
    {
      title: 'Turmeric + Black Pepper',
      spiceIds: ['turmeric', 'black_pepper'],
      headline: 'Golden, anti-inflammatory savory scramble in 2 minutes.',
      lesson: 'Whisk a pinch of turmeric and cracked black pepper directly into beaten eggs with a splash of milk.'
    }
  ]
};

// --- LEARN TAB DATA ---
const TIMING_SIMULATOR = {
  whole: {
    label: 'Whole Seeds',
    examples: 'Cumin seeds, Mustard seeds, Coriander seeds',
    stages: {
      start: {
        status: 'optimal',
        title: '✅ IDEAL: Bloom in Hot Oil (30 Secs)',
        desc: 'Whole seeds need high heat and fat to crack open and release trapped essential oils. Listen for a gentle sizzle and pop—then immediately add onions or liquid so they don’t burn!'
      },
      mid: {
        status: 'meh',
        title: '⚠️ UNDER-DEVELOPED: Soft & Chewy',
        desc: 'Adding whole seeds into a watery simmer without blooming them first leaves them tough and prevents their toasted, nutty oils from infusing the dish.'
      },
      end: {
        status: 'bad',
        title: '❌ TOO LATE: Raw & Crunchy',
        desc: 'Whole seeds won’t soften at the end of cooking and will taste overwhelmingly sharp when bitten into.'
      }
    }
  },
  ground: {
    label: 'Ground Spices',
    examples: 'Paprika, Cumin powder, Turmeric, Chili powder',
    stages: {
      start: {
        status: 'caution',
        title: '⚡ CAUTION: 15-Second Bloom Only',
        desc: 'Because ground spices have huge surface area, they burn in seconds on dry heat. Stir into warm oil with aromatics for just 15–20 seconds before adding liquid.'
      },
      mid: {
        status: 'optimal',
        title: '✅ IDEAL: Simmer & Meld',
        desc: 'Ground spices disperse evenly into sauces, soups, and stews—giving them 10–20 minutes of gentle heat removes raw chalkiness (especially turmeric & chili powder).'
      },
      end: {
        status: 'meh',
        title: '⚠️ CHALKY: Raw Spice Texture',
        desc: 'Stirring raw ground spices in at the very end can leave a dusty mouthfeel. Exception: a tiny pinch of cinnamon or cayenne for a quick finish.'
      }
    }
  },
  herbs: {
    label: 'Dried Herbs',
    examples: 'Oregano, Thyme, Rosemary, Dried Basil',
    stages: {
      start: {
        status: 'optimal',
        title: '✅ IDEAL: Crush & Infuse Early',
        desc: 'Dried herbs are dehydrated leaves—they need time, moisture, and fat to rehydrate. Rub them between your palms as you add them early in cooking.'
      },
      mid: {
        status: 'optimal',
        title: '✅ GREAT: Slow Simmer Release',
        desc: 'Hearty dried herbs like thyme, oregano, and rosemary steadily release flavor into soups and roasts over 20+ minutes without turning bitter.'
      },
      end: {
        status: 'bad',
        title: '❌ TOO LATE: Brittle & Hay-Like',
        desc: 'Unlike fresh herbs (which go on at the end), dried herbs added at the last second stay dry, poky, and haven’t released their oils.'
      }
    }
  }
};

const FLAVOR_PAIRS = [
  {
    id: 'coriander-paprika',
    a: 'Coriander',
    b: 'Smoked Paprika',
    spiceIds: ['coriander', 'smoked_paprika'],
    title: 'The Cumin-Free Backbone',
    science: 'Coriander seed delivers bright citrusy linalool while smoked paprika provides deep wood-fired warmth—giving you full taco/Cajun body with zero cumin.',
    dishes: 'Tacos, roasted carrots, black beans, Cajun rubs'
  },
  {
    id: 'turmeric-pepper',
    a: 'Turmeric',
    b: 'Black Pepper',
    spiceIds: ['turmeric', 'black_pepper'],
    title: 'Bioavailability Power Couple',
    science: 'Piperine in black pepper boosts curcumin absorption from turmeric by up to 2,000% while adding sharp back-palate heat to balance turmeric’s earthy bitterness.',
    dishes: 'Golden milk, scrambled eggs, lentil dal, roasted cauliflower'
  },
  {
    id: 'cinnamon-allspice',
    a: 'Cinnamon',
    b: 'Allspice',
    spiceIds: ['cinnamon', 'allspice'],
    title: 'Clove-Free Cozy Warmth',
    science: 'Allspice berries naturally echo cinnamon, nutmeg, and gentle pepper without the sharp, numbing eugenol spike of cloves.',
    dishes: 'Pumpkin pie, roasted squash, spiced apples, stews'
  },
  {
    id: 'parsley-lemon',
    a: 'Parsley',
    b: 'Lemon Zest',
    spiceIds: ['parsley', 'lemon_zest'],
    title: 'The Cilantro Alternative',
    science: 'For people who taste soap in cilantro aldehydes, flat-leaf parsley + fresh citrus zest replicates the exact bright, green herbal lift.',
    dishes: 'Tacos, curries, grain bowls, grilled fish'
  },
  {
    id: 'cumin-coriander',
    a: 'Cumin',
    b: 'Coriander',
    spiceIds: ['cumin', 'coriander'],
    title: 'Traditional Earthy Duo',
    science: 'Cumin brings heavy, earthy cuminaldehyde while coriander lifts it—if you dislike cumin, double the coriander and add smoked paprika instead.',
    dishes: 'Traditional curries, hummus, chili'
  }
];

const FIX_MY_DISH_GUIDE = [
  {
    id: 'flat',
    symptom: 'Tastes flat or "missing something"',
    icon: Sparkles,
    color: 'text-amber-600 bg-amber-50 border-amber-200',
    fixTitle: 'Add Acid or Salt (Not More Spice!)',
    action: 'Squeeze ½ lemon, add 1 tsp apple cider vinegar, or a pinch of salt.',
    why: 'Spices provide aroma, not brightness. Acid wakes up taste buds and makes existing spices pop immediately.'
  },
  {
    id: 'spicy',
    symptom: 'Too spicy / overwhelming heat',
    icon: Flame,
    color: 'text-red-600 bg-red-50 border-red-200',
    fixTitle: 'Dilute With Fat, Dairy, or Sweetness',
    action: 'Stir in yogurt, coconut milk, butter, olive oil, or ½ tsp honey.',
    why: 'Capsaicin (the heat molecule in cayenne/chili) is fat-soluble—dairy casein and fats wash it off your tongue receptors.'
  },
  {
    id: 'bitter',
    symptom: 'Tastes bitter or slightly scorched',
    icon: AlertTriangle,
    color: 'text-orange-700 bg-orange-50 border-orange-200',
    fixTitle: 'Counteract With Salt + Pinch of Sugar',
    action: 'Add a tiny pinch of salt, a touch of sweetness, or creamy dairy.',
    why: 'If paprika or garlic burned, transfer food to a clean pan first. Salt biologically blocks bitter receptors on the tongue.'
  },
  {
    id: 'heavy',
    symptom: 'Too earthy, heavy, or muddy',
    icon: Wind,
    color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    fixTitle: 'Lift With Citrus Zest or Fresh Herbs',
    action: 'Grate fresh lemon/lime zest over the top or add fresh cilantro/parsley.',
    why: 'Heavy base spices (cumin, turmeric, chili) need volatile top-note aromatics at the very end to feel balanced.'
  }
];

// --- HELPER: FORMAT SCALED MEASUREMENTS ---
function formatScaledAmount(baseTsp, multiplier) {
  const totalTsp = baseTsp * multiplier;
  if (totalTsp >= 3) {
    const tbsp = totalTsp / 3;
    if (Number.isInteger(tbsp)) return `${tbsp} Tbsp`;
    if (Math.abs(tbsp - 1.5) < 0.05) return `1½ Tbsp`;
    if (Math.abs(tbsp - 2.5) < 0.05) return `2½ Tbsp`;
    return `${tbsp.toFixed(1)} Tbsp`;
  }
  if (Math.abs(totalTsp - 0.125) < 0.03) return '⅛ tsp';
  if (Math.abs(totalTsp - 0.25) < 0.03) return '¼ tsp';
  if (Math.abs(totalTsp - 0.5) < 0.04) return '½ tsp';
  if (Math.abs(totalTsp - 0.75) < 0.04) return '¾ tsp';
  if (Math.abs(totalTsp - 1.5) < 0.05) return '1½ tsp';
  if (Number.isInteger(totalTsp)) return `${totalTsp} tsp`;
  return `${totalTsp.toFixed(1)} tsp`;
}

// --- CUSTOM COBALT LINE ART ICONS FOR SPICE FAMILIES ---
function RoleLineIcon({ role, className = 'w-4 h-4' }) {
  switch (role) {
    case 'Earthy & Base':
      // Delicate line drawing of a turmeric/ginger rhizome root & seed pod
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M5 17c-1.5-1.5-1.5-4 0-5.5l4.5-4.5c1.5-1.5 4-1.5 5.5 0 .8.8 1.2 1.9 1.1 3 .9-.1 1.9.2 2.6.9 1.3 1.3 1.3 3.4 0 4.7l-3.2 3.2c-1.5 1.5-4 1.5-5.5 0-.6-.6-1-1.3-1.1-2.1-.9.3-1.9.1-2.6-.6L5 17z" />
          <path d="M8.5 10.5c1 .5 2 .5 3 0" />
          <path d="M12.5 14.5c1 .5 2 .5 3 0" />
          <path d="M4 18.5L2.5 20" />
        </svg>
      );
    case 'Aromatic & Herbal':
      // Botanical line drawing of an oregano / rosemary sprig
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M4 20C9 15 14 10 20 4" />
          <path d="M9 15c-2.5-.5-4-2-4-4.5 2.5 0 4 1.5 4.5 4" />
          <path d="M13 11c-2.5-.5-4-2-4-4.5 2.5 0 4 1.5 4.5 4" />
          <path d="M10.5 13.5c.5 2.5 2 4 4.5 4 0-2.5-1.5-4-4-4.5" />
          <path d="M14.5 9.5c.5 2.5 2 4 4.5 4 0-2.5-1.5-4-4-4.5" />
        </svg>
      );
    case 'Heat & Pungency':
      // Elegant line drawing of a slender chili pepper & cracked peppercorns
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M16.5 6.5c1.5-1.5 3.5-1.5 4.5-.5" />
          <path d="M14.5 6.5c1-.8 2.5-.6 3.3.3.9.9 1.1 2.3.3 3.3-2.5 4.5-7.5 8.4-13.6 8.9-.6 0-.9-.6-.6-1.1 2.2-3.5 5.4-7.9 10.6-11.4z" />
          <circle cx="17.5" cy="16.5" r="1.3" />
          <circle cx="14" cy="19.2" r="1" />
        </svg>
      );
    case 'Warm & Sweet':
    default:
      // Botanical line drawing of a star anise pod & cinnamon quill
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M12 3l1.9 4.6 4.9-.8-2.6 4.2 3.8 3.2-4.9.6.4 4.9-3.5-3.5-3.5 3.5.4-4.9-4.9-.6 3.8-3.2-2.6-4.2 4.9.8L12 3z" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
  }
}

// --- CUSTOM COBALT LINE ART ICONS FOR COOKING BASES ---
function BaseIcon({ base, className = 'w-6 h-6' }) {
  switch (base) {
    case 'Poultry':
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M24 10.5l2 1.5-2.7 1.2c-.4 4.4-3.8 7.4-8.3 7.4h-2.5C7 20.6 3.9 16.7 3 11.3c2.2.7 4.1 2 5.6 3.4-1.1-1.7-1.6-3.5-1.4-5.4 2.4 1.4 4.3 2.8 6.5 3.1 1.7.2 2.7-.6 3.3-2.4a3.7 3.7 0 0 1 7 .5Z" />
          <path d="M17.8 8.7c-.8-1.4-.9-3.3.3-3.5.7-.1 1.2.5 1.5 1.4.3-1.3 1.3-2 2-1.6.7.4.5 1.5.1 2.4M12 15.8c1.3 1.8 4 2 6 .3M12.5 20.6l-.7 3h2.7m2.2-3 .8 3H20" />
          <circle cx="21.2" cy="10.6" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'Veggies':
      // Botanical line art of a heirloom carrot & leafy greens
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M18.5 9.5c2.2 2.2 2.2 5.2-1.8 9.2L7.5 23l4.3-9.2c4-4 7-4 6.7-4.3z" />
          <path d="M18.5 9.5c.8-2.5 2.5-4 4.5-4.5" />
          <path d="M18.5 9.5c.2-2.8-1-4.8-2.8-5.5" />
          <path d="M18.5 9.5c2.8-.2 4.8 1 5.5 2.8" />
          <path d="M13 14.5l1.8 1.8" />
          <path d="M10.5 18l1.4 1.4" />
        </svg>
      );
    case 'Fish':
      // Mediterranean Aegean fish line drawing
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M22 14c-3.5-4.5-8.5-6-13.5-3.5L4 7.5v13l4.5-3c5 2.5 10 1 13.5-3.5z" />
          <circle cx="17.5" cy="13.2" r="1" fill="currentColor" />
          <path d="M14.5 10.5c-.8 2.2-.8 4.8 0 7" />
          <path d="M11.5 12.2c.6.8.6 2.8 0 3.6" />
        </svg>
      );
    case 'Beef/Beans':
      // Hearty skillet steak & legume bean pod illustration
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M6.5 13.5c0-4.2 3.8-7 8.5-7 3.8 0 6.5 2 6.5 4.8 0 2.2-1.6 3.5-2.5 4.7-.8 1.1-.5 3.5-3.5 4.5-4.5 1.5-9-2.2-9-7z" />
          <circle cx="12.5" cy="11.5" r="1.4" />
          <path d="M15.5 14.5c1.2-.5 2.4-.2 3 .6" />
          <path d="M9.5 15.5c1.5.8 3.2.8 4.5 0" />
        </svg>
      );
    case 'Eggs':
    default:
      // Sunny-side skillet egg illustration
      return (
        <svg
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M14 5.5c4.5 0 8.5 3.2 8.5 7.8 0 4.8-3.4 9.2-8.5 9.2-4.8 0-8.5-4-8.5-9 0-4.8 3.8-8 8.5-8z" />
          <circle cx="14" cy="14.2" r="3.4" />
          <path d="M12.8 13c.4-.5 1-.7 1.6-.6" />
        </svg>
      );
  }
}

function BaseWash() {
  const washId = useId();

  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="base-wash">
      <defs>
        <radialGradient id={washId} cx="65%" cy="30%" r="76%">
          <stop offset="0%" stopColor="var(--wash-light, #DFEEF8)" />
          <stop offset="63%" stopColor="var(--wash-mid, #BFDCEF)" />
          <stop offset="100%" stopColor="var(--wash-edge, #9DC6E6)" stopOpacity="0.67" />
        </radialGradient>
      </defs>
      <path fill={`url(#${washId})`} d="M45 5C55 2 61 7 70 8c8 1 12 7 16 14 5 8 11 14 10 26-1 8-5 13-5 21 0 9-9 12-15 18-7 7-16 6-23 8-9 3-16-1-23-3-10-2-16-8-19-16-3-7-8-13-7-22 1-8 0-15 4-22 4-6 6-15 13-19 8-5 16-7 24-8Z" />
      <path fill="var(--wash-layer, #83B6DB)" opacity="0.28" d="M11 37c5-13 10-21 24-24 12-3 19 4 29 3 5-1 13 2 16 7-9-4-16 2-25 3-9 1-16-4-24 0-11 5-7 14-13 22-3 4-5 2-7-1-1-3-1-7 0-10Z" />
      <path fill="var(--wash-shadow, #78ADD4)" opacity="0.31" d="M9 57c7 10 12 12 22 15 9 2 12 11 24 10 9-1 14-8 23-10 5-1 8-7 12-11-1 12-9 18-16 24-6 5-16 7-23 8-9 1-17-5-23-7-9-2-12-10-15-16-3-4-5-9-4-13Z" />
      <path className="base-wash-outline" fill="none" stroke="#3679AD" strokeWidth="1.5" d="M44 8c11-3 18 2 25 3 9 1 12 8 17 15 5 8 8 14 7 23-1 7-5 13-5 20-1 7-8 11-14 16-6 6-15 5-22 7-9 2-15-2-22-4-8-2-14-6-17-14-3-7-7-13-6-21 1-8 0-14 5-21 4-7 6-13 12-17s13-6 20-7Z" />
    </svg>
  );
}

// --- REUSABLE BOLD SPICE JAR ICON ---
function SpiceJarIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Screw Cap */}
      <rect x="7" y="2.5" width="10" height="3.5" rx="1" fill="currentColor" />
      {/* Jar Shoulders & Apothecary Body */}
      <path d="M8 6h8l1.5 2.5v10.5A2.5 2.5 0 0 1 15 21.5H9A2.5 2.5 0 0 1 6.5 19V8.5L8 6z" />
      {/* Crisp Editorial Label Band */}
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="15.5" x2="13.5" y2="15.5" />
    </svg>
  );
}

function SpiceRackIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {[2, 12].map((row) => (
          <g key={row} transform={`translate(0 ${row})`}>
            {[3, 10, 17].map((column) => (
              <path
                key={column}
                transform={`translate(${column} 0)`}
                d="M.6 0h4.8v1.7H.6z M1 1.7 0 3.2v3.6c0 .7.5 1.2 1.2 1.2h3.6c.7 0 1.2-.5 1.2-1.2V3.2L5 1.7 M1.9 5.2h2.2"
              />
            ))}
            <path d="M1 8h22" />
          </g>
        ))}
      </g>
    </svg>
  );
}

// --- FAMILY BADGE: COLORED CIRCLE + COBALT BOTANICAL LINE DRAWING ---
const SPICE_FAMILY_COLORS = {
  'Earthy & Base': '[--spice-family-bg:#F7EAD7] [--spice-family-edge:#E6CEAC]',
  'Aromatic & Herbal': '[--spice-family-bg:#E3F3EA] [--spice-family-edge:#BFE0CE]',
  'Heat & Pungency': '[--spice-family-bg:#FBE8E4] [--spice-family-edge:#F0C8C0]',
  'Warm & Sweet': '[--spice-family-bg:#FDF1D6] [--spice-family-edge:#F0DA9E]'
};

function getSpiceFamilyColors(role) {
  const colors = SPICE_FAMILY_COLORS[role] || '[--spice-family-bg:#EBF3FB] [--spice-family-edge:#C7D7EA]';
  return `${colors} border-(--spice-family-edge)`;
}

function SpiceFamilyBadge({ role, size = 'sm' }) {
  const circleBg = `bg-(--spice-family-bg) ${getSpiceFamilyColors(role)}`;
  const dimensions =
    size === 'xs'
      ? 'w-5 h-5'
      : size === 'lg'
      ? 'w-16 h-16'
      : size === 'md'
      ? 'w-8 h-8'
      : 'w-6 h-6';
  const iconSize =
    size === 'xs'
      ? 'w-3 h-3'
      : size === 'lg'
      ? 'w-9 h-9'
      : size === 'md'
      ? 'w-[18px] h-[18px]'
      : 'w-3.5 h-3.5';

  return (
    <span
      title={role}
      className={`inline-flex items-center justify-center rounded-full border shrink-0 text-[#0B58A8] ${circleBg} ${dimensions}`}
    >
      <RoleLineIcon role={role} className={iconSize} />
    </span>
  );
}

const ROLE_DESCRIPTIONS = {
  'Earthy & Base':
    'The grounding backbone of a dish—these roots, seeds, and dried peppers build savory depth, warm color, and body.',
  'Aromatic & Herbal':
    'Fragrant leaves and bright citrus peels that bring lift, freshness, and volatile top-note perfume to food.',
  'Heat & Pungency':
    'Capsaicin-rich peppers and sharp seeds that awaken the palate with direct warmth, bite, and back-heat.',
  'Warm & Sweet':
    'Cozy bark, berries, and pods that add roundness, sweet aroma, and gentle complexity to savory and sweet dishes alike.'
};

const SPICE_TRIVIA = {
  smoked_paprika:
    'In Spain’s La Vera valley, ripe red peppers are slowly smoked over oak fires for up to two weeks before stone-grinding—giving Pimentón its unmistakable campfire aroma.',
  paprika:
    'Paprika is made from dried, sweet red peppers and is naturally packed with carotenoids—meaning its vibrant crimson pigment dissolves best in warm oil or butter, not water.',
  garlic_powder:
    'Dehydrating fresh garlic cloves transforms alliin into concentrated savory sweetness, allowing it to toast evenly in dry rubs without scorching like minced raw garlic.',
  cumin:
    'Cumin seeds were found inside 4,000-year-old Syrian archaeological sites and ancient Egyptian tombs—its earthy aroma comes from an essential oil called cuminaldehyde.',
  coriander:
    'Though harvested from the exact same plant as cilantro, coriander seeds contain linalool—giving them a warm, toasted orange-peel aroma with zero soapy notes.',
  turmeric:
    'A cousin of ginger, turmeric owes its brilliant golden hue to curcumin—which becomes up to 2,000% more bioavailable when paired with a pinch of black pepper.',
  onion_powder:
    'Just one tablespoon of onion powder packs the concentrated savory sweetness of an entire medium yellow onion, making it essential for dry spice rubs.',
  oregano:
    'Unlike delicate herbs like basil, oregano actually intensifies when dried because drying concentrates carvacrol, its signature peppery Mediterranean oil.',
  basil:
    'Sweet basil belongs to the mint family (Lamiaceae), which explains its subtle cooling, anise-like undertone when simmered in tomato sauces.',
  thyme:
    'Ancient Greeks burned bundles of thyme as temple incense—the name comes from the Greek word "thymos," meaning courage and aromatic smoke.',
  rosemary:
    'Rosemary’s name comes from the Latin "ros marinus" ("dew of the sea") because wild bushes thrive along windy Mediterranean coastal cliffs.',
  parsley:
    'Rich in chlorophyll and bright grassy terpenes, dried parsley acts as a clean herbal bridge that softens heavy garlic and roasted meats.',
  cilantro:
    'Roughly 10–14% of people carry an olfactory receptor gene (OR6A2) that detects natural aldehydes in cilantro leaves as soapy—making parsley + lime the ideal swap.',
  cayenne:
    'Named after the port city of Cayenne in French Guiana, cayenne delivers pure, clean capsaicin heat without altering the underlying flavor of a sauce.',
  black_pepper:
    'Once called "black gold" and used as currency in the ancient world, black pepper’s bite comes from piperine rather than capsaicin.',
  chili_powder:
    'Commercial chili powder was invented in Texas in the 1890s as a shortcut blend of dried ancho/pasilla chiles, oregano, and garlic.',
  lemon_zest:
    'All of a lemon’s fragrant limonene essential oils live in the thin yellow outer flavedo—leaving the spongy white pith behind avoids bitterness.',
  cinnamon:
    'True cinnamon is harvested from the inner bark of evergreen trees; as the thin strips dry, they naturally curl into tight quills.',
  ginger:
    'Drying fresh ginger converts gingerol into shogaol, shifting its flavor from sharp and juicy to deeply warming and peppery-sweet.',
  clove:
    'Cloves are unopened pink flower buds picked by hand before blooming—up to 85% of their essential oil is eugenol, giving them intense numbing sweetness.',
  allspice:
    'Not a blend at all! Allspice is a single dried berry from Jamaica that naturally tastes like cinnamon, nutmeg, and black pepper combined.',
  nutmeg:
    'Nutmeg and mace come from the exact same tropical fruit—nutmeg is the inner seed kernel, while lacy red mace wraps around its shell.',
  cocoa_powder:
    'Roasted cacao beans share over 600 aromatic compounds with roasted meats and coffee, which is why unsweetened cocoa deepens savory chili.',
  cardamom:
    'Known as the "Queen of Spices," cardamom seeds lose their floral eucalyptus aroma rapidly once ground—so small, fresh batches pack the biggest punch.',
  mustard_seeds:
    'Dry mustard seeds have almost no aroma until cracked, tempered in hot oil, or mixed with cool liquid, which triggers enzymes that release pungent heat.',
  salt:
    'Salt doesn’t just make food taste salty—sodium ions actively suppress bitterness receptors on the tongue while amplifying sweet and savory aromas.'
};

const SPICE_AFFINITIES = {
  smoked_paprika: {
    pairings: ['Garlic Powder', 'Dried Thyme', 'Lemon Zest', 'Unsweetened Cocoa'],
    foods: 'Roast chicken, crispy potatoes, black beans, deviled eggs, and dark chocolate brownies'
  },
  paprika: {
    pairings: ['Garlic Powder', 'Dried Oregano', 'Black Pepper', 'Ground Caraway'],
    foods: 'Goulash, roasted cauliflower, shrimp, scrambled eggs, and warm hummus'
  },
  garlic_powder: {
    pairings: ['Smoked Paprika', 'Dried Oregano', 'Black Pepper', 'Ground Ginger'],
    foods: 'Roasted broccoli, pan-seared salmon, popcorn, garlic bread, and lentil soup'
  },
  cumin: {
    pairings: ['Coriander', 'Turmeric', 'Cayenne Pepper', 'Ground Cinnamon'],
    foods: 'Black beans, roasted carrots, lamb skewers, guacamole, and spiced yogurt'
  },
  coriander: {
    pairings: ['Smoked Paprika', 'Ground Ginger', 'Black Pepper', 'Cardamom'],
    foods: 'Grilled fish, roasted sweet potatoes, pickled cucumbers, shortbread, and citrus salads'
  },
  turmeric: {
    pairings: ['Black Pepper', 'Ground Ginger', 'Cardamom', 'Dried Thyme'],
    foods: 'Cauliflower, scrambled eggs, chicken soup, coconut rice, and warm oat lattes'
  },
  onion_powder: {
    pairings: ['Garlic Powder', 'Dried Thyme', 'Black Pepper', 'Dry Mustard Powder'],
    foods: 'Burgers, roasted green beans, mashed potatoes, savory biscuits, and ranch dip'
  },
  oregano: {
    pairings: ['Garlic Powder', 'Lemon Zest', 'Smoked Paprika', 'Black Pepper'],
    foods: 'Tomato sauce, grilled chicken, feta cheese, roasted zucchini, and white bean stew'
  },
  basil: {
    pairings: ['Dried Oregano', 'Garlic Powder', 'Lemon Zest', 'Ground Cinnamon'],
    foods: 'Tomato soup, mozzarella, grilled peaches, summer squash, and strawberry compote'
  },
  thyme: {
    pairings: ['Lemon Zest', 'Black Pepper', 'Garlic Powder', 'Ground Nutmeg'],
    foods: 'Roast poultry, sautéed mushrooms, lentils, roasted pears, and goat cheese'
  },
  rosemary: {
    pairings: ['Garlic Powder', 'Black Pepper', 'Lemon Zest', 'Ground Allspice'],
    foods: 'Focaccia, roasted potatoes, lamb chops, white beans, and grapefruit sorbet'
  },
  parsley: {
    pairings: ['Lemon Zest', 'Garlic Powder', 'Black Pepper', 'Dried Basil'],
    foods: 'Garlic butter shrimp, tabbouleh, omelet, boiled new potatoes, and chimichurri'
  },
  cilantro: {
    pairings: ['Coriander', 'Cayenne Pepper', 'Ground Ginger', 'Garlic Powder'],
    foods: 'Street tacos, coconut curry, ceviche, mango salsa, and charred corn'
  },
  cayenne: {
    pairings: ['Smoked Paprika', 'Ground Cinnamon', 'Lemon Zest', 'Unsweetened Cocoa'],
    foods: 'Chili, mac & cheese, roasted chickpeas, mango slices, and hot chocolate'
  },
  black_pepper: {
    pairings: ['Turmeric', 'Lemon Zest', 'Dried Thyme', 'Cardamom'],
    foods: 'Steak, cacio e pepe pasta, roasted asparagus, fresh strawberries, and pineapple'
  },
  chili_powder: {
    pairings: ['Garlic Powder', 'Dried Oregano', 'Unsweetened Cocoa', 'Ground Cinnamon'],
    foods: 'Beef chili, roasted corn, black bean burgers, sweet potato fries, and spiced nuts'
  },
  lemon_zest: {
    pairings: ['Dried Thyme', 'Black Pepper', 'Coriander', 'Cardamom'],
    foods: 'Pan-seared cod, asparagus, ricotta toast, olive oil cake, and roasted chicken'
  },
  cinnamon: {
    pairings: ['Cardamom', 'Black Pepper', 'Dried Oregano', 'Smoked Paprika'],
    foods: 'Oatmeal, braised beef, roasted butternut squash, tomato ragù, and spiced coffee'
  },
  ginger: {
    pairings: ['Turmeric', 'Garlic Powder', 'Cardamom', 'Cayenne Pepper'],
    foods: 'Stir-fried greens, glazed salmon, carrot soup, gingerbread, and poached pears'
  },
  clove: {
    pairings: ['Ground Cinnamon', 'Black Pepper', 'Dried Thyme', 'Lemon Zest'],
    foods: 'Glazed ham, mulled cider, beef stock, pumpkin bread, and pickled beets'
  },
  allspice: {
    pairings: ['Ground Cinnamon', 'Black Pepper', 'Dried Thyme', 'Garlic Powder'],
    foods: 'Jerk chicken, Swedish meatballs, roasted squash, apple crisp, and braised cabbage'
  },
  nutmeg: {
    pairings: ['Black Pepper', 'Dried Thyme', 'Ground Cinnamon', 'Cayenne Pepper'],
    foods: 'Creamed spinach, béchamel sauce, mashed sweet potatoes, eggnog, and ricotta ravioli'
  },
  cocoa_powder: {
    pairings: ['Chili Powder', 'Ground Cinnamon', 'Cayenne Pepper', 'Black Pepper'],
    foods: 'Three-bean chili, mole sauce, beef short ribs, espresso rub, and oatmeal'
  },
  cardamom: {
    pairings: ['Turmeric', 'Black Pepper', 'Ground Ginger', 'Lemon Zest'],
    foods: 'Rice pudding, lamb curry, roasted carrots, morning buns, and iced coffee'
  },
  mustard_seeds: {
    pairings: ['Turmeric', 'Coriander', 'Black Pepper', 'Dried Thyme'],
    foods: 'Roasted cabbage, potato salad, salmon fillets, pickled vegetables, and lentil dal'
  },
  salt: {
    pairings: ['Black Pepper', 'Lemon Zest', 'Smoked Paprika', 'Dried Rosemary'],
    foods: 'Every savory dish, dark chocolate bark, sliced watermelon, and salted caramel'
  },
  horseradish_powder: {
    pairings: ['Black Pepper', 'Dried Dill', 'Garlic Powder', 'Smoked Paprika'],
    foods: 'Roast beef, deviled eggs, beet salad, cocktail sauce, and mashed potatoes'
  }
};

const ROLE_DEFAULT_AFFINITIES = {
  'Earthy & Base': {
    pairings: ['Black Pepper', 'Lemon Zest', 'Dried Thyme', 'Ground Ginger'],
    foods: 'Roasted root vegetables, braised beans, grilled meats, grain bowls, and savory yogurt dips'
  },
  'Aromatic & Herbal': {
    pairings: ['Garlic Powder', 'Lemon Zest', 'Black Pepper', 'Smoked Paprika'],
    foods: 'Roast chicken, olive oil vinaigrettes, seared fish, tomato sauces, and soft cheeses'
  },
  'Heat & Pungency': {
    pairings: ['Smoked Paprika', 'Ground Cinnamon', 'Lemon Zest', 'Coriander'],
    foods: 'Skillet proteins, creamy sauces, roasted brassicas, citrus fruit, and dark chocolate'
  },
  'Warm & Sweet': {
    pairings: ['Black Pepper', 'Cardamom', 'Dried Thyme', 'Smoked Paprika'],
    foods: 'Roasted squash, slow-braised meats, spiced oatmeal, baked fruit, and morning coffee'
  }
};

export default function App() {
  // Navigation & Overlays
  const [activeTab, setActiveTab] = useState('cook'); // 'cook' | 'rack' | 'learn'
  const [selectedBlend, setSelectedBlend] = useState(null);
  const [inspectedSpice, setInspectedSpice] = useState(null);
  const ingredientInfoTrigger = useRef(null);
  const closeInspectedSpice = () => {
    setInspectedSpice(null);
    ingredientInfoTrigger.current?.focus();
    ingredientInfoTrigger.current = null;
  };
  const [showFixModal, setShowFixModal] = useState(false);
  const [expandedFixId, setExpandedFixId] = useState('flat');
  const [showScanModal, setShowScanModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // 5-Character Cloud Rack Key & Sync State
  const [rackCode, setRackCode] = useState(() => getInitialRackCode());
  const [codeInput, setCodeInput] = useState('');
  const [syncStatus, setSyncStatus] = useState('connecting'); // 'connecting' | 'synced' | 'saving'
  const skipNextWriteRef = useRef(false);
  const hasLoadedRemoteRef = useRef(false);

  // Shared Pantry State
  const [spices, setSpices] = useState(INITIAL_SPICES);
  const [groceryList, setGroceryList] = useState([]);

  // 1. Load the 5-Character Rack Record from Netlify Blobs (with localStorage mirror)
  useEffect(() => {
    if (!rackCode) return;
    let isCancelled = false;
    setSyncStatus('connecting');
    hasLoadedRemoteRef.current = false;

    const applyRackData = (data) => {
      skipNextWriteRef.current = true;
      setSpices(data.spices);
      const avoidedIds = new Set(
        data.spices.filter((spice) => spice.disliked).map((spice) => spice.id)
      );
      setGroceryList(
        Array.isArray(data.groceryList)
          ? data.groceryList.filter((id) => !avoidedIds.has(id))
          : []
      );
    };

    const loadRackFromBlobs = async () => {
      try {
        const res = await fetch(`${RACK_API_ENDPOINT}?code=${encodeURIComponent(rackCode)}`);
        if (isCancelled) return;

        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.spices)) {
            applyRackData(data);
            try {
              localStorage.setItem(
                `${LOCAL_RACK_STORAGE_PREFIX}${rackCode}`,
                JSON.stringify(data)
              );
            } catch {
              // Ignore storage quota issues
            }
            hasLoadedRemoteRef.current = true;
            setSyncStatus('synced');
            return;
          }
        }

        // Check localStorage backup if remote 404s
        try {
          const cached = localStorage.getItem(`${LOCAL_RACK_STORAGE_PREFIX}${rackCode}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && Array.isArray(parsed.spices)) {
              applyRackData(parsed);
            }
          }
        } catch {
          // Ignore malformed local cache
        }

        // Initialize the record in Netlify Blobs
        hasLoadedRemoteRef.current = true;
        await fetch(`${RACK_API_ENDPOINT}?code=${encodeURIComponent(rackCode)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            rackCode,
            spices,
            groceryList,
            updatedAt: Date.now()
          })
        });
        if (!isCancelled) setSyncStatus('synced');
      } catch {
        // Fallback to localStorage if cross-origin/network blocks the Netlify call
        try {
          const cached = localStorage.getItem(`${LOCAL_RACK_STORAGE_PREFIX}${rackCode}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && Array.isArray(parsed.spices)) {
              applyRackData(parsed);
            }
          }
        } catch {
          // Ignore malformed local cache
        }
        if (!isCancelled) {
          hasLoadedRemoteRef.current = true;
          setSyncStatus('synced');
        }
      }
    };

    loadRackFromBlobs();
    return () => {
      isCancelled = true;
    };
  }, [rackCode]);

  // 2. Persist Local Changes to Netlify Blobs & localStorage whenever Spices or Grocery List change
  useEffect(() => {
    if (!rackCode || !hasLoadedRemoteRef.current) return;
    if (skipNextWriteRef.current) {
      skipNextWriteRef.current = false;
      return;
    }

    const payload = {
      rackCode,
      spices,
      groceryList,
      updatedAt: Date.now()
    };

    try {
      localStorage.setItem(`${LOCAL_RACK_STORAGE_PREFIX}${rackCode}`, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }

    setSyncStatus('saving');
    const timer = setTimeout(async () => {
      try {
        await fetch(`${RACK_API_ENDPOINT}?code=${encodeURIComponent(rackCode)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch {
        // Safe fallback if running offline or CORS-restricted
      } finally {
        setSyncStatus('synced');
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [spices, groceryList, rackCode]);

  // Helper to switch or create a 5-character rack key and update URL parameter
  const applyRackCode = (nextCodeRaw) => {
    const cleaned = nextCodeRaw.trim().toUpperCase();
    if (!/^[A-Z0-9]{5}$/.test(cleaned)) {
      triggerToast('Please enter a valid 5-character rack code');
      return;
    }
    setRackCode(cleaned);
    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('rack', cleaned);
      window.history.replaceState({}, '', nextUrl.toString());
    } catch {
      // Ignore if running inside restricted iframe
    }
    setShowSyncModal(false);
    triggerToast(`Connected to Rack #${cleaned}`);
  };

  // Cook Tab Filters
  const [selectedProtein, setSelectedProtein] = useState('Poultry');
  const [selectedMethod, setSelectedMethod] = useState('Roast');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubId, setExpandedSubId] = useState(null);
  const [showAvoidedBlends, setShowAvoidedBlends] = useState(false);
  const [showCompareGuide, setShowCompareGuide] = useState(false);

  // Blend Detail Modal State
  const [scaleMode, setScaleMode] = useState('meal'); // 'meal' (0.25x) | 'jar' (0.5x) | 'batch' (1x)
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [swappedInModal, setSwappedInModal] = useState({}); // { [spiceId]: true }

  // Rack Tab Filters
  const [rackFilter, setRackFilter] = useState('all'); // 'all' | 'disliked' | 'low' | 'stale'
  const [rackSearchQuery, setRackSearchQuery] = useState('');
  const [visibleRoles, setVisibleRoles] = useState({});
  const scrollContainerRef = React.useRef(null);
  const roleSectionRefs = React.useRef({});

  // Calculate realistic shelf-life potency (%) based on spice form & age
  const getPotency = (spice) => {
    if (!spice.owned || spice.disliked) return 0;
    const isWhole =
      spice.form.toLowerCase().includes('whole') ||
      spice.form.toLowerCase().includes('seed') ||
      spice.form.toLowerCase().includes('crystal');
    // Whole spices hold peak oils ~24 months; ground/dried herbs fade faster (~12 months)
    const shelfLifeMonths = isWhole ? 24 : 12;
    const rawPct = Math.round(100 - (spice.monthsOld / shelfLifeMonths) * 65);
    return Math.max(20, Math.min(100, rawPct));
  };

  // Learn Tab State
  const [simCategory, setSimCategory] = useState('whole');
  const [simStage, setSimStage] = useState('start');
  const [selectedPairId, setSelectedPairId] = useState('coriander-paprika');
  const [selectedLearnRole, setSelectedLearnRole] = useState('Earthy & Base');

  // Helper to show temporary iOS toast banner
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Fast lookup map for spices by ID
  const spiceMap = useMemo(() => {
    const map = {};
    spices.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, [spices]);

  // Compute Unlocked vs Almost Unlocked Blends dynamically from user's pantry AND dislikes!
  const { cleanUnlockedBlends, cleanAlmostBlends, avoidedBlends } = useMemo(() => {
    const cleanUnlocked = [];
    const cleanAlmost = [];
    const avoided = [];

    SPICE_BLENDS.forEach((blend) => {
      // Filter by search query if typed
      if (
        searchQuery.trim() &&
        !blend.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !blend.vibe.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !blend.ingredients.some((i) =>
          spiceMap[i.spiceId]?.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      ) {
        return;
      }

      const dislikedItems = blend.ingredients.filter((ing) => spiceMap[ing.spiceId]?.disliked);
      const missing = blend.ingredients.filter(
        (ing) => !spiceMap[ing.spiceId]?.owned && !spiceMap[ing.spiceId]?.disliked
      );
      const enriched = {
        ...blend,
        dislikedItems,
        missing,
        ownedCount: blend.ingredients.filter((ing) => spiceMap[ing.spiceId]?.owned).length,
        totalCount: blend.ingredients.length,
        matchesContext:
          blend.bestFor.includes(selectedProtein) || blend.bestMethods.includes(selectedMethod)
      };

      if (dislikedItems.length > 0) {
        avoided.push(enriched);
      } else if (missing.length === 0) {
        cleanUnlocked.push(enriched);
      } else {
        cleanAlmost.push(enriched);
      }
    });

    // Sort context-matching blends to top
    cleanUnlocked.sort((a, b) => (b.matchesContext ? 1 : 0) - (a.matchesContext ? 1 : 0));
    cleanAlmost.sort((a, b) => a.missing.length - b.missing.length);
    avoided.sort((a, b) => (b.matchesContext ? 1 : 0) - (a.matchesContext ? 1 : 0));

    return {
      cleanUnlockedBlends: cleanUnlocked,
      cleanAlmostBlends: cleanAlmost,
      avoidedBlends: avoided
    };
  }, [spices, spiceMap, searchQuery, selectedProtein, selectedMethod]);

  // Pantry actions
  const toggleSpiceOwned = (id) => {
    setSpices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextOwned = !s.owned;
        triggerToast(nextOwned ? `Added ${s.name} to your rack` : `Removed ${s.name} from rack`);
        return {
          ...s,
          owned: nextOwned,
          lowFlag: false,
          monthsOld: nextOwned ? (s.monthsOld > 0 ? s.monthsOld : 1) : 0
        };
      })
    );
  };

  const toggleLowFlag = (id) => {
    setSpices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextLow = !s.lowFlag;
        triggerToast(
          nextLow
            ? `Flagged ${s.name} as running low`
            : `Cleared low-jar flag for ${s.name}`
        );
        return { ...s, lowFlag: nextLow };
      })
    );
  };

  const toggleSpiceDisliked = (id) => {
    if (!spiceMap[id]?.disliked) {
      setGroceryList((prev) => prev.filter((item) => item !== id));
    }
    setSpices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextDisliked = !s.disliked;
        triggerToast(
          nextDisliked
            ? `Marked ${s.name} as Disliked — hidden from suggestions`
            : `Removed ${s.name} from Dislikes`
        );
        return {
          ...s,
          disliked: nextDisliked
        };
      })
    );
  };

  const restockSpice = (id) => {
    setSpices((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, owned: true, lowFlag: false, monthsOld: 0 } : s
      )
    );
    setGroceryList((prev) => prev.filter((item) => item !== id));
    triggerToast(`Restocked ${spiceMap[id]?.name} — 100% peak potency!`);
  };

  const toggleGroceryItem = (id) => {
    if (spiceMap[id]?.disliked) return;
    const exists = groceryList.includes(id);
    if (exists) {
      setGroceryList((prev) => prev.filter((i) => i !== id));
      triggerToast(`Removed ${spiceMap[id]?.name} from grocery list`);
    } else {
      setGroceryList((prev) => [...prev, id]);
      triggerToast(`Added ${spiceMap[id]?.name} to grocery list`);
    }
  };

  // Promote a specialty/exotic spice from the compact family list into the user's active rack
  const promoteExoticSpice = (role, exoticItem) => {
    setSpices((prev) => {
      const existing = prev.find((s) => s.id === exoticItem.id);
      if (existing) {
        return prev.map((s) =>
          s.id === exoticItem.id
            ? { ...s, owned: true, disliked: false, monthsOld: s.monthsOld || 1 }
            : s
        );
      }
      return [
        ...prev,
        {
          id: exoticItem.id,
          name: exoticItem.name,
          form: exoticItem.form,
          role,
          owned: true,
          disliked: false,
          isSpecialty: true,
          stock: 85,
          monthsOld: 1,
          profile: exoticItem.profile,
          dislikeAlt: exoticItem.dislikeAlt,
          tip: exoticItem.tip
        }
      ];
    });
    triggerToast(`Added ${exoticItem.name} to ${role}`);
  };

  const handleMarkCooked = (blend) => {
    setSelectedBlend(null);
    triggerToast(`Cooked with ${blend.name}!`);
  };

  const openBlendModal = (blend) => {
    setSelectedBlend(blend);
    setScaleMode('meal');
    setCheckedIngredients({});
    setSwappedInModal({});
  };

  const scaleMultiplier = scaleMode === 'meal' ? 0.25 : scaleMode === 'jar' ? 0.5 : 1;

  // Filtered spices for "My Rack"
  const displayedSpices = useMemo(() => {
    const q = rackSearchQuery.trim().toLowerCase();
    return spices.filter((s) => {
      if (q) {
        const matchesText =
          s.name.toLowerCase().includes(q) ||
          s.profile.toLowerCase().includes(q) ||
          s.role.toLowerCase().includes(q);
        if (!matchesText) return false;
      }
      if (rackFilter === 'disliked') return s.disliked;
      if (rackFilter === 'tobuy') return groceryList.includes(s.id);
      if (rackFilter === 'low') return s.owned && !s.disliked && Boolean(s.lowFlag);
      if (rackFilter === 'stale') return s.owned && !s.disliked && getPotency(s) <= 55;
      return true;
    });
  }, [spices, rackFilter, rackSearchQuery, groceryList]);

  const ownedCount = useMemo(
    () => spices.filter((s) => s.owned && !s.disliked).length,
    [spices]
  );

  const dislikedSpices = useMemo(
    () => spices.filter((s) => s.disliked),
    [spices]
  );

  const lowOrStaleCount = useMemo(
    () =>
      spices.filter(
        (s) => s.owned && !s.disliked && (Boolean(s.lowFlag) || getPotency(s) <= 55)
      ).length,
    [spices]
  );

  const activeRackRoles = useMemo(() => {
    const roles = ['Earthy & Base', 'Aromatic & Herbal', 'Heat & Pungency', 'Warm & Sweet'];
    return roles.filter((role) => {
      const hasMain = displayedSpices.some((s) => s.role === role);
      const q = rackSearchQuery.trim().toLowerCase();
      const hasExotic =
        rackFilter === 'all' &&
        (EXOTIC_SPICE_CATALOG[role] || []).some(
          (ex) =>
            !spiceMap[ex.id] &&
            (!q || ex.name.toLowerCase().includes(q) || ex.profile.toLowerCase().includes(q))
        );
      return hasMain || hasExotic;
    });
  }, [displayedSpices, rackFilter, rackSearchQuery, spiceMap]);

  const scrollToRole = (role) => {
    const el = roleSectionRefs.current[role];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Pick a clean Single Spice Spotlight that contains ZERO disliked spices,
  // OR dynamically build a 2-Jar Pair when the user types a spice in searchQuery
  const spotlight = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    if (q) {
      // Find a spice matching the user's search query (preferring non-disliked, owned spices)
      const matchingSpices = spices.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().replace(/_/g, ' ').includes(q)
      );
      const targetSpice =
        matchingSpices.find((s) => !s.disliked && s.owned) ||
        matchingSpices.find((s) => !s.disliked) ||
        matchingSpices[0];

      if (targetSpice) {
        // 1. Check predefined SPOTLIGHT_CANDIDATES across all bases for a clean pairing containing targetSpice
        const allCandidates = Object.values(SPOTLIGHT_CANDIDATES).flat();
        const candidateMatch = allCandidates.find(
          (cand) =>
            cand.spiceIds.includes(targetSpice.id) &&
            !cand.spiceIds.some((id) => id !== targetSpice.id && spiceMap[id]?.disliked)
        );
        if (candidateMatch) {
          return {
            ...candidateMatch,
            isSearchDriven: true,
            searchedSpiceId: targetSpice.id,
            searchedSpiceName: targetSpice.name
          };
        }

        // 2. Otherwise build a pairing using SPICE_AFFINITIES or complementary role spices
        const affinity =
          SPICE_AFFINITIES[targetSpice.id] ||
          ROLE_DEFAULT_AFFINITIES[targetSpice.role] ||
          ROLE_DEFAULT_AFFINITIES['Earthy & Base'];

        const partnerSpice =
          affinity.pairings
            .map((pairName) =>
              spices.find(
                (s) =>
                  s.name.toLowerCase() === pairName.toLowerCase() &&
                  s.id !== targetSpice.id &&
                  !s.disliked
              )
            )
            .find(Boolean) ||
          spices.find(
            (s) => s.id !== targetSpice.id && !s.disliked && s.owned && s.role !== targetSpice.role
          ) ||
          spiceMap['black_pepper'];

        const pairIds = partnerSpice
          ? [targetSpice.id, partnerSpice.id]
          : [targetSpice.id];

        return {
          title: pairIds.map((id) => spiceMap[id]?.name || id).join(' + '),
          spiceIds: pairIds,
          headline: `Quick 2-jar pairing built around ${targetSpice.name}${
            partnerSpice ? ` & ${partnerSpice.name}` : ''
          }.`,
          lesson: `${targetSpice.tip} Works especially well with ${affinity.foods.toLowerCase()}.`,
          isSearchDriven: true,
          searchedSpiceId: targetSpice.id,
          searchedSpiceName: targetSpice.name
        };
      }
    }

    const candidates = SPOTLIGHT_CANDIDATES[selectedProtein] || SPOTLIGHT_CANDIDATES.Poultry;
    const cleanMatch = candidates.find(
      (cand) => !cand.spiceIds.some((id) => spiceMap[id]?.disliked)
    );
    return (
      cleanMatch || {
        title: 'Garlic Powder + Black Pepper + Lemon',
        spiceIds: ['garlic_powder', 'black_pepper', 'lemon_zest'],
        headline: 'Clean, bright foundational seasoning tailored to your palate.',
        lesson:
          'Season evenly with garlic powder and freshly cracked pepper, then finish with bright citrus zest.'
      }
    );
  }, [selectedProtein, spiceMap, searchQuery, spices]);

  const activePair = FLAVOR_PAIRS.find((p) => p.id === selectedPairId) || FLAVOR_PAIRS[0];
  const simData = TIMING_SIMULATOR[simCategory].stages[simStage];
  const activeRoleSpices = useMemo(
    () => spices.filter((s) => s.role === selectedLearnRole && !s.disliked),
    [spices, selectedLearnRole]
  );

  return (
    <div className="min-h-screen w-full bg-[#F9F8F4] font-sans text-[#082447] flex flex-col">
      <style>{SPICECRAFT_WASH_CSS}</style>

      {/* STICKY RESPONSIVE WEB TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-30 bg-[#F9F8F4]/95 backdrop-blur-md border-b border-[#C7D7EA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => setActiveTab('cook')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0B58A8] text-white flex items-center justify-center shadow-2xs group-hover:bg-[#09488A] transition">
              <SpiceJarIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-[0.12em] uppercase text-[#082447] leading-none">
                SpiceCraft
              </span>
              <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0B58A8] mt-1">
                The Culinary Compendium
              </span>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden sm:flex items-center gap-1.5 bg-white border border-[#D4DFEC] p-1 rounded-xl shadow-2xs">
            {[
              { id: 'cook', label: 'What to Cook', icon: Flame },
              { id: 'rack', label: 'My Spice Rack', icon: SpiceRackIcon, badge: ownedCount },
              { id: 'learn', label: 'Spice Academy', icon: BookOpen }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                    isActive
                      ? 'bg-[#0B58A8] text-white shadow-2xs'
                      : 'text-[#4E6480] hover:text-[#082447] hover:bg-[#F4F8FD]'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Icon className={tab.id === 'rack' ? 'w-5 h-5' : 'w-4 h-4'} />
                    {tab.badge !== undefined && (
                      <span
                        className={`absolute -top-2 -right-2.5 text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center leading-none tabular-nums shadow-2xs ${
                          isActive
                            ? 'bg-white text-[#0B58A8] ring-1 ring-[#0B58A8]'
                            : 'bg-[#0B58A8] text-white ring-1 ring-white'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Utility Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCodeInput(rackCode);
                setShowSyncModal(true);
              }}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F4F8FD] text-[#082447] border border-[#0B58A8]/50 px-3 py-2 rounded-xl text-xs font-bold tracking-wider transition"
              title="Share or switch your 5-character cloud rack code"
            >
              <Link2 className="w-3.5 h-3.5 text-[#0B58A8]" />
              <span>#{rackCode}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  syncStatus === 'synced' ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('rack');
                setRackFilter('tobuy');
              }}
              aria-label={`To Buy: ${groceryList.length}`}
              className="hidden md:inline-flex items-center gap-1.5 bg-white hover:bg-[#F4F8FD] text-[#082447] border border-[#D4DFEC] px-3 py-2 rounded-xl text-xs font-semibold transition"
            >
              <ShoppingBag aria-hidden="true" className="w-5 h-5 text-[#0B58A8]" />
              <span className="tabular-nums">{groceryList.length}</span>
            </button>
          </div>
        </div>

        {/* PINNED TOP STACK BAR FOR SCROLLED-PAST FLAVOR FAMILIES (MY RACK VIEW) */}
        {activeTab === 'rack' &&
          activeRackRoles.some((role) => visibleRoles[role] === 'past') && (
            <div className="bg-[#F9F8F4]/98 backdrop-blur-md border-t border-[#0B58A8] shadow-[0_4px_14px_rgba(8,36,71,0.08)] divide-y divide-[#D4DFEC]">
              <div className="max-w-5xl mx-auto">
                {activeRackRoles
                  .filter((role) => visibleRoles[role] === 'past')
                  .map((role) => {
                    const roleSpices = displayedSpices.filter((s) => s.role === role);
                    const activeInRole = roleSpices.filter((s) => s.owned && !s.disliked).length;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => scrollToRole(role)}
                        className="w-full flex items-center justify-between px-4 sm:px-6 py-1.5 text-left hover:bg-[#EBF3FB] active:bg-[#DCEAF8] transition"
                      >
                        <div className="flex items-center gap-2">
                          <RoleLineIcon role={role} className="w-4 h-4 text-[#0B58A8] shrink-0" />
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                            {role}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#4E6480]">
                          <span>
                            {activeInRole}/{roleSpices.length}
                          </span>
                          <span className="text-[#0B58A8] font-bold">↑</span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}
      </header>

      {/* TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm animate-fade-in">
          <div className="bg-[#082447] text-[#F9F8F4] text-xs font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 border border-[#0B58A8]">
            <CheckCircle2 className="w-4 h-4 text-[#63A4E8] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* MAIN RESPONSIVE WEB CONTENT CONTAINER */}
      <main
        ref={scrollContainerRef}
        className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-28 sm:pb-14"
      >
          {/* ========================================================= */}
          {/* TAB 1: COOK (PAIRING & BLEND DISCOVERY)                   */}
          {/* ========================================================= */}
          {activeTab === 'cook' && (
            <div className="space-y-6">
              {/* Editorial Masthead Header */}
              <div className="flex items-center justify-between border-b-2 border-[#0B58A8] pb-3.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0B58A8]">
                    THE SPICE COMPENDIUM
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-normal tracking-[0.06em] uppercase text-[#082447] mt-0.5">
                    What to Cook
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveTab('rack');
                      setRackFilter('disliked');
                    }}
                    className="flex items-center gap-1.5 bg-white hover:bg-[#FFF5F5] text-[#B83227] border border-[#D4DFEC] px-3 py-1.5 rounded-lg text-xs font-semibold transition active:scale-95"
                    title="View & edit avoided spices"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>Avoiding {dislikedSpices.length}</span>
                  </button>
                </div>
              </div>

              {/* Search & Cooking Context Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Controls & 2-Jar Pair Spotlight */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#6B829E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search blends, oregano, lemon, smoky..."
                      className="w-full bg-white border border-[#C7D7EA] rounded-xl pl-9 pr-8 py-2.5 text-xs text-[#082447] placeholder-[#7B91AC] focus:outline-none focus:border-[#0B58A8]"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B829E]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Quick Dish & Method Filter Pills */}
                  <div
                    className={`space-y-3 rounded-xl transition ${
                      spotlight.isSearchDriven
                        ? 'bg-[#F4F6F9]/80 border border-dashed border-[#C7D7EA] p-3 opacity-60'
                        : ''
                    }`}
                  >
                    {spotlight.isSearchDriven && (
                      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-[#4E6480] pb-1 border-b border-[#DCE6F2]">
                        <span>
                          Base & Heat filters paused while searching{' '}
                          <strong className="text-orange-800 bg-orange-100 px-1.5 py-0.5 rounded">
                            {spotlight.searchedSpiceName}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="text-[#0B58A8] font-bold uppercase tracking-wider hover:underline shrink-0"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B829E]">
                          Choose Your Base
                        </span>
                        <span className="text-[10px] font-semibold text-[#0B58A8]">
                          {spotlight.isSearchDriven ? 'Ignored in search' : selectedProtein}
                        </span>
                      </div>
                      <div className="grid grid-cols-5 justify-items-center gap-1.5">
                        {[
                          { id: 'Poultry', label: 'Poultry' },
                          { id: 'Veggies', label: 'Veggies' },
                          { id: 'Fish', label: 'Fish' },
                          { id: 'Beef/Beans', label: 'Beef/Bean' },
                          { id: 'Eggs', label: 'Eggs' }
                        ].map((item) => {
                          const isSelected = selectedProtein === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedProtein(item.id)}
                              aria-pressed={isSelected}
                              className="base-choice relative flex aspect-square w-full max-w-[5.5rem] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full text-[#0B58A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B58A8] motion-safe:transition-transform motion-safe:active:scale-95"
                            >
                              <BaseWash />
                              <span aria-hidden="true" className="relative">
                                <BaseIcon base={item.id} className="size-7 sm:size-8" />
                              </span>
                              <span className="relative whitespace-nowrap text-[10px] font-bold leading-none tracking-tight text-[#082447]">
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B829E] mr-1 shrink-0">
                        Heat:
                      </span>
                      {['Roast', 'Pan-Sear', 'Simmer/Soup', 'Grill'].map((method) => (
                        <button
                          key={method}
                          onClick={() => setSelectedMethod(method)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium shrink-0 transition ${
                            !spotlight.isSearchDriven && selectedMethod === method
                              ? 'bg-[#082447] text-white shadow-2xs'
                              : 'bg-white text-[#2A4365] border border-[#D4DFEC] hover:border-[#0B58A8]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SINGLE SPICE SPOTLIGHT — INSPIRED BY PHAIDON GREECE BOOK COVER */}
                  <div className="bg-white border-[3px] border-[#0B58A8] p-1.5 shadow-[0_10px_25px_-8px_rgba(11,88,168,0.2)] relative">
                    <div className="border-[1.5px] border-[#0B58A8]/70 bg-gradient-to-b from-[#F4F8FD] to-[#FFFFFF] p-4 relative overflow-hidden">
                      {/* Top Header: Clean Text Label & Method */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                          {spotlight.isSearchDriven ? '2-JAR PAIR • SEARCH MATCH' : '2-JAR PAIR'}
                        </span>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 border ${
                            spotlight.isSearchDriven
                              ? 'text-orange-900 bg-orange-100/80 border-orange-300'
                              : 'text-[#4E6480] border-[#C7D7EA]'
                          }`}
                        >
                          {spotlight.isSearchDriven ? 'Any Heat' : selectedMethod}
                        </span>
                      </div>

                      {/* Individual Jar Chips with Family Circle Emblem */}
                      <div className="flex flex-wrap items-center justify-center gap-1.5 py-2 my-1 border-y border-[#0B58A8]/25">
                        {spotlight.spiceIds.map((id, index) => {
                          const sp = spiceMap[id];
                          const isSearchedMatch =
                            spotlight.isSearchDriven && spotlight.searchedSpiceId === id;
                          return (
                            <React.Fragment key={id}>
                              <button
                                type="button"
                                onClick={() => sp && setInspectedSpice(sp)}
                                className={`inline-flex items-center gap-1.5 active:scale-95 border pl-1.5 pr-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-2xs transition cursor-pointer ${
                                  isSearchedMatch
                                    ? 'bg-orange-100/90 hover:bg-orange-200/80 border-orange-400 text-orange-950'
                                    : 'bg-white hover:bg-[#EBF3FB] border-[#0B58A8] text-[#0B58A8]'
                                }`}
                                title={`Tap to inspect ${sp?.name || id}`}
                              >
                                <SpiceFamilyBadge role={sp?.role} size="xs" />
                                <span>{sp?.name || id}</span>
                              </button>
                              {index < spotlight.spiceIds.length - 1 && (
                                <span className="text-xs font-bold text-[#0B58A8]">+</span>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>

                      <p className="text-xs text-[#2A4365] mt-2 mb-2.5 leading-relaxed text-center">
                        {spotlight.headline}
                      </p>
                      <div className="bg-[#EBF3FB]/80 border-l-[3px] border-[#0B58A8] p-2.5 text-[11px] text-[#082447] leading-relaxed">
                        <span className="font-bold uppercase tracking-wider text-[#0B58A8] text-[10px]">
                          Technique •{' '}
                        </span>
                        {spotlight.lesson}
                      </div>
                    </div>
                  </div>

                  {/* INTERACTIVE DECISION HELPER: SIMPLE PAIR VS. MULTI-SPICE BLEND */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowCompareGuide((prev) => !prev)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-white hover:bg-[#F4F8FD] border border-[#C7D7EA] rounded-xl text-[11px] transition"
                    >
                      <span className="flex items-center gap-1.5 font-semibold text-[#082447]">
                        <HelpCircle className="w-3.5 h-3.5 text-[#0B58A8]" />
                        <span>When to use a 2-Jar Pair vs. a Full Blend?</span>
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B58A8]">
                        {showCompareGuide ? 'Hide' : 'Guide'}
                      </span>
                    </button>

                    {showCompareGuide && (
                      <div className="mt-2 bg-white border border-[#0B58A8] rounded-xl p-3 grid grid-cols-2 gap-2.5 text-[11px] shadow-2xs">
                        <div className="bg-[#F4F8FD] border border-[#C7D7EA] rounded-lg p-2.5 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#0B58A8]">
                            2–3 Jar Pairing
                          </p>
                          <p className="font-semibold text-[#082447]">Clarity & Speed</p>
                          <p className="text-[#4E6480] leading-snug">
                            Best when you want to learn what each spice tastes like, let fresh ingredients shine, or season dinner in 30 seconds.
                          </p>
                        </div>
                        <div className="bg-[#F9F8F4] border border-[#D4DFEC] rounded-lg p-2.5 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#082447]">
                            4–8 Jar Blend
                          </p>
                          <p className="font-semibold text-[#082447]">Layered Depth</p>
                          <p className="text-[#4E6480] leading-snug">
                            Best for bold regional profiles (Greek, Cajun, Curry) where base, herbal, and heat notes build complexity.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Complex DIY Blends & Almost Unlocked */}
                <div className="lg:col-span-7 space-y-5">
                  {/* UNLOCKED DIY BLENDS (Dislike-Free & 100% Owned!) */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#082447] flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-[#0B58A8]" />
                        Complex DIY Blends ({cleanUnlockedBlends.length})
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#6B829E]">
                        <SpiceJarIcon className="w-3 h-3 text-[#0B58A8]" />
                        4–8 Jars • Palate Safe
                      </span>
                    </div>

                    {cleanUnlockedBlends.length === 0 ? (
                      <div className="bg-white border border-[#D4DFEC] rounded-xl p-4 text-center">
                        <p className="text-xs text-[#4E6480]">
                          No dislike-free blends unlocked yet. Check <strong>My Spice Rack</strong> or tap below to adapt blends with smart swaps!
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                        {cleanUnlockedBlends.map((blend) => {
                          const q = searchQuery.trim().toLowerCase();
                          const orderedIngredients = q
                            ? [...blend.ingredients].sort((a, b) => {
                                const aMatch = spiceMap[a.spiceId]?.name
                                  .toLowerCase()
                                  .includes(q)
                                  ? 1
                                  : 0;
                                const bMatch = spiceMap[b.spiceId]?.name
                                  .toLowerCase()
                                  .includes(q)
                                  ? 1
                                  : 0;
                                return bMatch - aMatch;
                              })
                            : blend.ingredients;
                          const previewIngredients = orderedIngredients.slice(0, 4);

                          return (
                            <div
                              key={blend.id}
                              onClick={() => openBlendModal(blend)}
                              className="bg-white border border-[#C7D7EA] hover:border-[#0B58A8] border-l-[4px] border-l-[#0B58A8] rounded-xl p-3.5 shadow-2xs transition cursor-pointer active:scale-[0.99] flex flex-col justify-between"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#0B58A8] bg-[#EBF3FB] px-2 py-0.5 rounded">
                                      <SpiceJarIcon className="w-3 h-3 text-[#0B58A8]" />
                                      {blend.ownedCount}/{blend.totalCount} Owned
                                    </span>
                                    {blend.matchesContext && !q && (
                                      <span className="text-[10px] font-semibold text-[#082447] bg-[#F2F6FA] border border-[#D4DFEC] px-2 py-0.5 rounded">
                                        For {selectedProtein}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="text-sm font-bold tracking-wide text-[#082447] mt-1">
                                    {blend.name}
                                  </h4>
                                  <p className="text-[11px] text-[#4E6480]">{blend.vibe}</p>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center shrink-0">
                                  <ChevronRight className="w-4 h-4 text-[#0B58A8]" />
                                </div>
                              </div>

                              <div className="mt-2.5 pt-2 border-t border-[#EBF0F5] flex items-center justify-between text-[11px]">
                                <span className="text-[#4E6480] truncate pr-2">
                                  {previewIngredients.map((i, idx) => {
                                    const spName = spiceMap[i.spiceId]?.name || '';
                                    const isMatchedSpice =
                                      q.length > 0 && spName.toLowerCase().includes(q);
                                    return (
                                      <React.Fragment key={i.spiceId}>
                                        <span
                                          className={
                                            isMatchedSpice
                                              ? 'bg-orange-100/90 text-orange-950 font-semibold px-1.5 py-0.5 rounded'
                                              : ''
                                          }
                                        >
                                          {spName}
                                        </span>
                                        {idx < previewIngredients.length - 1 ? ', ' : ''}
                                      </React.Fragment>
                                    );
                                  })}
                                  {blend.ingredients.length > 4 ? '...' : ''}
                                </span>
                                <span className="font-bold uppercase tracking-wider text-[10px] text-[#0B58A8] shrink-0">
                                  Scale & Mix →
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* ALMOST UNLOCKED BLENDS (Clean of Dislikes, Missing 1-2 Ingredients) */}
                  {cleanAlmostBlends.length > 0 && (
                    <div className="pt-1">
                      <div className="flex items-center justify-between mb-2.5">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#082447] flex items-center gap-1.5">
                          <span className="w-2 h-2 border border-[#0B58A8]" />
                          Almost Unlocked ({cleanAlmostBlends.length})
                        </h3>
                        <span className="text-[10px] uppercase tracking-wider text-[#6B829E]">
                          1–2 Away
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                        {cleanAlmostBlends.map((blend) => {
                          const missingItem = blend.missing[0];
                          const missingSpice = spiceMap[missingItem.spiceId];
                          const subInfo = blend.substitutes?.[missingItem.spiceId];
                          const isExpanded = expandedSubId === blend.id;

                          return (
                            <div
                              key={blend.id}
                              className="bg-white border border-[#D4DFEC] rounded-xl p-3.5 shadow-2xs"
                            >
                              <div
                                onClick={() => openBlendModal(blend)}
                                className="flex items-start justify-between cursor-pointer"
                              >
                                <div>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#2B6CB0] bg-[#F0F6FC] px-2 py-0.5 rounded">
                                    {blend.ownedCount}/{blend.totalCount} Owned • Missing{' '}
                                    {blend.missing.length}
                                  </span>
                                  <h4 className="text-sm font-bold text-[#082447] mt-1">
                                    {blend.name}
                                  </h4>
                                  <p className="text-[11px] text-[#0B58A8] font-medium mt-0.5">
                                    Missing: {missingSpice?.name}
                                    {blend.missing.length > 1
                                      ? ` + ${blend.missing.length - 1} more`
                                      : ''}
                                  </p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-[#6B829E] mt-1" />
                              </div>

                              {/* Substitute Education Drawer */}
                              <div className="mt-2.5 pt-2 border-t border-[#EBF0F5] flex items-center justify-between gap-2">
                                {subInfo ? (
                                  <button
                                    onClick={() =>
                                      setExpandedSubId(isExpanded ? null : blend.id)
                                    }
                                    className="text-[11px] font-semibold text-[#082447] bg-[#F4F8FD] hover:bg-[#E6F0FA] border border-[#C7D7EA] px-2.5 py-1 rounded-lg flex items-center gap-1 transition"
                                  >
                                    <Info className="w-3 h-3 text-[#0B58A8]" />
                                    <span>
                                      {isExpanded ? 'Hide Substitute' : 'Why & Substitute'}
                                    </span>
                                  </button>
                                ) : (
                                  <span className="text-[11px] text-[#6B829E]">
                                    Tap to view ratio
                                  </span>
                                )}

                                <button
                                  onClick={() => toggleGroceryItem(missingItem.spiceId)}
                                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg transition ${
                                    groceryList.includes(missingItem.spiceId)
                                      ? 'bg-[#082447] text-white'
                                      : 'bg-[#EBF3FB] text-[#0B58A8]'
                                  }`}
                                >
                                  {groceryList.includes(missingItem.spiceId)
                                    ? '✓ On List'
                                    : `+ List (${missingSpice?.name.split(' ')[0]})`}
                                </button>
                              </div>

                              {isExpanded && subInfo && (
                                <div className="mt-2.5 bg-[#F4F8FD] border border-[#C7D7EA] rounded-lg p-2.5 text-[11px] space-y-1.5">
                                  <p className="text-[#2A4365]">
                                    <strong className="text-[#082447]">Why it’s there:</strong>{' '}
                                    {subInfo.why}
                                  </p>
                                  <p className="text-[#0B58A8]">
                                    <strong>Smart Swap:</strong> {subInfo.swap}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* HIDDEN BLENDS CONTAINING DISLIKED SPICES (TOGGLEABLE WITH SWAP COACH) */}
                  {avoidedBlends.length > 0 && (
                    <div className="pt-1">
                      <button
                        onClick={() => setShowAvoidedBlends((prev) => !prev)}
                        className="w-full bg-[#F1F5F9] hover:bg-[#E6EEF7] border border-[#C7D7EA] rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs transition"
                      >
                        <div className="flex items-center gap-2 text-[#2A4365]">
                          {showAvoidedBlends ? (
                            <EyeOff className="w-4 h-4 text-[#B83227]" />
                          ) : (
                            <Eye className="w-4 h-4 text-[#B83227]" />
                          )}
                          <span className="font-semibold">
                            {showAvoidedBlends ? 'Hide' : 'Show'} {avoidedBlends.length} blends with avoided spices
                          </span>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B83227] bg-white px-2 py-0.5 rounded border border-[#E2C2C0]">
                          Swap Mode
                        </span>
                      </button>

                      {showAvoidedBlends && (
                        <div className="mt-2.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                          {avoidedBlends.map((blend) => {
                            const dislikedNames = blend.dislikedItems
                              .map((d) => spiceMap[d.spiceId]?.name)
                              .join(', ');

                            return (
                              <div
                                key={blend.id}
                                onClick={() => openBlendModal(blend)}
                                className="bg-white border border-[#E8C5C3] hover:border-[#B83227] rounded-xl p-3.5 shadow-2xs transition cursor-pointer"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#B83227] bg-[#FFF5F5] px-2 py-0.5 rounded">
                                      <Ban className="w-2.5 h-2.5" /> Contains {dislikedNames} • Tap to Swap
                                    </span>
                                    <h4 className="text-sm font-bold text-[#082447] mt-1">
                                      {blend.name}
                                    </h4>
                                    <p className="text-[11px] text-[#4E6480]">{blend.vibe}</p>
                                  </div>
                                  <div className="w-8 h-8 rounded-lg bg-[#FFF5F5] flex items-center justify-center shrink-0">
                                    <ArrowLeftRight className="w-3.5 h-3.5 text-[#B83227]" />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Active Taste Filter Pill Bar */}
                  {dislikedSpices.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between bg-white border border-[#D4DFEC] rounded-xl px-3.5 py-2.5 text-[11px]">
                        <div className="flex items-center gap-1.5 truncate pr-2">
                          <Ban className="w-3.5 h-3.5 text-[#B83227] shrink-0" />
                          <span className="text-[#4E6480] truncate">
                            Avoiding:{' '}
                            <strong className="text-[#082447]">
                              {dislikedSpices.map((s) => s.name.split(' ')[0]).join(', ')}
                            </strong>
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setActiveTab('rack');
                            setRackFilter('disliked');
                          }}
                          className="text-[#0B58A8] font-bold uppercase tracking-wider text-[10px] shrink-0 hover:underline"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: MY RACK (INVENTORY, DISLIKES & FLAVOR ROLES)       */}
          {/* ========================================================= */}
          {activeTab === 'rack' && (
            <div className="space-y-4">
              {/* Editorial Header */}
              <div className="flex items-center justify-between border-b-2 border-[#0B58A8] pb-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-normal tracking-[0.06em] uppercase text-[#082447]">
                    My Spice Rack
                  </h1>
                </div>
                <button
                  onClick={() => setShowScanModal(true)}
                  className="flex items-center gap-1.5 bg-[#0B58A8] hover:bg-[#09488A] text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-2xs active:scale-95 transition"
                >
                  <Camera className="w-3.5 h-3.5 text-white" />
                  <span>Quick Edit</span>
                </button>
              </div>

              {/* Search & Filter Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                {/* Search Bar to Locate or Promote Any Spice */}
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-[#6B829E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={rackSearchQuery}
                    onChange={(e) => setRackSearchQuery(e.target.value)}
                    placeholder="Search rack or specialty spices (e.g. horseradish)..."
                    className="w-full bg-white border border-[#C7D7EA] rounded-xl pl-9 pr-8 py-2.5 text-xs text-[#082447] placeholder-[#7B91AC] focus:outline-none focus:border-[#0B58A8]"
                  />
                  {rackSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setRackSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B829E]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Filter Pills (Wrapped, Including To Buy & Dislikes) */}
                <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: `All (${ownedCount})` },
                    { id: 'tobuy', label: `To Buy (${groceryList.length})` },
                    { id: 'disliked', label: `Dislikes (${dislikedSpices.length})` },
                    { id: 'stale', label: 'Fading Potency' },
                    { id: 'low', label: 'Flagged Low' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setRackFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        rackFilter === tab.id
                          ? tab.id === 'disliked'
                            ? 'bg-[#B83227] text-white shadow-2xs'
                            : 'bg-[#0B58A8] text-white shadow-2xs'
                          : 'bg-white text-[#2A4365] border border-[#D4DFEC] hover:border-[#0B58A8]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dedicated Disliked Spices Banner when viewing Dislikes tab */}
              {rackFilter === 'disliked' && (
                <div className="bg-[#FFF5F5] border border-[#E8C5C3] rounded-xl p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#B83227]">
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>Your Avoid / No-Go List</span>
                  </div>
                  <p className="text-[11px] text-[#4E6480] leading-relaxed">
                    Spices marked here are automatically filtered out of your daily pairings and flagged with smart substitutes inside DIY blends. Tap the thumbs-down button on any spice below to toggle.
                  </p>
                </div>
              )}

              {/* Freshness / Low Stock Alert Banner */}
              {rackFilter === 'all' && lowOrStaleCount > 0 && (
                <div className="bg-[#EBF3FB] border border-[#B9D3EE] rounded-xl p-3 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#0B58A8] shrink-0 mt-0.5" />
                  <div className="text-[11px] text-[#2A4365]">
                    <span className="font-bold text-[#082447]">
                      Tip: Tap any spice illustration or name
                    </span>{' '}
                    to inspect its flavor pairings & culinary trivia, or tap 👎 on unchecked jars to add them to your Avoid List (currently hiding{' '}
                    <strong>{dislikedSpices.map((s) => s.name.split(' ')[0]).join(', ')}</strong>).
                  </div>
                </div>
              )}

              {/* Grouped by Culinary Flavor Role */}
              <div className="space-y-5">
                {activeRackRoles.length === 0 && (
                  <div className="bg-white border border-[#D4DFEC] rounded-xl p-6 text-center space-y-1">
                    <p className="text-xs font-semibold text-[#082447]">
                      No spices matched "{rackSearchQuery}"
                    </p>
                    <p className="text-[11px] text-[#6B829E]">
                      Try searching another spice name, flavor note, or clear your filter.
                    </p>
                  </div>
                )}

                {activeRackRoles.map((role) => {
                  const roleSpices = displayedSpices
                    .filter((s) => s.role === role)
                    .sort((a, b) => {
                      if (a.disliked !== b.disliked) return Number(a.disliked) - Number(b.disliked);
                      return Number(Boolean(a.isSpecialty)) - Number(Boolean(b.isSpecialty));
                    });
                  const activeInRole = roleSpices.filter((s) => s.owned && !s.disliked).length;
                  const q = rackSearchQuery.trim().toLowerCase();
                  const remainingExotics =
                    rackFilter === 'all'
                      ? (EXOTIC_SPICE_CATALOG[role] || []).filter(
                          (ex) =>
                            !spiceMap[ex.id] &&
                            (!q ||
                              ex.name.toLowerCase().includes(q) ||
                              ex.profile.toLowerCase().includes(q))
                        )
                      : [];

                  return (
                    <div
                      key={role}
                      ref={(el) => {
                        roleSectionRefs.current[role] = el;
                      }}
                      className="space-y-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => scrollToRole(role)}
                        className="w-full flex items-center justify-between px-3 py-2 bg-[#F4F8FD] border-y border-[#0B58A8]/35 text-left transition hover:bg-[#EBF3FB]"
                      >
                        <div className="flex items-center gap-2">
                          <SpiceFamilyBadge role={role} size="sm" />
                          <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                            {role}
                          </h2>
                        </div>
                        <span className="text-[10px] font-semibold text-[#4E6480]">
                          {activeInRole}/{roleSpices.length} active
                        </span>
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {roleSpices.map((spice) => {
                          const potency = getPotency(spice);
                          const isFading = spice.owned && !spice.disliked && potency <= 55;
                          const isLow = spice.owned && !spice.disliked && Boolean(spice.lowFlag);
                          const onList = groceryList.includes(spice.id);

                          return (
                            <div
                              key={spice.id}
                              className={`rounded-xl p-3 border transition flex flex-col justify-between ${getSpiceFamilyColors(role)} ${
                                spice.owned ? 'bg-(--spice-family-bg)' : 'bg-(--spice-family-bg)/50'
                              } ${
                                spice.disliked
                                  ? ''
                                  : spice.owned
                                  ? 'shadow-2xs'
                                  : 'border-dashed'
                              }`}
                            >
                              <div>
                                {/* Top Row: Checkbox, Spice Illustration, Name & Action Controls */}
                                <div className="flex flex-wrap items-center gap-2">
                                  <div className="flex min-w-0 flex-[1_1_9rem] items-center gap-2.5">
                                    {/* Own / Out Toggle Checkbox */}
                                    <button
                                      onClick={() => toggleSpiceOwned(spice.id)}
                                      className={`w-6 h-6 rounded-md flex items-center justify-center border transition shrink-0 ${
                                        spice.owned
                                          ? 'bg-[#0B58A8] border-[#0B58A8] text-white'
                                          : 'bg-white border-[#B9C9DC] text-transparent'
                                      }`}
                                      title="Toggle whether you have this spice"
                                    >
                                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    </button>

                                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => setInspectedSpice(spice)}
                                        aria-label={`Inspect ${spice.name}`}
                                        className="flex min-w-0 cursor-pointer items-center gap-2 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B58A8]"
                                      >
                                        <SpiceIllustration id={spice.id} />
                                        <span
                                          className={`text-sm font-bold ${
                                            spice.disliked
                                              ? 'line-through text-[#6E6766]'
                                              : 'text-[#082447]'
                                          }`}
                                        >
                                          {spice.name}
                                        </span>
                                      </button>
                                      {spice.disliked ? (
                                        <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#EFE6E5] text-[#8A4A44] rounded">
                                          Avoided
                                        </span>
                                      ) : (
                                        <span className="text-[10px] text-[#4E6480] underline decoration-wavy decoration-[#4E6480]/55 underline-offset-[3px] decoration-[1.2px] select-none">
                                          {spice.form}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Action Buttons (Dislike Toggle only on Unchecked/Disliked, Restock, Grocery List) */}
                                  <div className="ml-auto flex shrink-0 items-center gap-1.5">
                                    {(!spice.owned || spice.disliked) && (
                                      <button
                                        onClick={() => toggleSpiceDisliked(spice.id)}
                                        className={`p-1.5 rounded-lg border text-xs transition ${
                                          spice.disliked
                                            ? 'bg-[#EFE6E5] border-[#D8C2BF] text-[#8A4A44]'
                                            : 'bg-[#F4F8FD] border-[#D4DFEC] text-[#6B829E] hover:text-[#8A4A44]'
                                        }`}
                                        title={
                                          spice.disliked
                                            ? 'Remove from Dislikes'
                                            : 'Dislike / Avoid this spice'
                                        }
                                      >
                                        <ThumbsDown className="w-3.5 h-3.5" />
                                      </button>
                                    )}

                                    {!spice.disliked && spice.owned && (
                                      <button
                                        onClick={() => toggleLowFlag(spice.id)}
                                        className={`text-[10px] font-semibold px-2 py-1 rounded-lg border transition ${
                                          isLow
                                            ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#B45309]'
                                            : 'bg-[#F4F8FD] border-[#D4DFEC] text-[#6B829E] hover:text-[#082447]'
                                        }`}
                                        title="Manually mark when you notice this jar getting low"
                                      >
                                        {isLow ? 'Low Jar' : 'Mark Low'}
                                      </button>
                                    )}

                                    {!spice.disliked && (isLow || isFading || !spice.owned) && (
                                      <button
                                        onClick={() => restockSpice(spice.id)}
                                        className="text-[10px] font-semibold bg-[#EBF3FB] text-[#0B58A8] px-2 py-1 rounded-lg flex items-center gap-1"
                                      >
                                        <RefreshCw className="w-2.5 h-2.5" />
                                        <span>Refresh</span>
                                      </button>
                                    )}

                                    {!spice.disliked && (
                                      <button
                                        onClick={() => toggleGroceryItem(spice.id)}
                                        className={`p-1.5 rounded-lg border text-xs transition ${
                                          onList
                                            ? 'bg-[#082447] border-[#082447] text-white'
                                            : 'bg-[#F4F8FD] border-[#D4DFEC] text-[#4E6480]'
                                        }`}
                                        title="Add to grocery list"
                                      >
                                        <ShoppingBag className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {/* Full-Width Flavor Description */}
                                <p
                                  onClick={() => setInspectedSpice(spice)}
                                  className="mt-1.5 pl-[74px] text-[11px] text-[#4E6480] leading-snug cursor-pointer"
                                >
                                  {spice.profile}
                                </p>

                                {/* Smart Culinary Swap Tip for Disliked OR Unchecked ("Don't Have") Spices */}
                                {(spice.disliked || !spice.owned) && spice.dislikeAlt && (
                                  <div
                                    className={`mt-2 pt-2 border-t text-[11px] flex items-start gap-1.5 ${
                                      spice.disliked
                                        ? 'border-[#E6DFDE] text-[#6E6766]'
                                        : 'border-[#DCE6F2] text-[#4E6480]'
                                    }`}
                                  >
                                    <ArrowLeftRight
                                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                        spice.disliked ? 'text-[#8A4A44]' : 'text-[#0B58A8]'
                                      }`}
                                    />
                                    <span>
                                      <strong
                                        className={
                                          spice.disliked ? 'text-[#7A443E]' : 'text-[#0B58A8]'
                                        }
                                      >
                                        Best Swap:
                                      </strong>{' '}
                                      {spice.dislikeAlt}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Estimated Potency Bar (based on age & whole vs. ground form) */}
                              {spice.owned && !spice.disliked && (
                                <div className="mt-2.5 pt-2 border-t border-[#EBF0F5] flex items-center justify-between gap-3">
                                  <div className="flex-1 flex items-center gap-2">
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#6B829E] shrink-0">
                                      Potency
                                    </span>
                                    <div className="flex-1 h-1 bg-[#E6EEF7] rounded-full overflow-hidden">
                                      <div
                                        className={`h-full rounded-full transition-all ${
                                          isFading ? 'bg-[#D97706]' : 'bg-[#0B58A8]'
                                        }`}
                                        style={{ width: `${potency}%` }}
                                      />
                                    </div>
                                    <span
                                      className={`text-[10px] font-semibold shrink-0 ${
                                        isFading ? 'text-[#B45309]' : 'text-[#0B58A8]'
                                      }`}
                                    >
                                      {potency}%
                                    </span>
                                  </div>

                                  <span
                                    className={`text-[10px] flex items-center gap-1 shrink-0 ${
                                      isFading
                                        ? 'text-[#B45309] font-semibold'
                                        : 'text-[#6B829E]'
                                    }`}
                                  >
                                    <Clock className="w-2.5 h-2.5" />
                                    {spice.monthsOld === 0
                                      ? 'Fresh'
                                      : `${spice.monthsOld}m${isFading ? ' (Use extra)' : ''}`}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Compact Space-Separated Specialty & Exotic Spices Strip */}
                      {remainingExotics.length > 0 && (
                        <div className="px-3 py-2.5 bg-[#F4F8FD]/70 border border-dashed border-[#C7D7EA] rounded-xl">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#6B829E]">
                              More {role.split(' ')[0]} • Tap to Add
                            </span>
                          </div>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px] leading-relaxed">
                            {remainingExotics.map((ex) => {
                              const isHighlighted =
                                q.length > 0 && ex.name.toLowerCase().includes(q);
                              return (
                                <button
                                  key={ex.id}
                                  type="button"
                                  onClick={() => promoteExoticSpice(role, ex)}
                                  className={`text-left transition active:scale-95 ${
                                    isHighlighted
                                      ? 'text-[#0B58A8] font-bold underline decoration-[#0B58A8]'
                                      : 'text-[#4E6480] hover:text-[#0B58A8] hover:underline'
                                  }`}
                                  title={`Tap to add ${ex.name} to your rack`}
                                >
                                  {ex.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: LEARN (INTERACTIVE SPICE ACADEMY)                  */}
          {/* ========================================================= */}
          {activeTab === 'learn' && (
            <div className="space-y-6">
              <div className="flex flex-col items-start gap-3 border-b-2 border-[#0B58A8] pb-3.5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0B58A8]">
                    TECHNIQUE & FLAVOR LAB
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-normal tracking-[0.06em] uppercase text-[#082447] mt-0.5">
                    Spice Academy
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFixModal(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 bg-[#EBF3FB] hover:bg-[#DCEAF8] text-[#0B58A8] border border-[#B9D3EE] px-3 py-2 rounded-xl text-xs font-semibold transition active:scale-95"
                >
                  <LifeBuoy aria-hidden="true" className="w-4 h-4 text-[#B97C55]" />
                  <span>Fix My Dish SOS</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Interactive Four Spice Families Guide */}
                <div className="lg:col-span-6 bg-white border border-[#C7D7EA] rounded-xl p-4 sm:p-5 space-y-3.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                      The Four Spice Families
                    </span>
                    <Layers className="w-4 h-4 text-[#0B58A8]" />
                  </div>
                  <p className="text-xs text-[#2A4365] leading-relaxed">
                    Every spice plays one of four culinary roles. Tap a family to see how it shapes a dish:
                  </p>

                  {/* 4 Family Icon Selector Cards */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { role: 'Earthy & Base', short: 'Earthy' },
                      { role: 'Aromatic & Herbal', short: 'Herbal' },
                      { role: 'Heat & Pungency', short: 'Heat' },
                      { role: 'Warm & Sweet', short: 'Warm' }
                    ].map((item) => {
                      const isSelected = selectedLearnRole === item.role;
                      return (
                        <button
                          key={item.role}
                          type="button"
                          onClick={() => setSelectedLearnRole(item.role)}
                          className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border transition active:scale-95 ${
                            isSelected
                              ? 'bg-[#0B58A8] border-[#0B58A8] text-white shadow-2xs'
                              : 'bg-[#F9F8F4] border-[#D4DFEC] text-[#082447] hover:border-[#0B58A8]'
                          }`}
                        >
                          <SpiceFamilyBadge role={item.role} size="md" />
                          <span
                            className={`text-[10px] font-bold tracking-tight mt-1.5 ${
                              isSelected ? 'text-white' : 'text-[#082447]'
                            }`}
                          >
                            {item.short}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Family Breakdown */}
                  <div className="bg-[#F4F8FD] border border-[#C7D7EA] rounded-xl p-3.5 space-y-2.5">
                    <div className="flex items-stretch gap-3">
                      {/* Left ~35%: Large unboxed cobalt botanical line illustration */}
                      <div className="w-[35%] shrink-0 flex items-center justify-center text-[#0B58A8] py-1">
                        <RoleLineIcon role={selectedLearnRole} className="w-20 h-20" />
                      </div>

                      {/* Right ~65%: Title, Subtitle, and Paragraph */}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B58A8]">
                            {selectedLearnRole}
                          </h4>
                          <p className="text-[10px] font-medium text-[#4E6480]">
                            {selectedLearnRole === 'Earthy & Base'
                              ? 'Step 1 • Foundation & Body'
                              : selectedLearnRole === 'Aromatic & Herbal'
                              ? 'Step 2 • Lift & Perfume'
                              : selectedLearnRole === 'Heat & Pungency'
                              ? 'Step 3 • Spark & Edge'
                              : 'Step 4 • Roundness & Depth'}
                          </p>
                        </div>

                        <p className="text-xs text-[#082447] leading-relaxed">
                          {ROLE_DESCRIPTIONS[selectedLearnRole]}
                        </p>
                      </div>
                    </div>

                    {/* Clickable Example Spices in This Family */}
                    <div className="pt-2 border-t border-[#D4DFEC]">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4E6480] mb-1.5">
                        Tap a spice to inspect:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeRoleSpices.map((sp) => (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => setInspectedSpice(sp)}
                            className="inline-flex items-center gap-1 bg-white hover:bg-[#EBF3FB] border border-[#C7D7EA] text-[#082447] px-2 py-1 rounded-full text-[11px] font-semibold transition active:scale-95"
                          >
                            <SpiceFamilyBadge role={sp.role} size="xs" />
                            <span>{sp.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Heat Lab & Flavor Chemistry Carousel */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Interactive Timing & Heat Simulator */}
                  <div className="bg-white border border-[#C7D7EA] rounded-xl p-4 sm:p-5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                        Interactive Heat & Timing Lab
                      </span>
                      <Flame className="w-4 h-4 text-[#0B58A8]" />
                    </div>
                    <p className="text-xs text-[#2A4365] leading-relaxed">
                      Pick a spice form and cooking stage to see how heat transforms its essential oils:
                    </p>

                    {/* Form Selector */}
                    <div className="grid grid-cols-3 gap-1 bg-[#F4F8FD] p-1 rounded-lg border border-[#D4DFEC]">
                      {Object.entries(TIMING_SIMULATOR).map(([key, item]) => (
                        <button
                          key={key}
                          onClick={() => setSimCategory(key)}
                          className={`py-1.5 px-2 rounded-md text-[11px] font-semibold transition ${
                            simCategory === key
                              ? 'bg-[#0B58A8] text-white shadow-2xs'
                              : 'text-[#4E6480]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    {/* Stage Selector */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'start', label: '1. Hot Oil Start' },
                        { id: 'mid', label: '2. Mid-Simmer' },
                        { id: 'end', label: '3. Finishing' }
                      ].map((st) => (
                        <button
                          key={st.id}
                          onClick={() => setSimStage(st.id)}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border transition ${
                            simStage === st.id
                              ? 'bg-[#082447] text-white border-[#082447]'
                              : 'bg-white text-[#2A4365] border-[#D4DFEC]'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>

                    {/* Result Card */}
                    <div
                      className={`rounded-xl p-3 border text-xs space-y-1 ${
                        simData.status === 'optimal'
                          ? 'bg-[#EBF3FB] border-[#0B58A8] text-[#082447]'
                          : simData.status === 'bad'
                          ? 'bg-[#FFF5F5] border-[#E8C5C3] text-[#8A1C14]'
                          : 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                      }`}
                    >
                      <p className="font-bold">{simData.title}</p>
                      <p className="leading-relaxed opacity-90">{simData.desc}</p>
                    </div>
                  </div>

                  {/* Flavor Chemistry & Palate Swaps Carousel */}
                  <div className="bg-white border border-[#C7D7EA] rounded-xl p-4 sm:p-5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                        Flavor Chemistry & Palate Swaps
                      </span>
                      <ArrowLeftRight className="w-4 h-4 text-[#0B58A8]" />
                    </div>

                    <div className="flex items-center justify-between gap-2 py-2">
                      <button
                        type="button"
                        onClick={() => {
                          const idx = FLAVOR_PAIRS.findIndex((p) => p.id === activePair.id);
                          const prevIdx = (idx - 1 + FLAVOR_PAIRS.length) % FLAVOR_PAIRS.length;
                          setSelectedPairId(FLAVOR_PAIRS[prevIdx].id);
                        }}
                        className="py-2 px-1.5 text-[#0B58A8] hover:bg-[#EBF3FB] rounded-full transition active:scale-90 shrink-0"
                        aria-label="Previous flavor pairing"
                      >
                        <svg
                          viewBox="0 0 44 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-11 h-4"
                        >
                          <line x1="42" y1="8" x2="2" y2="8" />
                          <polyline points="8 2 2 8 8 14" />
                        </svg>
                      </button>

                      <div className="flex-1 flex items-start justify-center gap-2 sm:gap-4 min-w-0">
                        {activePair.spiceIds.map((id, index) => {
                          const sp = spiceMap[id];
                          const label = index === 0 ? activePair.a : activePair.b;
                          return (
                            <React.Fragment key={id}>
                              <button
                                type="button"
                                onClick={() => sp && setInspectedSpice(sp)}
                                className="flex flex-col items-center text-center gap-1.5 group min-w-0"
                                title={`Tap to inspect ${sp?.name || label}`}
                              >
                                <span
                                  className={`spice-wash relative grid size-14 shrink-0 place-items-center sm:size-16 ${getSpiceFamilyColors(
                                    sp?.role
                                  )}`}
                                >
                                  <BaseWash />
                                  <SpiceIllustration
                                    id={id}
                                    className="relative h-10 w-4 sm:h-11 sm:w-[18px]"
                                  />
                                </span>
                                <span className="text-xs font-bold text-[#082447] group-hover:text-[#0B58A8] leading-tight transition">
                                  {label}
                                </span>
                              </button>
                              {index < activePair.spiceIds.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="mt-4 text-base font-light text-[#0B58A8] sm:mt-5"
                                >
                                  +
                                </span>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const idx = FLAVOR_PAIRS.findIndex((p) => p.id === activePair.id);
                          const nextIdx = (idx + 1) % FLAVOR_PAIRS.length;
                          setSelectedPairId(FLAVOR_PAIRS[nextIdx].id);
                        }}
                        className="py-2 px-1.5 text-[#0B58A8] hover:bg-[#EBF3FB] rounded-full transition active:scale-90 shrink-0"
                        aria-label="Next flavor pairing"
                      >
                        <svg
                          viewBox="0 0 44 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-11 h-4"
                        >
                          <line x1="2" y1="8" x2="42" y2="8" />
                          <polyline points="36 2 42 8 36 14" />
                        </svg>
                      </button>
                    </div>

                    {/* Details Card Updated by Carousel */}
                    <div className="bg-white border-2 border-[#0B58A8] rounded-xl p-4 space-y-2 shadow-2xs">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#082447]">{activePair.title}</h4>
                        {activePair.spiceIds.some((id) => spiceMap[id]?.disliked) && (
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFF5F5] text-[#B83227] border border-[#E8C5C3] shrink-0">
                            Contains Avoided Spice
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#2A4365] leading-relaxed">{activePair.science}</p>
                      <p className="text-[11px] text-[#4E6480] pt-1.5 border-t border-[#EBF0F5]">
                        <strong className="text-[#082447]">Best used on:</strong> {activePair.dishes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
      </main>

      {/* ========================================================= */}
      {/* DOCKED UPCOMING FLAVOR CATEGORIES BAR (MY RACK VIEW)      */}
      {/* ========================================================= */}
      {activeTab === 'rack' &&
        activeRackRoles.some((role) => visibleRoles[role] === 'upcoming') && (
          <div className="fixed bottom-20 sm:bottom-4 left-3 right-3 max-w-5xl mx-auto z-25 bg-[#F9F8F4]/95 backdrop-blur-md border border-[#0B58A8] rounded-xl shadow-[0_-4px_16px_rgba(8,36,71,0.12)] divide-y divide-[#D4DFEC] overflow-hidden">
            {activeRackRoles
              .filter((role) => visibleRoles[role] === 'upcoming')
              .map((role) => {
                const roleSpices = displayedSpices.filter((s) => s.role === role);
                const activeInRole = roleSpices.filter((s) => s.owned && !s.disliked).length;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => scrollToRole(role)}
                    className="w-full flex items-center justify-between px-4 py-1.5 text-left hover:bg-[#EBF3FB] active:bg-[#DCEAF8] transition"
                  >
                    <div className="flex items-center gap-2">
                      <RoleLineIcon role={role} className="w-4 h-4 text-[#0B58A8] shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                        {role}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#4E6480]">
                      <span>
                        {activeInRole}/{roleSpices.length}
                      </span>
                      <span className="text-[#0B58A8] font-bold">↓</span>
                    </div>
                  </button>
                );
              })}
          </div>
        )}

      {/* ========================================================= */}
      {/* MOBILE BOTTOM TAB BAR                                     */}
      {/* ========================================================= */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-[#F9F8F4]/95 backdrop-blur-md border-t border-[#C7D7EA] px-6 pt-2 pb-4 flex items-center justify-around z-30">
        {[
          { id: 'cook', label: 'Cook', icon: Flame },
          { id: 'rack', label: 'My Rack', icon: SpiceRackIcon, badge: ownedCount },
          { id: 'learn', label: 'Learn', icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition ${
                isActive ? 'text-[#0B58A8]' : 'text-[#6B829E] hover:text-[#082447]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 left-3.5 bg-[#0B58A8] text-white text-[9px] font-bold min-w-4 px-1 h-4 rounded-full flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ========================================================= */}
      {/* POPOVER MODAL: SPICE FAMILY & ENCYCLOPEDIA CARD           */}
      {/* ========================================================= */}
      {inspectedSpice && (() => {
        const affinity =
          SPICE_AFFINITIES[inspectedSpice.id] ||
          ROLE_DEFAULT_AFFINITIES[inspectedSpice.role] ||
          ROLE_DEFAULT_AFFINITIES['Earthy & Base'];

        return (
          <div
            onClick={closeInspectedSpice}
            className="fixed inset-0 z-[60] bg-[#082447]/55 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === 'Escape') closeInspectedSpice();
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="spice-info-title"
              className="w-full max-w-md max-h-[88vh] bg-[#F9F8F4] border-[3px] border-[#0B58A8] p-1.5 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="border-[1.5px] border-[#0B58A8]/70 bg-white p-4 sm:p-5 relative space-y-3.5 overflow-y-auto">
                {/* Close Button */}
                <button
                  type="button"
                  autoFocus
                  aria-label="Close spice info"
                  onClick={closeInspectedSpice}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center text-[#2A4365] hover:bg-[#EBF3FB]"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Botanical Spice Illustration Layered Over Family Watercolor Circle */}
                <div className="flex flex-col items-center text-center pt-1">
                  <span
                    className={`spice-wash relative grid size-20 shrink-0 place-items-center ${getSpiceFamilyColors(
                      inspectedSpice.role
                    )}`}
                  >
                    <BaseWash />
                    <SpiceIllustration className="relative h-14 w-6" id={inspectedSpice.id} />
                  </span>
                  <span className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0B58A8] bg-[#EBF3FB] px-2.5 py-0.5 rounded-full">
                    {inspectedSpice.role} Family
                  </span>
                  <h2
                    id="spice-info-title"
                    className="text-xl font-bold tracking-wide text-[#082447] mt-1.5"
                  >
                    {inspectedSpice.name}
                  </h2>
                  <p className="text-[11px] font-medium text-[#6B829E] mt-0.5">
                    {inspectedSpice.form} • {inspectedSpice.profile}
                  </p>
                </div>

                {/* Family Explanation */}
                <div className="bg-[#F4F8FD] border border-[#C7D7EA] rounded-xl p-3 space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B58A8]">
                    About the {inspectedSpice.role} Family
                  </p>
                  <p className="text-xs text-[#2A4365] leading-relaxed">
                    {ROLE_DESCRIPTIONS[inspectedSpice.role]}
                  </p>
                </div>

                {/* Culinary Story & Trivia */}
                <div className="space-y-2 text-xs">
                  <div className="bg-[#F9F8F4] border-l-[3px] border-[#0B58A8] p-3 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#082447]">
                      Did You Know?
                    </p>
                    <p className="text-[#2A4365] leading-relaxed">
                      {SPICE_TRIVIA[inspectedSpice.id] || inspectedSpice.tip}
                    </p>
                  </div>

                  <div className="px-1 pt-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B58A8]">
                      In the Kitchen
                    </p>
                    <p className="text-[11px] text-[#4E6480] leading-relaxed mt-0.5">
                      {inspectedSpice.tip}
                    </p>
                  </div>
                </div>

                {/* Quick Rack / Avoid Actions */}
                <div className="pt-2 border-t border-[#EBF0F5] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSpiceOwned(inspectedSpice.id);
                      setInspectedSpice((prev) =>
                        prev ? { ...prev, owned: !prev.owned } : null
                      );
                    }}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition ${
                      inspectedSpice.owned
                        ? 'bg-[#EBF3FB] text-[#0B58A8] border border-[#B9D3EE]'
                        : 'bg-[#0B58A8] text-white'
                    }`}
                  >
                    {inspectedSpice.owned ? '✓ In My Rack' : '+ Add to My Rack'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleSpiceDisliked(inspectedSpice.id);
                      setInspectedSpice((prev) =>
                        prev ? { ...prev, disliked: !prev.disliked } : null
                      );
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition flex items-center gap-1 ${
                      inspectedSpice.disliked
                        ? 'bg-[#B83227] border-[#B83227] text-white'
                        : 'bg-white border-[#D4DFEC] text-[#4E6480] hover:text-[#B83227]'
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>{inspectedSpice.disliked ? 'Avoided' : 'Avoid'}</span>
                  </button>
                </div>

                {/* Last Piece of Content: Strong Spice Pairings & Common/Surprising Foods */}
                <div className="pt-3 border-t border-[#D4DFEC] space-y-2.5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B58A8] mb-1.5">
                      Strong Spice Pairings
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {affinity.pairings.map((pairName) => {
                        const targetSpice = spices.find(
                          (s) => s.name.toLowerCase() === pairName.toLowerCase()
                        );
                        return (
                          <button
                            key={pairName}
                            type="button"
                            onClick={() => targetSpice && setInspectedSpice(targetSpice)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
                              targetSpice
                                ? 'bg-[#F4F8FD] hover:bg-[#EBF3FB] border-[#C7D7EA] text-[#082447] cursor-pointer active:scale-95'
                                : 'bg-[#F9F8F4] border-[#E2E8F0] text-[#4E6480] cursor-default'
                            }`}
                          >
                            {targetSpice && (
                              <SpiceFamilyBadge role={targetSpice.role} size="xs" />
                            )}
                            <span>{pairName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[#F4F8FD]/80 border border-[#D4DFEC] rounded-xl p-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#082447] mb-0.5">
                      Common & Surprising Foods
                    </p>
                    <p className="text-[11px] text-[#2A4365] leading-relaxed">
                      {affinity.foods}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ========================================================= */}
      {/* MODAL SHEET 1: INTERACTIVE BLEND SCALER & TECHNIQUE COACH */}
      {/* ========================================================= */}
      {selectedBlend && (
        <div
          onClick={() => setSelectedBlend(null)}
          className="fixed inset-0 z-50 bg-[#082447]/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-[#F9F8F4] rounded-t-[28px] sm:rounded-2xl max-h-[88vh] flex flex-col shadow-2xl border-t-2 sm:border-2 border-[#0B58A8]"
          >
            {/* Sheet Drag Handle & Header */}
            <div className="pt-2.5 sm:pt-4 pb-3 px-5 border-b border-[#D4DFEC] bg-white rounded-t-[28px] sm:rounded-t-2xl">
              <div className="sm:hidden w-10 h-1 bg-[#C7D7EA] rounded-full mx-auto mb-3" />
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B58A8]">
                    DIY Blend Formula
                  </span>
                  <h2 className="text-lg font-bold tracking-wide text-[#082447] mt-0.5">
                    {selectedBlend.name}
                  </h2>
                  <p className="text-xs text-[#4E6480]">{selectedBlend.vibe}</p>
                </div>
                <button
                  onClick={() => setSelectedBlend(null)}
                  className="w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center text-[#2A4365] hover:bg-[#EBF3FB]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Batch Size Scaler */}
              <div className="mt-3 pt-2.5 border-t border-[#EBF0F5]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6B829E] flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-[#0B58A8]" /> Batch Size
                  </span>
                  <span className="text-[10px] font-semibold text-[#0B58A8]">
                    {scaleMode === 'meal'
                      ? '~1 Tbsp (1–2 Meals)'
                      : scaleMode === 'jar'
                      ? '~3 Tbsp (Half Jar)'
                      : '~6 Tbsp (Full Jar)'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 bg-[#F4F8FD] p-1 rounded-xl border border-[#D4DFEC]">
                  {[
                    { id: 'meal', label: 'Tonight (¼x)' },
                    { id: 'jar', label: 'Small Jar (½x)' },
                    { id: 'batch', label: 'Full Batch (1x)' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setScaleMode(opt.id)}
                      className={`py-1.5 rounded-lg text-[11px] font-semibold transition ${
                        scaleMode === opt.id
                          ? 'bg-[#0B58A8] text-white shadow-2xs'
                          : 'text-[#4E6480]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrollable Sheet Body */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {/* Interactive Ingredient Checklist (With Dislike Highlight & Swap Action) */}
              <div className="bg-white border border-[#C7D7EA] rounded-xl p-3.5 space-y-2">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#082447]">
                  Click to Check Off As You Measure
                </h3>
                <div className="divide-y divide-[#EBF0F5]">
                  {selectedBlend.ingredients.map((ing) => {
                    const spice = spiceMap[ing.spiceId];
                    const isOwned = spice?.owned;
                    const isDisliked = spice?.disliked;
                    const isChecked = !!checkedIngredients[ing.spiceId];
                    const isSwapped = !!swappedInModal[ing.spiceId];
                    const swapInfo = selectedBlend.dislikeSwaps?.[ing.spiceId];
                    const ingredientName =
                      isSwapped && swapInfo ? swapInfo.replacementLabel : spice?.name;
                    const nameClass = `text-xs font-semibold ${
                      isChecked
                        ? 'line-through text-[#8FA2B8]'
                        : isDisliked && !isSwapped
                        ? 'text-[#B83227]'
                        : 'text-[#082447]'
                    }`;

                    return (
                      <div key={ing.spiceId} className="py-2.5 space-y-2">
                        <div
                          onClick={() =>
                            setCheckedIngredients((prev) => ({
                              ...prev,
                              [ing.spiceId]: !prev[ing.spiceId]
                            }))
                          }
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <button
                              type="button"
                              aria-label={`Check off ${ingredientName}`}
                              aria-pressed={isChecked}
                              className={`w-5 h-5 rounded flex items-center justify-center border transition shrink-0 ${
                                isChecked
                                  ? 'bg-[#0B58A8] border-[#0B58A8] text-white'
                                  : isDisliked && !isSwapped
                                  ? 'border-[#B83227] bg-[#FFF5F5]'
                                  : 'border-[#B9C9DC] bg-[#F9F8F4]'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                            </button>
                            <SpiceFamilyBadge role={spice?.role} size="sm" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {spice && !(isSwapped && swapInfo) ? (
                                  <button
                                    type="button"
                                    className="ingredient-info inline-flex items-baseline gap-1.5 text-left cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B58A8]"
                                    aria-label={`Info about ${spice.name}`}
                                    aria-haspopup="dialog"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      ingredientInfoTrigger.current = e.currentTarget;
                                      setInspectedSpice(spice);
                                    }}
                                  >
                                    <span className={`ingredient-info-name ${nameClass}`}>
                                      {ingredientName}
                                    </span>
                                    <span
                                      aria-hidden="true"
                                      className="ingredient-info-hint text-[10px] font-semibold text-[#0B58A8]"
                                    >
                                      info
                                    </span>
                                  </button>
                                ) : (
                                  <span className={nameClass}>{ingredientName}</span>
                                )}

                                {isDisliked && !isSwapped && (
                                  <span className="text-[9px] font-bold uppercase tracking-wider text-white bg-[#B83227] px-1.5 py-0.5 rounded">
                                    Disliked
                                  </span>
                                )}

                                {isSwapped && (
                                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#0B58A8] bg-[#EBF3FB] px-1.5 py-0.5 rounded">
                                    Swapped
                                  </span>
                                )}

                                {!isOwned && !isDisliked && (
                                  <span className="text-[9px] font-bold text-[#2B6CB0] bg-[#F0F6FC] px-1.5 py-0.5 rounded">
                                    Missing
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <span className="text-xs font-bold text-[#0B58A8] bg-[#F4F8FD] px-2 py-0.5 rounded border border-[#D4DFEC] shrink-0">
                            {formatScaledAmount(ing.amountTsp, scaleMultiplier)}
                          </span>
                        </div>

                        {/* Disliked Spice Swap Callout Box */}
                        {isDisliked && (
                          <div className="ml-7 bg-[#FFF9F9] border border-[#E8C5C3] rounded-lg p-2.5 text-[11px] space-y-1.5">
                            <p className="text-[#4E6480] leading-relaxed">
                              {swapInfo?.ratioNote || spice?.dislikeAlt}
                            </p>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSwappedInModal((prev) => ({
                                  ...prev,
                                  [ing.spiceId]: !prev[ing.spiceId]
                                }));
                                triggerToast(
                                  !isSwapped
                                    ? `Swapped ${spice?.name} for palate-safe alternative!`
                                    : `Restored original ingredient`
                                );
                              }}
                              className={`inline-flex items-center gap-1 font-bold px-2.5 py-1 rounded transition ${
                                isSwapped
                                  ? 'bg-white border border-[#D4DFEC] text-[#2A4365]'
                                  : 'bg-[#B83227] text-white'
                              }`}
                            >
                              <ArrowLeftRight className="w-3 h-3" />
                              <span>
                                {isSwapped
                                  ? 'Undo Swap'
                                  : `Swap / Omit ${spice?.name.split(' ')[0]}`}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Culinary Technique Coach Cards */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#082447] flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#0B58A8]" /> How to Use It Properly
                </h3>
                {selectedBlend.coachSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="bg-[#082447] text-[#F9F8F4] border-l-[4px] border-[#0B58A8] rounded-xl p-3.5 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#7AB8F5]">{step.title}</p>
                    <p className="text-[11px] text-[#DCE6F2] leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Action Buttons */}
              <div className="pt-1 pb-2 space-y-2">
                <button
                  onClick={() => handleMarkCooked(selectedBlend)}
                  className="w-full bg-[#0B58A8] hover:bg-[#09488A] text-white font-bold uppercase tracking-wider text-xs py-3 rounded-xl shadow-sm transition active:scale-[0.99]"
                >
                  ✓ Mark Cooked
                </button>
                <button
                  onClick={() => {
                    setSelectedBlend(null);
                    setShowFixModal(true);
                  }}
                  className="w-full bg-white border border-[#C7D7EA] text-[#0B58A8] font-semibold text-xs py-2.5 rounded-xl hover:bg-[#F4F8FD]"
                >
                  Dish tastes off? Open "Fix My Dish" SOS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL SHEET 2: "FIX MY DISH" TROUBLESHOOTING SOS          */}
      {/* ========================================================= */}
      {showFixModal && (
        <div
          onClick={() => setShowFixModal(false)}
          className="fixed inset-0 z-50 bg-[#082447]/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-[#F9F8F4] rounded-t-[28px] sm:rounded-2xl max-h-[85vh] flex flex-col shadow-2xl border-t-2 sm:border-2 border-[#0B58A8]"
          >
            <div className="pt-3 pb-3 px-5 border-b border-[#D4DFEC] bg-white rounded-t-[28px] sm:rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF3FB] flex items-center justify-center text-[#0B58A8]">
                  <LifeBuoy className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold tracking-wide text-[#082447]">Fix My Dish SOS</h2>
                  <p className="text-[11px] text-[#4E6480]">
                    Select what’s happening in your pan right now
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowFixModal(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center hover:bg-[#EBF3FB]"
              >
                <X className="w-4 h-4 text-[#2A4365]" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5 pb-6">
              {FIX_MY_DISH_GUIDE.map((item) => {
                const Icon = item.icon;
                const isOpen = expandedFixId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setExpandedFixId(isOpen ? null : item.id)}
                    className="bg-white border border-[#D4DFEC] rounded-xl p-3.5 shadow-2xs cursor-pointer transition hover:border-[#0B58A8]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-lg border border-[#B9D3EE] bg-[#EBF3FB] text-[#0B58A8]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-[#082447]">
                          {item.symptom}
                        </span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 text-[#6B829E] transition-transform ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </div>

                    {isOpen && (
                      <div className="mt-3 pt-2.5 border-t border-[#EBF0F5] space-y-1.5 text-xs">
                        <p className="font-bold text-[#0B58A8]">{item.fixTitle}</p>
                        <p className="text-[#082447] font-medium">{item.action}</p>
                        <p className="text-[11px] text-[#4E6480] leading-relaxed bg-[#F4F8FD] p-2.5 rounded-lg">
                          <strong>Why it works:</strong> {item.why}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL SHEET 3: QUICK RACK CHECKLIST & DISLIKE TOGGLES     */}
      {/* ========================================================= */}
      {showScanModal && (
        <div
          onClick={() => setShowScanModal(false)}
          className="fixed inset-0 z-50 bg-[#082447]/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-[#F9F8F4] rounded-t-[28px] sm:rounded-2xl max-h-[82vh] flex flex-col shadow-2xl border-t-2 sm:border-2 border-[#0B58A8]"
          >
            <div className="pt-3 pb-3 px-5 border-b border-[#D4DFEC] bg-white rounded-t-[28px] sm:rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold tracking-wide text-[#082447]">
                  Quick Pantry & Taste Check
                </h2>
                <p className="text-[11px] text-[#4E6480]">
                  Click name to toggle in rack • Click 👎 to mark disliked
                </p>
              </div>
              <button
                onClick={() => setShowScanModal(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center hover:bg-[#EBF3FB]"
              >
                <X className="w-4 h-4 text-[#2A4365]" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 gap-2 pb-6">
              {spices.map((s) => (
                <div
                  key={s.id}
                  className={`p-2.5 rounded-xl border flex items-center justify-between transition ${
                    s.disliked
                      ? 'bg-[#FFF9F9] border-[#E8C5C3] text-[#B83227]'
                      : s.owned
                      ? 'bg-white border-[#0B58A8] text-[#082447] shadow-2xs'
                      : 'bg-[#F2F4F7] border-transparent text-[#6B829E]'
                  }`}
                >
                  <button
                    onClick={() => toggleSpiceOwned(s.id)}
                    className="flex items-center gap-2.5 flex-1 text-left min-w-0"
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${
                        s.owned ? 'bg-[#0B58A8] text-white' : 'bg-[#D4DFEC]'
                      }`}
                    >
                      {s.owned && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <SpiceFamilyBadge role={s.role} size="sm" />
                    <span
                      className={`text-xs font-semibold truncate ${
                        s.disliked ? 'line-through' : ''
                      }`}
                    >
                      {s.name}
                    </span>
                  </button>

                  <button
                    onClick={() => toggleSpiceDisliked(s.id)}
                    className={`px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition ${
                      s.disliked
                        ? 'bg-[#B83227] text-white'
                        : 'bg-[#F4F8FD] border border-[#D4DFEC] text-[#4E6480]'
                    }`}
                  >
                    <ThumbsDown className="w-3 h-3" />
                    <span>{s.disliked ? 'Avoided' : 'Avoid'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL SHEET 4: 5-CHARACTER CLOUD RACK LINK & SYNC         */}
      {/* ========================================================= */}
      {showSyncModal && (
        <div
          onClick={() => setShowSyncModal(false)}
          className="fixed inset-0 z-50 bg-[#082447]/55 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F9F8F4] border-[3px] border-[#0B58A8] p-1.5 shadow-2xl"
          >
            <div className="border-[1.5px] border-[#0B58A8]/70 bg-white p-5 space-y-4 relative">
              <button
                type="button"
                onClick={() => setShowSyncModal(false)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-[#F4F8FD] border border-[#D4DFEC] flex items-center justify-center text-[#2A4365] hover:bg-[#EBF3FB]"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0B58A8]">
                  Cloud Pantry Key
                </span>
                <h2 className="text-lg font-bold tracking-wide text-[#082447] mt-0.5">
                  Your 5-Character Rack Code
                </h2>
                <p className="text-xs text-[#4E6480] mt-1 leading-relaxed">
                  Your owned jars, avoided spices, and grocery list are saved automatically under this 5-character URL key (`?rack={rackCode}`). Open this link on any phone or computer to sync.
                </p>
              </div>

              {/* Current 5-Char Key Display & Copy URL */}
              <div className="bg-[#F4F8FD] border border-[#C7D7EA] rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B829E] block">
                    Active Rack Key
                  </span>
                  <span className="text-2xl font-mono font-bold tracking-[0.22em] text-[#0B58A8]">
                    {rackCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const shareUrl = `${window.location.origin}${window.location.pathname}?rack=${rackCode}`;
                    navigator.clipboard?.writeText(shareUrl);
                    triggerToast(`Copied link for Rack #${rackCode}`);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#0B58A8] hover:bg-[#09488A] text-white px-3.5 py-2 rounded-xl text-xs font-bold transition active:scale-95"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </button>
              </div>

              {/* Load Another 5-Char Code or Start Fresh */}
              <div className="pt-2 border-t border-[#EBF0F5] space-y-2.5">
                <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#082447]">
                  Switch to Another 5-Character Code
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={5}
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    placeholder="e.g. K7M2P"
                    className="flex-1 bg-white border border-[#C7D7EA] rounded-xl px-3.5 py-2 text-sm font-mono font-bold uppercase tracking-[0.2em] text-[#082447] focus:outline-none focus:border-[#0B58A8]"
                  />
                  <button
                    type="button"
                    onClick={() => applyRackCode(codeInput)}
                    className="bg-[#082447] hover:bg-[#0B58A8] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition"
                  >
                    Load
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const fresh = generateRackCode();
                    setCodeInput(fresh);
                    applyRackCode(fresh);
                  }}
                  className="text-[11px] font-semibold text-[#0B58A8] hover:underline pt-1 inline-block"
                >
                  + Generate a brand-new 5-character rack key
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}