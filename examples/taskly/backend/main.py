from fastapi import FastAPI
from auth import login
app = FastAPI()
@app.post("/login")
def do_login(u: str, p: str): return {"token": login(u, p)}
@app.get("/tasks")
def tasks(): return []
