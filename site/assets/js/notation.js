'use strict';

// Sheet music

const SHEET_DOT_MULTIPLIER = 1.5;
const SHEET_COMPOUND_SUBDIVISIONS = 3;
const SHEET_REM_PER_QUARTER = 5.5;
const SHEET_BAR_GLIDE_SECONDS = 0.15;
const MIDI_MAX_LEDGER_LINES = 2;
const MIDI_MAX_DISPLAY_LEDGER_LINES = 3;

const MIDI_PERCUSSION_NOTATION = Object.freeze({
    35: { name: '原声底鼓', staffStep: 1, voice: 'lower' },
    36: { name: '底鼓', staffStep: 1, voice: 'lower' },
    37: { name: '鼓边敲击', staffStep: 5, notehead: '𝅃', voice: 'lower' },
    38: { name: '原声军鼓', staffStep: 5, voice: 'lower' },
    39: { name: '拍手', staffStep: 5, notehead: '𝅃', voice: 'lower' },
    40: { name: '电军鼓', staffStep: 5, voice: 'lower' },
    41: { name: '低音落地通鼓', staffStep: 0, voice: 'lower' },
    42: {
        name: '闭音踩镲',
        staffStep: 9,
        notehead: '𝅃',
        voice: 'upper',
    },
    43: { name: '高音落地通鼓', staffStep: 2, voice: 'lower' },
    44: {
        name: '踏板踩镲',
        staffStep: -1,
        notehead: '𝅃',
        voice: 'lower',
    },
    45: { name: '低音通鼓', staffStep: 3, voice: 'lower' },
    46: {
        name: '开音踩镲',
        staffStep: 9,
        notehead: '𝅅',
        voice: 'upper',
    },
    47: { name: '中低音通鼓', staffStep: 4, voice: 'lower' },
    48: { name: '中高音通鼓', staffStep: 6, voice: 'lower' },
    49: {
        name: '碎音镲 1',
        staffStep: 10,
        notehead: '𝅃',
        voice: 'upper',
    },
    50: { name: '高音通鼓', staffStep: 7, voice: 'lower' },
    51: {
        name: '叮叮镲 1',
        staffStep: 8,
        notehead: '𝅃',
        voice: 'upper',
    },
    52: {
        name: '中国镲',
        staffStep: 10,
        notehead: '𝅃',
        voice: 'upper',
    },
    53: { name: '镲帽', staffStep: 8, voice: 'upper' },
    54: { name: '铃鼓', staffStep: 9, notehead: '𝅃', voice: 'upper' },
    55: {
        name: '水花镲',
        staffStep: 10,
        notehead: '𝅃',
        voice: 'upper',
    },
    56: { name: '牛铃', staffStep: 7, notehead: '𝅃', voice: 'upper' },
    57: {
        name: '碎音镲 2',
        staffStep: 10,
        notehead: '𝅃',
        voice: 'upper',
    },
    58: { name: '颤音器', staffStep: 7, notehead: '𝅃', voice: 'upper' },
    59: {
        name: '叮叮镲 2',
        staffStep: 8,
        notehead: '𝅃',
        voice: 'upper',
    },
    60: { name: '高音邦戈鼓', staffStep: 7, voice: 'lower' },
    61: { name: '低音邦戈鼓', staffStep: 5, voice: 'lower' },
    62: {
        name: '闷音高音康加鼓',
        staffStep: 7,
        notehead: '𝅃',
        voice: 'lower',
    },
    63: { name: '开音高音康加鼓', staffStep: 5, voice: 'lower' },
    64: { name: '低音康加鼓', staffStep: 3, voice: 'lower' },
    65: { name: '高音天巴鼓', staffStep: 7, voice: 'lower' },
    66: { name: '低音天巴鼓', staffStep: 5, voice: 'lower' },
    67: { name: '高音阿哥哥铃', staffStep: 7, voice: 'upper' },
    68: { name: '低音阿哥哥铃', staffStep: 5, voice: 'upper' },
    69: { name: '卡巴萨', staffStep: 9, notehead: '𝅃', voice: 'upper' },
    70: { name: '沙锤', staffStep: 9, notehead: '𝅃', voice: 'upper' },
    71: {
        name: '短哨',
        staffStep: 9,
        notehead: '𝅃',
        voice: 'upper',
    },
    72: {
        name: '长哨',
        staffStep: 9,
        notehead: '𝅅',
        voice: 'upper',
    },
    73: {
        name: '短刮瓜',
        staffStep: 7,
        notehead: '𝅃',
        voice: 'upper',
    },
    74: { name: '长刮瓜', staffStep: 7, notehead: '𝅅', voice: 'upper' },
    75: { name: '响棒', staffStep: 5, notehead: '𝅃', voice: 'upper' },
    76: {
        name: '高音木鱼',
        staffStep: 7,
        notehead: '𝅃',
        voice: 'upper',
    },
    77: {
        name: '低音木鱼',
        staffStep: 5,
        notehead: '𝅃',
        voice: 'upper',
    },
    78: {
        name: '闷音库伊卡鼓',
        staffStep: 7,
        notehead: '𝅃',
        voice: 'upper',
    },
    79: { name: '开音库伊卡鼓', staffStep: 7, notehead: '𝅅', voice: 'upper' },
    80: {
        name: '闷音三角铁',
        staffStep: 10,
        notehead: '𝅃',
        voice: 'upper',
    },
    81: {
        name: '开音三角铁',
        staffStep: 10,
        notehead: '𝅅',
        voice: 'upper',
    },
});
const NOTE_VALUES = [
    { value: 1, name: 'whole', label: '全', symbol: '𝅝', rest: '𝄻' },
    { value: 2, name: 'half', label: '二分', symbol: '𝅗𝅥', rest: '𝄼' },
    { value: 4, name: 'quarter', label: '四分', symbol: '𝅘𝅥', rest: '𝄽' },
    { value: 8, name: 'eighth', label: '八分', symbol: '𝅘𝅥𝅮', rest: '𝄾' },
    { value: 16, name: 'sixteenth', label: '十六分', symbol: '𝅘𝅥𝅯', rest: '𝄿' },
    {
        value: 32,
        name: 'thirty-second',
        label: '三十二分',
        symbol: '𝅘𝅥𝅰',
        rest: '𝅀',
    },
    {
        value: 64,
        name: 'sixty-fourth',
        label: '六十四分',
        symbol: '𝅘𝅥𝅱',
        rest: '𝅁',
    },
    {
        value: 128,
        name: 'hundred twenty-eighth',
        label: '一百二十八分',
        symbol: '𝅘𝅥𝅲',
        rest: '𝅂',
    },
];

const METERS = {
    '2/4': [2, 0],
    '3/4': [2, 0, 0],
    '4/4': [2, 0, 0, 0],

    '2/2': [2, 0],
    '3/8': [2, 0, 0],

    '6/8': [2, 0, 0, 1, 0, 0],
    '9/8': [2, 0, 0, 1, 0, 0, 1, 0, 0],
    '12/8': [2, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],

    '5/4': [2, 0, 0, 1, 0],
    '7/8': [2, 0, 1, 0, 1, 0, 0],
};
const SIGNATURE_SYMBOLS = {
    '4/4': '𝄴',
    '2/2': '𝄵',
};

const CLEFS = {
    treble: {
        symbol: '𝄞',
        label: '高音谱号',
        minimumMidi: music.MIDI_NOTES.C4,
        maximumMidi: music.MIDI_NOTES.A5,
        bottomLineMidi: music.MIDI_NOTES.E4,
    },
    bass: {
        symbol: '𝄢',
        label: '低音谱号',
        minimumMidi: music.MIDI_NOTES.C2,
        maximumMidi: music.MIDI_NOTES.A3,
        bottomLineMidi: music.MIDI_NOTES.G2,
    },
    alto: {
        symbol: '𝄡',
        label: '中音谱号',
        minimumMidi: music.MIDI_NOTES.C3,
        maximumMidi: music.MIDI_NOTES.A4,
        bottomLineMidi: music.MIDI_NOTES.F3,
    },
    tenor: {
        symbol: '𝄡',
        label: '次中音谱号',
        minimumMidi: music.MIDI_NOTES.G2,
        maximumMidi: music.MIDI_NOTES.E4,
        bottomLineMidi: music.MIDI_NOTES.D3,
    },
    percussion: {
        symbol: '𝄥',
        label: '打击乐谱号',
        bottomLineMidi: music.MIDI_NOTES.C4,
    },
};

function isSameSheetPosition(left, right) {
    const magnitude = Math.max(1, Math.abs(left), Math.abs(right));
    return Math.abs(left - right) <= Number.EPSILON * magnitude;
}

function compareSheetPositions(left, right) {
    if (isSameSheetPosition(left, right)) {
        return 0;
    }
    return left < right ? -1 : 1;
}

function sheetPositionFloor(position, unit = 1) {
    const quotient = position / unit;
    const nearest = Math.round(quotient);
    return isSameSheetPosition(quotient, nearest)
        ? nearest
        : Math.floor(quotient);
}

function diatonicPositionFromMidi(midi) {
    const roundedMidi = Math.round(midi);
    const pitchClass = music.pitchClassFromMidi(roundedMidi);
    const naturalIndex =
        music.PITCH_CLASS_NAMES.slice(0, pitchClass + 1).filter(
            ({ natural }) => natural
        ).length - 1;
    const octave = Math.floor(roundedMidi / music.SEMITONES_PER_OCTAVE) - 1;

    return octave * 7 + naturalIndex;
}

function diatonicPositionFromFrequency(frequency) {
    const midi = engine.midiFromFrequency(frequency);
    let lowerMidi = Math.floor(midi);
    let upperMidi = Math.ceil(midi);

    while (
        !music.PITCH_CLASS_NAMES[music.pitchClassFromMidi(lowerMidi)].natural
    ) {
        lowerMidi -= 1;
    }
    while (
        !music.PITCH_CLASS_NAMES[music.pitchClassFromMidi(upperMidi)].natural
    ) {
        upperMidi += 1;
    }

    const lowerPosition = diatonicPositionFromMidi(lowerMidi);
    if (lowerMidi === upperMidi) {
        return lowerPosition;
    }

    const progress = (midi - lowerMidi) / (upperMidi - lowerMidi);

    return (
        lowerPosition +
        (diatonicPositionFromMidi(upperMidi) - lowerPosition) * progress
    );
}

function sheetMeter(signature) {
    const [units, denominator] = signature.split('/').map(Number);
    return {
        units,
        denominator,
        compound:
            denominator === 8 &&
            units >= 6 &&
            units % SHEET_COMPOUND_SUBDIVISIONS === 0,
    };
}

function sheetNoteValue(note, meter) {
    if (note.multiMeasureRest) {
        return {
            value: 1,
            name: 'multiple-measure',
            label: '多小节',
            symbol: '𝄩',
            rest: '𝄩',
            dotted: false,
        };
    }
    if (note.wholeMeasureRest) {
        return {
            ...NOTE_VALUES[0],
            dotted: false,
        };
    }
    const { denominator } = meter;
    for (const noteValue of NOTE_VALUES) {
        const { value } = noteValue;
        const duration = denominator / value;
        if (isSameSheetPosition(note.duration, duration)) {
            return {
                ...noteValue,
                dotted: false,
            };
        }
        if (
            isSameSheetPosition(note.duration, duration * SHEET_DOT_MULTIPLIER)
        ) {
            return {
                ...noteValue,
                dotted: true,
            };
        }
    }
    throw new Error('不支持的节奏音符时值');
}

function sheetNoteName(note, meter) {
    const { label, dotted } = sheetNoteValue(note, meter);
    return `${dotted ? '附点' : ''}${label}`;
}

function sheetNotePosition(note, meter) {
    const { units, compound } = meter;
    return `第 ${sheetPositionFloor(note.beat, units) + 1} 小节，第 ${(note.beat % units) + 1} ${compound ? '细分拍' : '拍'}`;
}

function sheetNoteSegments(note) {
    return (
        note.segments ?? [
            {
                beat: note.beat,
                duration: note.duration,
                multiMeasureRest: note.multiMeasureRest,
                wholeMeasureRest: note.wholeMeasureRest,
            },
        ]
    );
}

function sheetWrittenName(note, meter) {
    return sheetNoteSegments(note)
        .map((segment) => sheetNoteName(segment, meter))
        .join('（延音线连接）');
}

function sheetDurationLabel(duration) {
    const fractions = {
        0.125: '⅛',
        0.25: '¼',
        0.375: '⅜',
        0.5: '½',
        0.75: '¾',
    };
    const whole = Math.floor(duration);
    const fraction = fractions[duration - whole] || '';
    return `${whole || !fraction ? whole : ''}${fraction}`;
}

function sheetDurationUnit(meter) {
    return meter.compound ? '细分拍' : '拍';
}

function createSheetLayout(score) {
    const { units, denominator } = score.meter;
    const spacing =
        ((score.remPerQuarter ?? SHEET_REM_PER_QUARTER) * 4) / denominator;
    const barWidth = units * spacing + SHEET_BAR_PADDING_REM * 2;

    function writtenPosition(position, boundarySide = 'start') {
        if (position < 0) {
            return SHEET_BAR_PADDING_REM + position * spacing;
        }

        const bar = sheetPositionFloor(position, units);
        const withinBar = position - bar * units;

        if (
            position > 0 &&
            isSameSheetPosition(withinBar, 0) &&
            boundarySide === 'end'
        ) {
            return bar * barWidth - SHEET_BAR_PADDING_REM;
        }

        return bar * barWidth + SHEET_BAR_PADDING_REM + withinBar * spacing;
    }

    function playbackPosition(position) {
        if (position < 0) {
            return writtenPosition(position);
        }
        if (position >= score.total) {
            return (
                writtenPosition(score.total, 'end') +
                (position - score.total) * spacing
            );
        }

        const bar = sheetPositionFloor(position, units);
        const withinBar = position - bar * units;
        const interval = score.intervalAtPosition?.(position) ?? score.interval;
        const glideBeats = Math.min(0.5, SHEET_BAR_GLIDE_SECONDS / interval);
        const glideStart = units - glideBeats;
        const positionWithoutGlide = writtenPosition(position);

        if (bar >= score.bars - 1 || withinBar <= glideStart) {
            return positionWithoutGlide;
        }

        const progress = (withinBar - glideStart) / glideBeats;
        const easedProgress = progress * progress * (3 - 2 * progress);

        return positionWithoutGlide + SHEET_BAR_PADDING_REM * 2 * easedProgress;
    }

    return { barWidth, playbackPosition, writtenPosition };
}

function sheetBeamGroups(writtenNotes, meter, separateVoices = true) {
    const stemDirections = [
        ...new Set(
            writtenNotes.map(({ note }) => note.stemDirection).filter(Boolean)
        ),
    ];
    if (separateVoices && stemDirections.length) {
        return stemDirections.flatMap((stemDirection) =>
            sheetBeamGroups(
                writtenNotes.filter(
                    ({ note }) => note.stemDirection === stemDirection
                ),
                meter,
                false
            )
        );
    }

    const { units, compound } = meter;
    const beatLength = compound ? SHEET_COMPOUND_SUBDIVISIONS : 1;
    const events = [];

    for (const writtenNote of writtenNotes) {
        let event = events.at(-1);
        if (
            !event ||
            !isSameSheetPosition(event.segment.beat, writtenNote.segment.beat)
        ) {
            event = {
                writtenNotes: [],
                segment: { ...writtenNote.segment },
                value: writtenNote.value,
            };
            events.push(event);
        }
        event.writtenNotes.push(writtenNote);
        if (writtenNote.segment.duration < event.segment.duration) {
            event.segment.duration = writtenNote.segment.duration;
            event.value = writtenNote.value;
        }
    }

    for (const event of events) {
        const pitchedNotes = event.writtenNotes.filter(
            ({ note }) => !note.rest
        );
        event.rest = pitchedNotes.length !== event.writtenNotes.length;
        event.staffStep = pitchedNotes.length
            ? pitchedNotes.reduce((sum, note) => sum + note.staffStep, 0) /
              pitchedNotes.length
            : null;
    }

    const groups = [];
    let group = [];

    function finishGroup() {
        if (group.length > 1) {
            groups.push(group);
        }
        group = [];
    }

    for (const event of events) {
        const { segment, value } = event;
        const bar = sheetPositionFloor(segment.beat, units);
        const withinBar = segment.beat - bar * units;
        const beat = sheetPositionFloor(withinBar, beatLength);
        const previous = group.at(-1);
        const followsPrevious =
            previous &&
            isSameSheetPosition(
                previous.segment.beat + previous.segment.duration,
                segment.beat
            );
        const sameBeat =
            previous && previous.bar === bar && previous.beat === beat;
        if (event.rest || value.value < 8 || !followsPrevious || !sameBeat) {
            finishGroup();
        }

        if (!event.rest && value.value >= 8) {
            event.bar = bar;
            event.beat = beat;
            group.push(event);
        }
    }

    finishGroup();
    return groups;
}

function describeSheetScore(score) {
    return score.phrase
        .map(
            (note) =>
                `${sheetNotePosition(note, score.meter)}：${note.rest ? '' : `${music.noteNameFromMidi(note.midi, 'sharp')} `}${sheetWrittenName(note, score.meter)}${note.rest ? '休止符' : '音符'}，${sheetDurationLabel(note.duration)} ${sheetDurationUnit(score.meter)}。`
        )
        .join(' ');
}

const notation = Object.freeze({
    compareSheetPositions,
    sheetPositionFloor,

    diatonicPositionFromFrequency,
    diatonicPositionFromMidi,

    createSheetLayout,
    describeSheetScore,
    sheetBeamGroups,
    sheetDurationLabel,
    sheetDurationUnit,
    sheetMeter,
    sheetNoteName,
    sheetNotePosition,
    sheetNoteSegments,
    sheetNoteValue,

    CLEFS,
    METERS,
    NOTE_VALUES,
    SHEET_COMPOUND_SUBDIVISIONS,
    SHEET_DOT_MULTIPLIER,
    SIGNATURE_SYMBOLS,

    MIDI_MAX_DISPLAY_LEDGER_LINES,
    MIDI_MAX_LEDGER_LINES,
    MIDI_PERCUSSION_NOTATION,
});
