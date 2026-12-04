import { hasRole, refreshSession, state } from "./api.js";
import { closeModal, esc } from "./components.js";
import { renderHome } from "./pages/home.js";
import { renderListingDetail, renderMarketplace } from "./pages/marketplace.js";
import { renderVehicleWant } from "./pages/vehicle_want.js";
import { renderInspections } from "./pages/inspections.js";
import { renderGarage, renderSharedGarageSummary } from "./pages/garage.js";
import { renderPartsFinder } from "./pages/parts.js";
import { renderReverseAuction } from "./pages/auction.js";
import { renderMessages } from "./pages/messages.js";
import { renderAccount } from "./pages/account.js";
import {
  renderAdminDashboard,
  renderInspectorDashboard,
  renderPartsSellerDashboard,
  renderSellerDashboard,
} from "./pages/dashboards.js";

function updateHeaderUI() {
  const brandEl = document.getElementById("brand-name-text");
  const titleEl = document.getElementById("banner-platform-title");
  if (brandEl && state.publicSettings.platform_title) {
    brandEl.textContent = state.publicSettings.platform_title.split(" ")[0] || "AutoSphere";
  }
  if (titleEl) {
    titleEl.textContent = state.publicSettings.platform_title || "Academic Prototype";
  }

  const actions = document.getElementById("header-user-actions");
  if (state.user) {
    const unread = state.unreadNotifications > 0 ? ` (${state.unreadNotifications})` : "";
    actions.innerHTML = `
      <a href="/account" data-link class="btn btn-secondary btn-sm">
        ${esc(state.user.full_name.split(" ")[0])}${unread}
      </a>`;
  } else {
    actions.innerHTML = `<a href="/account" data-link class="btn btn-primary btn-sm">Sign in</a>`;
  }

  const roleBar = document.getElementById("role-bar");
  const links = [];
  if (hasRole("individual_seller", "dealer", "admin")) {
    links.push(`<a href="/dashboard/seller" data-link class="btn btn-ghost btn-sm">Seller Workspace</a>`);
  }
  if (hasRole("parts_seller", "admin")) {
    links.push(`<a href="/dashboard/parts-seller" data-link class="btn btn-ghost btn-sm">Parts Seller Workspace</a>`);
  }
  if (hasRole("inspector", "garage_partner", "admin")) {
    links.push(`<a href="/dashboard/inspector" data-link class="btn btn-ghost btn-sm">Inspector / Garage Partner</a>`);
  }
  if (hasRole("admin")) {
    links.push(`<a href="/dashboard/admin" data-link class="btn btn-primary btn-sm">Admin Dashboard</a>`);
  }
  if (links.length) {
    roleBar.innerHTML = `<div class="container role-bar-inner"><strong>Role Workspaces:</strong> ${links.join("")}</div>`;
    roleBar.classList.remove("hidden");
  } else {
    roleBar.innerHTML = "";
    roleBar.classList.add("hidden");
  }

  const path = window.location.pathname;
  document.querySelectorAll(".nav-link").forEach((a) => {
    const href = a.getAttribute("href");
    const match = href === "/" ? path === "/" : path.startsWith(href);
    a.classList.toggle("active", match);
  });
}

async function renderRoute() {
  const main = document.getElementById("main-content");
  const path = window.location.pathname;
  updateHeaderUI();

  if (path === "/" || path === "") {
    await renderHome(main);
  } else if (path === "/cars") {
    await renderMarketplace(main, "car");
  } else if (path === "/bikes") {
    await renderMarketplace(main, "bike");
  } else if (/^\/listings\/\d+$/.test(path)) {
    const id = path.split("/")[2];
    await renderListingDetail(main, id);
  } else if (path === "/vehicle-want") {
    await renderVehicleWant(main);
  } else if (path === "/inspections") {
    await renderInspections(main);
  } else if (path === "/garage") {
    await renderGarage(main);
  } else if (path.startsWith("/garage/shared/")) {
    const token = path.replace("/garage/shared/", "");
    await renderSharedGarageSummary(main, token);
  } else if (path === "/parts") {
    await renderPartsFinder(main);
  } else if (path === "/reverse-auction") {
    await renderReverseAuction(main);
  } else if (path === "/messages") {
    await renderMessages(main);
  } else if (path === "/account") {
    await renderAccount(main, updateHeaderUI);
  } else if (path === "/dashboard/seller") {
    await renderSellerDashboard(main);
  } else if (path === "/dashboard/parts-seller") {
    await renderPartsSellerDashboard(main);
  } else if (path === "/dashboard/inspector") {
    await renderInspectorDashboard(main);
  } else if (path === "/dashboard/admin") {
    await renderAdminDashboard(main);
  } else {
    main.innerHTML = `
      <div class="state-box">
        <h1 class="h2">Page Not Found</h1>
        <p class="muted">The requested route <code>${esc(path)}</code> does not exist.</p>
        <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
      </div>`;
  }
}

window.appNavigate = (to) => {
  window.history.pushState({}, "", to);
  document.getElementById("primary-nav").classList.remove("open");
  renderRoute();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-link]");
  if (link) {
    e.preventDefault();
    window.appNavigate(link.getAttribute("href"));
  }
});

window.addEventListener("popstate", renderRoute);

document.getElementById("mobile-nav-toggle").addEventListener("click", () => {
  const nav = document.getElementById("primary-nav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("mobile-nav-toggle").setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("modal-close-btn").addEventListener("click", closeModal);
document.getElementById("modal-root").addEventListener("click", (e) => {
  if (e.target.id === "modal-root") closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

(async () => {
  await refreshSession();
  await renderRoute();
})();
