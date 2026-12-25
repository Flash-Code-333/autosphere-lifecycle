"""Pydantic v2 request schemas with strict server-side validation."""

from __future__ import annotations

from typing import List, Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class TrimmedModel(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)


class RegisterRequest(BaseModel):
    email: str = Field(..., min_length=5, max_length=160)
    full_name: str = Field(..., min_length=2, max_length=120)
    password: str = Field(..., min_length=8, max_length=128)
    role: Literal["customer", "individual_seller", "dealer", "parts_seller", "garage_partner"] = "customer"
    phone: Optional[str] = Field(default=None, max_length=30)
    city: Optional[str] = Field(default=None, max_length=80)
    state: Optional[str] = Field(default=None, max_length=80)
    business_name: Optional[str] = Field(default=None, max_length=120)
    workshop_name: Optional[str] = Field(default=None, max_length=120)

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        cleaned = v.strip().lower()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Please provide a valid email address.")
        return cleaned

    @field_validator("full_name")
    @classmethod
    def check_full_name(cls, v: str) -> str:
        cleaned = v.strip()
        if len(cleaned) < 2:
            raise ValueError("Full name must be at least 2 characters.")
        return cleaned


class LoginRequest(BaseModel):
    email: str = Field(..., min_length=1, max_length=160)
    password: str = Field(..., min_length=1, max_length=128)

    @field_validator("email")
    @classmethod
    def norm_email(cls, v: str) -> str:
        return v.strip().lower()


class ProfileUpdateRequest(TrimmedModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    phone: Optional[str] = Field(default=None, max_length=30)
    city: Optional[str] = Field(default=None, max_length=80)
    state: Optional[str] = Field(default=None, max_length=80)
    bio: Optional[str] = Field(default=None, max_length=600)
    business_name: Optional[str] = Field(default=None, max_length=120)
    gstin_ref: Optional[str] = Field(default=None, max_length=40)
    address: Optional[str] = Field(default=None, max_length=240)
    authorized_rep: Optional[str] = Field(default=None, max_length=120)
    workshop_name: Optional[str] = Field(default=None, max_length=120)
    capabilities: Optional[List[str]] = None
    service_areas: Optional[List[str]] = None
    availability_status: Optional[Literal["available", "busy", "unavailable"]] = None


class VerificationSubmitRequest(TrimmedModel):
    badge_type: Literal[
        "identity_verified",
        "vehicle_documents_reviewed",
        "ownership_evidence_reviewed",
        "business_verified",
        "address_reviewed",
        "authorized_dealer",
    ]
    evidence_note: str = Field(..., min_length=4, max_length=600)
    evidence_file_id: Optional[int] = None


class VehicleListingCreateRequest(TrimmedModel):
    category: Literal["bike"] = "bike"
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: Optional[str] = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    fuel_type: str = Field(..., min_length=2, max_length=40)
    transmission: str = Field(..., min_length=2, max_length=40)
    engine_spec: Optional[str] = Field(default=None, max_length=80)
    color: Optional[str] = Field(default=None, max_length=40)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    reg_prefix_masked: Optional[str] = Field(default=None, max_length=20)
    city: str = Field(..., min_length=2, max_length=80)
    state: str = Field(..., min_length=2, max_length=80)
    asking_price: float = Field(..., gt=0, le=100_000_000)
    negotiable: bool = True
    description: str = Field(..., min_length=10, max_length=3000)
    gallery_file_ids: List[int] = Field(default_factory=list)
    private_doc_file_ids: List[int] = Field(default_factory=list)


class ListingModerationRequest(TrimmedModel):
    listing_state: Literal["approved", "rejected", "paused", "sold", "archived", "pending_review"]
    document_review_state: Optional[Literal["not_submitted", "pending_review", "reviewed", "flagged"]] = None
    featured: Optional[bool] = None
    review_notes: Optional[str] = Field(default=None, max_length=1000)


class VehicleWantRequest(TrimmedModel):
    category: Literal["bike"] = "bike"
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: Optional[str] = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    asking_price: float = Field(..., gt=0, le=100_000_000)
    location: str = Field(..., min_length=2, max_length=120)
    notes: Optional[str] = Field(default=None, max_length=1200)
    seller_contact_consent: bool = False
    seller_contact_note: Optional[str] = Field(default=None, max_length=240)
    photo_file_id: Optional[int] = None


class InspectionBookingCreateRequest(TrimmedModel):
    listing_id: Optional[int] = None
    vehicle_request_id: Optional[int] = None
    garage_vehicle_id: Optional[int] = None
    package_type: Literal["ppi_standard", "ppi_comprehensive"] = "ppi_standard"
    preferred_date: str = Field(..., min_length=8, max_length=40)
    location: str = Field(..., min_length=2, max_length=160)
    notes: Optional[str] = Field(default=None, max_length=1000)
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking"] = "simulated_upi"


class InspectionAssignRequest(TrimmedModel):
    assignee_user_id: int = Field(..., gt=0)
    assignee_type: Literal["inspector", "garage_partner"]
    scheduled_at: Optional[str] = Field(default=None, max_length=50)
    notes: Optional[str] = Field(default=None, max_length=600)


class AssignmentResponseRequest(TrimmedModel):
    acceptance_state: Literal["accepted", "rejected"]
    response_note: Optional[str] = Field(default=None, max_length=600)


class ChecklistItemUpdate(TrimmedModel):
    item_key: str = Field(..., min_length=2, max_length=80)
    state: Literal["checked", "not_checked", "not_applicable", "not_tested"]
    condition_rating: Literal["good", "fair", "attention", "critical", "na"] = "na"
    severity: Literal["none", "minor", "moderate", "major", "critical"] = "none"
    defect_description: Optional[str] = Field(default=None, max_length=1000)
    remarks: Optional[str] = Field(default=None, max_length=1000)
    repair_est_low: float = Field(default=0, ge=0, le=10_000_000)
    repair_est_high: float = Field(default=0, ge=0, le=10_000_000)


class ChecklistBatchUpdateRequest(TrimmedModel):
    items: List[ChecklistItemUpdate] = Field(..., min_length=1, max_length=60)


class InspectionEvidenceCreateRequest(TrimmedModel):
    checklist_item_id: Optional[int] = None
    file_id: int = Field(..., gt=0)
    caption: str = Field(..., min_length=2, max_length=240)


class InspectionReportSubmitRequest(TrimmedModel):
    recommendation: Literal["BUY", "NEGOTIATE", "AVOID"]
    recommendation_reasons: str = Field(..., min_length=8, max_length=2000)
    summary_notes: Optional[str] = Field(default=None, max_length=2000)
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


class InspectionReportReviewRequest(TrimmedModel):
    review_status: Literal["approved", "revision_required"]
    review_notes: Optional[str] = Field(default=None, max_length=1200)
    recommendation: Optional[Literal["BUY", "NEGOTIATE", "AVOID"]] = None
    recommendation_reasons: Optional[str] = Field(default=None, max_length=2000)


class GarageVehicleCreateRequest(TrimmedModel):
    listing_id: Optional[int] = None
    category: Literal["bike"] = "bike"
    make: str = Field(default="", max_length=60)
    model: str = Field(default="", max_length=80)
    variant: Optional[str] = Field(default=None, max_length=80)
    year: int = Field(default=2020, ge=1980, le=2027)
    fuel_type: str = Field(default="Petrol", max_length=40)
    transmission: str = Field(default="Manual", max_length=40)
    engine_spec: Optional[str] = Field(default=None, max_length=80)
    color: Optional[str] = Field(default=None, max_length=40)
    current_odometer: int = Field(default=0, ge=0, le=1_500_000)
    reg_prefix_masked: Optional[str] = Field(default=None, max_length=20)
    city: Optional[str] = Field(default=None, max_length=80)
    state: Optional[str] = Field(default=None, max_length=80)
    nickname: Optional[str] = Field(default=None, max_length=80)
    purchase_date: Optional[str] = Field(default=None, max_length=30)
    purchase_price: Optional[float] = Field(default=None, ge=0, le=100_000_000)
    notes: Optional[str] = Field(default=None, max_length=1000)


class GarageVehicleUpdateRequest(TrimmedModel):
    nickname: Optional[str] = Field(default=None, max_length=80)
    current_odometer: Optional[int] = Field(default=None, ge=0, le=1_500_000)
    purchase_date: Optional[str] = Field(default=None, max_length=30)
    purchase_price: Optional[float] = Field(default=None, ge=0, le=100_000_000)
    color: Optional[str] = Field(default=None, max_length=40)
    reg_prefix_masked: Optional[str] = Field(default=None, max_length=20)
    city: Optional[str] = Field(default=None, max_length=80)
    state: Optional[str] = Field(default=None, max_length=80)
    notes: Optional[str] = Field(default=None, max_length=1000)


class ServiceRecordCreateRequest(TrimmedModel):
    service_date: str = Field(..., min_length=8, max_length=30)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    workshop_name: str = Field(..., min_length=2, max_length=120)
    work_performed: str = Field(..., min_length=3, max_length=1000)
    total_cost: float = Field(..., ge=0, le=5_000_000)
    notes: Optional[str] = Field(default=None, max_length=800)
    attachment_file_id: Optional[int] = None
    replaced_part_name: Optional[str] = Field(default=None, max_length=120)
    replaced_part_type: Literal["oem", "aftermarket", "used"] = "aftermarket"
    replaced_part_cost: float = Field(default=0, ge=0, le=5_000_000)
    replaced_part_brand: Optional[str] = Field(default=None, max_length=80)
    replaced_part_warranty_months: int = Field(default=0, ge=0, le=120)
    replaced_part_id: Optional[int] = None


class ReplacementCreateRequest(TrimmedModel):
    part_id: Optional[int] = None
    part_name: str = Field(..., min_length=2, max_length=120)
    brand: Optional[str] = Field(default=None, max_length=80)
    part_type: Literal["oem", "aftermarket", "used"] = "aftermarket"
    replaced_date: str = Field(..., min_length=8, max_length=30)
    odometer_km: int = Field(..., ge=0, le=1_500_000)
    cost: float = Field(..., ge=0, le=5_000_000)
    warranty_months: int = Field(default=0, ge=0, le=120)
    notes: Optional[str] = Field(default=None, max_length=500)


class ReminderCreateRequest(TrimmedModel):
    title: str = Field(..., min_length=2, max_length=120)
    category: str = Field(..., min_length=2, max_length=60)
    due_date: Optional[str] = Field(default=None, max_length=30)
    due_odometer: Optional[int] = Field(default=None, ge=0, le=2_000_000)
    notes: Optional[str] = Field(default=None, max_length=500)


class ReminderStatusRequest(TrimmedModel):
    status: Literal["upcoming", "due_soon", "overdue", "completed"]


class ExpenseCreateRequest(TrimmedModel):
    expense_date: str = Field(..., min_length=8, max_length=30)
    category: Literal["fuel", "repair", "maintenance", "accessory", "insurance", "tax_fee", "other"]
    amount: float = Field(..., gt=0, le=10_000_000)
    odometer_km: Optional[int] = Field(default=None, ge=0, le=1_500_000)
    description: Optional[str] = Field(default=None, max_length=500)
    attachment_file_id: Optional[int] = None


class DocumentCreateRequest(TrimmedModel):
    doc_type: Literal["rc", "insurance", "puc", "service_bill", "warranty", "other"]
    title: str = Field(..., min_length=2, max_length=120)
    doc_number_masked: Optional[str] = Field(default=None, max_length=40)
    issue_date: Optional[str] = Field(default=None, max_length=30)
    expiry_date: Optional[str] = Field(default=None, max_length=30)
    file_id: Optional[int] = None
    notes: Optional[str] = Field(default=None, max_length=500)


class PartListingCreateRequest(TrimmedModel):
    part_id: Optional[int] = None
    name: Optional[str] = Field(default=None, max_length=120)
    category: Optional[str] = Field(default=None, max_length=60)
    system_zone: Literal["engine", "brakes", "suspension", "electrical", "body", "transmission", "filters_fluids"] = "engine"
    oem_number: Optional[str] = Field(default=None, max_length=60)
    brand: Optional[str] = Field(default=None, max_length=60)
    is_safety_critical: bool = False
    description: Optional[str] = Field(default=None, max_length=800)
    vehicle_category: Literal["bike"] = "bike"
    fitment_make: Optional[str] = Field(default=None, max_length=60)
    fitment_model: Optional[str] = Field(default=None, max_length=80)
    fitment_variant: Optional[str] = Field(default=None, max_length=80)
    year_from: int = Field(default=2015, ge=1980, le=2027)
    year_to: int = Field(default=2026, ge=1980, le=2027)
    fitment_confidence: Literal["confirmed_fit", "possible_match"] = "possible_match"
    condition: Literal["new_oem", "new_aftermarket", "refurbished", "used"] = "new_aftermarket"
    price: float = Field(..., gt=0, le=5_000_000)
    stock_qty: int = Field(default=1, ge=0, le=10000)
    warranty_terms: str = Field(..., min_length=3, max_length=240)
    return_terms: str = Field(..., min_length=3, max_length=240)
    location: str = Field(..., min_length=2, max_length=120)

    @model_validator(mode="after")
    def validate_year_range(self) -> "PartListingCreateRequest":
        if self.year_to < self.year_from:
            raise ValueError("year_to must be greater than or equal to year_from.")
        return self


class PartOrderCreateRequest(TrimmedModel):
    part_listing_id: int = Field(..., gt=0)
    quantity: int = Field(default=1, ge=1, le=50)
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking", "direct_agreed"] = "simulated_upi"
    confirm_simulated_order: bool = True


class PartRequestCreateRequest(TrimmedModel):
    garage_vehicle_id: Optional[int] = None
    vehicle_category: Literal["bike"] = "bike"
    make: str = Field(..., min_length=2, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    variant: Optional[str] = Field(default=None, max_length=80)
    year: int = Field(..., ge=1980, le=2027)
    part_name: str = Field(..., min_length=2, max_length=140)
    part_category: str = Field(..., min_length=2, max_length=80)
    oem_number: Optional[str] = Field(default=None, max_length=60)
    condition_pref: Literal["any", "new_oem", "new_aftermarket", "refurbished", "used"] = "any"
    quantity: int = Field(default=1, ge=1, le=50)
    budget_max: Optional[float] = Field(default=None, gt=0, le=5_000_000)
    location: str = Field(..., min_length=2, max_length=120)
    notes: Optional[str] = Field(default=None, max_length=1000)
    expires_in_hours: int = Field(default=72, ge=1, le=720)


class QuotationCreateRequest(TrimmedModel):
    part_listing_id: Optional[int] = None
    unit_price: float = Field(..., gt=0, le=5_000_000)
    delivery_fee: float = Field(default=0, ge=0, le=100_000)
    condition: Literal["new_oem", "new_aftermarket", "refurbished", "used"]
    fitment_confidence: Literal["confirmed_fit", "possible_match"] = "possible_match"
    warranty_terms: str = Field(..., min_length=3, max_length=240)
    delivery_days: int = Field(default=3, ge=1, le=60)
    notes: Optional[str] = Field(default=None, max_length=800)


class CounterOfferCreateRequest(TrimmedModel):
    proposed_price: float = Field(..., gt=0, le=5_000_000)
    message: Optional[str] = Field(default=None, max_length=500)


class CounterOfferRespondRequest(TrimmedModel):
    action: Literal["accepted", "rejected"]


class AcceptQuotationRequest(TrimmedModel):
    confirm_simulated_order: bool
    payment_method: Literal["simulated_upi", "simulated_card", "simulated_netbanking", "direct_agreed"] = "simulated_upi"


class ConversationStartRequest(TrimmedModel):
    context_type: Literal["listing", "inspection", "part_request", "part_listing", "general"]
    context_id: Optional[int] = None
    recipient_user_id: int = Field(..., gt=0)
    initial_message: Optional[str] = Field(default=None, max_length=2000)


class MessageSendRequest(TrimmedModel):
    body: str = Field(..., min_length=1, max_length=2000)
    attachment_file_id: Optional[int] = None


class ComplaintCreateRequest(TrimmedModel):
    target_type: Literal["user", "listing", "conversation", "order", "inspection"]
    target_id: int = Field(..., gt=0)
    reason: str = Field(..., min_length=3, max_length=160)
    details: str = Field(..., min_length=5, max_length=1500)


class ReviewCreateRequest(TrimmedModel):
    target_user_id: int = Field(..., gt=0)
    order_id: Optional[int] = None
    rating: int = Field(..., ge=1, le=5)
    accuracy_score: int = Field(default=5, ge=1, le=5)
    delivery_score: int = Field(default=5, ge=1, le=5)
    comment: Optional[str] = Field(default=None, max_length=800)


class AdminRoleUpdateRequest(TrimmedModel):
    roles: List[Literal["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"]] = Field(..., min_length=1)
    is_active: bool = True
    employee_code: Optional[str] = Field(default=None, max_length=40)


class AdminVerificationDecisionRequest(TrimmedModel):
    status: Literal["approved", "rejected", "revoked"]
    review_notes: str = Field(..., min_length=3, max_length=800)


class AdminSettingsUpdateRequest(TrimmedModel):
    inspection_fee_bike: Optional[float] = Field(default=None, gt=0, le=50_000)
    parts_commission_rate: Optional[float] = Field(default=None, ge=0, le=0.5)
    inspection_commission_rate: Optional[float] = Field(default=None, ge=0, le=0.5)
    platform_title: Optional[str] = Field(default=None, min_length=2, max_length=100)


class AdminComplaintResolveRequest(TrimmedModel):
    status: Literal["under_review", "resolved", "dismissed"]
    resolution_notes: str = Field(..., min_length=3, max_length=1000)


class ChatMessageInput(TrimmedModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=4000)


class ChatRequest(TrimmedModel):
    conversationId: Optional[str] = Field(default=None, max_length=64)
    messages: list[ChatMessageInput] = Field(..., min_length=1, max_length=30)
    stream: bool = False
    mode: Literal["autosphere", "farmprofit"] = "autosphere"

    @field_validator("messages")
    @classmethod
    def last_message_must_be_user(cls, v: list[ChatMessageInput]) -> list[ChatMessageInput]:
        if not v or v[-1].role != "user":
            raise ValueError("The last message must have role 'user'.")
        return v
