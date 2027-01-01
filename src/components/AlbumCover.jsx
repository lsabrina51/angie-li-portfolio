import { Link } from 'react-router'
const covers = import.meta.glob('../assets/albums/*/cover_photo.jpg', {
    eager: true,
    import: 'default',
})

function AlbumCover({albumId, albumTitle}) {
    const cover = covers[`../assets/albums/${albumId}/cover_photo.jpg`]

    return (
    <div class = "album-cover-container" >
        <Link to={`/albums/${albumId}`}>
            <div class = "album-cover-image-container">
                {cover && <img src={cover} alt="" style={{ maxWidth: '100%' }} />}
            </div>
            <div class ="album-cover-text-container">
                <p>{albumTitle}</p>
            </div>
        </Link>
    </div>
    )
}

export default AlbumCover
