export const images = import.meta.glob('./assets/albums/*/*.{jpg,png}', {
    eager: true,
    import: 'default',
})
