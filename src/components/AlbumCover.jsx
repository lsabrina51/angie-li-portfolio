import { Link } from 'react-router'
const covers = import.meta.glob('../assets/albums/*/cover_photo.jpg', {
    eager: true,
    import: 'default',
})

function AlbumCover({albumId, albumTitle}) {
    const cover = covers[`../assets/albums/${albumId}/cover_photo.jpg`]

    console.log(cover)
    console.log(albumId,albumTitle)
    return (
        <Link className="album-cover" to={`/albums/${albumId}`}>
            {cover && <img src={cover} loading="lazy" alt={albumTitle} />}
            <span>{albumTitle}</span>
        </Link>
    )
}

export default AlbumCover
