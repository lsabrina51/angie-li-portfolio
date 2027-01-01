// Preserve names and punctuation that aren't encoded in the folder names.
const specialWords = new Map([
    ['meiliananisha', 'Meilian & Anisha'],
    ['jessalymatt', 'Jessaly & Matt'],
    ['gracerahuul', 'Grace & Rahuul'],
    ['joyces', "Joyce's"],
    ['christinas', "Christina's"],
    ['tle', 'TLE'],
    ['of', 'of'],
])

export function formatAlbumTitle(albumId) {
    return albumId
        .replace(/^photoshoot-(.+)$/, '$1-photoshoot')
        .replace(/-photoshoot-1$/, '-photoshoot')
        .replace(/^sophie-amelia$/, 'sophie-&-amelia')
        .replace(/^megan-japan$/, 'megan-japan-photo')
        .replace(/^joyces-grad-photo$/, 'joyces-grad-photos')
        .split('-')
        .map(word => specialWords.get(word) ?? word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}
