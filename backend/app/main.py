
from fastapi import FastAPI

app = FastAPI(
    title="Proposly API",
    description="API para gerenciamento de propostas e clientes.",
    version="0.1.0",
)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "application": "Proposly API",
    }


@app.get("/")
def root():
    return {
        "message": "Bem-vindo à API do Proposly!"
    }
