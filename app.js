// Application State
let appState = {
    module: 'LOGIN', // Start at LOGIN instead of HOME
    isAuthenticated: false, // New authentication flag
    protectionArea: null,
    protectionEquip: null,
    electricalUnit: null
};

// Safe access for static modules
const elecData = typeof electricalData !== 'undefined' ? electricalData : {};
const protData = typeof protectionData !== 'undefined' ? protectionData : {};

// For employee log-in check
const AUTH_API_URL = 'https://script.google.com/macros/s/AKfycbxXWpzssxXDkF40p-VNRWVPE85g4WoSw12e0dS2D7_MdfVM6qsOfHlz-dJEmif01TlB/exec';

// OPERATION DOCUMENTS POWER APP URL
const DOCS_POWERAPP_URL = 'https://apps.powerapps.com/play/e/default-2c631f90-6a65-4bb3-a626-c0f6f5790a9a/a/5fe219d4-7306-4828-866a-2a69bce13f63?tenantId=2c631f90-6a65-4bb3-a626-c0f6f5790a9a&hint=ca60cad3-ee40-468a-80d2-a3a30d2ffa37&sourcetime=1795866661134';


// Modern SVG Icons
const iconArrowRight = `<svg class="card-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;
const iconElec = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="m2 22 3-3"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m18 3-4 4h6l-4 4"/></svg>`;
const iconFactory = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16h.01"/><path d="M16 16h.01"/><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M8 16h.01"/></svg>`;
const iconProt = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`;
const iconDocs = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`;
const iconBack = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>`;
const searchBtn = `<button class="search-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>`;
const iconHome = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
const iconBoiler = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></svg>`;
const iconTurbine = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/></svg>`;
const iconFGD = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/></svg>`;
const iconGear = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>`;
const iconCalendar = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
const iconWalkdown = `<svg width="25" height="25" viewBox="0 0 25 25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="5" r="1"/><path d="M15 20L14 17L11 14M11 14L12 9M11 14L8 20M12 9L15 12L17 13M12 9L9 11L8 14"/></svg>`;
const iconLogout = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 12L17 12"/><path d="M14.5 9L17 12"/><path d="M14.5 15L17 12"/><path d="M17 17C17 19.2091 15.2091 20 13 20H10C7.79086 20 6 18.2091 6 16V8C6 5.79086 7.79086 4 10 4H13C15.2091 4 17 4.79086 17 7"/></svg>`;

function getDefaultState(moduleName = 'HOME') {
    return {
        module: moduleName,
        protectionArea: null,
        protectionEquip: null,
        electricalUnit: null
    };
}

document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('popstate', handlePopState);

    // Check for an existing saved login session
    const isLoggedIn = Boolean(localStorage.getItem('opsPortalUser'));
    if (isLoggedIn) {
        appState = { ...getDefaultState('HOME'), isAuthenticated: true };
        // Anchor HOME as base entry + push active HOME so native Back stays on HOME
        history.replaceState({ ...getDefaultState('HOME'), isHomeBase: true }, '', '');
        history.pushState(getDefaultState('HOME'), '', '');
    } else {
        appState = { ...getDefaultState('LOGIN'), isAuthenticated: false };
        history.replaceState(getDefaultState('LOGIN'), '', '');
    }
    renderApp();
});

// --------------------------------- State & Routing ---------------------------------
function updateState(newState, pushHistory = true) {
    const isLoggedIn = Boolean(localStorage.getItem('opsPortalUser'));

    // Prevent logged-out clicks (e.g., header logo) from pushing protected states
    if (!isLoggedIn) {
        appState = { ...getDefaultState('LOGIN'), isAuthenticated: false };
        history.replaceState(getDefaultState('LOGIN'), '', '');
        renderApp();
        return;
    }

    // Returning to HOME via in-app Back or header logo: reset paths & wipe Forward history
    if (newState.module === 'HOME') {
        const alreadyHome = appState.module === 'HOME';
        appState = { ...getDefaultState('HOME'), isAuthenticated: true };

        if (alreadyHome) {
            history.replaceState(getDefaultState('HOME'), '', '');
        } else {
            history.pushState(getDefaultState('HOME'), '', '');
        }
        renderApp();
        return;
    }

    appState = { ...appState, ...newState, isAuthenticated: true };

    // Strip isAuthenticated so old history entries can never spoof a logged-in session
    const { isAuthenticated, ...historySnapshot } = appState;

    if (pushHistory) {
        history.pushState(historySnapshot, '', '');
    } else {
        history.replaceState(historySnapshot, '', '');
    }
    renderApp();
}

function handlePopState(event) {
    const isLoggedIn = Boolean(localStorage.getItem('opsPortalUser'));

    // 1. LOGGED OUT: Block both Back and Forward from reopening protected screens
    if (!isLoggedIn) {
        appState = { ...getDefaultState('LOGIN'), isAuthenticated: false };
        history.pushState(getDefaultState('LOGIN'), '', '');
        renderApp();
        return;
    }

    // 2. ALREADY ON HOME: Ignore native Back and Forward completely without re-rendering
    if (appState.module === 'HOME') {
        appState = { ...getDefaultState('HOME'), isAuthenticated: true };
        history.pushState(getDefaultState('HOME'), '', '');
        return;
    }

    // 3. JUST ARRIVED AT HOME (from any module via native Back):
    // Reset all module paths and push a fresh HOME entry to wipe Forward history immediately
    if (!event.state || event.state.module === 'LOGIN' || event.state.module === 'HOME' || event.state.isHomeBase) {
        appState = { ...getDefaultState('HOME'), isAuthenticated: true };
        history.pushState(getDefaultState('HOME'), '', '');
        renderApp();
        return;
    }

    // 4. Normal Back/Forward navigation inside modules while logged in
    appState = { ...getDefaultState('HOME'), ...event.state, isAuthenticated: true };
    renderApp();
}

function updateHeader() {
    const navContainer = document.getElementById('header-nav-actions');

    if (appState.module === 'HOME' || appState.module === 'LOGIN') {
        navContainer.style.display = 'none';
        navContainer.innerHTML = '';

        // Optional: Add a standalone logout button on the HOME screen header if desired
        if (appState.module === 'HOME') {
            navContainer.style.display = 'flex';
            navContainer.innerHTML = `<button class="nav-pill-btn" onclick="logoutUser()">${iconLogout} <span class="nav-text">Log Out</span></button>`;
        }
    } else {
        navContainer.style.display = 'flex';

        let backAction = "updateState({module: 'HOME'})";
        if (appState.module === 'ELECTRICAL' && appState.electricalUnit) backAction = "updateState({electricalUnit: null})";
        if (appState.module === 'PROTECTION' && appState.protectionArea && !appState.protectionEquip) backAction = "updateState({protectionArea: null})";
        if (appState.module === 'PROTECTION' && appState.protectionEquip) backAction = "updateState({protectionEquip: null})";
        if (appState.module === 'ROTA') backAction = "updateState({module: 'HOME'})";
        if (appState.module === 'OBSERVATION') backAction = "updateState({module: 'HOME'})";

        const homeAction = "updateState({module: 'HOME', protectionArea: null, protectionEquip: null, electricalUnit: null})";

        let moduleBtnHTML = "";

        if (appState.module === 'ELECTRICAL') {
            const moduleAction = "updateState({module: 'ELECTRICAL', electricalUnit: null})";
            moduleBtnHTML = `<button class="nav-pill-btn" onclick="${moduleAction}">${iconElec} <span class="nav-text">Electrical Supply</span></button>`;
        } else if (appState.module === 'OBSERVATION') {
            const moduleAction = "updateState({module: 'OBSERVATION'})";
            moduleBtnHTML = `<button class="nav-pill-btn" onclick="${moduleAction}">${iconWalkdown} <span class="nav-text">Walkdown Register</span></button>`;
        } else if (appState.module === 'PROTECTION') {
            const moduleAction = "updateState({module: 'PROTECTION', protectionArea: null, protectionEquip: null})";
            moduleBtnHTML = `<button class="nav-pill-btn" onclick="${moduleAction}">${iconProt} <span class="nav-text">Equipment Protection</span></button>`;
        } else if (appState.module === 'ROTA') {
            const moduleAction = "updateState({module: 'ROTA'})";
            moduleBtnHTML = `<button class="nav-pill-btn" onclick="${moduleAction}">${iconCalendar} <span class="nav-text">Shift Rota</span></button>`;
        }

        const backBtnHTML = `<button class="nav-pill-btn" onclick="${backAction}">${iconBack} <span class="nav-text">Back</span></button>`;
        const homeBtnHTML = `<button class="nav-pill-btn" onclick="${homeAction}">${iconHome} <span class="nav-text">Home</span></button>`;
        const logoutBtnHTML = `<button class="nav-pill-btn" onclick="logoutUser()">${iconLogout} <span class="nav-text">Log Out</span></button>`;

        navContainer.innerHTML = `${backBtnHTML}${moduleBtnHTML}`;
        // navContainer.innerHTML = `${backBtnHTML}${moduleBtnHTML}${logoutBtnHTML}`;
        // navContainer.innerHTML = `${backBtnHTML}${moduleBtnHTML}${homeBtnHTML}`;
    }
}

function renderApp() {
    const isLoggedIn = Boolean(localStorage.getItem('opsPortalUser'));
    appState.isAuthenticated = isLoggedIn;

    // Route guard: Enforce auth state against localStorage before updating UI
    if (!isLoggedIn && appState.module !== 'LOGIN') {
        appState = { ...getDefaultState('LOGIN'), isAuthenticated: false };
        history.replaceState(getDefaultState('LOGIN'), '', '');
    } else if (isLoggedIn && appState.module === 'LOGIN') {
        appState = { ...getDefaultState('HOME'), isAuthenticated: true };
        history.replaceState({ ...getDefaultState('HOME'), isHomeBase: true }, '', '');
        history.pushState(getDefaultState('HOME'), '', '');
    }

    updateHeader();
    const container = document.getElementById('app-container');
    window.scrollTo({ top: 0, behavior: 'instant' });

    switch (appState.module) {
        case 'LOGIN': container.innerHTML = renderLogin(); break;
        case 'HOME': container.innerHTML = renderHome(); break;
        case 'ELECTRICAL': container.innerHTML = renderElectrical(); setupElecSearch(); break;
        case 'PROTECTION': container.innerHTML = renderProtection(); setupProtSearch(); break;
        //case 'DOCS': container.innerHTML = renderDocs(); break;
        case 'ROTA': container.innerHTML = renderRota(); new CalendarApp(); break;
        case 'OBSERVATION': container.innerHTML = renderObservation(); break;
        case 'LEAVE': container.innerHTML = renderPlaceholder('Leave Planner', 'Manage team leaves'); break;
        case 'DASHBOARD': container.innerHTML = renderPlaceholder('Operation Dashboard', 'Performance data visualisation'); break;
    }
}

// --------------------------------- HOME ---------------------------------
function renderHome() {
    return `
        <div class="ops-grid-bg"></div>
        <div class="page-head mobile-center">
            <h1 class="page-title font-mono">Integrated Operation Portal</h1>
            <p class="page-subtitle">Select a module to proceed</p>
        </div>
        <div class="item-grid" style="position: relative; z-index: 20; gap: 1.25rem">
            <button class="ui-card" style="flex-direction: column; align-items: normal;" onclick="updateState({module: 'ELECTRICAL'})">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-electrical) 15%, var(--card)); color: var(--module-electrical); flex-shrink: 0; width: 2.5rem; height: 2.5rem;">${iconElec}</div>
                    <div style="display: flex; flex-direction: column;">
                        <span class="card-title font-mono">Electrical Supply</span>
                        <span class="card-subtitle" style="margin-top:0.1rem;">Equipment Supply Check</span>
                    </div>
                </div>
                <div class="card-desc" style="margin-top:0;">Look up KKS tags and equipments for it's supply switchgear and module location</div>
            </button>
            <button class="ui-card" style="flex-direction: column; align-items: normal;" onclick="updateState({module: 'PROTECTION', protectionArea: null, protectionEquip: null})">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-protection) 15%, var(--card)); color: var(--module-protection); flex-shrink: 0; width: 2.5rem; height: 2.5rem;">${iconProt}</div>
                    <div style="display: flex; flex-direction: column;">
                        <span class="card-title font-mono">Equipment Protection</span>
                        <span class="card-subtitle" style="margin-top:0.1rem;">Tripping Logics & Conditions</span>
                    </div>
                </div>
                <div class="card-desc" style="margin-top:0;">Browse protection logic for Boiler, Turbine, Offsite and FGD area equipments</div>
            </button>
            <button class="ui-card" style="flex-direction: column; align-items: normal;" onclick="openDocsPowerApp()">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-docs) 15%, var(--card)); color: var(--module-docs); flex-shrink: 0; width: 2.5rem; height: 2.5rem;">${iconDocs}</div>
                    <div style="display: flex; flex-direction: column;">
                        <span class="card-title font-mono">Operation Documents</span>
                        <span class="card-subtitle" style="margin-top:0.1rem;">SOPs, LMIs, Schematics etc</span>
                    </div>
                </div>
                <div class="card-desc" style="margin-top:0;">Access the Operation related document library with inline preview</div>
            </button>
            <button class="ui-card" style="flex-direction: column; align-items: normal;" onclick="updateState({module: 'ROTA'})">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-rota) 15%, var(--card)); color: var(--module-rota); flex-shrink: 0; width: 2.5rem; height: 2.5rem;">${iconCalendar}</div>
                    <div style="display: flex; flex-direction: column;">
                        <span class="card-title font-mono">Shift Rota</span>
                        <span class="card-subtitle" style="margin-top:0.1rem;">Operation Group Shift Rota</span>
                    </div>
                </div>
                <div class="card-desc" style="margin-top:0;">View the 8-day rolling shift schedule for Operation group A , B , C and D</div>
            </button>
            <button class="ui-card" style="flex-direction: column; align-items: normal;" onclick="updateState({module: 'OBSERVATION'})">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
                    <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-electrical) 15%, var(--card)); color: var(--module-electrical); flex-shrink: 0; width: 2.5rem; height: 2.5rem;">${iconWalkdown}</div>
                    <div style="display: flex; flex-direction: column;">
                        <span class="card-title font-mono">Walkdown Register</span>
                        <span class="card-subtitle" style="margin-top:0.1rem;">Local area observations</span>
                    </div>
                </div>
                <div class="card-desc" style="margin-top:0;">Add your local area (Boiler , Turbine , Offsite , Ele. Switchgear) walkdown observations</div>
            </button>
        </div>
    `;
}

// --------------------------------- LOGIN ---------------------------------
function renderLogin() {
    return `
        <div class="ops-grid-bg"></div>
        <div class="login-wrapper" style="display:flex; justify-content:center; align-items:center; min-height: 75vh; position: relative; z-index: 20;">
            <div class="ui-card" style="padding: 2.5rem 2rem; width: 100%; max-width: 400px; display: flex; flex-direction: column; align-items: center; text-align: center;">
                <div class="card-icon-box" style="background: color-mix(in srgb, var(--module-electrical) 15%, var(--card)); color: var(--module-electrical); width: 4rem; height: 4rem; margin-bottom: 1.5rem;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>   
                </div>
                <h2 class="page-title font-mono" style="margin-bottom: 0.5rem; width: 100%;">Integrated Operation Portal</h2>
                <p class="page-subtitle" id="loginMsg" style="margin-bottom: 2rem;">Enter Employee ID to proceed</p>

                <!-- STEP 1: Enter ID -->
                <div id="login-step-1" style="width: 100%;">
                    <input type="text" id="empIdInput" class="ui-input font-mono" placeholder="Employee ID" style="margin-bottom: 1rem; text-align: center; width: 100%; text-transform: uppercase;" autocomplete="off" onkeypress="if(event.key === 'Enter') verifyEmpId()">
                    <button id="btnNext" class="nav-pill-btn" style="width: 100%; justify-content: center; padding: 0.75rem;" onclick="verifyEmpId()">Next</button>
                </div>

                <!-- STEP 2: Standard Password Login -->
                <div id="login-step-2" style="width: 100%; display: none;">
                    <input type="password" id="empPwdInput" class="ui-input" placeholder="Password" style="margin-bottom: 1rem; text-align: center; width: 100%;" onkeypress="if(event.key === 'Enter') verifyPassword()">
                    <button id="btnLogin" class="nav-pill-btn" style="width: 100%; justify-content: center; padding: 0.75rem;" onclick="verifyPassword()">Log In</button>
                    <button class="nav-pill-btn" style="width: 100%; justify-content: center; padding: 0.75rem; margin-top: 0.75rem; background: transparent; border: 1px solid color-mix(in srgb, var(--foreground) 20%, transparent);" onclick="resetLogin()">Back</button>
                </div>

                <!-- STEP 3: First-time Password Setup -->
                <div id="login-step-3" style="width: 100%; display: none;">
                    <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; border-radius: 0.5rem; padding: 0.75rem; margin-bottom: 1rem; font-size: 0.85rem; color: #ef4444;">
                        Account activation required. Please set your new secure password.
                    </div>
                    <input type="password" id="newPwdInput" class="ui-input" placeholder="New Password" style="margin-bottom: 0.75rem; text-align: center; width: 100%;">
                    <input type="password" id="confirmPwdInput" class="ui-input" placeholder="Confirm Password" style="margin-bottom: 1rem; text-align: center; width: 100%;" onkeypress="if(event.key === 'Enter') setNewPassword()">
                    <button id="btnSetPwd" class="nav-pill-btn" style="width: 100%; justify-content: center; padding: 0.75rem; background: var(--module-protection);" onclick="setNewPassword()">Set Password & Log In</button>
                    <button class="nav-pill-btn" style="width: 100%; justify-content: center; padding: 0.75rem; margin-top: 0.75rem; background: transparent; border: 1px solid color-mix(in srgb, var(--foreground) 20%, transparent);" onclick="resetLogin()">Cancel</button>
                </div>
            </div>
        </div>
    `;
}

// Global variable to hold ID between steps
let tempEmpId = "";

// Client-side SHA-256 Hashing Function
async function hashPassword(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

window.verifyEmpId = async function () {
    const idInput = document.getElementById('empIdInput').value.trim().toUpperCase();
    const msg = document.getElementById('loginMsg');
    const btn = document.getElementById('btnNext');

    if (!idInput) {
        msg.innerHTML = '<span style="color: #ef4444;">Please enter an Employee ID</span>';
        return;
    }

    btn.innerText = "Checking...";
    btn.disabled = true;

    try {
        const response = await fetch(AUTH_API_URL, {
            method: 'POST',
            body: JSON.stringify({ action: "checkUser", empId: idInput })
        });
        const result = await response.json();

        if (result.exists) {
            tempEmpId = idInput;
            document.getElementById('login-step-1').style.display = 'none';

            if (result.needsReset) {
                // Route to Set Password screen
                document.getElementById('login-step-3').style.display = 'block';
                msg.innerHTML = `Welcome, <strong>${result.name}</strong>`;
                setTimeout(() => document.getElementById('newPwdInput').focus(), 50);
            } else {
                // Route to standard Login screen
                document.getElementById('login-step-2').style.display = 'block';
                msg.innerHTML = `Welcome back, <strong>${result.name}</strong><br><span style="font-size: 0.9em; opacity: 0.8;">Enter your password</span>`;
                setTimeout(() => document.getElementById('empPwdInput').focus(), 50);
            }
        } else {
            msg.innerHTML = '<span style="color: #ef4444;">ID not found. Contact admin.</span>';
            document.getElementById('empIdInput').value = '';
        }
    } catch (error) {
        msg.innerHTML = '<span style="color: #ef4444;">Connection error. Try again.</span>';
    } finally {
        btn.innerText = "Next";
        btn.disabled = false;
    }
};

window.setNewPassword = async function () {
    const newPwd = document.getElementById('newPwdInput').value;
    const confirmPwd = document.getElementById('confirmPwdInput').value;
    const msg = document.getElementById('loginMsg');
    const btn = document.getElementById('btnSetPwd');

    if (newPwd.length < 6) {
        msg.innerHTML = '<span style="color: #ef4444;">Password must be at least 6 characters</span>';
        return;
    }
    if (newPwd !== confirmPwd) {
        msg.innerHTML = '<span style="color: #ef4444;">Passwords do not match</span>';
        return;
    }

    btn.innerText = "Saving...";
    btn.disabled = true;

    try {
        const hashedPwd = await hashPassword(newPwd);
        const response = await fetch(AUTH_API_URL, {
            method: 'POST',
            body: JSON.stringify({ action: "setPassword", empId: tempEmpId, passwordHash: hashedPwd })
        });
        const result = await response.json();

        if (result.status === 'success') {
            localStorage.setItem('opsPortalUser', tempEmpId);
            localStorage.setItem('opsPortalUserName', result.name);
            localStorage.setItem('opsPortalUserGroup', result.group || 'N/A');
            appState = { ...getDefaultState('HOME'), isAuthenticated: true };
            history.replaceState({ ...getDefaultState('HOME'), isHomeBase: true }, '', '');
            history.pushState(getDefaultState('HOME'), '', '');
            renderApp();
        } else {
            msg.innerHTML = '<span style="color: #ef4444;">Failed to save password.</span>';
        }
    } catch (error) {
        msg.innerHTML = '<span style="color: #ef4444;">Connection error. Try again.</span>';
    } finally {
        btn.innerText = "Set Password & Log In";
        btn.disabled = false;
    }
};

window.verifyPassword = async function () {
    const pwdInput = document.getElementById('empPwdInput').value;
    const msg = document.getElementById('loginMsg');
    const btn = document.getElementById('btnLogin');

    if (!pwdInput) return;

    btn.innerText = "Verifying...";
    btn.disabled = true;

    try {
        const hashedPwd = await hashPassword(pwdInput);
        const response = await fetch(AUTH_API_URL, {
            method: 'POST',
            body: JSON.stringify({ action: "loginUser", empId: tempEmpId, passwordHash: hashedPwd })
        });
        const result = await response.json();

        if (result.status === 'success') {
            localStorage.setItem('opsPortalUser', tempEmpId);
            localStorage.setItem('opsPortalUserName', result.name);
            localStorage.setItem('opsPortalUserGroup', result.group || 'N/A');
            appState = { ...getDefaultState('HOME'), isAuthenticated: true };
            history.replaceState({ ...getDefaultState('HOME'), isHomeBase: true }, '', '');
            history.pushState(getDefaultState('HOME'), '', '');
            renderApp();
        } else {
            msg.innerHTML = `<span style="color: #ef4444;">${result.message}</span>`;
            document.getElementById('empPwdInput').value = '';
        }
    } catch (error) {
        msg.innerHTML = '<span style="color: #ef4444;">Connection error. Try again.</span>';
    } finally {
        btn.innerText = "Log In";
        btn.disabled = false;
    }
};

window.resetLogin = function () {
    tempEmpId = "";
    document.getElementById('login-step-1').style.display = 'block';
    document.getElementById('login-step-2').style.display = 'none';
    document.getElementById('login-step-3').style.display = 'none';
    document.getElementById('empIdInput').value = '';
    document.getElementById('empPwdInput').value = '';
    document.getElementById('newPwdInput').value = '';
    document.getElementById('confirmPwdInput').value = '';
    document.getElementById('loginMsg').innerText = 'Enter Employee ID to proceed';
};

window.logoutUser = function () {
    localStorage.removeItem('opsPortalUser');
    localStorage.removeItem('opsPortalUserName');
    localStorage.removeItem('opsPortalUserGroup');
    tempEmpId = "";

    appState = { ...getDefaultState('LOGIN'), isAuthenticated: false };
    history.replaceState(getDefaultState('LOGIN'), '', '');
    history.pushState(getDefaultState('LOGIN'), '', '');
    renderApp();
};

// ------------------------------ ELECTRICAL ---------------------------------
function renderElectrical() {
    let units = Object.keys(elecData);

    if (!appState.electricalUnit) {
        return `
            <div class="page-head">
                <h2 class="page-title font-mono">Electrical Supply</h2>
                <p class="page-subtitle">Select a plant area to search equipment's electrical supply</p>
            </div>
            <div class="item-grid">
                ${units.map((unit) => `
                    <button class="ui-card" style="padding: 1rem;" onclick="updateState({electricalUnit: '${unit}'})">
                        <div style="display:flex; align-items:center; gap:0.9rem;">
                            <div class="card-icon-box" style="width: 2.25rem; height: 2.25rem; flex-shrink: 0;">${iconFactory}</div>
                            <span class="card-title font-mono">${unit}</span>
                        </div>
                    </button>
                `).join('')}
            </div>

            <div class="elec-note-card" role="note">
                <div class="elec-note-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                </div>
                <div class="elec-note-content">
                    <span class="elec-note-title font-mono">Note</span>
                    <p class="elec-note-text">Verify equipment's module / breaker name plate before attempting isolation / normalisation of electrical supply.</p>
                </div>
            </div>
        `;
    }

    return `
        <div class="top-bar">
            <div class="page-head">
                <h2 class="page-title font-mono">${appState.electricalUnit}</h2>
                <p class="page-subtitle">Search by KKS or Equipment Name</p>
            </div>
            <div class="search-wrapper">
                ${searchBtn}
                <input type="text" id="elecSearchInput" class="ui-input" placeholder="Type to search (e.g. ACW Pump)..." autocomplete="off">
            </div>
        </div>
        <div class="elec-results-scroll-container" id="elecResults" style="display:none;">
        </div>
    `;
}

function setupElecSearch() {
    const input = document.getElementById('elecSearchInput');
    const container = document.getElementById('elecResults');
    if (!input || !container) return;

    const dataSet = elecData[appState.electricalUnit] || [];

    input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const words = query.split(/\s+/).filter(Boolean);

        if (words.length === 0) {
            container.style.display = 'none';
            return;
        }

        const matches = dataSet.filter(row => {
            const str = (row[0] + " " + row[1]).toLowerCase();
            return words.every(w => str.includes(w));
        });

        if (matches.length > 0) {
            container.innerHTML = matches.map(row => `
                <div class="list-card">
                    <div class="list-row"><span class="list-label">KKS:</span> <span class="font-mono text-foreground">${row[0]}</span></div>
                    <div class="list-row"><span class="list-label">Equipment:</span> ${row[1]}</div>
                    <div class="list-row"><span class="list-label">Switchgear:</span> ${row[2]}</div>
                    <div class="list-row"><span class="list-label">Module:</span> ${row[3]}</div>
                </div>
            `).join('');
            container.style.display = 'block';
        } else {
            container.innerHTML = `<div class="list-card text-muted">No match found</div>`;
            container.style.display = 'block';
        }
    });
}

// -------------------------- PROTECTION ------------------------------
function renderProtection() {
    if (!appState.protectionArea && !appState.protectionEquip) {
        const areas = Object.keys(protData);
        return `
            <div class="top-bar">
                <div class="page-head">
                    <h2 class="page-title font-mono">Equipment Protection</h2>
                    <p class="page-subtitle">Search globally or select an area below</p>
                </div>
                
                <div class="search-wrapper">
                    ${searchBtn}
                    <input type="text" id="protSearchInput" class="ui-input" placeholder="Search for any equipment..." autocomplete="off">
                    <div id="protDropdown" class="search-dropdown"></div>
                </div>
            </div>

            <div class="item-grid">
                ${areas.map((area) => {
            let iconToUse = iconFactory;
            const aLower = area.toLowerCase();
            if (aLower.includes('boiler')) iconToUse = iconBoiler;
            else if (aLower.includes('turbine')) iconToUse = iconTurbine;
            else if (aLower.includes('fgd')) iconToUse = iconFGD;

            return `
                    <button class="ui-card" style="padding: 1rem;" onclick="updateState({protectionArea: '${area}'})">
                        <div style="display:flex; align-items:center; gap:0.9rem;">
                            <div class="card-icon-box" style="width: 2.25rem; height: 2.25rem; flex-shrink: 0;">${iconToUse}</div>
                            <span class="card-title font-mono">${area}</span>
                        </div>
                    </button>
                `}).join('')}
            </div>
        `;
    }

    if (appState.protectionArea && !appState.protectionEquip) {
        const equips = Object.keys(protData[appState.protectionArea] || {});
        return `
            <div class="page-head">
                <h2 class="page-title font-mono">${appState.protectionArea}</h2>
                <p class="page-subtitle">Select equipment for it's protection logics</p>
            </div>
            <div class="item-grid">
                ${equips.map((equip) => `
                    <button class="ui-card" style="padding: 0.8rem;" onclick="updateState({protectionEquip: '${equip}'})">
                        <div style="display:flex; align-items:center; gap:0.6rem;">
                            <div class="card-icon-box" style="width: 1.65rem; height: 1.65rem; flex-shrink: 0; background: white; box-shadow: none;">${iconGear}</div>
                            <span class="card-title font-mono" style="text-align:left;">${equip}</span>
                        </div>
                    </button>
                `).join('')}
            </div>
        `;
    }

    // Equipment specific table render
    const protecs = protData[appState.protectionArea][appState.protectionEquip] || [];
    let tbody = '';
    if (protecs.length) {
        tbody = protecs.map(prot => {
            let paramKey = Object.keys(prot).find(k => k.toLowerCase().includes('name') || k.toLowerCase().includes('parameter'));
            let valKey = Object.keys(prot).find(k => k.toLowerCase().includes('value') || k.toLowerCase().includes('condition'));
            let actionKey = Object.keys(prot).find(k => k.toLowerCase().includes('action'));

            let param = paramKey ? prot[paramKey] : '-';
            let val = valKey ? prot[valKey] : '';
            if (actionKey && prot[actionKey]) param += ` <span style="opacity:0.6;font-size:0.8em">(${prot[actionKey]})</span>`;

            let displayVal = Array.isArray(val)
                ? val.map(v => `<div style="margin-bottom:6px;"><span> </span> ${v}</div>`).join('')
                : String(val).trim();

            return `<tr><td style="width:45%;"><strong class="text-foreground">${param}</strong></td><td>${displayVal}</td></tr>`;
        }).join('');
    } else {
        tbody = '<tr><td colspan="2" style="text-align:center;" class="text-muted">No protections found.</td></tr>';
    }

    return `
        <div class="page-head">
            <h2 class="page-title font-mono">${appState.protectionEquip}</h2>
            <div style="display:flex; align-items:center; gap:6px;">
                <p class="page-subtitle font-mono clickable-zone" style="cursor:pointer; text-decoration:underline; text-underline-offset:3px;" onclick="updateState({protectionEquip: null})" title="Go back to ${appState.protectionArea}">Zone: ${appState.protectionArea}</p>
            </div>
        </div>
        <div class="table-wrap">
            <table class="ui-table">
                <thead><tr><th style="width: 60%;">Protection Condition</th><th style="width: 40%;">Logic / Value</th></tr></thead>
                <tbody>${tbody}</tbody>
            </table>
        </div>
    `;
}

function setupProtSearch() {
    const input = document.getElementById('protSearchInput');
    const drop = document.getElementById('protDropdown');
    if (!input) return;

    let flat = [];
    for (let a in protData) {
        for (let e in protData[a]) flat.push({ area: a, equip: e });
    }

    input.addEventListener('input', e => {
        const query = e.target.value.toLowerCase().trim();
        const words = query.split(/\s+/).filter(Boolean);

        if (!words.length) { drop.style.display = 'none'; return; }

        const matches = flat.filter(m => words.every(w => `${m.equip} ${m.area}`.toLowerCase().includes(w))).slice(0, 50);

        if (matches.length > 0) {
            drop.innerHTML = matches.map(m => `
                <div class="search-drop-item" onclick="updateState({protectionArea: '${m.area}', protectionEquip: '${m.equip}'})">
                    <div class="sdi-main font-mono">${m.equip}</div>
                    <div class="sdi-sub">${m.area}</div>
                </div>
            `).join('');
        } else {
            drop.innerHTML = '<div class="search-drop-item text-muted text-center" style="cursor:default">No equipment found</div>';
        }
        drop.style.display = 'block';
    });

    document.addEventListener('click', e => {
        if (!input.contains(e.target) && !drop.contains(e.target)) drop.style.display = 'none';
    });
}

// ------------------------------ DOCUMENTS --------------------------------
function openDocsPowerApp() {
    const isIOSStandalone = ('standalone' in window.navigator) && window.navigator.standalone === true;
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isStandalonePWA = window.matchMedia('(display-mode: standalone)').matches || isIOSStandalone;

    // 1. iOS Home Screen PWA (unchanged - working)
    if (isIOSStandalone) {
        window.open(DOCS_POWERAPP_URL, '_top');
        return;
    }

    // 2. Android Home Screen PWA: open Power Apps directly without a Custom Tab
    if (isAndroid && isStandalonePWA) {
        const urlWithoutProtocol = DOCS_POWERAPP_URL.replace(/^https?:\/\//i, '');
        const fallbackUrl = encodeURIComponent(DOCS_POWERAPP_URL);
        const intentUrl = `intent://${urlWithoutProtocol}#Intent;scheme=https;package=com.microsoft.msapps;S.browser_fallback_url=${fallbackUrl};end`;

        window.location.href = intentUrl;
        return;
    }

    // 3. Desktop & regular browser tabs
    window.open(DOCS_POWERAPP_URL, '_blank', 'noopener,noreferrer');
}

// ------------------------------ SHIFT ROTA -------------------------------
function renderRota() {
    return `
        <div class="page-head">
            <h2 class="page-title font-mono">Shift Rota</h2>
            <p class="page-subtitle">Select group to view the shift schedule</p>
        </div>
        
        <div class="group-tabs">
          <button class="group-tab font-mono active" data-group="A">Group A</button>
          <button class="group-tab font-mono" data-group="B">Group B</button>
          <button class="group-tab font-mono" data-group="C">Group C</button>
          <button class="group-tab font-mono" data-group="D">Group D</button>
        </div>

        <div class="calendar-card">
          <div class="calendar-header">
            <h2 class="calendar-title font-mono" id="calendar-title"></h2>
            <div class="navigation-buttons">
              <button class="nav-button" id="prev-month" aria-label="Previous month">${iconBack}</button>
              <button class="nav-button" id="next-month" aria-label="Next month" style="transform: rotate(180deg)">${iconBack}</button>
            </div>
          </div>

          <div class="calendar-content">
            <div class="weekdays-header font-mono">
              <div class="weekday">Sun</div><div class="weekday">Mon</div><div class="weekday">Tue</div>
              <div class="weekday">Wed</div><div class="weekday">Thu</div><div class="weekday">Fri</div><div class="weekday">Sat</div>
            </div>
            <div class="calendar-grid" id="calendar-grid"></div>
          </div>
        </div>
    `;
}

// SHIFT ROTA LOGIC

const DateUtils = {
    formatMonthYear: (date) => date.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    formatDay: (date) => date.getDate(),
    addMonths: (date, months) => { const r = new Date(date); r.setMonth(r.getMonth() + months); return r; },
    subMonths: (date, months) => DateUtils.addMonths(date, -months),
    startOfMonth: (date) => new Date(date.getFullYear(), date.getMonth(), 1),
    endOfMonth: (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0),
    startOfWeek: (date) => { const r = new Date(date); const day = r.getDay(); return new Date(r.setDate(r.getDate() - day)); },
    endOfWeek: (date) => { const r = new Date(date); const day = r.getDay(); return new Date(r.setDate(r.getDate() + (6 - day))); },
    isSameMonth: (date1, date2) => date1.getMonth() === date2.getMonth() && date1.getFullYear() === date2.getFullYear(),
    isToday: (date) => date.toDateString() === new Date().toDateString(),
    eachDayOfInterval: (start, end) => {
        const dates = []; let current = new Date(start);
        while (current <= end) { dates.push(new Date(current)); current.setDate(current.getDate() + 1); }
        return dates;
    },
    differenceInCalendarDays: (date1, date2) => {
        const utc1 = Date.UTC(date1.getFullYear(), date1.getMonth(), date1.getDate());
        const utc2 = Date.UTC(date2.getFullYear(), date2.getMonth(), date2.getDate());
        return Math.floor((utc1 - utc2) / (1000 * 60 * 60 * 24));
    },
    getDay: (date) => date.getDay(),
};

const ShiftLogic = {
    SHIFT_TYPES: { MORNING: "MORNING", EVENING: "EVENING", NIGHT: "NIGHT", WEEKLY_OFF: "WEEKLY_OFF", GENERAL: "GENERAL" },
    SHIFT_CYCLE: [
        { name: "B1", type: "EVENING" }, { name: "B2", type: "EVENING" },
        { name: "C1", type: "NIGHT" }, { name: "C2", type: "NIGHT" },
        { name: "O", type: "WEEKLY_OFF" }, { name: "G", type: "GENERAL" },
        { name: "A1", type: "MORNING" }, { name: "A2", type: "MORNING" }
    ],
    REFERENCE_DATE: new Date("2025-06-27T00:00:00Z"),
    REFERENCE_SHIFT_INDICES: { A: 2, B: 4, C: 6, D: 0 },
    getShiftForDate: (date, group) => {
        const daysDifference = DateUtils.differenceInCalendarDays(date, ShiftLogic.REFERENCE_DATE);
        const cycleIndex = (ShiftLogic.REFERENCE_SHIFT_INDICES[group] + daysDifference) % ShiftLogic.SHIFT_CYCLE.length;
        const positiveCycleIndex = (cycleIndex + ShiftLogic.SHIFT_CYCLE.length) % ShiftLogic.SHIFT_CYCLE.length;
        let calculatedShift = ShiftLogic.SHIFT_CYCLE[positiveCycleIndex];
        if (calculatedShift.type === "GENERAL" && DateUtils.getDay(date) === 0) return { name: "O", type: "WEEKLY_OFF" };
        return calculatedShift;
    },
};

const RotaIcons = {
    Sun: `<svg class="shift-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="m12 2 0 2"/><path d="m12 20 0 2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="m2 12 2 0"/><path d="m20 12 2 0"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    Sunset: `<svg class="shift-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`,
    Moon: `<svg class="shift-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    Coffee: `<svg class="shift-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>`,
    Briefcase: `<svg class="shift-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>`,
};

class CalendarApp {
    constructor() {
        this.currentDate = new Date();
        this.selectedGroup = "A";
        this.initializeElements();
        this.setupEventListeners();
        this.render();
    }

    initializeElements() {
        this.calendarTitle = document.getElementById("calendar-title");
        this.calendarGrid = document.getElementById("calendar-grid");
        this.prevButton = document.getElementById("prev-month");
        this.nextButton = document.getElementById("next-month");
        this.groupTabs = document.querySelectorAll(".group-tab");
    }

    setupEventListeners() {
        if (this.prevButton) this.prevButton.addEventListener("click", () => { this.currentDate = DateUtils.subMonths(this.currentDate, 1); this.render(); });
        if (this.nextButton) this.nextButton.addEventListener("click", () => { this.currentDate = DateUtils.addMonths(this.currentDate, 1); this.render(); });
        this.groupTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                this.selectedGroup = tab.dataset.group;
                this.groupTabs.forEach(t => t.classList.toggle("active", t.dataset.group === this.selectedGroup));
                this.render();
            });
        });
    }

    createDayCard(day) {
        const shift = ShiftLogic.getShiftForDate(day, this.selectedGroup);
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";
        if (!DateUtils.isSameMonth(day, this.currentDate)) dayCard.classList.add("other-month");
        else dayCard.classList.add(`shift-${shift.type.toLowerCase().replace("_", "-")}`);
        if (DateUtils.isToday(day)) dayCard.classList.add("today");

        const iconMap = { MORNING: RotaIcons.Sun, EVENING: RotaIcons.Sunset, NIGHT: RotaIcons.Moon, WEEKLY_OFF: RotaIcons.Coffee, GENERAL: RotaIcons.Briefcase };

        dayCard.innerHTML = `
        <div class="day-number">${DateUtils.formatDay(day)}</div>
        <div class="shift-info">${iconMap[shift.type] || ""} <span class="shift-name">${shift.name}</span></div>
    `;
        return dayCard;
    }

    render() {
        if (!this.calendarTitle || !this.calendarGrid) return;
        this.calendarTitle.textContent = DateUtils.formatMonthYear(this.currentDate);
        this.calendarGrid.innerHTML = "";
        DateUtils.eachDayOfInterval(DateUtils.startOfWeek(DateUtils.startOfMonth(this.currentDate)), DateUtils.endOfWeek(DateUtils.endOfMonth(this.currentDate)))
            .forEach(day => this.calendarGrid.appendChild(this.createDayCard(day)));
    }
}

// ------------------------------ WALKDOWN OBSERVATION ------------------------------
function renderObservation() {
    const userId = localStorage.getItem('opsPortalUser') || 'Unknown';
    const userName = localStorage.getItem('opsPortalUserName') || 'Unknown User';

    // Format current date for default value
    const today = new Date().toISOString().split('T')[0];

    return `
        <div class="top-bar" style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
            <div class="page-head" style="margin-bottom: 0;">
                <h2 class="page-title font-mono">Walkdown Register</h2>
                <p class="page-subtitle">Submit your local area visit observations</p>
            </div>
            <div style="background: var(--card); padding: 0.6rem 1rem; border-radius: 0.5rem; border: 1px solid color-mix(in srgb, var(--foreground) 10%, transparent); font-size: 0.85rem;">
                <span class="text-muted">Name : </span> <strong class="font-mono text-foreground">${userName}</strong><br>
                <span class="text-muted">Employee ID : </span> <strong class="font-mono text-foreground">${userId}</strong>
            </div>
        </div>
        
        <div class="ui-card" style="display: block; cursor: default; padding: 1.1rem;">
            <form id="obsForm" onsubmit="submitObservation(event)" style="display: flex; flex-direction: column; gap: 1rem;">
                
               <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Date of Visit *</label>
                    <input type="date" id="obsDate" class="ui-input" value="${today}" required style="width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; margin: 0 !important; -webkit-appearance: none; appearance: none; padding: 0.75rem;">
                </div>
                
                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Shift *</label>
                    <select id="obsShift" class="ui-input" required style="width: 100%; padding: 0.75rem;">
                        <option value="" disabled selected>Select Shift</option>
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                        <option value="Night">Night</option>
                        <option value="General">General</option>
                    </select>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Area Visited *</label>
                    <select id="obsArea" class="ui-input" required style="width: 100%; padding: 0.75rem;">
                        <option value="" disabled selected>Select Area</option>
                        <option value="Unit-1 Boiler">Unit-1 Boiler</option>
                        <option value="Unit-2 Boiler">Unit-2 Boiler</option>
                        <option value="Unit-1 Turbine">Unit-1 Turbine</option>
                        <option value="Unit-2 Turbine">Unit-2 Turbine</option>
                        <option value="Offsite">Offsite</option>
                        <option value="Ele. Switchgear">Ele. Switchgear</option>
                    </select>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Sub Area / Exact Location *</label>
                    <textarea id="obsSubArea" class="ui-input" rows="2" required style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Turbine 8.5M, Boiler 0M, Unit 1 12.5M switchgear, CW pumphouse ..."></textarea>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Equipment Issue</label>
                    <textarea id="obsEquip" class="ui-input" rows="2" style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Equipment defects, abnormal noise, vibration..."></textarea>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Steam / Water Leakages</label>
                    <textarea id="obsLeak" class="ui-input" rows="2" style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Passing valves, flange leakages, gland leaks..."></textarea>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Lighting Issue</label>
                    <textarea id="obsLight" class="ui-input" rows="2" style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Fused bulbs, dark areas, panel indications..."></textarea>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Housekeeping Requirement</label>
                    <textarea id="obsHouse" class="ui-input" rows="2" style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Spillage, scrap, cleaning requirements..."></textarea>
                </div>

                <div>
                    <label class="list-label" style="display:block; margin-bottom:0.4rem;">Unsafe Condition</label>
                    <textarea id="obsUnsafe" class="ui-input" rows="2" style="width: 100%; resize: vertical; padding: 0.75rem;" placeholder="Missing gratings, open covers, safety hazards..."></textarea>
                </div>

                <button type="submit" id="obsSubmitBtn" class="submit-action-btn">
                    Submit Report
                </button>

            </form>
        </div>
    `;
}

window.submitObservation = async function (e) {
    e.preventDefault(); // Prevent standard page reload

    const submitBtn = document.getElementById('obsSubmitBtn');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Submitting...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;

    // Get Active User
    const userId = localStorage.getItem('opsPortalUser') || 'Unknown';
    const userName = localStorage.getItem('opsPortalUserName') || 'Unknown User';
    const userGroup = localStorage.getItem('opsPortalUserGroup') || 'N/A';

    // Bundle Data
    const payload = {
        empId: userId,
        empName: userName,
        group: userGroup,
        visitDate: document.getElementById('obsDate').value,
        shift: document.getElementById('obsShift').value,
        areaVisited: document.getElementById('obsArea').value,
        subArea: document.getElementById('obsSubArea').value,
        equipmentIssue: document.getElementById('obsEquip').value,
        leakages: document.getElementById('obsLeak').value,
        lightingIssue: document.getElementById('obsLight').value,
        housekeeping: document.getElementById('obsHouse').value,
        unsafeCondition: document.getElementById('obsUnsafe').value
    };

    // PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwSfEpN0qeEF_kliUkwZa7wC_hRPCTcZSesA25KCkPtXusRudz_EYpzxy8kP4D_ZlgC/exec';

    try {
        const response = await fetch(WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (result.status === 'success') {
            alert('Observation submitted successfully!');
            document.getElementById('obsForm').reset();
            // Optional: reset date to today after form reset
            document.getElementById('obsDate').value = new Date().toISOString().split('T')[0];
        } else {
            alert('Failed to submit: ' + result.message);
        }
    } catch (error) {
        console.error('Error submitting observation:', error);
        alert('Failed to submit observation.');
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
    }
};
