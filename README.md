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

## 3. Check the website size without publishing (If you really want to check or you're getting an error)

1. Open the portfolio folder in VS Code.
2. Click **Terminal → New Terminal**.
3. Type `npm run build` and press **Enter**.
4. Wait for the photos to finish compressing. This may take about 40 seconds.
5. Look for **Website size** in the terminal. For example, `Website size: 254.08 MB / 1000 MB` means you’ve used about a quarter of the available space.

**This check won’t publish the site or change your original photos.** It also runs automatically whenever you publish.

| Website size | What to do |
| --- | --- |
| Under 800 MB | You have plenty of room. |
| 800 to under 950 MB | You can still publish. Start checking for duplicate photos. |
| 950 to 1000 MB | You can still publish, but you have 50 MB or less left. |
| Over 1000 MB | Publishing stops. Your live site stays as it was. |

If publishing stops, keep your originals somewhere safe outside the website folder. Remove any duplicate photos from the albums or replace large photos with smaller copies using the same filenames. Then try publishing again.
