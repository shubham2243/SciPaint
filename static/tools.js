// static/tools.js

export const tools = {
    'File': [
        { id: 'HOME', label: 'Home', icon: '🏠' },
        { id: 'EXPORT_SVG', label: 'Export SVG', icon: '🖼️' },
        { id: 'EXPORT_PNG', label: 'Export PNG', icon: '📷' },
        { id: 'EXPORT_LATEX', label: 'Export LaTeX', icon: '📝' },
    ],
    'Edit': [
        { id: 'UNDO', label: 'Undo', icon: '↩️' },
        { id: 'REDO', label: 'Redo', icon: '↪️' },
        { id: 'CLEAR', label: 'Clear', icon: '🗑️' },
    ],
    'Select': [
        { id: 'SELECT', label: 'Select', icon: '👆' },
        { id: 'PENCIL', label: 'Pencil', icon: '✏️' },
        { id: 'ERASER', label: 'Eraser', icon: '🧼' },
    ],
    'Shapes': {
        'Basic': [
            { id: 'LINE', label: 'Line', icon: '╱' },
            { id: 'RECTANGLE', label: 'Rectangle', icon: '□' },
            { id: 'CIRCLE', label: 'Circle', icon: '○' },
            { id: 'TRIANGLE', label: 'Triangle', icon: '△' },
            { id: 'STAR', label: 'Star', icon: '☆' },
        ],
        'Bonds': [
            { id: 'BOND_SINGLE', label: 'Single Bond', icon: '—' },
            { id: 'BOND_DOUBLE', label: 'Double Bond', icon: '═' },
            { id: 'BOND_TRIPLE', label: 'Triple Bond', icon: '≡' },
        ],
        'Benzenes': [
            { id: 'BENZENE', label: 'Benzene (Circle)', icon: '⌬' },
            { id: 'BENZENE_ALT', label: 'Benzene (Bonds)', icon: 'Ben(alt)' },
        ]
    },
    'Notations': {
        'General': [
            { id: 'TEXT', label: 'Text', icon: 'T' },
            { id: 'ARROW', label: 'Reaction Arrow', icon: '→' },
            { id: 'EQ_ARROW', label: 'Equilibrium Arrow', icon: '⇌' },
            { id: 'CHARGE_PLUS', label: 'Positive Charge', icon: '(+)' },
            { id: 'CHARGE_MINUS', label: 'Negative Charge', icon: '(-)' },
            { id: 'LONE_PAIR', label: 'Lone Pair', icon: '••' },
        ],
        'Greek Symbols': [
            { id: 'GREEK_ALPHA', label: 'Alpha', icon: 'α' },
            { id: 'GREEK_BETA', label: 'Beta', icon: 'β' },
            { id: 'GREEK_GAMMA', label: 'Gamma', icon: 'γ' },
            { id: 'GREEK_DELTA', label: 'Delta', icon: 'δ' },
            { id: 'GREEK_EPSILON', label: 'Epsilon', icon: 'ε' },
            { id: 'GREEK_ZETA', label: 'Zeta', icon: 'ζ' },
            { id: 'GREEK_ETA', label: 'Eta', icon: 'η' },
            { id: 'GREEK_THETA', label: 'Theta', icon: 'θ' },
            { id: 'GREEK_IOTA', label: 'Iota', icon: 'ι' },
            { id: 'GREEK_KAPPA', label: 'Kappa', icon: 'κ' },
            { id: 'GREEK_LAMBDA', label: 'Lambda', icon: 'λ' },
            { id: 'GREEK_MU', label: 'Mu', icon: 'μ' },
            { id: 'GREEK_NU', label: 'Nu', icon: 'ν' },
            { id: 'GREEK_XI', label: 'Xi', icon: 'ξ' },
            { id: 'GREEK_OMICRON', label: 'Omicron', icon: 'ο' },
            { id: 'GREEK_PI', label: 'Pi', icon: 'π' },
            { id: 'GREEK_RHO', label: 'Rho', icon: 'ρ' },
            { id: 'GREEK_SIGMA', label: 'Sigma', icon: 'σ' },
            { id: 'GREEK_TAU', label: 'Tau', icon: 'τ' },
            { id: 'GREEK_UPSILON', label: 'Upsilon', icon: 'υ' },
            { id: 'GREEK_PHI', label: 'Phi', icon: 'φ' },
            { id: 'GREEK_CHI', label: 'Chi', icon: 'χ' },
            { id: 'GREEK_PSI', label: 'Psi', icon: 'ψ' },
            { id: 'GREEK_OMEGA', label: 'Omega', icon: 'ω' },
            { id: 'GREEK_ALPHA_UP', label: 'Alpha (Upper)', icon: 'Α' },
            { id: 'GREEK_BETA_UP', label: 'Beta (Upper)', icon: 'Β' },
            { id: 'GREEK_GAMMA_UP', label: 'Gamma (Upper)', icon: 'Γ' },
            { id: 'GREEK_DELTA_UP', label: 'Delta (Upper)', icon: 'Δ' },
            { id: 'GREEK_EPSILON_UP', label: 'Epsilon (Upper)', icon: 'Ε' },
            { id: 'GREEK_ZETA_UP', label: 'Zeta (Upper)', icon: 'Ζ' },
            { id: 'GREEK_ETA_UP', label: 'Eta (Upper)', icon: 'Η' },
            { id: 'GREEK_THETA_UP', label: 'Theta (Upper)', icon: 'Θ' },
            { id: 'GREEK_IOTA_UP', label: 'Iota (Upper)', icon: 'Ι' },
            { id: 'GREEK_KAPPA_UP', label: 'Kappa (Upper)', icon: 'Κ' },
            { id: 'GREEK_LAMBDA_UP', label: 'Lambda (Upper)', icon: 'Λ' },
            { id: 'GREEK_MU_UP', label: 'Mu (Upper)', icon: 'Μ' },
            { id: 'GREEK_NU_UP', label: 'Nu (Upper)', icon: 'Ν' },
            { id: 'GREEK_XI_UP', label: 'Xi (Upper)', icon: 'Ξ' },
            { id: 'GREEK_OMICRON_UP', label: 'Omicron (Upper)', icon: 'Ο' },
            { id: 'GREEK_PI_UP', label: 'Pi (Upper)', icon: 'Π' },
            { id: 'GREEK_RHO_UP', label: 'Rho (Upper)', icon: 'Ρ' },
            { id: 'GREEK_SIGMA_UP', label: 'Sigma (Upper)', icon: 'Σ' },
            { id: 'GREEK_TAU_UP', label: 'Tau (Upper)', icon: 'Τ' },
            { id: 'GREEK_UPSILON_UP', label: 'Upsilon (Upper)', icon: 'Υ' },
            { id: 'GREEK_PHI_UP', label: 'Phi (Upper)', icon: 'Φ' },
            { id: 'GREEK_CHI_UP', label: 'Chi (Upper)', icon: 'Χ' },
            { id: 'GREEK_PSI_UP', label: 'Psi (Upper)', icon: 'Ψ' },
            { id: 'GREEK_OMEGA_UP', label: 'Omega (Upper)', icon: 'Ω' },
        ],
        'Math': [
            { id: 'PLUS', label: 'Plus', icon: '+' },
            { id: 'MINUS', label: 'Minus', icon: '-' },
            { id: 'MULTIPLY', label: 'Multiply', icon: '×' },
            { id: 'DIVIDE', label: 'Divide', icon: '÷' },
            { id: 'EQUALS', label: 'Equals', icon: '=' },
            { id: 'APPROX', label: 'Approximately', icon: '≈' },
            { id: 'DEGREE', label: 'Degree', icon: '°' },
            { id: 'INTEGRAL', label: 'Integral', icon: '∫' },
            { id: 'SQRT', label: 'Square Root', icon: '√' },
        ],
        'Calculus': [
            { id: 'DYDX', label: 'dy/dx', icon: 'dy/dx' },
            { id: 'PARTIAL', label: 'Partial', icon: '∂' },
            { id: 'NABLA', label: 'Nabla', icon: '∇' },
            { id: 'LIMIT', label: 'Limit', icon: 'lim' },
            { id: 'SUM', label: 'Summation', icon: 'Σ' },
        ],
        'Orbitals': [
            { id: 'ORBITAL_S', label: 's-orbital', icon: 's' },
            { id: 'ORBITAL_P', label: 'p-orbital', icon: 'p' },
            { id: 'HYBRID_SP', label: 'sp-hybrid', icon: 'sp' },
            { id: 'HYBRID_SP2', label: 'sp2-hybrid', icon: 'sp²' },
            { id: 'HYBRID_SP3', label: 'sp3-hybrid', icon: 'sp³' },
            { id: 'SIGMA', label: 'Sigma bond', icon: 'σ' },
            { id: 'PI', label: 'Pi bond', icon: 'π' },
            { id: 'DXY', label: 'dxy orbital', icon: 'dxy' },
            { id: 'DXZ', label: 'dxz orbital', icon: 'dxz' },
            { id: 'DYZ', label: 'dyz orbital', icon: 'dyz' },
            { id: 'DX2Y2', label: 'dx2-y2 orbital', icon: 'dx²-y²' },
            { id: 'DZ2', label: 'dz2 orbital', icon: 'dz²' },
        ]
    },
    'Biology': {
        'General': [
            { id: 'DNA_LADDER', label: 'DNA Ladder', icon: '🧬' },
            { id: 'DNA_HELIX', label: 'DNA Helix', icon: '➿' },
        ],
        'Base Pairs': [
            { id: 'BASE_AT', label: 'A-T Pair', icon: 'A-T' },
            { id: 'BASE_GC', label: 'G-C Pair', icon: 'G-C' },
            { id: 'DIR_ARROW', label: '5-3 Arrow', icon: '5\'→3\'' },
        ],
        'Protein': [
            { id: 'ALPHA_HELIX', label: 'Alpha Helix', icon: 'α-helix' },
            { id: 'BETA_SHEET', label: 'Beta Sheet', icon: 'β-sheet' },
            { id: 'LOOP', label: 'Loop', icon: 'loop' },
        ]
    },
    'Pathway': [
        { id: 'ACTIVATION', label: 'Activation', icon: 'Act' },
        { id: 'INHIBITION', label: 'Inhibition', icon: 'Inh' },
    ],
    'Graphs': [
        { id: 'GRID', label: 'Grid', icon: '▦' },
        { id: 'WAVE', label: 'Wave', icon: '🌊' },
        { id: 'SINE', label: 'Sine', icon: 'sin' },
        { id: 'COSINE', label: 'Cosine', icon: 'cos' },
    ],
    'Elements': [
        { id: 'ELEMENTS_TABLE', label: 'Periodic Table', icon: '🧪' },
        { id: 'ELEMENT_H', label: 'Hydrogen', icon: 'H' },
        { id: 'ELEMENT_C', label: 'Carbon', icon: 'C' },
        { id: 'ELEMENT_N', label: 'Nitrogen', icon: 'N' },
        { id: 'ELEMENT_O', label: 'Oxygen', icon: 'O' },
    ]
};

export function createToolbar(toolbar, handleToolClick) {
    for (const menuTitle in tools) {
        const menu = document.createElement('div');
        menu.className = 'menu';
        menu.innerText = menuTitle;
        const dropdown = document.createElement('div');
        dropdown.className = 'dropdown';

        const menuItems = tools[menuTitle];
        
        if (Array.isArray(menuItems)) { // Simple menu with buttons
            menuItems.forEach(tool => {
                const button = createToolButton(tool, handleToolClick);
                dropdown.appendChild(button);
            });
        } else { // Menu with submenus
            for (const subMenuTitle in menuItems) {
                const subMenu = document.createElement('div');
                subMenu.className = 'submenu';
                const subMenuLabel = document.createElement('div');
                subMenuLabel.className = 'submenu-label';
                subMenuLabel.innerText = subMenuTitle;
                subMenu.appendChild(subMenuLabel);
                const subMenuItems = menuItems[subMenuTitle];
                subMenuItems.forEach(tool => {
                    const button = createToolButton(tool, handleToolClick);
                    subMenu.appendChild(button);
                });
                dropdown.appendChild(subMenu);
            }
        }
        
        menu.appendChild(dropdown);
        toolbar.appendChild(menu);

        menu.addEventListener('click', (e) => {
            if (e.target === menu) {
                const isOpen = menu.classList.toggle('open');
                document.querySelectorAll('.menu.open').forEach(m => {
                    if (m !== menu) m.classList.remove('open');
                });
            }
        });
    }
}

function createToolButton(tool, handleToolClick) {
    const button = document.createElement('button');
    button.id = `tool-${tool.id}`;
    button.className = 'tool-button';
    button.innerHTML = tool.icon;
    button.title = tool.label;
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        handleToolClick(tool.id)
    });
    return button;
}
