from fastapi import FastAPI
from app.api.routes import health, customers

app = FastAPI(
    title="Proposly API",
    description="API para gerenciamento de propostas e clientes.",
    version="0.1.0",
)

app.include_router(health.router)
app.include_router(customers.router)


@app.get("/")
def root():
    return {
        "message": "Bem-vindo à API do Proposly!"
    }