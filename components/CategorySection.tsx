import { Supplier, SupplierCategory } from '@/types/supplier';
import SupplierCard from './SupplierCard';

interface CategorySectionProps {
  category: SupplierCategory;
  suppliers: Supplier[];
}

const categoryLabels: Record<SupplierCategory, string> = {
  wood: 'Wood',
  fabric: 'Fabric',
  hardware: 'Hardware',
  metal: 'Metal',
  glass: 'Glass',
  upholstery: 'Upholstery',
  leather: 'Leather',
  foam: 'Foam',
  paint: 'Paint',
  adhesives: 'Adhesives',
};

export default function CategorySection({ category, suppliers }: CategorySectionProps) {
  if (suppliers.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">
          {categoryLabels[category]}
        </h2>
        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
          {suppliers.length} {suppliers.length === 1 ? 'supplier' : 'suppliers'}
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suppliers.map((supplier) => (
          <SupplierCard key={supplier.id} supplier={supplier} />
        ))}
      </div>
    </div>
  );
}
