"""
Vermeer Analytics Application Server
"""
import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from routes.v1 import engine_performance, equipment_utilization, maintenance_management

app = FastAPI(title="Vermeer Analytics")

# Include API routes
app.include_router(engine_performance.router, prefix="/api/v1", tags=["engine"])
app.include_router(equipment_utilization.router, prefix="/api/v1", tags=["utilization"])
app.include_router(maintenance_management.router, prefix="/api/v1", tags=["maintenance"])

# Health check endpoint
@app.get("/api/hello")
async def hello():
    return {"message": "Vermeer Analytics API is running", "status": "healthy"}

# Serve static files (built frontend)
static_dir = os.path.join(os.path.dirname(__file__), "backend", "static")
if os.path.exists(static_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(static_dir, "assets")), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Serve index.html for all routes (SPA)
        index_path = os.path.join(static_dir, "index.html")
        if os.path.exists(index_path):
            return FileResponse(index_path)
        return {"error": "Frontend not built. Run 'npm run build' in frontend directory."}

if __name__ == "__main__":
    uvicorn.run("run_app:app", host="0.0.0.0", port=8080, reload=True)

