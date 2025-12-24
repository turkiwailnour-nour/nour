import { NextRequest, NextResponse } from 'next/server';
import { getAllSuppliers, createSupplier, searchSuppliers } from '@/lib/supplierStorage';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('search');
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    
    let suppliers = await getAllSuppliers();
    
    // Filter by search query
    if (query) {
      suppliers = await searchSuppliers(query);
    }
    
    // Filter by category
    if (category && category !== 'all') {
      suppliers = suppliers.filter(s => s.category === category);
    }
    
    // Filter by status
    if (status && status !== 'all') {
      suppliers = suppliers.filter(s => s.status === status);
    }
    
    return NextResponse.json(suppliers);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch suppliers' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newSupplier = await createSupplier(body);
    return NextResponse.json(newSupplier, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create supplier' },
      { status: 500 }
    );
  }
}
