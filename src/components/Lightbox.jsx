import { useLayoutEffect, useRef } from 'react'

function Lightbox({ src, alt, onClose }) {
    const dialogRef = useRef(null)

    useLayoutEffect(() => {
        const dialog = dialogRef.current
        const previousOverflow = document.documentElement.style.overflow
        dialog.showModal()
        document.documentElement.style.overflow = 'hidden'

        return () => {
            dialog.close()
            document.documentElement.style.overflow = previousOverflow
        }
    }, [])

    return (
        <dialog
            ref={dialogRef}
            aria-label={alt}
            onCancel={onClose}
            onClick={event => {
                if (event.target === event.currentTarget) onClose()
            }}
            className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
        >
            <button
                type="button"
                aria-label="Close photo"
                onClick={onClose}
                className="fixed top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-[#012b55] focus-visible:outline-2"
            >
                <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 4l12 12M16 4 4 16" />
                </svg>
            </button>
            <img src={src} alt={alt} className="max-h-[90dvh] max-w-[96vw] object-contain" />
        </dialog>
    )
}

export default Lightbox
