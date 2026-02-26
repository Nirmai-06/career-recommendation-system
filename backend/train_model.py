import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# Training dataset (expand later)
data = pd.DataFrame({
    "logical": [1,0,1,0,1,0,1,0],
    "creative": [0,1,0,1,0,1,0,1],
    "social": [0,1,0,1,0,1,0,1],
    "experimental": [1,0,1,0,1,0,1,0],
    "tech": [1,0,1,0,1,0,1,0],
    "data": [1,0,1,0,1,0,1,0],
    "leadership": [0,1,0,1,0,1,0,1],
    "workSpeed": [0.7,0.5,0.8,0.4,0.6,0.5,0.9,0.3],
    "career": [
        "Software Engineer",
        "UI/UX Designer",
        "Research Scientist",
        "Business Analyst",
        "Software Engineer",
        "UI/UX Designer",
        "Research Scientist",
        "Business Analyst",
    ]
})

X = data.drop("career", axis=1)
y = data["career"]

model = RandomForestClassifier()
model.fit(X, y)

joblib.dump(model, "career_model.pkl")

print("Model trained and saved.")