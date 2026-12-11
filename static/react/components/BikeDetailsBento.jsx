import React from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  CheckmarkBadge01Icon,
  DashboardSpeed01Icon,
  FileValidationIcon,
  Settings02Icon,
  Shield01Icon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons';
import MagicBento from './MagicBento.jsx';

function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return '—';
  return '₹' + Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function formatKm(km) {
  if (km === null || km === undefined) return '—';
  return Number(km).toLocaleString('en-IN') + ' km';
}

function formatDate(isoStr) {
  if (!isoStr) return '—';
  return String(isoStr).slice(0, 10);
}

export default function BikeDetailsBento({
  item,
  fee,
  isInCompare,
  onBookPpi,
  onToggleCompare,
  onChatSeller,
  onAddToGarage,
  onReportListing,
  onNavigate,
}) {
  const v = item.vehicle || {};
  const gallery = item.gallery || [];
  const seller = item.seller || {};
  const completeness = item.completeness || { completeness_score: 0, factors: [], disclaimer: '' };
  const badges = seller.verified_badges || [];
  const ppi = item.approved_inspection;

  const items = [
    {
      id: 'specs-overview',
      colSpan: 2,
      rowSpan: 2,
      content: (
        <div className="mb-bike-card">
          <div className="magic-bento__header">
            <span className="magic-bento__icon">
              <HugeiconsIcon icon={Settings02Icon} size={16} strokeWidth={1.8} />
            </span>
            <span className="magic-bento__label">01 · Specifications &amp; History</span>
          </div>
          <p className="mb-bike-lead">{item.description}</p>
          <dl className="mb-bike-dl">
            <div><dt>Make &amp; Model</dt><dd>{v.make} {v.model} {v.variant || ''}</dd></div>
            <div><dt>Engine / Displacement</dt><dd>{v.engine_spec || 'Not specified'}</dd></div>
            <div><dt>Fuel &amp; Gearbox</dt><dd>{v.fuel_type} · {v.transmission}</dd></div>
            <div><dt>Model Year &amp; Odometer</dt><dd>{v.year} · {formatKm(v.odometer_km)}</dd></div>
            <div><dt>Exterior Finish</dt><dd>{v.color || 'Studio Edition'}</dd></div>
            <div><dt>Masked Reg Prefix</dt><dd>{v.reg_prefix_masked || 'Hidden / Private'}</dd></div>
            <div><dt>Location</dt><dd>{v.city || 'India'}{v.state ? `, ${v.state}` : ''}</dd></div>
            <div><dt>Listed Date</dt><dd>{formatDate(item.created_at)}</dd></div>
          </dl>
          {gallery.length > 1 && (
            <div className="mb-bike-thumbs">
              {gallery.slice(1, 4).map((g) => (
                <img key={g.id} src={g.url} alt={g.original_name || 'Vehicle gallery'} loading="lazy" />
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'pricing-action',
      colSpan: 2,
      rowSpan: 1,
      content: (
        <div className="mb-bike-card">
          <div className="magic-bento__header">
            <span className="magic-bento__icon">
              <HugeiconsIcon icon={DashboardSpeed01Icon} size={16} strokeWidth={1.8} />
            </span>
            <span className="magic-bento__label">02 · Pricing &amp; Quick Actions</span>
          </div>
          <div className="mb-bike-price-row">
            <div>
              <div className="mb-bike-price">{formatINR(item.asking_price)}</div>
              <div className="small-text muted">
                {item.negotiable ? 'Negotiable asking price' : 'Fixed asking price'} · {item.listing_state.toUpperCase()}
              </div>
            </div>
            <div className="flex-row">
              <button type="button" className="btn btn-primary btn-sm" onClick={onBookPpi}>
                Book PPI ({formatINR(fee)})
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleCompare}>
                {isInCompare ? '✓ In Comparison' : '+ Compare Bike'}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onChatSeller}>
                Message Seller
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'ppi-report',
      colSpan: 1,
      rowSpan: 1,
      icon: <HugeiconsIcon icon={CheckmarkBadge01Icon} size={16} strokeWidth={1.8} />,
      label: '03 · PPI Status',
      title: ppi ? `Approved PPI: ${ppi.recommendation}` : 'PPI Pending / On Demand',
      description: ppi
        ? `Report v${ppi.version} (${ppi.report_date}). Untested items never count as passed.`
        : 'Book a 12-section visual & mechanical PPI before committing.',
      visual: ppi ? undefined : 'automation',
      href: ppi ? `/inspections?booking=${ppi.booking_id}` : undefined,
      spa: Boolean(ppi),
      onClick: ppi ? undefined : onBookPpi,
    },
    {
      id: 'completeness',
      colSpan: 1,
      rowSpan: 1,
      icon: <HugeiconsIcon icon={FileValidationIcon} size={16} strokeWidth={1.8} />,
      label: '04 · Transparency',
      title: `Completeness: ${completeness.completeness_score} / 100`,
      description: completeness.disclaimer || 'Reflects listing disclosure completeness, not mechanical condition.',
      visual: 'dashboard',
    },
    {
      id: 'seller-trust',
      colSpan: 2,
      rowSpan: 1,
      content: (
        <div className="mb-bike-card">
          <div className="magic-bento__header">
            <span className="magic-bento__icon">
              <HugeiconsIcon icon={Shield01Icon} size={16} strokeWidth={1.8} />
            </span>
            <span className="magic-bento__label">05 · Seller Trust &amp; Verified Records</span>
          </div>
          <div className="flex-between" style={{ gap: 12, flexWrap: 'wrap' }}>
            <div>
              <strong style={{ fontSize: 16, color: '#fff' }}>{seller.display_name || 'Seller'}</strong>
              <div className="small-text muted">
                {(seller.seller_type || '').replaceAll('_', ' ')} · {seller.city || 'India'} ·{' '}
                {seller.reputation?.rating_avg ? `${seller.reputation.rating_avg} / 5 (${seller.reputation.review_count} reviews)` : 'No ratings yet'}
              </div>
            </div>
            <div className="flex-row">
              {badges.length > 0 ? (
                badges.map((b) => (
                  <span key={b} className="badge badge-accent">✓ {b.replaceAll('_', ' ')}</span>
                ))
              ) : (
                <span className="badge badge-warn">○ No verified badges yet</span>
              )}
            </div>
          </div>
          {completeness.factors?.length > 0 && (
            <div className="mb-bike-factors">
              {completeness.factors.slice(0, 4).map((f) => (
                <span key={f} className="badge badge-info">• {f}</span>
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'lifecycle-tools',
      colSpan: 2,
      rowSpan: 1,
      content: (
        <div className="mb-bike-card">
          <div className="magic-bento__header">
            <span className="magic-bento__icon">
              <HugeiconsIcon icon={Wrench01Icon} size={16} strokeWidth={1.8} />
            </span>
            <span className="magic-bento__label">06 · Lifecycle &amp; Ownership Tools</span>
          </div>
          <p className="small-text muted" style={{ margin: '2px 0 8px' }}>
            Carry this motorcycle into My Garage for service &amp; document alerts, browse fitment-matched spare parts, or flag listing discrepancies.
          </p>
          <div className="flex-row">
            <button type="button" className="btn btn-secondary btn-sm" onClick={onAddToGarage}>
              + Add to My Garage
            </button>
            <a
              href={`/parts?vehicle_category=bike&make=${encodeURIComponent(v.make || '')}&model=${encodeURIComponent(v.model || '')}&year=${v.year || ''}`}
              data-link
              className="btn btn-secondary btn-sm"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(`/parts?vehicle_category=bike&make=${encodeURIComponent(v.make || '')}&model=${encodeURIComponent(v.model || '')}&year=${v.year || ''}`);
                }
              }}
            >
              Compatible Parts
            </a>
            <a
              href={`/compare?ids=${item.id}`}
              data-link
              className="btn btn-secondary btn-sm"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(`/compare?ids=${item.id}`);
                }
              }}
            >
              Compare Matrix
            </a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onReportListing}>
              Report Listing
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <MagicBento
      items={items}
      columns={4}
      rowHeight={184}
      gap={14}
      radius={14}
      theme="dark"
      glowColor="255, 90, 0"
      enableBorderGlow
      enableSpotlight
      spotlightRadius={320}
      enableStars
      particleCount={16}
      clickEffect
      textAutoHide={false}
      intro
    />
  );
}
