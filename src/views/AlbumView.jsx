import InfoBanner from '../components/InfoBanner'
import { useLayoutEffect, useState } from 'react'
import Lightbox from '../components/Lightbox'
import { useParams } from 'react-router'
import NavBar from '../components/NavBar'
import sizes from '../assets/album-sizes.json'
import { formatAlbumTitle } from '../formatAlbumTitle'
import { images } from '../albumImages'

const notes = {
    "hannaha-photoshoot": "After many encounters and memories. It was so much fun to get to know you :)",
    "helen-grad-photos": "To my wonderful Best Friend, Happy Graduation!",
    "megan-japan": "Ah, how I love to be in Japan again!"
}

function AlbumView() {
    const [selectedPhoto, setSelectedPhoto] = useState(null)
    const { albumId } = useParams()
    const title = formatAlbumTitle(albumId)

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [albumId])

    const albumImages = Object.entries(images)
        .filter(([path]) => path.startsWith(`./assets/albums/${albumId}/`))
        .sort(([a], [b]) => {
            const coverFirst = Number(b.endsWith('/cover_photo.jpg')) - Number(a.endsWith('/cover_photo.jpg'))
            return coverFirst || a.localeCompare(b, 'en', { numeric: true })
        })

    return (
        <div className="[--header:76px] pt-(--header)">
            <NavBar />
            <InfoBanner albumTitle={title} note={notes[albumId]} />
            <main className="flex flex-wrap items-start gap-[5px]">
                {albumImages.length === 0 && (
                    <p className="w-full py-16 text-center">No photos found for this album.</p>
                )}
                {albumImages.map(([path, url], index) => {
                    const key = path.replace('./assets/albums/', '')
                    const [width, height] = sizes[key] ?? []
                    const ratio = width && height ? width / height : 1

                    const alt = `${title} photo ${index + 1}`

                    return (
                        <button
                            key={path}
                            type="button"
                            aria-label={`Enlarge ${alt}`}
                            aria-haspopup="dialog"
                            onClick={() => setSelectedPhoto({ src: url, alt })}
                            className="min-w-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4"
                            style={{
                                '--ratio': ratio,
                                flexBasis: 'calc(var(--ratio) * clamp(180px, 24vw, 360px))',
                                flexGrow: 'calc(var(--ratio) * 100)',
                            }}
                        >
                            <img
                                src={url}
                                width={width}
                                height={height}
                                alt={alt}
                                loading={index < 2 ? 'eager' : 'lazy'}
                                className="h-auto w-full"
                                onLoad={({ currentTarget: photo }) => {
                                    // New photos may not have saved dimensions yet.
                                    const actual = photo.naturalWidth / photo.naturalHeight
                                    if (actual !== ratio) photo.parentElement.style.setProperty('--ratio', actual)
                                }}
                            />
                        </button>
                    )
                })}
            </main>
            {selectedPhoto && (
                <Lightbox {...selectedPhoto} onClose={() => setSelectedPhoto(null)} />
            )}
        </div>
    )
}

export default AlbumView
