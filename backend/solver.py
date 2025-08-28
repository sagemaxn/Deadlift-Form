from typing import Dict, Tuple

Point = Tuple[float, float]

def solve(
    arm: float,
    femur: float,
    tibia: float,
    torso: float,
) -> Dict[str, Point]:
    # currently this only creates a logical chain (connected) of the segments without regard for angles
    feetP: Point = (0.0, 0.0)
    kneeP: Point = (feetP[0], feetP[1] + tibia)
    hipP: Point = (kneeP[0], kneeP[1] + femur)
    shoulderP: Point = (hipP[0], hipP[1] + torso)
    handsP: Point = (shoulderP[0], shoulderP[1] + arm)

    return {
        "Feet": feetP,
        "Knee": kneeP,
        "Hips": hipP,
        "Shoulders": shoulderP,
        "Hands": handsP,
    }
