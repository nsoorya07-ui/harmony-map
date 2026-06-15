const MAJOR_KEYS = {
    "C": ["C","D","E","F","G","A","B"],
    "G": ["G","A","B","C","D","E","F#"],
    "D": ["D","E","F#","G","A","B","C#"],
    "A": ["A","B","C#","D","E","F#","G#"],
    "E": ["E","F#","G#","A","B","C#","D#"],
    "B": ["B","C#","D#","E","F#","G#","A#"],
    "F#": ["F#","G#","A#","B","C#","D#","E#"],
    "F": ["F","G","A","Bb","C","D","E"],
    "Bb": ["Bb","C","D","Eb","F","G","A"],
    "Eb": ["Eb","F","G","Ab","Bb","C","D"],
    "Ab": ["Ab","Bb","C","Db","Eb","F","G"],
    "Db": ["Db","Eb","F","Gb","Ab","Bb","C"]
};

const DIATONIC_QUALITIES = [
    "maj7",
    "m7",
    "m7",
    "maj7",
    "7",
    "m7",
    "ø"
];

function getScale(key){
    return MAJOR_KEYS[key];
}

function buildDiatonicChords(key){

    const scale = getScale(key);

    return scale.map((note,index) => {
        return note + DIATONIC_QUALITIES[index];
    });

}

const CHROMATIC = [
"C","Db","D","Eb","E","F",
"Gb","G","Ab","A","Bb","B"
];

function noteIndex(note){


const enharmonics = {
    "C#":"Db",
    "D#":"Eb",
    "F#":"Gb",
    "G#":"Ab",
    "A#":"Bb"
};

const normalized =
    enharmonics[note] || note;

return CHROMATIC.indexOf(normalized);


}

function transpose(note,semitones){


let index = noteIndex(note);

let newIndex =
    (index + semitones + 12) % 12;

return CHROMATIC[newIndex];


}


function generateSecondaryDominants(key){


const scale = getScale(key);

return [
    `${transpose(scale[1],7)}7 (V/ii)`,
    `${transpose(scale[2],7)}7 (V/iii)`,
    `${transpose(scale[3],7)}7 (V/IV)`,
    `${transpose(scale[4],7)}7 (V/V)`,
    `${transpose(scale[5],7)}7 (V/vi)`,
    `${transpose(scale[6],7)}7 (V/vii)`
];


}


function generateModalInterchange(key){

    const tonic = getScale(key)[0];

    return THEORY.modalInterchange.map(item => {

        const note =
            transpose(
                tonic,
                degreeToSemitones(item.degree)
            );

        return `${note}${item.quality} — ${item.modes.join(" / ")}`;

    });

}



function generateTritoneSubs(key){

    const scale = getScale(key);

    const dominants = [

        transpose(scale[4],0),

        transpose(scale[1],7),
        transpose(scale[2],7),
        transpose(scale[3],7),
        transpose(scale[4],7),
        transpose(scale[5],7),
        transpose(scale[6],7)

    ];

    return dominants.map(chord => {

        const tritone =
            transpose(chord,6);

        return `${chord}7 → ${tritone}7`;

    });

}



function generateDiminished(key){

    const scale = getScale(key);

    return scale
        .slice(1,6)
        .map(chord => {

            return `${transpose(chord,-1)}dim7 → ${chord}`;

        });

}

function generateDominantAlternatives(key){

    const tonic = getScale(key)[0];

    return THEORY.dominantAlternatives.map(item => {

        const note =
            transpose(
                tonic,
                degreeToSemitones(item.degree)
            );

        return `${note}${item.quality}`;

    });

}

function generateIiVs(key){

    const scale = getScale(key);

    const majorTarget = scale[3];
    const minorTarget = scale[5];
    const tonic = scale[0];

    return [

        `Major: ${scale[4]}m7 → ${scale[0]}7 → ${majorTarget}`,

        `Minor: ${scale[6]}ø → ${scale[2]}7alt → ${minorTarget}`,

        `Backdoor: ${transpose(tonic,5)}m7 → ${transpose(tonic,10)}7 → ${tonic}`,

        `Tritone: ${transpose(tonic,8)}m7 → ${transpose(tonic,1)}7 → ${tonic}`

    ];

}

function degreeToSemitones(degree){

    const map = {
        "II": 2,
        "bII": 1,

        "III": 4,
        "bIII": 3,

        "IV": 5,

        "V": 7,

        "VI": 9,
        "bVI": 8,

        "VII": 11,
        "bVII": 10
    };

    return map[degree];

}


