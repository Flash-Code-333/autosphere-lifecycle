"""Masked-call telephony adapter interface with zero-cost simulated prototype implementation."""

from __future__ import annotations

import hashlib
from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class MaskedCallSession:
    session_ref: str
    masked_bridge_number: str
    is_simulated: bool
    status: str
    disclaimer: str


class TelephonyAdapter(Protocol):
    def initiate_masked_call(self, conversation_id: int, caller_id: int, callee_id: int) -> MaskedCallSession:
        ...


class SimulatedTelephonyAdapter:
    """Academic prototype adapter: simulates masked bridge numbers without placing any real call."""

    def initiate_masked_call(self, conversation_id: int, caller_id: int, callee_id: int) -> MaskedCallSession:
        digest = hashlib.sha256(f"{conversation_id}:{caller_id}:{callee_id}".encode("utf-8")).hexdigest()[:6].upper()
        suffix = str(int(digest[:4], 16) % 9000 + 1000)
        return MaskedCallSession(
            session_ref=f"SIM-CALL-{conversation_id}-{digest}",
            masked_bridge_number=f"+91-0000-SIM-{suffix}",
            is_simulated=True,
            status="simulated_connected_demo",
            disclaimer=(
                "SIMULATED CALL ONLY: No real telephone call was placed, no telecom provider was invoked, "
                "and personal phone numbers remain hidden."
            ),
        )
