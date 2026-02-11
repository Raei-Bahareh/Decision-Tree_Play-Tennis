/* ============================================
   Interactive Decision Tree - Main Script
   COMPLETE CALCULATIONS VERSION
   Using Info(D) notation for entropy
   ============================================ */

// Play Tennis Dataset (Classic ML Example)
const dataset = [
    { day: 1, outlook: 'Sunny', temp: 'Hot', humidity: 'High', wind: 'Weak', play: 'No' },
    { day: 2, outlook: 'Sunny', temp: 'Hot', humidity: 'High', wind: 'Strong', play: 'No' },
    { day: 3, outlook: 'Overcast', temp: 'Hot', humidity: 'High', wind: 'Weak', play: 'Yes' },
    { day: 4, outlook: 'Rain', temp: 'Mild', humidity: 'High', wind: 'Weak', play: 'Yes' },
    { day: 5, outlook: 'Rain', temp: 'Cool', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
    { day: 6, outlook: 'Rain', temp: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'No' },
    { day: 7, outlook: 'Overcast', temp: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'Yes' },
    { day: 8, outlook: 'Sunny', temp: 'Mild', humidity: 'High', wind: 'Weak', play: 'No' },
    { day: 9, outlook: 'Sunny', temp: 'Cool', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
    { day: 10, outlook: 'Rain', temp: 'Mild', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
    { day: 11, outlook: 'Sunny', temp: 'Mild', humidity: 'Normal', wind: 'Strong', play: 'Yes' },
    { day: 12, outlook: 'Overcast', temp: 'Mild', humidity: 'High', wind: 'Strong', play: 'Yes' },
    { day: 13, outlook: 'Overcast', temp: 'Hot', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
    { day: 14, outlook: 'Rain', temp: 'Mild', humidity: 'High', wind: 'Strong', play: 'No' }
];

// Algorithm steps configuration
const steps = [
    { id: 1, title: 'Introduction to the Dataset', type: 'intro' },
    { id: 2, title: 'Calculate Info(D) for Root', type: 'root-entropy' },
    { id: 3, title: 'Calculate Information Gain - Outlook', type: 'ig-outlook' },
    { id: 4, title: 'Calculate Information Gain - Temperature', type: 'ig-temp' },
    { id: 5, title: 'Calculate Information Gain - Humidity', type: 'ig-humidity' },
    { id: 6, title: 'Calculate Information Gain - Wind', type: 'ig-wind' },
    { id: 7, title: 'Compare & Select Best Split', type: 'compare' },
    { id: 8, title: 'First Split: Outlook', type: 'split-outlook' },
    { id: 9, title: 'Analyze Sunny Branch', type: 'branch-sunny' },
    { id: 10, title: 'Analyze Rain Branch', type: 'branch-rain' },
    { id: 11, title: 'Complete Decision Tree', type: 'complete' }
];

// State
let currentStep = 0;
let calculationMethod = 'entropy';

// DOM Elements
const dataBody = document.getElementById('dataBody');
const calculationContent = document.getElementById('calculationContent');
const explanationContent = document.getElementById('explanationContent');
const treeContainer = document.getElementById('treeContainer');
const treePlaceholder = document.getElementById('treePlaceholder');
const treeNodes = document.getElementById('treeNodes');
const treeSvg = document.getElementById('treeSvg');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');
const progressBar = document.getElementById('progressBar');
const currentStepEl = document.getElementById('currentStep');
const totalStepsEl = document.getElementById('totalSteps');
const stepTitleEl = document.getElementById('stepTitle');
const entropyToggle = document.getElementById('entropyToggle');
const giniToggle = document.getElementById('giniToggle');

// Initialize
function init() {
    totalStepsEl.textContent = steps.length;
    renderDataset();
    renderStep(0);
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    prevBtn.addEventListener('click', () => navigateStep(-1));
    nextBtn.addEventListener('click', () => navigateStep(1));
    resetBtn.addEventListener('click', resetDemo);
    entropyToggle.addEventListener('click', () => setCalculationMethod('entropy'));
    giniToggle.addEventListener('click', () => setCalculationMethod('gini'));
}

// Navigation
function navigateStep(direction) {
    const newStep = currentStep + direction;
    if (newStep >= 0 && newStep < steps.length) {
        currentStep = newStep;
        renderStep(currentStep);
    }
}

function resetDemo() {
    currentStep = 0;
    renderStep(0);
}

function setCalculationMethod(method) {
    calculationMethod = method;
    entropyToggle.classList.toggle('active', method === 'entropy');
    giniToggle.classList.toggle('active', method === 'gini');
    renderStep(currentStep);
}

// Render Dataset
function renderDataset(highlights = {}) {
    dataBody.innerHTML = dataset.map(row => {
        let rowClass = '';
        if (highlights.activeRows && highlights.activeRows.includes(row.day)) {
            rowClass = 'active-split';
        } else if (highlights.dimmedRows && highlights.dimmedRows.includes(row.day)) {
            rowClass = 'dimmed';
        } else if (highlights.yesRows && highlights.yesRows.includes(row.day)) {
            rowClass = 'highlight-yes';
        } else if (highlights.noRows && highlights.noRows.includes(row.day)) {
            rowClass = 'highlight-no';
        }

        return `
            <tr class="${rowClass}">
                <td>${row.day}</td>
                <td>${row.outlook}</td>
                <td>${row.temp}</td>
                <td>${row.humidity}</td>
                <td>${row.wind}</td>
                <td class="cell-${row.play.toLowerCase()}">${row.play}</td>
            </tr>
        `;
    }).join('');
}

// Helper: Calculate Info (Entropy)
function entropy(positives, negatives) {
    const total = positives + negatives;
    if (total === 0) return 0;
    if (positives === 0 || negatives === 0) return 0;

    const pPos = positives / total;
    const pNeg = negatives / total;

    return -(pPos * Math.log2(pPos)) - (pNeg * Math.log2(pNeg));
}

// Helper: Calculate Gini Impurity
function gini(positives, negatives) {
    const total = positives + negatives;
    if (total === 0) return 0;

    const pPos = positives / total;
    const pNeg = negatives / total;

    return 1 - (pPos * pPos) - (pNeg * pNeg);
}

// Helper: Format number
function fmt(num, decimals = 4) {
    return num.toFixed(decimals);
}

// Get counts for a subset
function getCounts(data, attribute, value) {
    const subset = data.filter(d => d[attribute] === value);
    const yes = subset.filter(d => d.play === 'Yes').length;
    const no = subset.filter(d => d.play === 'No').length;
    return { yes, no, total: subset.length, subset };
}

// Render Step
function renderStep(stepIndex) {
    const step = steps[stepIndex];

    // Update UI
    currentStepEl.textContent = stepIndex + 1;
    stepTitleEl.textContent = step.title;
    progressBar.style.width = `${((stepIndex + 1) / steps.length) * 100}%`;

    prevBtn.disabled = stepIndex === 0;
    nextBtn.disabled = stepIndex === steps.length - 1;

    // Render content based on step type
    switch (step.type) {
        case 'intro': renderIntro(); break;
        case 'root-entropy': renderRootEntropy(); break;
        case 'ig-outlook': renderInfoGainComplete('outlook', 'Outlook'); break;
        case 'ig-temp': renderInfoGainComplete('temp', 'Temperature'); break;
        case 'ig-humidity': renderInfoGainComplete('humidity', 'Humidity'); break;
        case 'ig-wind': renderInfoGainComplete('wind', 'Wind'); break;
        case 'compare': renderComparison(); break;
        case 'split-outlook': renderFirstSplit(); break;
        case 'branch-sunny': renderSunnyBranch(); break;
        case 'branch-rain': renderRainBranch(); break;
        case 'complete': renderComplete(); break;
    }
}

// Step Renderers
function renderIntro() {
    renderDataset();
    treePlaceholder.style.display = 'block';
    treeNodes.innerHTML = '';
    treeSvg.innerHTML = '';

    calculationContent.innerHTML = `
        <div class="animate-in">
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                We will analyze this dataset step by step to build a decision tree.
            </p>
            <div class="formula">
                <div class="formula-title">📋 Dataset Summary</div>
                <div class="formula-content">
Total samples (N): 14

Target Variable: Play Tennis
  ✓ Yes: 9 samples (64.3%)
  ✗ No:  5 samples (35.7%)

Features (Attributes):
  • Outlook: Sunny, Overcast, Rain
  • Temperature: Hot, Mild, Cool
  • Humidity: High, Normal
  • Wind: Weak, Strong

Goal: Build a decision tree to predict 
whether to play tennis based on weather.</div>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>This is the classic <strong>"Play Tennis"</strong> dataset used to teach decision trees.</p>
            <p>Our goal: Build a decision tree to predict whether to play tennis based on weather conditions.</p>
            <p>The <strong>ID3 algorithm</strong> uses <strong>Information Gain</strong> (based on Info/Entropy) to decide which feature to split on at each step.</p>
        </div>
    `;
}

function renderRootEntropy() {
    const yesCount = dataset.filter(d => d.play === 'Yes').length;
    const noCount = dataset.filter(d => d.play === 'No').length;
    const total = dataset.length;
    const pYes = yesCount / total;
    const pNo = noCount / total;
    const rootEntropy = entropy(yesCount, noCount);
    const rootGini = gini(yesCount, noCount);

    // Highlight yes/no in table
    renderDataset({
        yesRows: dataset.filter(d => d.play === 'Yes').map(d => d.day),
        noRows: dataset.filter(d => d.play === 'No').map(d => d.day)
    });

    if (calculationMethod === 'entropy') {
        calculationContent.innerHTML = `
            <div class="animate-in">
                <div class="formula">
                    <div class="formula-title">📐 Info(D) Formula (Entropy)</div>
                    <div class="formula-content">Info(D) = -Σ pᵢ × log₂(pᵢ)

Where:
  D = dataset (set of samples)
  pᵢ = proportion of class i in D</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🔢 Step-by-Step Calculation</div>
                    <div class="formula-content">
<strong>Step 1: Count class frequencies</strong>
  Play=Yes: ${yesCount} samples
  Play=No:  ${noCount} samples
  Total:    ${total} samples

<strong>Step 2: Calculate probabilities</strong>
  P(Yes) = ${yesCount}/${total} = ${fmt(pYes)}
  P(No)  = ${noCount}/${total} = ${fmt(pNo)}

<strong>Step 3: Calculate log₂ values</strong>
  log₂(${fmt(pYes)}) = ${fmt(Math.log2(pYes))}
  log₂(${fmt(pNo)}) = ${fmt(Math.log2(pNo))}

<strong>Step 4: Apply Info formula</strong>
  Info(D) = -P(Yes)×log₂(P(Yes)) - P(No)×log₂(P(No))

  Info(D) = -(${fmt(pYes)}) × (${fmt(Math.log2(pYes))})
           -(${fmt(pNo)}) × (${fmt(Math.log2(pNo))})

  Info(D) = ${fmt(-pYes * Math.log2(pYes))} + ${fmt(-pNo * Math.log2(pNo))}</div>
                    <div class="result">Info(D) = ${fmt(rootEntropy)}</div>
                </div>
            </div>
        `;
    } else {
        calculationContent.innerHTML = `
            <div class="animate-in">
                <div class="formula">
                    <div class="formula-title">📐 Gini Impurity Formula</div>
                    <div class="formula-content">Gini(D) = 1 - Σ pᵢ²

Where:
  D = dataset (set of samples)
  pᵢ = proportion of class i in D</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🔢 Step-by-Step Calculation</div>
                    <div class="formula-content">
<strong>Step 1: Count class frequencies</strong>
  Play=Yes: ${yesCount} samples
  Play=No:  ${noCount} samples
  Total:    ${total} samples

<strong>Step 2: Calculate probabilities</strong>
  P(Yes) = ${yesCount}/${total} = ${fmt(pYes)}
  P(No)  = ${noCount}/${total} = ${fmt(pNo)}

<strong>Step 3: Square the probabilities</strong>
  P(Yes)² = (${fmt(pYes)})² = ${fmt(pYes * pYes)}
  P(No)²  = (${fmt(pNo)})² = ${fmt(pNo * pNo)}

<strong>Step 4: Apply Gini formula</strong>
  Gini(D) = 1 - P(Yes)² - P(No)²
  Gini(D) = 1 - ${fmt(pYes * pYes)} - ${fmt(pNo * pNo)}
  Gini(D) = 1 - ${fmt(pYes * pYes + pNo * pNo)}</div>
                    <div class="result">Gini(D) = ${fmt(rootGini)}</div>
                </div>
            </div>
        `;
    }

    const metricName = calculationMethod === 'entropy' ? 'Info(D)' : 'Gini impurity';
    const metricValue = calculationMethod === 'entropy' ? rootEntropy : rootGini;
    const maxValue = calculationMethod === 'entropy' ? '1.0' : '0.5';

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>First, we calculate <strong>${metricName}</strong> of the entire dataset (root node).</p>
            <p><strong>${metricName}</strong> measures the <strong>impurity</strong> or <strong>disorder</strong> in a set:</p>
            <ul>
                <li>Value of <strong>0</strong> = perfectly pure (all samples same class)</li>
                <li>Value of <strong>${maxValue}</strong> = maximum impurity (50/50 split for binary)</li>
            </ul>
            <p>Our root ${calculationMethod === 'entropy' ? 'Info(D)' : 'Gini'} of <span class="highlight">${fmt(metricValue)}</span> shows the data is mixed, so we need to find the best attribute to split on!</p>
        </div>
    `;
}

function renderInfoGainComplete(attribute, attrName) {
    const values = [...new Set(dataset.map(d => d[attribute]))];
    const yesTotal = dataset.filter(d => d.play === 'Yes').length;
    const noTotal = dataset.filter(d => d.play === 'No').length;
    const total = dataset.length;
    const pYesTotal = yesTotal / total;
    const pNoTotal = noTotal / total;
    const rootEnt = entropy(yesTotal, noTotal);
    const rootGin = gini(yesTotal, noTotal);

    // Calculate weighted entropy/gini for each value
    let detailedCalcs = '';
    let weightedSum = 0;
    let weightedGiniSum = 0;
    let summaryParts = [];
    let infoAParts = [];

    values.forEach((val, idx) => {
        const counts = getCounts(dataset, attribute, val);
        const valEntropy = entropy(counts.yes, counts.no);
        const valGini = gini(counts.yes, counts.no);
        const weight = counts.total / total;
        weightedSum += weight * valEntropy;
        weightedGiniSum += weight * valGini;

        const pYes = counts.total > 0 ? counts.yes / counts.total : 0;
        const pNo = counts.total > 0 ? counts.no / counts.total : 0;

        if (calculationMethod === 'entropy') {
            detailedCalcs += `
━━━ ${attrName} = "${val}" ━━━
Samples: Days ${counts.subset.map(d => d.day).join(', ')}
Count: ${counts.total} samples (Yes=${counts.yes}, No=${counts.no})

P(Yes|${val}) = ${counts.yes}/${counts.total} = ${fmt(pYes)}
P(No|${val})  = ${counts.no}/${counts.total} = ${fmt(pNo)}

${counts.yes === 0 || counts.no === 0 ?
                    `Info(D${val}) = 0.0000 ← PURE subset! (only one class)` :
                    `Info(D${val}) = -(${fmt(pYes)})×log₂(${fmt(pYes)}) - (${fmt(pNo)})×log₂(${fmt(pNo)})
Info(D${val}) = ${fmt(-pYes * Math.log2(pYes))} + ${fmt(-pNo * Math.log2(pNo))}
Info(D${val}) = ${fmt(valEntropy)}`}

Weight = |D${val}|/|D| = ${counts.total}/${total} = ${fmt(weight)}
Weighted: ${fmt(weight)} × ${fmt(valEntropy)} = ${fmt(weight * valEntropy)}
`;
            summaryParts.push(`(${counts.total}/${total}) × ${fmt(valEntropy)}`);
            infoAParts.push(`(|D${val}|/|D|) × Info(D${val})`);
        } else {
            detailedCalcs += `
━━━ ${attrName} = "${val}" ━━━
Samples: Days ${counts.subset.map(d => d.day).join(', ')}
Count: ${counts.total} samples (Yes=${counts.yes}, No=${counts.no})

P(Yes|${val}) = ${counts.yes}/${counts.total} = ${fmt(pYes)}
P(No|${val})  = ${counts.no}/${counts.total} = ${fmt(pNo)}

${counts.yes === 0 || counts.no === 0 ?
                    `Gini(D${val}) = 0.0000 ← PURE subset!` :
                    `Gini(D${val}) = 1 - (${fmt(pYes)})² - (${fmt(pNo)})²
Gini(D${val}) = 1 - ${fmt(pYes * pYes)} - ${fmt(pNo * pNo)}
Gini(D${val}) = ${fmt(valGini)}`}

Weight = |D${val}|/|D| = ${counts.total}/${total} = ${fmt(weight)}
Weighted: ${fmt(weight)} × ${fmt(valGini)} = ${fmt(weight * valGini)}
`;
            summaryParts.push(`(${counts.total}/${total}) × ${fmt(valGini)}`);
        }
    });

    const infoGain = rootEnt - weightedSum;
    const giniGain = rootGin - weightedGiniSum;

    // Highlight rows for this attribute
    renderDataset({ activeRows: dataset.map(d => d.day) });

    if (calculationMethod === 'entropy') {
        calculationContent.innerHTML = `
            <div class="animate-in">
                <div class="formula">
                    <div class="formula-title">📐 Information Gain Formula</div>
                    <div class="formula-content">Gain(A) = Info(D) - Info_A(D)

Where:
  Info(D) = entropy of full dataset
  Info_A(D) = Σ (|Dⱼ|/|D|) × Info(Dⱼ)
  Dⱼ = subset where attribute A = value j
  |Dⱼ|/|D| = weight (proportion of samples)</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🔢 Detailed Calculations for "${attrName}"</div>
                    <div class="formula-content">${detailedCalcs}</div>
                </div>
                <div class="formula">
                    <div class="formula-title">📊 Calculate Info_${attrName}(D)</div>
                    <div class="formula-content">
Info_${attrName}(D) = ${infoAParts.join(' + ')}

Info_${attrName}(D) = ${summaryParts.join(' + ')}

Info_${attrName}(D) = ${fmt(weightedSum)}</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🎯 Final Information Gain</div>
                    <div class="formula-content">
Gain(${attrName}) = Info(D) - Info_${attrName}(D)
Gain(${attrName}) = ${fmt(rootEnt)} - ${fmt(weightedSum)}</div>
                    <div class="result">Gain(${attrName}) = ${fmt(infoGain)}</div>
                </div>
            </div>
        `;
    } else {
        calculationContent.innerHTML = `
            <div class="animate-in">
                <div class="formula">
                    <div class="formula-title">📐 Gini Gain Formula</div>
                    <div class="formula-content">GiniGain(A) = Gini(D) - Gini_A(D)

Where:
  Gini(D) = Gini impurity of full dataset
  Gini_A(D) = Σ (|Dⱼ|/|D|) × Gini(Dⱼ)
  Dⱼ = subset where attribute A = value j
  |Dⱼ|/|D| = weight (proportion of samples)</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🔢 Detailed Calculations for "${attrName}"</div>
                    <div class="formula-content">${detailedCalcs}</div>
                </div>
                <div class="formula">
                    <div class="formula-title">📊 Calculate Gini_${attrName}(D)</div>
                    <div class="formula-content">
Gini_${attrName}(D) = ${summaryParts.join(' + ')}

Gini_${attrName}(D) = ${fmt(weightedGiniSum)}</div>
                </div>
                <div class="formula">
                    <div class="formula-title">🎯 Final Gini Gain</div>
                    <div class="formula-content">
GiniGain(${attrName}) = Gini(D) - Gini_${attrName}(D)
GiniGain(${attrName}) = ${fmt(rootGin)} - ${fmt(weightedGiniSum)}</div>
                    <div class="result">GiniGain(${attrName}) = ${fmt(giniGain)}</div>
                </div>
            </div>
        `;
    }

    const metricName = calculationMethod === 'entropy' ? 'Information Gain' : 'Gini Gain';
    const metricValue = calculationMethod === 'entropy' ? infoGain : giniGain;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>Now we calculate the <strong>${metricName}</strong> if we split on <strong>${attrName}</strong>.</p>
            <p>The process:</p>
            <ul>
                <li>Partition data by each value of ${attrName}: <strong>${values.join(', ')}</strong></li>
                <li>Calculate ${calculationMethod === 'entropy' ? 'Info(Dⱼ)' : 'Gini(Dⱼ)'} of each partition</li>
                <li>Compute ${calculationMethod === 'entropy' ? 'Info_' + attrName + '(D)' : 'Gini_' + attrName + '(D)'} as weighted average</li>
                <li>Subtract from ${calculationMethod === 'entropy' ? 'Info(D)' : 'Gini(D)'} to get gain</li>
            </ul>
            <p><strong>${metricName}</strong> for ${attrName}: <span class="highlight">${fmt(metricValue)}</span></p>
            <p>Higher gain = better split (reduces impurity more)</p>
        </div>
    `;
}

function renderComparison() {
    const attributes = [
        { name: 'Outlook', attr: 'outlook' },
        { name: 'Temperature', attr: 'temp' },
        { name: 'Humidity', attr: 'humidity' },
        { name: 'Wind', attr: 'wind' }
    ];

    const yesTotal = dataset.filter(d => d.play === 'Yes').length;
    const noTotal = dataset.filter(d => d.play === 'No').length;
    const total = dataset.length;
    const rootEnt = entropy(yesTotal, noTotal);
    const rootGin = gini(yesTotal, noTotal);

    const gains = attributes.map(a => {
        const values = [...new Set(dataset.map(d => d[a.attr]))];
        let weightedEntropy = 0;
        let weightedGini = 0;

        values.forEach(val => {
            const counts = getCounts(dataset, a.attr, val);
            const valEntropy = entropy(counts.yes, counts.no);
            const valGini = gini(counts.yes, counts.no);
            const weight = counts.total / total;
            weightedEntropy += weight * valEntropy;
            weightedGini += weight * valGini;
        });

        return {
            name: a.name,
            infoGain: rootEnt - weightedEntropy,
            giniGain: rootGin - weightedGini
        };
    });

    const metric = calculationMethod === 'entropy' ? 'infoGain' : 'giniGain';
    const metricLabel = calculationMethod === 'entropy' ? 'Gain' : 'Gini Gain';
    const best = gains.reduce((a, b) => a[metric] > b[metric] ? a : b);

    // Sort by gain for display
    const sortedGains = [...gains].sort((a, b) => b[metric] - a[metric]);

    renderDataset();

    calculationContent.innerHTML = `
        <div class="animate-in">
            <div class="formula">
                <div class="formula-title">📊 ${calculationMethod === 'entropy' ? 'Information Gain' : 'Gini Gain'} Summary</div>
                <div class="formula-content">
${calculationMethod === 'entropy' ? 'Info(D)' : 'Gini(D)'} = ${fmt(calculationMethod === 'entropy' ? rootEnt : rootGin)}

${metricLabel} for each attribute:

${sortedGains.map((g, i) => {
        const rank = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '  ';
        return `${rank} Gain(${g.name.padEnd(11)}): ${fmt(g[metric])}${g.name === best.name ? '  ← BEST!' : ''}`;
    }).join('\n')}</div>
            </div>
            <div class="formula">
                <div class="formula-title">📋 Comparison Table</div>
                <table class="comparison-table">
                    <tr>
                        <th>Rank</th>
                        <th>Attribute</th>
                        <th>${metricLabel}</th>
                    </tr>
                    ${sortedGains.map((g, i) => `
                        <tr class="${g.name === best.name ? 'best-choice' : ''}">
                            <td>${i + 1}</td>
                            <td>${g.name}</td>
                            <td>${fmt(g[metric])} ${g.name === best.name ? ' ✓' : ''}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>We've calculated the ${calculationMethod === 'entropy' ? 'Information Gain' : 'Gini Gain'} for all attributes. Now we compare!</p>
            <p>The <strong>ID3 algorithm</strong> selects the attribute with the <strong>highest gain</strong>.</p>
            <p>🏆 <strong>Winner: ${best.name}</strong> with Gain = <span class="highlight">${fmt(best[metric])}</span></p>
            <p>Why ${best.name}? It reduces uncertainty the most! When Outlook is "Overcast", we <em>always</em> play tennis (pure subset).</p>
        </div>
    `;
}

function renderFirstSplit() {
    const sunnyData = dataset.filter(d => d.outlook === 'Sunny');
    const overcastData = dataset.filter(d => d.outlook === 'Overcast');
    const rainData = dataset.filter(d => d.outlook === 'Rain');

    const sunnyYes = sunnyData.filter(d => d.play === 'Yes').length;
    const sunnyNo = sunnyData.filter(d => d.play === 'No').length;
    const rainYes = rainData.filter(d => d.play === 'Yes').length;
    const rainNo = rainData.filter(d => d.play === 'No').length;

    renderDataset({ activeRows: dataset.map(d => d.day) });

    treePlaceholder.style.display = 'none';
    renderTree('split-outlook');

    calculationContent.innerHTML = `
        <div class="animate-in">
            <div class="formula">
                <div class="formula-title">🌳 Creating Root Node: Outlook</div>
                <div class="formula-content">
The data is now split into 3 branches based on Outlook:</div>
            </div>
            <div class="formula">
                <div class="formula-title">☀️ Sunny Branch</div>
                <div class="formula-content">
Days: ${sunnyData.map(d => d.day).join(', ')}
Samples: ${sunnyData.length} total
  Play=Yes: ${sunnyYes}
  Play=No:  ${sunnyNo}
  
${calculationMethod === 'entropy' ?
            `Info(D_Sunny) = ${fmt(entropy(sunnyYes, sunnyNo))} → NOT pure, need to split more` :
            `Gini(D_Sunny) = ${fmt(gini(sunnyYes, sunnyNo))} → NOT pure, need to split more`}</div>
            </div>
            <div class="formula">
                <div class="formula-title">☁️ Overcast Branch</div>
                <div class="formula-content">
Days: ${overcastData.map(d => d.day).join(', ')}
Samples: ${overcastData.length} total
  Play=Yes: ${overcastData.length}
  Play=No:  0

${calculationMethod === 'entropy' ? 'Info(D_Overcast)' : 'Gini(D_Overcast)'} = 0.0000 → PURE! ✓
This becomes a LEAF node: Play = Yes</div>
            </div>
            <div class="formula">
                <div class="formula-title">🌧️ Rain Branch</div>
                <div class="formula-content">
Days: ${rainData.map(d => d.day).join(', ')}
Samples: ${rainData.length} total
  Play=Yes: ${rainYes}
  Play=No:  ${rainNo}
  
${calculationMethod === 'entropy' ?
            `Info(D_Rain) = ${fmt(entropy(rainYes, rainNo))} → NOT pure, need to split more` :
            `Gini(D_Rain) = ${fmt(gini(rainYes, rainNo))} → NOT pure, need to split more`}</div>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>We create the <strong>root node</strong> with <strong>Outlook</strong> and split the data.</p>
            <p>Key observation: The <strong>Overcast</strong> branch is <strong>pure</strong> (all Yes)!</p>
            <p>When a node is pure (${calculationMethod === 'entropy' ? 'Info(D)' : 'Gini(D)'} = 0), it becomes a <strong>leaf node</strong>.</p>
            <p>The <strong>Sunny</strong> and <strong>Rain</strong> branches are impure, so we continue splitting.</p>
        </div>
    `;
}

function renderSunnyBranch() {
    const sunnyData = dataset.filter(d => d.outlook === 'Sunny');
    const sunnyRows = sunnyData.map(d => d.day);

    renderDataset({ activeRows: sunnyRows, dimmedRows: dataset.filter(d => d.outlook !== 'Sunny').map(d => d.day) });

    renderTree('branch-sunny');

    const yesCount = sunnyData.filter(d => d.play === 'Yes').length;
    const noCount = sunnyData.filter(d => d.play === 'No').length;
    const branchEnt = entropy(yesCount, noCount);
    const branchGin = gini(yesCount, noCount);
    const pYes = yesCount / sunnyData.length;
    const pNo = noCount / sunnyData.length;

    // Calculate for remaining attributes
    const highHum = sunnyData.filter(d => d.humidity === 'High');
    const normHum = sunnyData.filter(d => d.humidity === 'Normal');

    const highYes = highHum.filter(d => d.play === 'Yes').length;
    const highNo = highHum.filter(d => d.play === 'No').length;
    const normYes = normHum.filter(d => d.play === 'Yes').length;
    const normNo = normHum.filter(d => d.play === 'No').length;

    // Calculate IG for all remaining attributes on Sunny subset with full detail
    const attrs = ['temp', 'humidity', 'wind'];
    const attrGainsDetail = attrs.map(attr => {
        const vals = [...new Set(sunnyData.map(d => d[attr]))];
        let wSum = 0;
        let wGiniSum = 0;
        let detailLines = '';
        let summaryParts = [];
        let giniSummaryParts = [];

        vals.forEach(v => {
            const sub = sunnyData.filter(d => d[attr] === v);
            const y = sub.filter(d => d.play === 'Yes').length;
            const n = sub.filter(d => d.play === 'No').length;
            const w = sub.length / sunnyData.length;
            const valEnt = entropy(y, n);
            const valGin = gini(y, n);
            wSum += w * valEnt;
            wGiniSum += w * valGin;

            const pY = sub.length > 0 ? y / sub.length : 0;
            const pN = sub.length > 0 ? n / sub.length : 0;
            const attrLabel = attr === 'temp' ? 'Temperature' : attr === 'humidity' ? 'Humidity' : 'Wind';

            if (calculationMethod === 'entropy') {
                detailLines += `\n  ${attrLabel}="${v}": ${sub.length} samples (Yes=${y}, No=${n})`;
                if (y === 0 || n === 0) {
                    detailLines += `\n    Info = 0.0000 (PURE subset)`;
                } else {
                    detailLines += `\n    P(Yes)=${fmt(pY)}, P(No)=${fmt(pN)}`;
                    detailLines += `\n    Info = -(${fmt(pY)})×log₂(${fmt(pY)}) - (${fmt(pN)})×log₂(${fmt(pN)})`;
                    detailLines += `\n    Info = ${fmt(-pY * Math.log2(pY))} + ${fmt(-pN * Math.log2(pN))} = ${fmt(valEnt)}`;
                }
                detailLines += `\n    Weight = ${sub.length}/${sunnyData.length} = ${fmt(w)}`;
                detailLines += `\n    Weighted = ${fmt(w)} × ${fmt(valEnt)} = ${fmt(w * valEnt)}`;
                summaryParts.push(`(${sub.length}/${sunnyData.length}) × ${fmt(valEnt)}`);
            } else {
                detailLines += `\n  ${attrLabel}="${v}": ${sub.length} samples (Yes=${y}, No=${n})`;
                if (y === 0 || n === 0) {
                    detailLines += `\n    Gini = 0.0000 (PURE subset)`;
                } else {
                    detailLines += `\n    P(Yes)=${fmt(pY)}, P(No)=${fmt(pN)}`;
                    detailLines += `\n    Gini = 1 - (${fmt(pY)})² - (${fmt(pN)})² = 1 - ${fmt(pY * pY)} - ${fmt(pN * pN)} = ${fmt(valGin)}`;
                }
                detailLines += `\n    Weight = ${sub.length}/${sunnyData.length} = ${fmt(w)}`;
                detailLines += `\n    Weighted = ${fmt(w)} × ${fmt(valGin)} = ${fmt(w * valGin)}`;
                giniSummaryParts.push(`(${sub.length}/${sunnyData.length}) × ${fmt(valGin)}`);
            }
        });

        const attrLabel = attr === 'temp' ? 'Temperature' : attr === 'humidity' ? 'Humidity' : 'Wind';
        let gainCalc;
        if (calculationMethod === 'entropy') {
            gainCalc = `\n  Info_${attrLabel}(D) = ${summaryParts.join(' + ')} = ${fmt(wSum)}`;
            gainCalc += `\n  Gain(${attrLabel}) = Info(D_Sunny) - Info_${attrLabel}(D)`;
            gainCalc += `\n  Gain(${attrLabel}) = ${fmt(branchEnt)} - ${fmt(wSum)} = ${fmt(branchEnt - wSum)}`;
        } else {
            gainCalc = `\n  Gini_${attrLabel}(D) = ${giniSummaryParts.join(' + ')} = ${fmt(wGiniSum)}`;
            gainCalc += `\n  GiniGain(${attrLabel}) = Gini(D_Sunny) - Gini_${attrLabel}(D)`;
            gainCalc += `\n  GiniGain(${attrLabel}) = ${fmt(branchGin)} - ${fmt(wGiniSum)} = ${fmt(branchGin - wGiniSum)}`;
        }

        return {
            name: attrLabel,
            ig: branchEnt - wSum,
            gg: branchGin - wGiniSum,
            detail: detailLines,
            gainCalc: gainCalc
        };
    });

    const metric = calculationMethod === 'entropy' ? 'ig' : 'gg';
    const bestAttr = attrGainsDetail.reduce((a, b) => a[metric] > b[metric] ? a : b);

    // Build the branch Info(D) calculation
    let branchInfoCalc;
    if (calculationMethod === 'entropy') {
        branchInfoCalc = `
<strong>Calculate Info(D_Sunny):</strong>
  P(Yes) = ${yesCount}/${sunnyData.length} = ${fmt(pYes)}
  P(No)  = ${noCount}/${sunnyData.length} = ${fmt(pNo)}
  log₂(${fmt(pYes)}) = ${fmt(Math.log2(pYes))}
  log₂(${fmt(pNo)}) = ${fmt(Math.log2(pNo))}
  Info(D_Sunny) = -(${fmt(pYes)})×(${fmt(Math.log2(pYes))}) - (${fmt(pNo)})×(${fmt(Math.log2(pNo))})
  Info(D_Sunny) = ${fmt(-pYes * Math.log2(pYes))} + ${fmt(-pNo * Math.log2(pNo))}
  Info(D_Sunny) = ${fmt(branchEnt)}`;
    } else {
        branchInfoCalc = `
<strong>Calculate Gini(D_Sunny):</strong>
  P(Yes) = ${yesCount}/${sunnyData.length} = ${fmt(pYes)}
  P(No)  = ${noCount}/${sunnyData.length} = ${fmt(pNo)}
  Gini(D_Sunny) = 1 - (${fmt(pYes)})² - (${fmt(pNo)})²
  Gini(D_Sunny) = 1 - ${fmt(pYes * pYes)} - ${fmt(pNo * pNo)}
  Gini(D_Sunny) = ${fmt(branchGin)}`;
    }

    calculationContent.innerHTML = `
        <div class="animate-in">
            <div class="formula">
                <div class="formula-title">☀️ Analyzing Sunny Branch (${sunnyData.length} samples)</div>
                <div class="formula-content">
Days: ${sunnyRows.join(', ')}
Current: Yes=${yesCount}, No=${noCount}
${branchInfoCalc}</div>
            </div>
            <div class="formula">
                <div class="formula-title">🔢 Detailed Gain Calculations for Each Remaining Attribute</div>
                <div class="formula-content">
${attrGainsDetail.map(a => `
━━━ ${a.name} ━━━${a.detail}${a.gainCalc}`).join('\n')}</div>
            </div>
            <div class="formula">
                <div class="formula-title">📊 Gain Comparison</div>
                <div class="formula-content">
${attrGainsDetail.map(a => `Gain(${a.name}): ${fmt(a[metric])}${a.name === bestAttr.name ? ' ← BEST' : ''}`).join('\n')}

Best split: ${bestAttr.name}</div>
            </div>
            <div class="formula">
                <div class="formula-title">💧 Split by Humidity</div>
                <div class="formula-content">
Humidity = "High": Days ${highHum.map(d => d.day).join(', ')}
  ${highHum.length} samples (Yes=${highYes}, No=${highNo})
  ${calculationMethod === 'entropy' ? 'Info' : 'Gini'} = 0.0000 (all same class)
  ${highYes === 0 ? '→ PURE! All No → LEAF: No ✓' : highNo === 0 ? '→ PURE! All Yes → LEAF: Yes ✓' : '→ Not pure'}

Humidity = "Normal": Days ${normHum.map(d => d.day).join(', ')}
  ${normHum.length} samples (Yes=${normYes}, No=${normNo})
  ${calculationMethod === 'entropy' ? 'Info' : 'Gini'} = 0.0000 (all same class)
  ${normYes === 0 ? '→ PURE! All No → LEAF: No ✓' : normNo === 0 ? '→ PURE! All Yes → LEAF: Yes ✓' : '→ Not pure'}</div>
                <div class="result">Both subsets are PURE! Created 2 leaf nodes.</div>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>For the <strong>Sunny</strong> branch, we find the best attribute to split on.</p>
            <p><strong>Humidity</strong> has the highest ${calculationMethod === 'entropy' ? 'Information Gain' : 'Gini Gain'}!</p>
            <p>Result of splitting on Humidity:</p>
            <ul>
                <li>High Humidity → Always <strong class="cell-no">No</strong> (Days 1, 2, 8)</li>
                <li>Normal Humidity → Always <strong class="cell-yes">Yes</strong> (Days 9, 11)</li>
            </ul>
            <p>Both subsets are pure, so we create <strong>leaf nodes</strong>!</p>
        </div>
    `;
}

function renderRainBranch() {
    const rainData = dataset.filter(d => d.outlook === 'Rain');
    const rainRows = rainData.map(d => d.day);

    renderDataset({ activeRows: rainRows, dimmedRows: dataset.filter(d => d.outlook !== 'Rain').map(d => d.day) });

    renderTree('branch-rain');

    const yesCount = rainData.filter(d => d.play === 'Yes').length;
    const noCount = rainData.filter(d => d.play === 'No').length;
    const branchEnt = entropy(yesCount, noCount);
    const branchGin = gini(yesCount, noCount);
    const pYes = yesCount / rainData.length;
    const pNo = noCount / rainData.length;

    const weakWind = rainData.filter(d => d.wind === 'Weak');
    const strongWind = rainData.filter(d => d.wind === 'Strong');

    const weakYes = weakWind.filter(d => d.play === 'Yes').length;
    const weakNo = weakWind.filter(d => d.play === 'No').length;
    const strongYes = strongWind.filter(d => d.play === 'Yes').length;
    const strongNo = strongWind.filter(d => d.play === 'No').length;

    // Calculate gains for remaining attributes with full detail
    const attrs = ['temp', 'humidity', 'wind'];
    const attrGainsDetail = attrs.map(attr => {
        const vals = [...new Set(rainData.map(d => d[attr]))];
        let wSum = 0;
        let wGiniSum = 0;
        let detailLines = '';
        let summaryParts = [];
        let giniSummaryParts = [];

        vals.forEach(v => {
            const sub = rainData.filter(d => d[attr] === v);
            const y = sub.filter(d => d.play === 'Yes').length;
            const n = sub.filter(d => d.play === 'No').length;
            const w = sub.length / rainData.length;
            const valEnt = entropy(y, n);
            const valGin = gini(y, n);
            wSum += w * valEnt;
            wGiniSum += w * valGin;

            const pY = sub.length > 0 ? y / sub.length : 0;
            const pN = sub.length > 0 ? n / sub.length : 0;
            const attrLabel = attr === 'temp' ? 'Temperature' : attr === 'humidity' ? 'Humidity' : 'Wind';

            if (calculationMethod === 'entropy') {
                detailLines += `\n  ${attrLabel}="${v}": ${sub.length} samples (Yes=${y}, No=${n})`;
                if (y === 0 || n === 0) {
                    detailLines += `\n    Info = 0.0000 (PURE subset)`;
                } else {
                    detailLines += `\n    P(Yes)=${fmt(pY)}, P(No)=${fmt(pN)}`;
                    detailLines += `\n    Info = -(${fmt(pY)})×log₂(${fmt(pY)}) - (${fmt(pN)})×log₂(${fmt(pN)})`;
                    detailLines += `\n    Info = ${fmt(-pY * Math.log2(pY))} + ${fmt(-pN * Math.log2(pN))} = ${fmt(valEnt)}`;
                }
                detailLines += `\n    Weight = ${sub.length}/${rainData.length} = ${fmt(w)}`;
                detailLines += `\n    Weighted = ${fmt(w)} × ${fmt(valEnt)} = ${fmt(w * valEnt)}`;
                summaryParts.push(`(${sub.length}/${rainData.length}) × ${fmt(valEnt)}`);
            } else {
                detailLines += `\n  ${attrLabel}="${v}": ${sub.length} samples (Yes=${y}, No=${n})`;
                if (y === 0 || n === 0) {
                    detailLines += `\n    Gini = 0.0000 (PURE subset)`;
                } else {
                    detailLines += `\n    P(Yes)=${fmt(pY)}, P(No)=${fmt(pN)}`;
                    detailLines += `\n    Gini = 1 - (${fmt(pY)})² - (${fmt(pN)})² = 1 - ${fmt(pY * pY)} - ${fmt(pN * pN)} = ${fmt(valGin)}`;
                }
                detailLines += `\n    Weight = ${sub.length}/${rainData.length} = ${fmt(w)}`;
                detailLines += `\n    Weighted = ${fmt(w)} × ${fmt(valGin)} = ${fmt(w * valGin)}`;
                giniSummaryParts.push(`(${sub.length}/${rainData.length}) × ${fmt(valGin)}`);
            }
        });

        const attrLabel = attr === 'temp' ? 'Temperature' : attr === 'humidity' ? 'Humidity' : 'Wind';
        let gainCalc;
        if (calculationMethod === 'entropy') {
            gainCalc = `\n  Info_${attrLabel}(D) = ${summaryParts.join(' + ')} = ${fmt(wSum)}`;
            gainCalc += `\n  Gain(${attrLabel}) = Info(D_Rain) - Info_${attrLabel}(D)`;
            gainCalc += `\n  Gain(${attrLabel}) = ${fmt(branchEnt)} - ${fmt(wSum)} = ${fmt(branchEnt - wSum)}`;
        } else {
            gainCalc = `\n  Gini_${attrLabel}(D) = ${giniSummaryParts.join(' + ')} = ${fmt(wGiniSum)}`;
            gainCalc += `\n  GiniGain(${attrLabel}) = Gini(D_Rain) - Gini_${attrLabel}(D)`;
            gainCalc += `\n  GiniGain(${attrLabel}) = ${fmt(branchGin)} - ${fmt(wGiniSum)} = ${fmt(branchGin - wGiniSum)}`;
        }

        return {
            name: attrLabel,
            ig: branchEnt - wSum,
            gg: branchGin - wGiniSum,
            detail: detailLines,
            gainCalc: gainCalc
        };
    });

    const metric = calculationMethod === 'entropy' ? 'ig' : 'gg';
    const bestAttr = attrGainsDetail.reduce((a, b) => a[metric] > b[metric] ? a : b);

    // Build the branch Info(D) calculation
    let branchInfoCalc;
    if (calculationMethod === 'entropy') {
        branchInfoCalc = `
<strong>Calculate Info(D_Rain):</strong>
  P(Yes) = ${yesCount}/${rainData.length} = ${fmt(pYes)}
  P(No)  = ${noCount}/${rainData.length} = ${fmt(pNo)}
  log₂(${fmt(pYes)}) = ${fmt(Math.log2(pYes))}
  log₂(${fmt(pNo)}) = ${fmt(Math.log2(pNo))}
  Info(D_Rain) = -(${fmt(pYes)})×(${fmt(Math.log2(pYes))}) - (${fmt(pNo)})×(${fmt(Math.log2(pNo))})
  Info(D_Rain) = ${fmt(-pYes * Math.log2(pYes))} + ${fmt(-pNo * Math.log2(pNo))}
  Info(D_Rain) = ${fmt(branchEnt)}`;
    } else {
        branchInfoCalc = `
<strong>Calculate Gini(D_Rain):</strong>
  P(Yes) = ${yesCount}/${rainData.length} = ${fmt(pYes)}
  P(No)  = ${noCount}/${rainData.length} = ${fmt(pNo)}
  Gini(D_Rain) = 1 - (${fmt(pYes)})² - (${fmt(pNo)})²
  Gini(D_Rain) = 1 - ${fmt(pYes * pYes)} - ${fmt(pNo * pNo)}
  Gini(D_Rain) = ${fmt(branchGin)}`;
    }

    calculationContent.innerHTML = `
        <div class="animate-in">
            <div class="formula">
                <div class="formula-title">🌧️ Analyzing Rain Branch (${rainData.length} samples)</div>
                <div class="formula-content">
Days: ${rainRows.join(', ')}
Current: Yes=${yesCount}, No=${noCount}
${branchInfoCalc}</div>
            </div>
            <div class="formula">
                <div class="formula-title">🔢 Detailed Gain Calculations for Each Remaining Attribute</div>
                <div class="formula-content">
${attrGainsDetail.map(a => `
━━━ ${a.name} ━━━${a.detail}${a.gainCalc}`).join('\n')}</div>
            </div>
            <div class="formula">
                <div class="formula-title">📊 Gain Comparison</div>
                <div class="formula-content">
${attrGainsDetail.map(a => `Gain(${a.name}): ${fmt(a[metric])}${a.name === bestAttr.name ? ' ← BEST' : ''}`).join('\n')}

Best split: ${bestAttr.name}</div>
            </div>
            <div class="formula">
                <div class="formula-title">💨 Split by Wind</div>
                <div class="formula-content">
Wind = "Weak": Days ${weakWind.map(d => d.day).join(', ')}
  ${weakWind.length} samples (Yes=${weakYes}, No=${weakNo})
  ${calculationMethod === 'entropy' ? 'Info' : 'Gini'} = 0.0000 (all same class)
  ${weakYes === 0 ? '→ PURE! All No → LEAF: No ✓' : weakNo === 0 ? '→ PURE! All Yes → LEAF: Yes ✓' : '→ Not pure'}

Wind = "Strong": Days ${strongWind.map(d => d.day).join(', ')}
  ${strongWind.length} samples (Yes=${strongYes}, No=${strongNo})
  ${calculationMethod === 'entropy' ? 'Info' : 'Gini'} = 0.0000 (all same class)
  ${strongYes === 0 ? '→ PURE! All No → LEAF: No ✓' : strongNo === 0 ? '→ PURE! All Yes → LEAF: Yes ✓' : '→ Not pure'}</div>
                <div class="result">Both subsets are PURE! Created 2 leaf nodes.</div>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>For the <strong>Rain</strong> branch, we find the best attribute to split on.</p>
            <p><strong>Wind</strong> has the highest ${calculationMethod === 'entropy' ? 'Information Gain' : 'Gini Gain'}!</p>
            <p>Result of splitting on Wind:</p>
            <ul>
                <li>Weak Wind → Always <strong class="cell-yes">Yes</strong> (Days 4, 5, 10)</li>
                <li>Strong Wind → Always <strong class="cell-no">No</strong> (Days 6, 14)</li>
            </ul>
            <p>Both subsets are pure, so we create <strong>leaf nodes</strong>!</p>
        </div>
    `;
}

function renderComplete() {
    renderDataset();
    renderTree('complete');

    calculationContent.innerHTML = `
        <div class="animate-in">
            <div class="formula">
                <div class="formula-title">🎯 Decision Rules Extracted from Tree</div>
                <div class="formula-content">
<strong>Rule 1:</strong>
IF Outlook = "Overcast"
THEN Play = Yes
(Covers: Days 3, 7, 12, 13)

<strong>Rule 2:</strong>
IF Outlook = "Sunny" AND Humidity = "High"
THEN Play = No
(Covers: Days 1, 2, 8)

<strong>Rule 3:</strong>
IF Outlook = "Sunny" AND Humidity = "Normal"
THEN Play = Yes
(Covers: Days 9, 11)

<strong>Rule 4:</strong>
IF Outlook = "Rain" AND Wind = "Weak"
THEN Play = Yes
(Covers: Days 4, 5, 10)

<strong>Rule 5:</strong>
IF Outlook = "Rain" AND Wind = "Strong"
THEN Play = No
(Covers: Days 6, 14)</div>
            </div>
            <div class="formula">
                <div class="formula-title">📊 Tree Statistics</div>
                <div class="formula-content">
Tree Depth: 2 levels
Internal Nodes: 3 (Outlook, Humidity, Wind)
Leaf Nodes: 5
Accuracy on Training Data: 100%</div>
                <div class="result">Decision Tree Complete! ✓</div>
            </div>
        </div>
    `;

    explanationContent.innerHTML = `
        <div class="animate-in">
            <p>🎉 <strong>Congratulations!</strong> The decision tree is complete!</p>
            <p><strong>Summary of what the tree learned:</strong></p>
            <ul>
                <li><strong>Overcast</strong> weather → Always play tennis!</li>
                <li><strong>Sunny + Normal humidity</strong> → Play</li>
                <li><strong>Sunny + High humidity</strong> → Don't play (too humid)</li>
                <li><strong>Rain + Weak wind</strong> → Play (light rain is okay)</li>
                <li><strong>Rain + Strong wind</strong> → Don't play (too stormy)</li>
            </ul>
            <p>This tree can now <strong>classify new examples</strong> by traversing from root to leaf!</p>
        </div>
    `;
}

// Tree Rendering
function renderTree(stage) {
    treeNodes.innerHTML = '';
    treeSvg.innerHTML = '';

    const nodes = [];
    const edges = [];

    // Define node positions (percentages)
    const positions = {
        root: { x: 50, y: 8 },
        sunny: { x: 17, y: 32 },
        overcast: { x: 50, y: 32 },
        rain: { x: 83, y: 32 },
        leafOvercast: { x: 50, y: 32 },
        sunnyHumidity: { x: 17, y: 32 },
        rainWind: { x: 83, y: 32 },
        leafSunnyHigh: { x: 8, y: 70 },
        leafSunnyNormal: { x: 26, y: 70 },
        leafRainWeak: { x: 74, y: 70 },
        leafRainStrong: { x: 92, y: 70 }
    };

    if (stage === 'split-outlook' || stage === 'branch-sunny' || stage === 'branch-rain' || stage === 'complete') {
        // Root node
        nodes.push({
            id: 'root',
            label: 'Outlook',
            sublabel: 'Root Node',
            type: stage === 'split-outlook' ? 'active' : 'root',
            pos: positions.root
        });

        // First level
        edges.push({ from: 'root', to: 'sunny', label: 'Sunny' });
        edges.push({ from: 'root', to: 'overcast', label: 'Overcast' });
        edges.push({ from: 'root', to: 'rain', label: 'Rain' });

        nodes.push({ id: 'sunny', label: '?', sublabel: '5 samples', type: 'internal', pos: positions.sunny });
        nodes.push({ id: 'overcast', label: 'Yes ✓', sublabel: 'Leaf (4)', type: 'leaf-yes', pos: positions.overcast });
        nodes.push({ id: 'rain', label: '?', sublabel: '5 samples', type: 'internal', pos: positions.rain });
    }

    if (stage === 'branch-sunny' || stage === 'branch-rain' || stage === 'complete') {
        // Update Sunny branch
        const sunnyNode = nodes.find(n => n.id === 'sunny');
        sunnyNode.label = 'Humidity';
        sunnyNode.sublabel = 'Split Node';
        sunnyNode.type = stage === 'branch-sunny' ? 'active' : 'internal';

        edges.push({ from: 'sunny', to: 'leafSunnyHigh', label: 'High' });
        edges.push({ from: 'sunny', to: 'leafSunnyNormal', label: 'Normal' });

        nodes.push({ id: 'leafSunnyHigh', label: 'No ✗', sublabel: 'Leaf (3)', type: 'leaf-no', pos: positions.leafSunnyHigh });
        nodes.push({ id: 'leafSunnyNormal', label: 'Yes ✓', sublabel: 'Leaf (2)', type: 'leaf-yes', pos: positions.leafSunnyNormal });
    }

    if (stage === 'branch-rain' || stage === 'complete') {
        // Update Rain branch
        const rainNode = nodes.find(n => n.id === 'rain');
        rainNode.label = 'Wind';
        rainNode.sublabel = 'Split Node';
        rainNode.type = stage === 'branch-rain' ? 'active' : 'internal';

        edges.push({ from: 'rain', to: 'leafRainWeak', label: 'Weak' });
        edges.push({ from: 'rain', to: 'leafRainStrong', label: 'Strong' });

        nodes.push({ id: 'leafRainWeak', label: 'Yes ✓', sublabel: 'Leaf (3)', type: 'leaf-yes', pos: positions.leafRainWeak });
        nodes.push({ id: 'leafRainStrong', label: 'No ✗', sublabel: 'Leaf (2)', type: 'leaf-no', pos: positions.leafRainStrong });
    }

    // Render edges first (SVG lines)
    edges.forEach(edge => {
        const fromNode = nodes.find(n => n.id === edge.from);
        const toNode = nodes.find(n => n.id === edge.to);

        if (fromNode && toNode) {
            const x1 = fromNode.pos.x;
            const y1 = fromNode.pos.y + 5;
            const x2 = toNode.pos.x;
            const y2 = toNode.pos.y - 5;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', `${x1}%`);
            line.setAttribute('y1', `${y1}%`);
            line.setAttribute('x2', `${x2}%`);
            line.setAttribute('y2', `${y2}%`);
            treeSvg.appendChild(line);

            // Edge label
            const labelDiv = document.createElement('div');
            labelDiv.className = 'edge-label';
            labelDiv.textContent = edge.label;
            labelDiv.style.left = `${(x1 + x2) / 2}%`;
            labelDiv.style.top = `${(y1 + y2) / 2}%`;
            treeNodes.appendChild(labelDiv);
        }
    });

    // Render nodes
    nodes.forEach(node => {
        const div = document.createElement('div');
        div.className = `tree-node ${node.type} node-animate`;
        div.innerHTML = `
            ${node.label}
            <span class="node-label">${node.sublabel}</span>
        `;
        div.style.left = `${node.pos.x}%`;
        div.style.top = `${node.pos.y}%`;
        treeNodes.appendChild(div);
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
