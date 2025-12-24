from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from typing import Optional, Literal

class Supplier(BaseModel):
    id: Optional[str] = Field(default=None, description="Unique supplier identifier")
    name: str = Field(..., description="Supplier company name")
    category: str = Field(..., description="Supplier category (e.g., meubles, matières premières)")
    
    # Contact Information
    contact_person: str = Field(..., description="Primary contact person name")
    phone: str = Field(..., description="Contact phone number")
    email: EmailStr = Field(..., description="Contact email address")
    address: str = Field(..., description="Full business address")
    
    # Tax Information
    nif: Optional[str] = Field(None, description="Numéro d'Identification Fiscale")
    rc: Optional[str] = Field(None, description="Registre de Commerce")
    tax_id: Optional[str] = Field(None, description="Tax identification number")
    payment_terms: str = Field("30 jours", description="Payment terms")
    
    # Additional Information
    notes: Optional[str] = Field(None, description="Additional notes about supplier")
    status: Literal["actif", "inactif", "suspendu"] = Field("actif", description="Supplier status")
    created_at: Optional[datetime] = Field(default_factory=datetime.now, description="Creation timestamp")

    class Config:
        json_schema_extra = {
            "example": {
                "name": "Fournisseur Exemple SARL",
                "category": "meubles",
                "contact_person": "Jean Dupont",
                "phone": "+33 1 23 45 67 89",
                "email": "contact@example.com",
                "address": "123 Rue de Commerce, 75001 Paris, France",
                "nif": "FR12345678901",
                "rc": "Paris B 123456789",
                "tax_id": "FR12345678901",
                "payment_terms": "30 jours",
                "notes": "Fournisseur de qualité pour meubles de bureau",
                "status": "actif"
            }
        }