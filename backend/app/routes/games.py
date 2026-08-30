from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import GameResult

router = APIRouter(prefix="/games", tags=["Games"])


@router.get("/{patient_id}")
def get_games(patient_id: int, db: Session = Depends(get_db)):
    games = (
        db.query(GameResult)
        .filter(GameResult.patient_id == patient_id)
        .order_by(GameResult.played_at.desc())
        .all()
    )

    return games