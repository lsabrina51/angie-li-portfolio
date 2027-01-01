import { useParams } from 'react-router'
import AlbumCover from '../components/AlbumCover'
import IntroBanner from '../components/IntroBanner'
import NavBar from '../components/NavBar'
import { images } from '../albumImages'

const albumIds = new Set(Object.keys(images).map(path => path.split('/').at(-2)))

// Keep the curated order and categories for existing albums.
const order = {
    'senior-photoshoot': [
        'meiliananisha-photoshoot',
        'hannaha-photoshoot',
        'joyces-photoshoot',
    ],
    'grad-photos': [
        'sher',
        'sophie-amelia',
        'christinas-grad-photo',
        'joyces-grad-photo',
        'jessalymatt-grad-photoshoot-1',
        'tiffany-grad-photos',
        'helen-grad-photos',
    ],
    '': [
        'megan-japan',
        'self-photoshoot',
        'headshots',
        'chicago-2025',
        'millcreek-canyon-2024',
        'photoshoot-anagha',
        'deborah-photoshoot-2024',
        'chicago-2024',
        'gracerahuul-photoshoot',
        'tle-dance-performance-2024',
        'university-of-michigan',
    ],
}

for (const category of Object.keys(order)) {
    order[category] = order[category].filter(id => albumIds.has(id))
}
const listed = new Set(Object.values(order).flat())
for (const id of albumIds) {
    if (!listed.has(id)) order[''].push(id)
}

function WorksView() {
    const { worksId = '' } = useParams()
    const albums = Object.hasOwn(order, worksId) ? order[worksId] : []

    return (
        <div className="works-view-container">
            <NavBar />
            <IntroBanner />
            <div id="albums" className="grid grid-cols-1 md:grid-cols-2">
                {albums.map(albumId => (
                    <AlbumCover key={albumId} albumId={albumId} />
                ))}
            </div>
        </div>
    )
}

export default WorksView
