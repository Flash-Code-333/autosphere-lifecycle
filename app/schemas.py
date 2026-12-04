"""Pydantic v2 request schemas with strict server-side validation."""

from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field, field_validator


class RegisterRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=160)
    full_name: str = Field(..., min_length=2, max_length=120)
    password: str = Field(..., min_length=8, max_length=128)
    role: Literal["customer", "individual_seller", "dealer", "parts_seller", "garage_partner"] = "customer"
    phone: str | None = Field(default=None, max_length=30)
    city: str | None = Field(default=None, max_length=80)
    state: str | None = Field(default=None, max_length=80)
    business_name: str | None = Field(default=None, max_length=120)
    workshop_name: str | None = Field(default=None, max_length=120)

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        cleaned = v.strip().lower()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Please provide a valid email address.")
        return cleaned


class LoginRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=160)
    password: str = Field(..., min_length=1, max_length=128)

    @field_validator("email")
    @classmethod
    def norm_email(cls, v: str) -> str:
        return v.strip().lower()


class ProfileUpdateRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    phone: str | None = Field(default=None, max_length=30)
    city: str | None = Field(default=None, max_length=80)
    state: str | None = Field(default=None, max_length=80)
    bio: str | None = Field(default=None, max_length=600)
    business_name: str | None = Field(default=None, max_length=120)
    gstin_ref: str | None = Field(default=None, max_length=40)
    address: str | None = Field(default=None, max_length=240)
    authorized_rep: str | None = Field(default=None, max_length=120)
    workshop_name: str | None = Field(default=None, max_length=120)
    capabilities: list[str] | None = None
    service_areas: list[str] | None = None
    availability_status: Literal["available", "busy", "unavailable"] | None = None


class VerificationSubmitRequest(BaseModel):
    badge_type: Literal[
        "identity_verified",
        "vehicle_documents_reviewed",
        "ownership_evidence_reviewed",
        "business_verified",
        "address_reviewed",
        "authorized_dealer",
    ]
    evidence_note: str = Field(..., min_length=4, max_length=600)
    evidence_file_id: int | None = None


class VehicleListingCreateRequest(BaseModel):
    category: Literal["car", "bike"]
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: str | None = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    fuel_type: str = Field(..., min_length=2, max_length=40)
    transmission: str = Field(..., min_length=2, max_length=40)
    engine_spec: str | None = Field(default=None, max_length=80)
    color: str | None = Field(default=None, max_length=40)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    reg_prefix_masked: str | None = Field(default=None, max_length=20)
    city: str = Field(..., min_length=2, max_length=80)
    state: str = Field(..., min_length=2, max_length=80)
    asking_price: float = Field(..., gt=0, le=100_000_000)
    negotiable: bool = True
    description: str = Field(..., min_length=10, max_length=3000)
    gallery_file_ids: list[int] = Field(default_factory=list)
    private_doc_file_ids: list[int] = Field(default_factory=list)


class ListingModerationRequest(BaseModel):
    listing_state: Literal["approved", "rejected", "paused", "sold", "archived", "pending_review"]
    document_review_state: Literal["not_submitted", "pending_review", "reviewed", "flagged"] | None = None
    featured: bool | None = None
    review_notes: str | None = Field(default=None, max_length=1000)


class VehicleWantRequest(BaseModel):
    category: Literal["car", "bike"]
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: str | None = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    asking_price: float = Field(..., gt=0, le=100_000_000)
    location: str = Field(..., min_length=2, max_length=120)
    notes: str | None = Field(default=None, max_length=1200)
    seller_contact_consent: bool = False
    seller_contact_note: str | None = Field(default=None, max_length=240)
    photo_file_id: int | None = None


class InspectionBookingCreateRequest(BaseModel):
    listing_id: int | None = None
    vehicle_request_id: int | None = None
    garage_vehicle_id: int | None = None
    package_type: Literal["ppi_standard", "ppi_comprehensive"] = "ppi_standard"
    preferred_date: str = Field(..., min_length=8, max_length=40)
    location: str = Field(..., min_length=2, max_length=160)
    notes: str | None = Field(default=None, max_length=1000)
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking"] = "simulated_upi"


class InspectionAssignRequest(BaseModel):
    assignee_user_id: int = Field(..., gt=0)
    assignee_type: Literal["inspector", "garage_partner"]
    scheduled_at: str | None = Field(default=None, max_length=50)
    notes: str | None = Field(default=None, max_length=600)


class AssignmentResponseRequest(BaseModel):
    acceptance_state: Literal["accepted", "rejected"]
    response_note: str | None = Field(default=None, max_length=600)


class ChecklistItemUpdate(BaseModel):
    item_key: str = Field(..., min_length=2, max_length=80)
    state: Literal["checked", "not_checked", "not_applicable", "not_tested"]
    condition_rating: Literal["good", "fair", "attention", "critical", "na"] = "na"
    severity: Literal["none", "minor", "moderate", "major", "critical"] = "none"
    defect_description: str | None = Field(default=None, max_length=1000)
    remarks: str | None = Field(default=None, max_length=1000)
    repair_est_low: float = Field(default=0, ge=0, le=10_000_000)
    repair_est_high: float = Field(default=0, ge=0, le=10_000_000)


class ChecklistBatchUpdateRequest(BaseModel):
    items: list[ChecklistItemUpdate] = Field(..., min_length=1, max_length=60)


class InspectionEvidenceCreateRequest(BaseModel):
    checklist_item_id: int | None = None
    file_id: int = Field(..., gt=0)
    caption: str = Field(..., min_length=2, max_length=240)


class InspectionReportSubmitRequest(BaseModel):
    recommendation: Literal["BUY", "NEGOTIATE", "AVOID"]
    recommendation_reasons: str = Field(..., min_length=8, max_length=2000)
    summary_notes: str | None = Field(default=None, max_length=2000)
    repair_assumptions: str = Field(..., min_length=5, max_length=1200)
    limitations: str = Field(
        default=(
            "Visual and non-invasive inspection as of report date only. "
            "Not tested or not checked items never indicate passed status. "
            "Hidden internal defects cannot be ruled out."
        ),
        min_length=10,
        max_length=1500,
    )


class InspectionReportReviewRequest(BaseModel):
    review_status: Literal["approved", "revision_required"]
    review_notes: str | None = Field(default=None, max_length=1200)
    recommendation: Literal["BUY", "NEGOTIATE", "AVOID"] | None = None
    recommendation_reasons: str | None = Field(default=None, max_length=2000)


class GarageVehicleCreateRequest(BaseModel):
    listing_id: int | None = None
    category: Literal["car", "bike"] = "car"
    make: str = Field(default="", max_length=60)
    model: str = Field(default="", max_length=80)
    variant: str | None = Field(default=None, max_length=80)
    year: int = Field(default=2020, ge=1980, le=2027)
    fuel_type: str = Field(default="Petrol", max_length=40)
    transmission: str = Field(default="Manual", max_length=40)
    engine_spec: str | None = Field(default=None, max_length=80)
    color: str | None = Field(default=None, max_length=40)
    current_odometer: int = Field(default=0, ge=0, le=1_500_000)
    reg_prefix_masked: str | None = Field(default=None, max_length=20)
    city: str | None = Field(default=None, max_length=80)
    state: str | None = Field(default=None, max_length=80)
    nickname: str | None = Field(default=None, max_length=80)
    purchase_date: str | None = Field(default=None, max_length=30)
    purchase_price: float | None = Field(default=None, ge=0, le=100_000_000)
    notes: str | None = Field(default=None, max_length=1000)


class ServiceRecordCreateRequest(BaseModel):
    service_date: str = Field(..., min_length=8, max_length=30)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    workshop_name: str = Field(..., min_length=2, max_length=120)
    work_performed: str = Field(..., min_length=3, max_length=1000)
    total_cost: float = Field(..., ge=0, le=5_000_000)
    notes: str | None = Field(default=None, max_length=800)
    attachment_file_id: int | None = None
    replaced_part_name: str | None = Field(default=None, max_length=120)
    replaced_part_type: Literal["oem", "aftermarket", "used"] = "aftermarket"
    replaced_part_cost: float = Field(default=0, ge=0, le=5_000_000)
    replaced_part_brand: str | None = Field(default=None, max_length=80)
    replaced_part_warranty_months: int = Field(default=0, ge=0, le=120)
    replaced_part_id: int | None = None


class ReplacementCreateRequest(BaseModel):
    part_id: int | None = None
    part_name: str = Field(..., min_length=2, max_length=120)
    brand: str | None = Field(default=None, max_length=80)
    part_type: Literal["oem", "aftermarket", "used"] = "aftermarket"
    replaced_date: str = Field(..., min_length=8, max_length=30)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    cost: float = Field(..., ge=0, le=5_000_000)
    warranty_months: int = Field(default=0, ge=0, le=120)
    notes: str | None = Field(default=None, max_length=500)


class ReminderCreateRequest(BaseModel):
    title: str = Field(..., min_length=2, max_length=120)
    category: str = Field(..., min_length=2, max_length=60)
    due_date: str | None = Field(default=None, max_length=30)
    due_odometer: int | None = Field(default=None, ge=0, le=2_000_000)
    notes: str | None = Field(default=None, max_length=500)


class ReminderStatusRequest(BaseModel):
    status: Literal["upcoming", "due_soon", "overdue", "completed"]


class ExpenseCreateRequest(BaseModel):
    expense_date: str = Field(..., min_length=8, max_length=30)
    category: Literal["fuel", "repair", "maintenance", "accessory", "insurance", "tax_fee", "other"]
    amount: float = Field(..., gt=0, le=10_000_000)
    odometer_km: int | None = Field(default=None, ge=0, le=1_500_000)
    description: str | None = Field(default=None, max_length=500)
    attachment_file_id: int | None = None


class DocumentCreateRequest(BaseModel):
    doc_type: Literal["rc", "insurance", "puc", "service_bill", "warranty", "other"]
    title: str = Field(..., min_length=2, max_length=120)
    doc_number_masked: str | None = Field(default=None, max_length=40)
    issue_date: str | None = Field(default=None, max_length=30)
    expiry_date: str | None = Field(default=None, max_length=30)
    file_id: int | None = None
    notes: str | None = Field(default=None, max_length=500)


class PartListingCreateRequest(BaseModel):
    part_id: int | None = None
    name: str | None = Field(default=None, max_length=120)
    category: str | None = Field(default=None, max_length=60)
    system_zone: Literal["engine", "brakes", "suspension", "electrical", "body", "transmission", "filters_fluids"] = "engine"
    oem_number: str | None = Field(default=None, max_length=60)
    brand: str | None = Field(default=None, max_length=60)
    is_safety_critical: bool = False
    description: str | None = Field(default=None, max_length=800)
    vehicle_category: Literal["car", "bike"] = "car"
    fitment_make: str | None = Field(default=None, max_length=60)
    fitment_model: str | None = Field(default=None, max_length=80)
    fitment_variant: str | None = Field(default=None, max_length=80)
    year_from: int = Field(default=2015, ge=1980, le=2027)
    year_to: int = Field(default=2026, ge=1980, le=2027)
    fitment_confidence: Literal["confirmed_fit", "possible_match"] = "possible_match"
    condition: Literal["new_oem", "new_aftermarket", "refurbished", "used"] = "new_aftermarket"
    price: float = Field(..., gt=0, le=5_000_000)
    stock_qty: int = Field(default=1, ge=0, le=10000)
    warranty_terms: str = Field(..., min_length=3, max_length=240)
    return_terms: str = Field(..., min_length=3, max_length=240)
    location: str = Field(..., min_length=2, max_length=120)


class PartOrderCreateRequest(BaseModel):
    part_listing_id: int = Field(..., gt=0)
    quantity: int = Field(default=1, ge=1, le=50)
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking", "direct_agreed"] = "simulated_upi"
    confirm_simulated_order: bool = True


class PartRequestCreateRequest(BaseModel):
    garage_vehicle_id: int | None = None
    vehicle_category: Literal["car", "bike"]
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: str | None = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    part_name: str = Field(..., min_length=2, max_length=140)
    part_category: str = Field(..., min_length=2, max_length=80)
    oem_number: str | None = Field(default=None, max_length=60)
    condition_pref: Literal["any", "new_oem", "new_aftermarket", "refurbished", "used"] = "any"
    quantity: int = Field(default=1, ge=1, le=50)
    budget_max: float | None = Field(default=None, gt=0, le=5_000_000)
    location: str = Field(..., min_length=2, max_length=120)
    notes: str | None = Field(default=None, max_length=1000)
    expires_in_hours: int = Field(default=72, ge=1, le=720)


class QuotationCreateRequest(BaseModel):
    part_listing_id: int | None = None
    unit_price: float = Field(..., gt=0, le=5_000_000)
    delivery_fee: float = Field(default=0, ge=0, le=100_000)
    condition: Literal["new_oem", "new_aftermarket", "refurbished", "used"]
    fitment_confidence: Literal["confirmed_fit", "possible_match"] = "possible_match"
    warranty_terms: str = Field(..., min_length=3, max_length=240)
    delivery_days: int = Field(default=3, ge=1, le=60)
    notes: str | None = Field(default=None, max_length=800)


class CounterOfferCreateRequest(BaseModel):
    proposed_price: float = Field(..., gt=0, le=5_000_000)
    message: str | None = Field(default=None, max_length=500)


class AcceptQuotationRequest(BaseModel):
    confirm_simulated_order: bool
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking", "direct_agreed"] = "simulated_upi"


class ConversationStartRequest(BaseModel):
    context_type: Literal["listing", "inspection", "part_request", "part_listing", "general"]
    context_id: int | None = None
    recipient_user_id: int = Field(..., gt=0)
    initial_message: str | None = Field(default=None, max_length=2000)


class MessageSendRequest(BaseModel):
    body: str = Field(..., min_length=1, max_length=2000)
    attachment_file_id: int | None = None


class ComplaintCreateRequest(BaseModel):
    target_type: Literal["user", "listing", "conversation", "order", "inspection"]
    target_id: int = Field(..., gt=0)
    reason: str = Field(..., min_length=3, max_length=160)
    details: str = Field(..., min_length=5, max_length=1500)


class ReviewCreateRequest(BaseModel):
    target_user_id: int = Field(..., gt=0)
    order_id: int | None = None
    rating: int = Field(..., ge=1, le=5)
    accuracy_score: int = Field(default=5, ge=1, le=5)
    delivery_score: int = Field(default=5, ge=1, le=5)
    comment: str | None = Field(default=None, max_length=800)


class AdminRoleUpdateRequest(BaseModel):
    roles: list[Literal["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"]] = Field(..., min_length=1)
    is_active: bool = True
    employee_code: str | None = Field(default=None, max_length=40)


class AdminVerificationDecisionRequest(BaseModel):
    status: Literal["approved", "rejected", "revoked"]
    review_notes: str = Field(..., min_length=3, max_length=800)


class AdminSettingsUpdateRequest(BaseModel):
    inspection_fee_car: float | None = Field(default=None, gt=0, le=100_000)
    inspection_fee_bike: float | None = Field(default=None, gt=0, le=50_000)
    parts_commission_rate: float | None = Field(default=None, ge=0, le=0.5)
    inspection_commission_rate: float | None = Field(default=None, ge=0, le=0.5)
    platform_title: str | None = Field(default=None, min_length=2, max_length=100)


class AdminComplaintResolveRequest(BaseModel):
    status: Literal["under_review", "resolved", "dismissed"]
    resolution_notes: str = Field(..., min_length=3, max_length=1000)
