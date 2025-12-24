import json
import uuid
from typing import List, Optional
from pathlib import Path
import aiofiles
from datetime import datetime

from app.storage.base import StorageInterface
from app.core.models import Supplier

class JsonStorage(StorageInterface):
    """JSON file-based storage implementation"""
    
    def __init__(self, data_file: str = "data/suppliers.json"):
        self.data_file = Path(data_file)
        # Ensure data directory exists
        self.data_file.parent.mkdir(parents=True, exist_ok=True)
    
    async def _load_data(self) -> List[Supplier]:
        """Load supplier data from JSON file"""
        if not self.data_file.exists():
            return []
        
        try:
            async with aiofiles.open(self.data_file, 'r', encoding='utf-8') as f:
                content = await f.read()
                if not content.strip():
                    return []
                
                data = json.loads(content)
                suppliers = []
                
                for item in data:
                    # Convert string datetime back to datetime object
                    if 'created_at' in item and isinstance(item['created_at'], str):
                        item['created_at'] = datetime.fromisoformat(item['created_at'])
                    
                    suppliers.append(Supplier(**item))
                
                return suppliers
        except Exception as e:
            print(f"Error loading data: {e}")
            return []
    
    async def _save_data(self, suppliers: List[Supplier]) -> bool:
        """Save supplier data to JSON file"""
        try:
            # Convert to dict for JSON serialization
            data = []
            for supplier in suppliers:
                supplier_dict = supplier.model_dump()
                # Convert datetime to ISO format string
                if supplier_dict.get('created_at'):
                    supplier_dict['created_at'] = supplier_dict['created_at'].isoformat()
                data.append(supplier_dict)
            
            async with aiofiles.open(self.data_file, 'w', encoding='utf-8') as f:
                await f.write(json.dumps(data, indent=2, ensure_ascii=False))
            
            return True
        except Exception as e:
            print(f"Error saving data: {e}")
            return False
    
    async def get_all_suppliers(self) -> List[Supplier]:
        """Retrieve all suppliers"""
        return await self._load_data()
    
    async def get_supplier_by_id(self, supplier_id: str) -> Optional[Supplier]:
        """Get a specific supplier by ID"""
        suppliers = await self._load_data()
        return next((s for s in suppliers if s.id == supplier_id), None)
    
    async def create_supplier(self, supplier: Supplier) -> Supplier:
        """Create a new supplier"""
        suppliers = await self._load_data()
        
        # Generate ID if not provided
        if not supplier.id:
            supplier.id = str(uuid.uuid4())
        
        # Check if ID already exists
        if any(s.id == supplier.id for s in suppliers):
            raise ValueError(f"Supplier with ID {supplier.id} already exists")
        
        # Set creation timestamp if not provided
        if not supplier.created_at:
            supplier.created_at = datetime.now()
        
        suppliers.append(supplier)
        await self._save_data(suppliers)
        
        return supplier
    
    async def update_supplier(self, supplier_id: str, supplier: Supplier) -> Optional[Supplier]:
        """Update an existing supplier"""
        suppliers = await self._load_data()
        
        for i, existing_supplier in enumerate(suppliers):
            if existing_supplier.id == supplier_id:
                # Preserve the original ID and creation timestamp
                supplier.id = supplier_id
                if not supplier.created_at and existing_supplier.created_at:
                    supplier.created_at = existing_supplier.created_at
                
                suppliers[i] = supplier
                await self._save_data(suppliers)
                return supplier
        
        return None
    
    async def delete_supplier(self, supplier_id: str) -> bool:
        """Delete a supplier"""
        suppliers = await self._load_data()
        
        initial_count = len(suppliers)
        suppliers = [s for s in suppliers if s.id != supplier_id]
        
        if len(suppliers) < initial_count:
            await self._save_data(suppliers)
            return True
        
        return False
    
    async def search_suppliers(self, query: str) -> List[Supplier]:
        """Search suppliers by name, category, or contact info"""
        if not query:
            return await self.get_all_suppliers()
        
        suppliers = await self._load_data()
        query = query.lower()
        
        results = []
        for supplier in suppliers:
            searchable_text = f"""
                {supplier.name} {supplier.category} {supplier.contact_person}
                {supplier.email} {supplier.phone} {supplier.address}
                {supplier.nif or ''} {supplier.rc or ''} {supplier.tax_id or ''}
                {supplier.notes or ''}
            """.lower()
            
            if query in searchable_text:
                results.append(supplier)
        
        return results
    
    async def get_suppliers_by_category(self, category: str) -> List[Supplier]:
        """Get suppliers filtered by category"""
        suppliers = await self._load_data()
        return [s for s in suppliers if s.category.lower() == category.lower()]