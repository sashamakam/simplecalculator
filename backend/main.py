from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class input(BaseModel):
    num1: float
    num2: float

@app.get("/health")
def health():
    return {"status":"ok"}

@app.post("/add")
def add(x:input):
    return x.num1 + x.num2

@app.post("/sub")
def sub(x:input):
    return x.num1 - x.num2

@app.post("/mul")
def mul(x:input):
    return x.num1 * x.num2

@app.post("/div")
def div(x:input):
    if x.num2==0:
        raise HTTPException(status_code=400, detail="Cannot divide by zero")
    return x.num1 / x.num2
    