from abc import ABC, abstractmethod
from typing import List, Optional, Dict, Any
from app.core.models import Supplier

class StorageInterface(ABC):
    """
    Abstract base class for storage implementations.
    This allows switching between different storage backends (JSON, database, etc.)
    """
    
    @abstractmethod
    async def get_all_suppliers(self) -> List[Supplier]:
        """Retrieve all suppliers"""
        pass
    
    @abstractmethod
    async def get_supplier_by_id(self, supplier_id: str) -> Optional[Supplier]:
        """Get a specific supplier by ID"""
        pass
    
    @abstractmethod
    async def create_supplier(self, supplier: Supplier) -> Supplier:
        """Create a new supplier"""
        pass
    
    @abstractmethod
    async def update_supplier(self, supplier_id: str, supplier: Supplier) -> Optional[Supplier]:
        """Update an existing supplier"""
        pass
    
    @abstractmethod
    async def delete_supplier(self, supplier_id: str) -> bool:
        """Delete a supplier"""
        pass
    
    @abstractmethod
    async def search_suppliers(self, query: str) -> List[Supplier]:
        """Search suppliers by name, category, or contact info"""
        pass
    
    @abstractmethod
    async def get_suppliers_by_category(self, category: str) -> List[Supplier]:
        """Get suppliers filtered by category"""
        pass