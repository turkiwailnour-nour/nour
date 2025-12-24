import { Supplier } from '@/types/supplier';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'suppliers.json');

// Ensure data directory exists
async function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Read suppliers from file
async function readSuppliersFromFile(): Promise<Supplier[]> {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    // If file doesn't exist, return empty array
    return [];
  }
}

// Write suppliers to file
async function writeSuppliersToFile(suppliers: Supplier[]): Promise<void> {
  await ensureDataDirectory();
  await fs.writeFile(DATA_FILE, JSON.stringify(suppliers, null, 2), 'utf-8');
}

export async function getAllSuppliers(): Promise<Supplier[]> {
  return readSuppliersFromFile();
}

export async function getSupplierById(id: string): Promise<Supplier | null> {
  const suppliers = await readSuppliersFromFile();
  return suppliers.find(s => s.id === id) || null;
}

export async function createSupplier(supplierData: Omit<Supplier, 'id' | 'createdDate' | 'lastUpdatedDate'>): Promise<Supplier> {
  const suppliers = await readSuppliersFromFile();
  
  const newSupplier: Supplier = {
    ...supplierData,
    id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
    createdDate: new Date().toISOString(),
    lastUpdatedDate: new Date().toISOString(),
  };
  
  suppliers.push(newSupplier);
  await writeSuppliersToFile(suppliers);
  
  return newSupplier;
}

export async function updateSupplier(id: string, supplierData: Partial<Omit<Supplier, 'id' | 'createdDate'>>): Promise<Supplier | null> {
  const suppliers = await readSuppliersFromFile();
  const index = suppliers.findIndex(s => s.id === id);
  
  if (index === -1) {
    return null;
  }
  
  suppliers[index] = {
    ...suppliers[index],
    ...supplierData,
    lastUpdatedDate: new Date().toISOString(),
  };
  
  await writeSuppliersToFile(suppliers);
  
  return suppliers[index];
}

export async function deleteSupplier(id: string): Promise<boolean> {
  const suppliers = await readSuppliersFromFile();
  const filteredSuppliers = suppliers.filter(s => s.id !== id);
  
  if (filteredSuppliers.length === suppliers.length) {
    return false;
  }
  
  await writeSuppliersToFile(filteredSuppliers);
  return true;
}

export async function getSuppliersByCategory(category: string): Promise<Supplier[]> {
  const suppliers = await readSuppliersFromFile();
  return suppliers.filter(s => s.category === category);
}

export async function getSuppliersByStatus(status: string): Promise<Supplier[]> {
  const suppliers = await readSuppliersFromFile();
  return suppliers.filter(s => s.status === status);
}

export async function searchSuppliers(query: string): Promise<Supplier[]> {
  const suppliers = await readSuppliersFromFile();
  const lowerQuery = query.toLowerCase();
  
  return suppliers.filter(s => 
    s.companyName.toLowerCase().includes(lowerQuery) ||
    s.contactInformation.contactPersonName.toLowerCase().includes(lowerQuery)
  );
}
