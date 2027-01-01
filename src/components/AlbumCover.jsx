import { Link } from 'react-router'
import { formatAlbumTitle } from '../formatAlbumTitle'

const covers = import.meta.glob('../assets/albums/*/cover_photo.jpg', {
    eager: true,
    import: 'default',
})

function AlbumCover({ albumId }) {
    const cover = covers[`../assets/albums/${albumId}/cover_photo.jpg`]

    const albumTitle = formatAlbumTitle(albumId)
    return (
        <Link className="album-cover" to={`/albums/${albumId}`}>
            {cover && <img src={cover} loading="lazy" alt={albumTitle} />}
            <span>{albumTitle}</span>
        </Link>
    )
}

export default AlbumCover
