"""Hybrid payment adapter interface with zero-cost simulated prototype implementation."""

from __future__ import annotations

import uuid
from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class SimulatedPaymentResult:
    simulated_ref: str
    status: str
    is_simulated: bool
    disclaimer: str


class PaymentAdapter(Protocol):
    def process_simulated_payment(self, order_id: int, amount: float, method: str) -> SimulatedPaymentResult:
        ...


class SimulatedPaymentAdapter:
    """Academic prototype adapter: never collects real card/UPI data or transfers real money."""

    def process_simulated_payment(self, order_id: int, amount: float, method: str) -> SimulatedPaymentResult:
        ref = f"SIM-PAY-{order_id}-{uuid.uuid4().hex[:8].upper()}"
        status = "simulated_pending" if method == "direct_agreed" else "simulated_paid"
        return SimulatedPaymentResult(
            simulated_ref=ref,
            status=status,
            is_simulated=True,
            disclaimer=(
                "SIMULATED PROTOTYPE TRANSACTION: No real money was charged, held, or settled. "
                "Do not enter real payment credentials."
            ),
        )
