import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SEED_PRODUCTS = [
  {
    id: 'prod-luxe-cards',
    slug: 'edge-painted-business-cards',
    category: 'Stationery & Tactile Print',
    name: 'Quad-Layer Edge-Painted Cards',
    tagline: '600 GSM Mohawk Superfine cotton stock with Royal Cobalt or Solar Gold painted seams.',
    description:
      'Engineered on our Heidelberg platen press with crisp letterpress or hot-foil impression and zero-curl four-ply lamination.',
    dimensions_mm: '85 × 55 mm',
    bleed_mm: 3.0,
    min_dpi: 300,
    base_unit_price: 8.5,
    setup_fee: 350.0,
    standard_days: 5,
    rush_days: 2,
    supported_gsm_json: JSON.stringify([400, 500, 600]),
    supported_finishes_json: JSON.stringify([
      'Matte Cotton',
      'Solar Gold Foil',
      'Cobalt Edge-Paint',
      'Raised Spot UV',
      'Soft-Touch Velvet',
    ]),
    quantity_tiers_json: JSON.stringify([100, 250, 500, 1000, 2500]),
    featured: 1,
  },
  {
    id: 'prod-cip-suite',
    slug: 'corporate-identity-print-suite',
    category: 'Brand Identity & CIP',
    name: 'Complete Corporate Identity Suite (CIP)',
    tagline:
      '12-piece executive print & identity kit: cards, watermarked letterheads, envelopes, folders, and brand book.',
    description:
      'Designed by our studio art directors and calibrated across offset CMYK + Pantone metallic inks so every touchpoint matches.',
    dimensions_mm: 'A4 + DL + 85 × 55 mm',
    bleed_mm: 3.0,
    min_dpi: 300,
    base_unit_price: 185.0,
    setup_fee: 1400.0,
    standard_days: 7,
    rush_days: 3,
    supported_gsm_json: JSON.stringify([120, 300, 450]),
    supported_finishes_json: JSON.stringify([
      'Matte Cotton',
      'Solar Gold Foil',
      'Raised Spot UV',
      'Cobalt Edge-Paint',
    ]),
    quantity_tiers_json: JSON.stringify([25, 50, 100, 250, 500]),
    featured: 1,
  },
  {
    id: 'prod-rigid-packaging',
    slug: 'magnetic-unboxing-packaging',
    category: 'Packaging & Dielines',
    name: 'Rigid Magnetic Presentation Boxes',
    tagline:
      'Architectural book-cloth & soft-touch rigid boxes with custom EVA foam inserts and foil stamping.',
    description:
      'Includes structural 3D dieline engineering, physical white-sample prototyping, and precision hot-foil debossing.',
    dimensions_mm: '260 × 200 × 85 mm',
    bleed_mm: 5.0,
    min_dpi: 300,
    base_unit_price: 95.0,
    setup_fee: 850.0,
    standard_days: 9,
    rush_days: 4,
    supported_gsm_json: JSON.stringify([350, 500, 600]),
    supported_finishes_json: JSON.stringify([
      'Soft-Touch Velvet',
      'Solar Gold Foil',
      'Raised Spot UV',
      'Matte Cotton',
    ]),
    quantity_tiers_json: JSON.stringify([50, 100, 250, 500, 1000]),
    featured: 1,
  },
  {
    id: 'prod-editorial-lookbook',
    slug: 'smyth-sewn-lookbook',
    category: 'Editorial & Books',
    name: 'Smyth-Sewn Layflat Lookbooks',
    tagline:
      'Museum-grade layflat thread binding with uncoated Arctic Volume interiors and tactile foil covers.',
    description:
      'Ideal for architecture monographs, product catalogs, and investor decks translated into physical artifacts.',
    dimensions_mm: '210 × 280 mm (36 pp)',
    bleed_mm: 3.0,
    min_dpi: 300,
    base_unit_price: 78.0,
    setup_fee: 600.0,
    standard_days: 7,
    rush_days: 3,
    supported_gsm_json: JSON.stringify([170, 250, 350]),
    supported_finishes_json: JSON.stringify(['Matte Cotton', 'Solar Gold Foil', 'Raised Spot UV']),
    quantity_tiers_json: JSON.stringify([50, 100, 250, 500, 1000]),
    featured: 1,
  },
  {
    id: 'prod-expo-banner',
    slug: 'architectural-rollup-banner',
    category: 'Large Format & Events',
    name: 'Anti-Curl Architectural Display System',
    tagline:
      'Weighted anodized aluminum cassette with 420 GSM blockout satin polypropylene graphic.',
    description:
      'Zero-glare studio pigment inks rated for 98% Pantone gamut coverage under harsh exhibition lighting.',
    dimensions_mm: '850 × 2000 mm',
    bleed_mm: 5.0,
    min_dpi: 150,
    base_unit_price: 1450.0,
    setup_fee: 0,
    standard_days: 4,
    rush_days: 1,
    supported_gsm_json: JSON.stringify([330, 420, 500]),
    supported_finishes_json: JSON.stringify(['Matte Cotton', 'Soft-Touch Velvet']),
    quantity_tiers_json: JSON.stringify([1, 2, 5, 10, 25]),
    featured: 0,
  },
  {
    id: 'prod-diecut-stickers',
    slug: 'holographic-foil-labels',
    category: 'Packaging & Dielines',
    name: 'Precision Kiss-Cut & Metallic Roll Labels',
    tagline:
      'Waterproof BOPP & brushed gold/cobalt metallic labels calibrated for automated bottling or hand-pack.',
    description:
      'Laser-cut vector contours with UV weather-shield lamination and food-safe permanent adhesive.',
    dimensions_mm: '60 × 60 mm Custom',
    bleed_mm: 2.0,
    min_dpi: 300,
    base_unit_price: 3.25,
    setup_fee: 220.0,
    standard_days: 4,
    rush_days: 2,
    supported_gsm_json: JSON.stringify([120, 170, 250]),
    supported_finishes_json: JSON.stringify([
      'Solar Gold Foil',
      'Raised Spot UV',
      'Soft-Touch Velvet',
      'Matte Cotton',
    ]),
    quantity_tiers_json: JSON.stringify([250, 500, 1000, 2500, 5000]),
    featured: 0,
  },
];

const SEED_CASES = [
  {
    id: 'case-kanso',
    client: 'Kanso Architecture Zurich',
    industry: 'Architecture & Spatial Design',
    title: 'Monograph & Edge-Painted Studio System',
    summary:
      'Crafted a 64-page Smyth-sewn monograph paired with 600 GSM cobalt-seamed calling cards and blind-debossed site folders.',
    paper_stock: 'Mohawk Superfine Eggshell 600 GSM + Arctic Volume 170 GSM',
    finish_spec: 'Blind Letterpress Deboss + #0138A6 Royal Cobalt Seam Paint',
    color_system: 'CMYK + Pantone 286 C + Metallic 871 C',
    turnaround: '6 Business Days',
    impact_metric: '+42% RFP pitch conversion reported across 300 executive kits',
    palette_json: JSON.stringify(['#0138A6', '#021545', '#DAE7FB', '#F8FAFE']),
  },
  {
    id: 'case-solis',
    client: 'Solis Roastery & Atelier',
    industry: 'Specialty Hospitality & Retail',
    title: 'Tactile Packaging & Solar Foil Label System',
    summary:
      'Engineered custom rigid tasting boxes with micro-embossed orbital gold foil rings and waterproof batch-numbered origin cards.',
    paper_stock: 'G.F Smith Colorplan Imperial Blue 350 GSM',
    finish_spec: 'Hot Stamped Solar Gold Foil (#FDC803) + Soft-Touch Lamination',
    color_system: 'Pantone 2955 C + Kurz Luxor 220 Gold Foil',
    turnaround: '7 Business Days',
    impact_metric: 'Sold out 2,500 collector editions within 72 hours of launch',
    palette_json: JSON.stringify(['#021545', '#FDC803', '#8F6800', '#FFF6CC']),
  },
  {
    id: 'case-meridian',
    client: 'Meridian BioLabs',
    industry: 'Deep-Tech & Scientific Instruments',
    title: 'Conference Expo Architecture & Investor CIP Kit',
    summary:
      'Delivered glare-free 2m architectural display monoliths, precision technical data sheets, and serialized hardware welcome kits.',
    paper_stock: '420 GSM Blockout Satin + 450 GSM Silk Coated',
    finish_spec: 'Raised 3D Spot UV Circuit Schematics + Anodized Cassette',
    color_system: 'Calibrated G7 Master CMYK + Spot White',
    turnaround: '48-Hour Rush Press',
    impact_metric: 'Zero color delta (ΔE < 1.1) across 14 substrate formats',
    palette_json: JSON.stringify(['#0138A6', '#FDC803', '#0F1D3A', '#EEF3FB']),
  },
];

const SEED_ORDERS = [
  {
    id: 1,
    reference: 'BP-2026-0104',
    customer_name: 'Nadia Mansour',
    customer_email: 'nadia@atelier-noor.example',
    organization: 'Atelier Noor',
    product_id: 'prod-luxe-cards',
    product_name: 'Quad-Layer Edge-Painted Cards',
    quantity: 500,
    gsm: 600,
    finish: 'Solar Gold Foil',
    turnaround_mode: 'standard',
    artwork_title: 'atelier-noor-master-card-v3.pdf',
    preflight_dpi: 350,
    preflight_status: '350 DPI Verified • 3mm Bleed Pass',
    notes: 'Match gold foil to logo orbital ring swatch.',
    unit_price: 10.62,
    total_price: 5310.0,
    press_stage: 'On Press — Hot Foil Stamping',
    estimated_ship_date: '2026-12-05',
    created_at: '2026-11-29T14:20:00Z',
  },
  {
    id: 2,
    reference: 'BP-2026-0108',
    customer_name: 'Liam Chen',
    customer_email: 'liam@verve-systems.example',
    organization: 'Verve Robotics',
    product_id: 'prod-cip-suite',
    product_name: 'Complete Corporate Identity Suite (CIP)',
    quantity: 100,
    gsm: 450,
    finish: 'Cobalt Edge-Paint',
    turnaround_mode: 'rush',
    artwork_title: 'verve-cip-12pc-print-ready.pdf',
    preflight_dpi: 320,
    preflight_status: '320 DPI Verified • 3mm Bleed Pass',
    notes: 'Deliver to Booth B14 conference dock.',
    unit_price: 336.5,
    total_price: 33650.0,
    press_stage: 'Plate & Foil Calibration',
    estimated_ship_date: '2026-12-02',
    created_at: '2026-11-30T09:45:00Z',
  },
];

function createMemoryStore() {
  const products = [...SEED_PRODUCTS];
  const cases = [...SEED_CASES];
  const orders = [...SEED_ORDERS];
  const accounts = new Map();
  const briefs = [];
  let nextOrderId = orders.length + 1;

  return {
    engine: 'memory-serverless',
    getProducts: () =>
      [...products].sort((a, b) => b.featured - a.featured || a.base_unit_price - b.base_unit_price),
    getProductById: (id) => products.find((p) => p.id === id) || null,
    getPortfolioCases: () => [...cases],
    getOrders: (email) => {
      if (email) {
        return orders
          .filter((o) => o.customer_email.toLowerCase() === email.toLowerCase())
          .slice()
          .reverse()
          .slice(0, 20);
      }
      return orders.slice().reverse().slice(0, 8);
    },
    getOrderByReference: (ref) =>
      orders.find((o) => o.reference.toUpperCase() === ref.toUpperCase()) || null,
    insertOrder: (orderData) => {
      const created = { id: nextOrderId++, ...orderData };
      orders.push(created);
      return created;
    },
    getAccount: (email) => accounts.get(email.toLowerCase()) || null,
    insertAccount: (acc) => {
      const row = {
        email: acc.email.toLowerCase(),
        display_name: acc.displayName,
        backup_codes_json: JSON.stringify(acc.backupCodes),
        created_at: acc.createdAt,
      };
      accounts.set(row.email, row);
      return row;
    },
    insertBrief: (briefData) => {
      briefs.push({ id: briefs.length + 1, ...briefData });
    },
  };
}

async function initStore() {
  try {
    // Use writable /tmp on Vercel serverless, or server/data locally
    const sqliteMod = await import('node:sqlite');
    const DatabaseSync = sqliteMod.DatabaseSync;
    const baseDir = process.env.VERCEL
      ? path.join(os.tmpdir(), 'brandi-print-data')
      : path.join(__dirname, 'data');
    fs.mkdirSync(baseDir, { recursive: true });
    const dbPath = path.join(baseDir, 'brandi.sqlite');
    const sqlite = new DatabaseSync(dbPath);

    sqlite.exec(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        category TEXT NOT NULL,
        name TEXT NOT NULL,
        tagline TEXT NOT NULL,
        description TEXT NOT NULL,
        dimensions_mm TEXT NOT NULL,
        bleed_mm REAL NOT NULL DEFAULT 3.0,
        min_dpi INTEGER NOT NULL DEFAULT 300,
        base_unit_price REAL NOT NULL,
        setup_fee REAL NOT NULL DEFAULT 0,
        standard_days INTEGER NOT NULL DEFAULT 5,
        rush_days INTEGER NOT NULL DEFAULT 2,
        supported_gsm_json TEXT NOT NULL,
        supported_finishes_json TEXT NOT NULL,
        quantity_tiers_json TEXT NOT NULL,
        featured INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS portfolio_cases (
        id TEXT PRIMARY KEY,
        client TEXT NOT NULL,
        industry TEXT NOT NULL,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        paper_stock TEXT NOT NULL,
        finish_spec TEXT NOT NULL,
        color_system TEXT NOT NULL,
        turnaround TEXT NOT NULL,
        impact_metric TEXT NOT NULL,
        palette_json TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        organization TEXT,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        gsm INTEGER NOT NULL,
        finish TEXT NOT NULL,
        turnaround_mode TEXT NOT NULL,
        artwork_title TEXT,
        preflight_dpi INTEGER,
        preflight_status TEXT NOT NULL,
        notes TEXT,
        unit_price REAL NOT NULL,
        total_price REAL NOT NULL,
        press_stage TEXT NOT NULL DEFAULT 'Preflight Verified',
        estimated_ship_date TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS studio_accounts (
        email TEXT PRIMARY KEY,
        display_name TEXT NOT NULL,
        backup_codes_json TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS custom_briefs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference TEXT UNIQUE NOT NULL,
        contact_name TEXT NOT NULL,
        contact_email TEXT NOT NULL,
        scope_type TEXT NOT NULL,
        brand_stage TEXT NOT NULL,
        deliverables_json TEXT NOT NULL,
        budget_band TEXT NOT NULL,
        timeline_weeks TEXT NOT NULL,
        vision_notes TEXT,
        created_at TEXT NOT NULL
      );
    `);

    const countRow = sqlite.prepare('SELECT COUNT(*) as cnt FROM products').get();
    if (!countRow || countRow.cnt === 0) {
      const insProd = sqlite.prepare(`
        INSERT INTO products (
          id, slug, category, name, tagline, description,
          dimensions_mm, bleed_mm, min_dpi, base_unit_price, setup_fee,
          standard_days, rush_days, supported_gsm_json, supported_finishes_json,
          quantity_tiers_json, featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const p of SEED_PRODUCTS) {
        insProd.run(
          p.id,
          p.slug,
          p.category,
          p.name,
          p.tagline,
          p.description,
          p.dimensions_mm,
          p.bleed_mm,
          p.min_dpi,
          p.base_unit_price,
          p.setup_fee,
          p.standard_days,
          p.rush_days,
          p.supported_gsm_json,
          p.supported_finishes_json,
          p.quantity_tiers_json,
          p.featured
        );
      }

      const insCase = sqlite.prepare(`
        INSERT INTO portfolio_cases (
          id, client, industry, title, summary, paper_stock, finish_spec,
          color_system, turnaround, impact_metric, palette_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const c of SEED_CASES) {
        insCase.run(
          c.id,
          c.client,
          c.industry,
          c.title,
          c.summary,
          c.paper_stock,
          c.finish_spec,
          c.color_system,
          c.turnaround,
          c.impact_metric,
          c.palette_json
        );
      }

      const insOrder = sqlite.prepare(`
        INSERT INTO orders (
          reference, customer_name, customer_email, organization,
          product_id, product_name, quantity, gsm, finish, turnaround_mode,
          artwork_title, preflight_dpi, preflight_status, notes,
          unit_price, total_price, press_stage, estimated_ship_date, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const o of SEED_ORDERS) {
        insOrder.run(
          o.reference,
          o.customer_name,
          o.customer_email,
          o.organization,
          o.product_id,
          o.product_name,
          o.quantity,
          o.gsm,
          o.finish,
          o.turnaround_mode,
          o.artwork_title,
          o.preflight_dpi,
          o.preflight_status,
          o.notes,
          o.unit_price,
          o.total_price,
          o.press_stage,
          o.estimated_ship_date,
          o.created_at
        );
      }
    }

    return {
      engine: process.env.VERCEL ? 'sqlite-tmp' : 'sqlite-disk',
      getProducts: () =>
        sqlite
          .prepare('SELECT * FROM products ORDER BY featured DESC, base_unit_price ASC')
          .all(),
      getProductById: (id) => sqlite.prepare('SELECT * FROM products WHERE id = ?').get(id) || null,
      getPortfolioCases: () => sqlite.prepare('SELECT * FROM portfolio_cases').all(),
      getOrders: (email) =>
        email
          ? sqlite
              .prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY id DESC LIMIT 20')
              .all(email.toLowerCase())
          : sqlite.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 8').all(),
      getOrderByReference: (ref) =>
        sqlite.prepare('SELECT * FROM orders WHERE UPPER(reference) = ?').get(ref.toUpperCase()) ||
        null,
      insertOrder: (o) => {
        sqlite
          .prepare(`
            INSERT INTO orders (
              reference, customer_name, customer_email, organization,
              product_id, product_name, quantity, gsm, finish, turnaround_mode,
              artwork_title, preflight_dpi, preflight_status, notes,
              unit_price, total_price, press_stage, estimated_ship_date, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `)
          .run(
            o.reference,
            o.customer_name,
            o.customer_email,
            o.organization,
            o.product_id,
            o.product_name,
            o.quantity,
            o.gsm,
            o.finish,
            o.turnaround_mode,
            o.artwork_title,
            o.preflight_dpi,
            o.preflight_status,
            o.notes,
            o.unit_price,
            o.total_price,
            o.press_stage,
            o.estimated_ship_date,
            o.created_at
          );
        return sqlite.prepare('SELECT * FROM orders WHERE reference = ?').get(o.reference);
      },
      getAccount: (email) =>
        sqlite.prepare('SELECT * FROM studio_accounts WHERE email = ?').get(email.toLowerCase()) ||
        null,
      insertAccount: (acc) => {
        sqlite
          .prepare(`
            INSERT INTO studio_accounts (email, display_name, backup_codes_json, created_at)
            VALUES (?, ?, ?, ?)
          `)
          .run(
            acc.email.toLowerCase(),
            acc.displayName,
            JSON.stringify(acc.backupCodes),
            acc.createdAt
          );
        return sqlite
          .prepare('SELECT * FROM studio_accounts WHERE email = ?')
          .get(acc.email.toLowerCase());
      },
      insertBrief: (b) => {
        sqlite
          .prepare(`
            INSERT INTO custom_briefs (
              reference, contact_name, contact_email, scope_type, brand_stage,
              deliverables_json, budget_band, timeline_weeks, vision_notes, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `)
          .run(
            b.reference,
            b.contact_name,
            b.contact_email,
            b.scope_type,
            b.brand_stage,
            b.deliverables_json,
            b.budget_band,
            b.timeline_weeks,
            b.vision_notes,
            b.created_at
          );
      },
    };
  } catch {
    // Seamless fallback on Node 20/22 runtimes without node:sqlite
    return createMemoryStore();
  }
}

export const store = await initStore();
