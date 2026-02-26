from fastapi import FastAPI
import joblib
import numpy as np
from pydantic import BaseModel

app = FastAPI()

model = joblib.load("career_model.pkl")

class CareerInput(BaseModel):
    logical: int
    creative: int
    social: int
    experimental: int
    tech: int
    data: int
    leadership: int
    workSpeed: float

@app.post("/predict")
def predict(data: CareerInput):
    input_data = np.array([[
        data.logical,
        data.creative,
        data.social,
        data.experimental,
        data.tech,
        data.data,
        data.leadership,
        data.workSpeed
    ]])

    prediction = model.predict(input_data)

    return {"recommended_career": prediction[0]}