document.addEventListener("DOMContentLoaded", () => {


const keySelect = document.getElementById("key-select");

updateMap(keySelect.value);

keySelect.addEventListener("change", () => {
    updateMap(keySelect.value);
});


});

function updateMap(key){


document.querySelector(".key-centre").textContent =
    `${key} Major`;

// Diatonic
if(typeof buildDiatonicChords === "function"){
    renderStrand(
        ".diatonic .strand-content",
        buildDiatonicChords(key)
    );
}

// Secondary Dominants
renderStrand(
    ".secondary .strand-content",
    generateSecondaryDominants(key)
);

// Modal Interchange
renderStrand(
    ".modal .strand-content",
    generateModalInterchange(key)
);

// Tritone Subs
renderStrand(
    ".tritone .strand-content",
    generateTritoneSubs(key)
);

// Diminished
renderStrand(
    ".diminished .strand-content",
    generateDiminished(key)
);

// V Alternatives
renderStrand(
    ".dominant-alt .strand-content",
    generateDominantAlternatives(key)
);

// II-V
renderStrand(
    ".iiv .strand-content",
    generateIiVs(key)
);


}

function renderStrand(selector, items){


const container =
    document.querySelector(selector);

if(!container) return;

if(!items || items.length === 0){

    container.innerHTML =
        '<div class="placeholder">No data</div>';

    return;
}

container.innerHTML = items
    .map(item => `
        <div class="chord-item">
            ${item}
        </div>
    `)
    .join("");


}
