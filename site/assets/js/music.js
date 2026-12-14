'use strict';

const SEMITONES_PER_OCTAVE = 12;
const CENTS_PER_SEMITONE = 100;
const CENTS_PER_OCTAVE = SEMITONES_PER_OCTAVE * CENTS_PER_SEMITONE;

const PITCH_CLASS_NAMES = [
    { natural: 'C' },
    { sharp: 'C♯', flat: 'D♭' },
    { natural: 'D' },
    { sharp: 'D♯', flat: 'E♭' },
    { natural: 'E' },
    { natural: 'F' },
    { sharp: 'F♯', flat: 'G♭' },
    { natural: 'G' },
    { sharp: 'G♯', flat: 'A♭' },
    { natural: 'A' },
    { sharp: 'A♯', flat: 'B♭' },
    { natural: 'B' },
];

const MIDI_NOTES = {
    A0: 21,
    'A#0': 22,
    B0: 23,
    C1: 24,
    'C#1': 25,
    D1: 26,
    'D#1': 27,
    E1: 28,
    F1: 29,
    'F#1': 30,
    G1: 31,
    'G#1': 32,
    A1: 33,
    'A#1': 34,
    B1: 35,
    C2: 36,
    'C#2': 37,
    D2: 38,
    'D#2': 39,
    E2: 40,
    F2: 41,
    'F#2': 42,
    G2: 43,
    'G#2': 44,
    A2: 45,
    'A#2': 46,
    B2: 47,
    C3: 48,
    'C#3': 49,
    D3: 50,
    'D#3': 51,
    E3: 52,
    F3: 53,
    'F#3': 54,
    G3: 55,
    'G#3': 56,
    A3: 57,
    'A#3': 58,
    B3: 59,
    C4: 60,
    'C#4': 61,
    D4: 62,
    'D#4': 63,
    E4: 64,
    F4: 65,
    'F#4': 66,
    G4: 67,
    'G#4': 68,
    A4: 69,
    'A#4': 70,
    B4: 71,
    C5: 72,
    'C#5': 73,
    D5: 74,
    'D#5': 75,
    E5: 76,
    F5: 77,
    'F#5': 78,
    G5: 79,
    'G#5': 80,
    A5: 81,
    'A#5': 82,
    B5: 83,
    C6: 84,
    'C#6': 85,
    D6: 86,
    'D#6': 87,
    E6: 88,
    F6: 89,
    'F#6': 90,
    G6: 91,
    'G#6': 92,
    A6: 93,
    'A#6': 94,
    B6: 95,
    C7: 96,
    'C#7': 97,
    D7: 98,
    'D#7': 99,
    E7: 100,
    F7: 101,
    'F#7': 102,
    G7: 103,
    'G#7': 104,
    A7: 105,
    'A#7': 106,
    B7: 107,
};

const DEFAULT_A4_FREQUENCY = 440;
const MINIMUM_SUPPORTED_MIDI = MIDI_NOTES.A0;
const MAXIMUM_SUPPORTED_MIDI = MIDI_NOTES.B7;
const INTERVALS = [
    { semitones: 0, name: '纯一度' },
    { semitones: 1, name: '小二度' },
    { semitones: 2, name: '大二度' },
    { semitones: 3, name: '小三度' },
    { semitones: 4, name: '大三度' },
    { semitones: 5, name: '纯四度' },
    { semitones: 6, name: '三全音' },
    { semitones: 7, name: '纯五度' },
    { semitones: 8, name: '小六度' },
    { semitones: 9, name: '大六度' },
    { semitones: 10, name: '小七度' },
    { semitones: 11, name: '大七度' },
    { semitones: 12, name: '纯八度' },
];

const CHORD_QUALITIES = {
    major: [0, 4, 7],
    minor: [0, 3, 7],
    diminished: [0, 3, 6],
    augmented: [0, 4, 8],
};

const CHORD_QUALITY_LABELS = {
    major: '大三和弦',
    minor: '小三和弦',
    diminished: '减三和弦',
    augmented: '增三和弦',
};

const TUNER_TUNING_LABELS = {
    standard: '标准调弦',
    'drop D': 'Drop D 调弦',
    DADGAD: 'DADGAD 调弦',
    'open G': '开放 G 调弦',
    'open D': '开放 D 调弦',
    'half step down': '降半音调弦',
    'standard (4 strings)': '标准（4弦）',
    'standard (5 strings)': '标准（5弦）',
    'standard (6 strings)': '标准（6弦）',
    'standard (high G)': '标准（高音 G）',
    'low G': '低音 G',
    baritone: '男中音',
    'open G (5 strings)': '开放 G（5弦）',
    'double C': 'Double C 调弦',
    sawmill: 'Sawmill 调弦',
    tenor: '四弦高音',
    'standard (paired)': '标准（双弦组）',
};

const TUNER_INSTRUMENTS = [
    {
        name: 'guitar',
        label: '吉他',
        tunings: [
            [
                'standard',
                [
                    MIDI_NOTES.E2,
                    MIDI_NOTES.A2,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.B3,
                    MIDI_NOTES.E4,
                ],
            ],
            [
                'drop D',
                [
                    MIDI_NOTES.D2,
                    MIDI_NOTES.A2,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.B3,
                    MIDI_NOTES.E4,
                ],
            ],
            [
                'DADGAD',
                [
                    MIDI_NOTES.D2,
                    MIDI_NOTES.A2,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.A3,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'open G',
                [
                    MIDI_NOTES.D2,
                    MIDI_NOTES.G2,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.B3,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'open D',
                [
                    MIDI_NOTES.D2,
                    MIDI_NOTES.A2,
                    MIDI_NOTES.D3,
                    MIDI_NOTES['F#3'],
                    MIDI_NOTES.A3,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'half step down',
                [
                    MIDI_NOTES['D#2'],
                    MIDI_NOTES['G#2'],
                    MIDI_NOTES['C#3'],
                    MIDI_NOTES['F#3'],
                    MIDI_NOTES['A#3'],
                    MIDI_NOTES['D#4'],
                ],
                'flat',
            ],
        ],
    },
    {
        name: 'bass guitar',
        label: '贝斯',
        tunings: [
            [
                'standard (4 strings)',
                [MIDI_NOTES.E1, MIDI_NOTES.A1, MIDI_NOTES.D2, MIDI_NOTES.G2],
            ],
            [
                'drop D',
                [MIDI_NOTES.D1, MIDI_NOTES.A1, MIDI_NOTES.D2, MIDI_NOTES.G2],
            ],
            [
                'standard (5 strings)',
                [
                    MIDI_NOTES.B0,
                    MIDI_NOTES.E1,
                    MIDI_NOTES.A1,
                    MIDI_NOTES.D2,
                    MIDI_NOTES.G2,
                ],
            ],
            [
                'standard (6 strings)',
                [
                    MIDI_NOTES.B0,
                    MIDI_NOTES.E1,
                    MIDI_NOTES.A1,
                    MIDI_NOTES.D2,
                    MIDI_NOTES.G2,
                    MIDI_NOTES.C3,
                ],
            ],
        ],
    },
    {
        name: 'violin',
        label: '小提琴',
        tunings: [
            [
                'standard',
                [MIDI_NOTES.G3, MIDI_NOTES.D4, MIDI_NOTES.A4, MIDI_NOTES.E5],
            ],
        ],
    },
    {
        name: 'viola',
        label: '中提琴',
        tunings: [
            [
                'standard',
                [MIDI_NOTES.C3, MIDI_NOTES.G3, MIDI_NOTES.D4, MIDI_NOTES.A4],
            ],
        ],
    },
    {
        name: 'cello',
        label: '大提琴',
        tunings: [
            [
                'standard',
                [MIDI_NOTES.C2, MIDI_NOTES.G2, MIDI_NOTES.D3, MIDI_NOTES.A3],
            ],
        ],
    },
    {
        name: 'double bass',
        label: '低音提琴',
        tunings: [
            [
                'standard (4 strings)',
                [MIDI_NOTES.E1, MIDI_NOTES.A1, MIDI_NOTES.D2, MIDI_NOTES.G2],
            ],
            [
                'standard (5 strings)',
                [
                    MIDI_NOTES.B0,
                    MIDI_NOTES.E1,
                    MIDI_NOTES.A1,
                    MIDI_NOTES.D2,
                    MIDI_NOTES.G2,
                ],
            ],
        ],
    },
    {
        name: 'ukulele',
        label: '尤克里里',
        tunings: [
            [
                'standard (high G)',
                [MIDI_NOTES.G4, MIDI_NOTES.C4, MIDI_NOTES.E4, MIDI_NOTES.A4],
            ],
            [
                'low G',
                [MIDI_NOTES.G3, MIDI_NOTES.C4, MIDI_NOTES.E4, MIDI_NOTES.A4],
            ],
            [
                'baritone',
                [MIDI_NOTES.D3, MIDI_NOTES.G3, MIDI_NOTES.B3, MIDI_NOTES.E4],
            ],
        ],
    },
    {
        name: 'banjo',
        label: '班卓琴',
        tunings: [
            [
                'open G (5 strings)',
                [
                    MIDI_NOTES.G4,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.B3,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'double C',
                [
                    MIDI_NOTES.G4,
                    MIDI_NOTES.C3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.C4,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'sawmill',
                [
                    MIDI_NOTES.G4,
                    MIDI_NOTES.D3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.C4,
                    MIDI_NOTES.D4,
                ],
            ],
            [
                'tenor',
                [MIDI_NOTES.C3, MIDI_NOTES.G3, MIDI_NOTES.D4, MIDI_NOTES.A4],
            ],
        ],
    },
    {
        name: 'mandolin',
        label: '曼陀林',
        tunings: [
            [
                'standard (paired)',
                [
                    MIDI_NOTES.G3,
                    MIDI_NOTES.G3,
                    MIDI_NOTES.D4,
                    MIDI_NOTES.D4,
                    MIDI_NOTES.A4,
                    MIDI_NOTES.A4,
                    MIDI_NOTES.E5,
                    MIDI_NOTES.E5,
                ],
            ],
        ],
    },
];

const MIDI_PERCUSSION_CHANNEL = 9;

const SOLFEGE_DEGREE_NAMES = Object.freeze([
    { syllable: 'do', number: '1', label: '1 · do' },
    { syllable: '#do', number: '#1', label: '#1 · #do' },
    { syllable: 're', number: '2', label: '2 · re' },
    { syllable: '#re', number: '#2', label: '#2 · #re' },
    { syllable: 'mi', number: '3', label: '3 · mi' },
    { syllable: 'fa', number: '4', label: '4 · fa' },
    { syllable: '#fa', number: '#4', label: '#4 · #fa' },
    { syllable: 'sol', number: '5', label: '5 · sol' },
    { syllable: '#sol', number: '#5', label: '#5 · #sol' },
    { syllable: 'la', number: '6', label: '6 · la' },
    { syllable: '#la', number: '#6', label: '#6 · #la' },
    { syllable: 'si', number: '7', label: '7 · si' },
]);

const MELODY_SCALES = Object.freeze({
    major: Object.freeze([0, 2, 4, 5, 7, 9, 11]),
    pentatonic: Object.freeze([0, 2, 4, 7, 9]),
    chromatic: Object.freeze([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
});

const MELODY_SCALE_LABELS = Object.freeze({
    major: '自然大调',
    pentatonic: '五声音阶',
    chromatic: '半音阶',
});

function pitchClassFromMidi(midi) {
    return (
        ((Math.round(midi) % SEMITONES_PER_OCTAVE) + SEMITONES_PER_OCTAVE) %
        SEMITONES_PER_OCTAVE
    );
}

function pitchClassName(pitchClass, accidental = null) {
    const names = PITCH_CLASS_NAMES[pitchClass];

    return (
        names.natural ?? names[accidental] ?? `${names.sharp} / ${names.flat}`
    );
}

function noteNameFromMidi(midi, accidental = null) {
    const roundedMidi = Math.round(midi);
    const pitchClass = pitchClassFromMidi(roundedMidi);
    const octave = Math.floor(roundedMidi / SEMITONES_PER_OCTAVE) - 1;
    const noteName = pitchClassName(pitchClass, accidental);

    return `${noteName}${octave}`;
}

function frequencyFromCents(referenceFrequency, cents) {
    return referenceFrequency * 2 ** (cents / CENTS_PER_OCTAVE);
}

function centsBetween(frequency, referenceFrequency) {
    return CENTS_PER_OCTAVE * Math.log2(frequency / referenceFrequency);
}

function nearestOctaveFrequency(frequency, referenceFrequency) {
    const octaveOffset = Math.round(Math.log2(referenceFrequency / frequency));

    return frequency * 2 ** octaveOffset;
}

function nearestNoteFromFrequency(
    frequency,
    referenceFrequency = DEFAULT_A4_FREQUENCY
) {
    const exactMidi =
        MIDI_NOTES.A4 +
        SEMITONES_PER_OCTAVE * Math.log2(frequency / referenceFrequency);
    const midi = Math.round(exactMidi);
    const targetFrequency =
        referenceFrequency *
        2 ** ((midi - MIDI_NOTES.A4) / SEMITONES_PER_OCTAVE);

    return {
        midi,
        noteName: noteNameFromMidi(midi),
        targetFrequency,
        cents: centsBetween(frequency, targetFrequency),
    };
}

const music = Object.freeze({
    centsBetween,
    frequencyFromCents,
    nearestNoteFromFrequency,
    nearestOctaveFrequency,
    noteNameFromMidi,
    pitchClassFromMidi,
    pitchClassName,

    CENTS_PER_OCTAVE,
    DEFAULT_A4_FREQUENCY,
    MAXIMUM_SUPPORTED_MIDI,
    MIDI_NOTES,
    MINIMUM_SUPPORTED_MIDI,
    PITCH_CLASS_NAMES,
    SEMITONES_PER_OCTAVE,

    CHORD_QUALITIES,
    CHORD_QUALITY_LABELS,
    INTERVALS,
    MELODY_SCALES,
    MELODY_SCALE_LABELS,
    MIDI_PERCUSSION_CHANNEL,
    SOLFEGE_DEGREE_NAMES,
    TUNER_INSTRUMENTS,
    TUNER_TUNING_LABELS,
});
