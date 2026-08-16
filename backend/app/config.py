import os

from dotenv import load_dotenv

load_dotenv()

ML_THRESHOLD = float(
    os.getenv("ML_THRESHOLD", "0.05")
)