from fastapi import FastAPI

app = FastAPI(
    title="ResQNet API",
    description="Backend API for ResQNet Disaster Management Platform",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "ResQNet API is running"
    }