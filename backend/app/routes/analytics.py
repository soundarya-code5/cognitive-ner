from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import GameResult

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/{patient_id}")
def get_analytics(patient_id: int, db: Session = Depends(get_db)):
    games = (
        db.query(GameResult)
        .filter(GameResult.patient_id == patient_id)
        .all()
    )

    if not games:
        return {
            "patient_id": patient_id,
            "total_games": 0,
            "average_score": 0,
            "average_accuracy": 0,
            "message": "No game data available"
        }

    total_games = len(games)

    average_score = sum(game.score for game in games) / total_games
    average_accuracy = sum(game.accuracy for game in games) / total_games

    return {
        "patient_id": patient_id,
        "total_games": total_games,
        "average_score": round(average_score, 2),
        "average_accuracy": round(average_accuracy, 2)
    }