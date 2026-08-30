from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Routine

router = APIRouter(prefix="/routines", tags=["Routines"])


@router.get("/{patient_id}")
def get_routines(patient_id: int, db: Session = Depends(get_db)):
    routines = (
        db.query(Routine)
        .filter(Routine.patient_id == patient_id)
        .all()
    )

    return routines