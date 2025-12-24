from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query
from app.core.models import Supplier
from app.storage.base import StorageInterface
from app.storage.json_storage import JsonStorage

router = APIRouter()

storage: StorageInterface = JsonStorage()

@router.get("/suppliers", response_model=List[Supplier], tags=["suppliers"])
async def get_all_suppliers():
    """
    Get all suppliers
    
    Returns:
        List of all suppliers in the system
    """
    try:
        return await storage.get_all_suppliers()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving suppliers: {str(e)}")

@router.post("/suppliers", response_model=Supplier, status_code=201, tags=["suppliers"])
async def create_supplier(supplier: Supplier):
    """
    Create a new supplier
    
    Args:
        supplier: Supplier data to create
    
    Returns:
        Created supplier with assigned ID
    """
    try:
        # Ensure no ID is passed (will be auto-generated)
        supplier.id = None
        return await storage.create_supplier(supplier)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating supplier: {str(e)}")

@router.get("/suppliers/{supplier_id}", response_model=Supplier, tags=["suppliers"])
async def get_supplier(supplier_id: str):
    """
    Get a specific supplier by ID
    
    Args:
        supplier_id: Unique supplier identifier
    
    Returns:
        Supplier details
    
    Raises:
        HTTPException: 404 if supplier not found
    """
    try:
        supplier = await storage.get_supplier_by_id(supplier_id)
        if not supplier:
            raise HTTPException(status_code=404, detail=f"Supplier with ID {supplier_id} not found")
        return supplier
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving supplier: {str(e)}")

@router.put("/suppliers/{supplier_id}", response_model=Supplier, tags=["suppliers"])
async def update_supplier(supplier_id: str, supplier: Supplier):
    """
    Update an existing supplier
    
    Args:
        supplier_id: Unique supplier identifier
        supplier: Updated supplier data
    
    Returns:
        Updated supplier
    
    Raises:
        HTTPException: 404 if supplier not found
    """
    try:
        existing_supplier = await storage.get_supplier_by_id(supplier_id)
        if not existing_supplier:
            raise HTTPException(status_code=404, detail=f"Supplier with ID {supplier_id} not found")
        
        updated_supplier = await storage.update_supplier(supplier_id, supplier)
        return updated_supplier
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating supplier: {str(e)}")

@router.delete("/suppliers/{supplier_id}", status_code=204, tags=["suppliers"])
async def delete_supplier(supplier_id: str):
    """
    Delete a supplier
    
    Args:
        supplier_id: Unique supplier identifier
    
    Raises:
        HTTPException: 404 if supplier not found
    """
    try:
        success = await storage.delete_supplier(supplier_id)
        if not success:
            raise HTTPException(status_code=404, detail=f"Supplier with ID {supplier_id} not found")
        return None
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting supplier: {str(e)}")

@router.get("/suppliers/search/", response_model=List[Supplier], tags=["suppliers"])
async def search_suppliers(q: str = Query(..., description="Search query")):
    """
    Search suppliers by name, category, or contact information
    
    Args:
        q: Search query string
    
    Returns:
        List of suppliers matching the search criteria
    """
    try:
        if not q or not q.strip():
            return await storage.get_all_suppliers()
        
        return await storage.search_suppliers(q)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error searching suppliers: {str(e)}")

@router.get("/suppliers/category/{category}", response_model=List[Supplier], tags=["suppliers"])
async def get_suppliers_by_category(category: str):
    """
    Get suppliers filtered by category
    
    Args:
        category: Supplier category (e.g., meubles, matières premières, etc.)
    
    Returns:
        List of suppliers in the specified category
    """
    try:
        return await storage.get_suppliers_by_category(category)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error filtering suppliers by category: {str(e)}")

@router.get("/categories", response_model=List[str], tags=["categories"])
async def get_categories():
    """
    Get all unique supplier categories
    
    Returns:
        List of unique category names
    """
    try:
        suppliers = await storage.get_all_suppliers()
        categories = list(set(supplier.category for supplier in suppliers))
        return sorted(categories)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving categories: {str(e)}")