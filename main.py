from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
import uvicorn
from pathlib import Path

from app.api.routes import router as api_router
from app.storage.json_storage import JsonStorage

app = FastAPI(
    title="Suppliers Management API",
    description="Complete suppliers management system with REST API and modern UI",
    version="1.0.0"
)

# Mount static files
current_dir = Path(__file__).parent
static_dir = current_dir / "app" / "static"
templates_dir = current_dir / "app" / "templates"

app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

# Initialize templates
templates = Jinja2Templates(directory=str(templates_dir))

# Include API routes
api_prefix = "/api"
app.include_router(api_router, prefix=api_prefix)

# Storage instance
storage = JsonStorage()

@app.get("/", response_class=RedirectResponse)
async def root():
    """Redirect root to dashboard"""
    return RedirectResponse(url="/suppliers")

@app.get("/suppliers", response_class=HTMLResponse)
async def dashboard(request: Request):
    """Main dashboard showing all suppliers grouped by category"""
    try:
        suppliers = await storage.get_all_suppliers()
        categories = sorted(list(set(s.category for s in suppliers)))
        
        return templates.TemplateResponse(
            "dashboard.html",
            {
                "request": request,
                "suppliers": suppliers,
                "categories": categories,
                "title": "Dashboard Fournisseurs"
            }
        )
    except Exception as e:
        return templates.TemplateResponse(
            "error.html",
            {
                "request": request,
                "error": f"Error loading suppliers: {str(e)}",
                "title": "Erreur"
            }
        )

@app.get("/suppliers/new", response_class=HTMLResponse)
async def create_supplier_page(request: Request):
    """Page to create a new supplier"""
    try:
        categories = await storage.get_suppliers_by_category("all")
        unique_categories = sorted(list(set(s.category for s in categories)))
        
        return templates.TemplateResponse(
            "supplier_form.html",
            {
                "request": request,
                "categories": unique_categories,
                "title": "Nouveau Fournisseur",
                "is_edit": False,
                "supplier": None
            }
        )
    except Exception as e:
        return templates.TemplateResponse(
            "error.html",
            {
                "request": request,
                "error": f"Error loading categories: {str(e)}",
                "title": "Erreur"
            }
        )

@app.get("/suppliers/{supplier_id}", response_class=HTMLResponse)
async def supplier_profile(request: Request, supplier_id: str):
    """Supplier profile page"""
    try:
        supplier = await storage.get_supplier_by_id(supplier_id)
        if not supplier:
            return templates.TemplateResponse(
                "404.html",
                {
                    "request": request,
                    "title": "Fournisseur non trouvé"
                }
            )
        
        return templates.TemplateResponse(
            "supplier_profile.html",
            {
                "request": request,
                "supplier": supplier,
                "title": f"Fournisseur - {supplier.name}"
            }
        )
    except Exception as e:
        return templates.TemplateResponse(
            "error.html",
            {
                "request": request,
                "error": f"Error loading supplier: {str(e)}",
                "title": "Erreur"
            }
        )

@app.get("/suppliers/{supplier_id}/edit", response_class=HTMLResponse)
async def edit_supplier_page(request: Request, supplier_id: str):
    """Page to edit an existing supplier"""
    try:
        supplier = await storage.get_supplier_by_id(supplier_id)
        if not supplier:
            return templates.TemplateResponse(
                "404.html",
                {
                    "request": request,
                    "title": "Fournisseur non trouvé"
                }
            )
        
        all_suppliers = await storage.get_all_suppliers()
        categories = sorted(list(set(s.category for s in all_suppliers)))
        
        return templates.TemplateResponse(
            "supplier_form.html",
            {
                "request": request,
                "supplier": supplier,
                "categories": categories,
                "title": f"Modifier - {supplier.name}",
                "is_edit": True
            }
        )
    except Exception as e:
        return templates.TemplateResponse(
            "error.html",
            {
                "request": request,
                "error": f"Error loading supplier: {str(e)}",
                "title": "Erreur"
            }
        )

@app.get("/search", response_class=HTMLResponse)
async def search_page(request: Request, q: str = None):
    """Search results page"""
    try:
        if not q:
            suppliers = []
        else:
            suppliers = await storage.search_suppliers(q)
        
        return templates.TemplateResponse(
            "search_results.html",
            {
                "request": request,
                "suppliers": suppliers,
                "query": q or "",
                "title": "Résultats de recherche"
            }
        )
    except Exception as e:
        return templates.TemplateResponse(
            "error.html",
            {
                "request": request,
                "error": f"Error performing search: {str(e)}",
                "title": "Erreur"
            }
        )

@app.get("/test-data")
async def test_data():
    """Debug endpoint to verify data"""
    try:
        suppliers = await storage.get_all_suppliers()
        return {
            "supplier_count": len(suppliers),
            "categories": sorted(list(set(s.category for s in suppliers)))
        }
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )