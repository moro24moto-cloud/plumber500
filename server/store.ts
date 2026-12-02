import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SITE_DATA } from '../src/data/defaultSiteData.ts';
import type { ContactRequest, PublicSiteData, ReviewItem } from '../src/types/site.ts';

interface StoredInteractions {
  reviews: ReviewItem[];
  contactRequests: ContactRequest[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'interactions.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readInteractions(): StoredInteractions {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    const initial: StoredInteractions = { reviews: [], contactRequests: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoredInteractions>;
    return {
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      contactRequests: Array.isArray(parsed.contactRequests) ? parsed.contactRequests : [],
    };
  } catch {
    return { reviews: [], contactRequests: [] };
  }
}

function writeInteractions(data: StoredInteractions): void {
  ensureDataDir();
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

export function getPublicSiteData(): PublicSiteData {
  const interactions = readInteractions();
  return {
    ...DEFAULT_SITE_DATA,
    reviews: interactions.reviews,
  };
}

export function addContactRequest(
  reqData: Omit<ContactRequest, 'id' | 'createdAt'>
): ContactRequest {
  const db = readInteractions();
  const newItem: ContactRequest = {
    id: `req-${crypto.randomUUID().slice(0, 8)}`,
    name: reqData.name,
    phone: reqData.phone,
    serviceType: reqData.serviceType,
    problemDetails: reqData.problemDetails,
    createdAt: new Date().toISOString(),
  };
  db.contactRequests.unshift(newItem);
  writeInteractions(db);
  return newItem;
}

export function addCustomerReview(
  revData: Omit<ReviewItem, 'id' | 'createdAt'>
): ReviewItem {
  const db = readInteractions();
  const newReview: ReviewItem = {
    id: `rev-${crypto.randomUUID().slice(0, 8)}`,
    customerName: revData.customerName,
    district: revData.district,
    serviceType: revData.serviceType,
    comment: revData.comment,
    createdAt: new Date().toISOString(),
  };
  db.reviews.unshift(newReview);
  writeInteractions(db);
  return newReview;
}
