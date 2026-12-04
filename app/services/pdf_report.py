"""ReportLab PDF generator for Pre-Purchase Inspection (PPI/PDI) reports."""

from __future__ import annotations

import io
from typing import Any

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def build_inspection_pdf(detail: dict[str, Any]) -> bytes:
    """Render an inspection booking, checklist findings, and report into a downloadable PDF."""
    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=16 * mm, bottomMargin=16 * mm)
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("TitleCustom", parent=styles["Heading1"], fontSize=16, spaceAfter=6, textColor=colors.HexColor("#0f172a"))
    h2_style = ParagraphStyle("H2Custom", parent=styles["Heading2"], fontSize=11, spaceBefore=10, spaceAfter=4, textColor=colors.HexColor("#1e293b"))
    body_style = ParagraphStyle("BodyCustom", parent=styles["BodyText"], fontSize=9, leading=12)
    warn_style = ParagraphStyle(
        "WarnCustom",
        parent=styles["BodyText"],
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#7f1d1d"),
        backColor=colors.HexColor("#fef2f2"),
        borderPadding=6,
    )

    booking = detail["booking"]
    vehicle = detail["vehicle"]
    report = detail.get("report")
    checklist = detail.get("checklist", [])

    story: list[Any] = []
    story.append(Paragraph("Pre-Purchase Inspection (PPI/PDI) Report — Academic Prototype", title_style))
    story.append(
        Paragraph(
            f"Booking ID: #{booking['id']} | Vehicle ID: #{vehicle['id']} | "
            f"Vehicle: {vehicle['year']} {vehicle['make']} {vehicle['model']} {vehicle.get('variant') or ''} "
            f"({vehicle['category'].upper()})",
            body_style,
        )
    )
    story.append(
        Paragraph(
            f"Odometer: {vehicle['odometer_km']:,} km | Fuel: {vehicle['fuel_type']} | "
            f"Location: {booking['location']} | Package: {booking['package_type']}",
            body_style,
        )
    )
    story.append(Spacer(1, 6))

    if report:
        story.append(
            Paragraph(
                f"Report Version: v{report['version']} | Report Date: {report['report_date']} | "
                f"Review Status: {report['review_status'].upper()} | Recommendation: <b>{report['recommendation']}</b>",
                body_style,
            )
        )
        story.append(Spacer(1, 4))
        story.append(Paragraph("Recommendation Rationale", h2_style))
        story.append(Paragraph(report["recommendation_reasons"], body_style))
        story.append(Paragraph("Repair Estimate Summary & Assumptions", h2_style))
        story.append(
            Paragraph(
                f"Estimated Repair Band: INR {report['repair_total_low']:,.0f} – INR {report['repair_total_high']:,.0f}. "
                f"Assumptions: {report['repair_assumptions']}",
                body_style,
            )
        )
        if report.get("market_val_low") is not None and report.get("market_val_high") is not None:
            story.append(
                Paragraph(
                    f"Indicative Market Comparable Range: INR {report['market_val_low']:,.0f} – INR {report['market_val_high']:,.0f} "
                    f"(Suggested Negotiation Range: INR {report['negotiation_low']:,.0f} – INR {report['negotiation_high']:,.0f}). "
                    f"Basis: {report.get('valuation_basis') or 'Prototype comparables'}",
                    body_style,
                )
            )
        else:
            story.append(Paragraph("Market Valuation Range: Not provided (insufficient reliable comparable data).", body_style))
    else:
        story.append(Paragraph("Report Status: Formal inspector report not yet submitted.", body_style))

    story.append(Spacer(1, 6))
    story.append(
        Paragraph(
            "IMPORTANT LIMITATIONS & REPORT-DATE WARNING: "
            + (
                report["limitations"]
                if report
                else "Visual inspection reflects observed state at appointment time only. Items marked 'not_tested' or 'not_checked' never imply passed."
            ),
            warn_style,
        )
    )

    story.append(Paragraph("Component-wise Inspection Checklist", h2_style))
    table_data = [["Section", "Component", "State", "Condition / Severity", "Repair Est (INR)", "Remarks / Defect"]]
    for item in checklist:
        est = (
            f"{item['repair_est_low']:,.0f}-{item['repair_est_high']:,.0f}"
            if item["repair_est_high"] > 0
            else "0"
        )
        cond = f"{item['condition_rating']} / {item['severity']}"
        remarks = (item.get("defect_description") or item.get("remarks") or "-").strip()
        table_data.append(
            [
                Paragraph(item["section"].replace("_", " "), body_style),
                Paragraph(item["item_label"], body_style),
                Paragraph(item["state"], body_style),
                Paragraph(cond, body_style),
                Paragraph(est, body_style),
                Paragraph(remarks[:160], body_style),
            ]
        )

    tbl = Table(table_data, colWidths=[26 * mm, 36 * mm, 24 * mm, 28 * mm, 24 * mm, 40 * mm], repeatRows=1)
    tbl.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTSIZE", (0, 0), (-1, 0), 8),
                ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#cbd5e1")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
            ]
        )
    )
    story.append(tbl)
    doc.build(story)
    return buf.getvalue()
