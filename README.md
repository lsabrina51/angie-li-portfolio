# How to add a photo album

## 1. Add your photos

Open [src/assets/albums](src/assets/albums) and create a new folder. Its name becomes the album title. For example, `kyoto-spring` becomes **Kyoto Spring**.

- **Folder name** — Use lowercase letters, numbers, and hyphens. Avoid spaces, punctuation, and names you’ve already used.
- **Cover photo** — Pick one JPEG and rename it exactly `cover_photo.jpg`. It also appears first inside the album.
- **Other photos** — Use names like `image1.jpg`, `image2.jpg`, and `image3.png` to set the order. Use lowercase `.jpg` or `.png`. Export iPhone HEIC photos as JPEG first.

Put all the photos directly inside your new folder. Here’s an example.

```text
src/assets/albums/kyoto-spring/
    cover_photo.jpg
    image1.jpg
    image2.jpg
    image3.png
```

**That’s it!** Your album automatically appears at the end of **Work**.

## 2. Choose where it appears (optional)

To put your album first on **Work**, open [WorksView.jsx](src/views/WorksView.jsx). Find `const order`, then look for the line that says `'': [` just above `'megan-japan',`.

Add **only your folder name** on a new line, keeping the quotes and comma. It should look like this.

```js
'': [
    'kyoto-spring',
    'megan-japan',
```

Leave the other albums in place. You can move your line up or down to change the order. Save the file when you’re done.

For **Grad Photos** or **Senior Photos**, add the same line under `'grad-photos': [` or `'senior-photoshoot': [` instead. To show the album on both that page and **Work**, add the line to both lists.
