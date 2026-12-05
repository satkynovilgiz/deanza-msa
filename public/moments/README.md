# Moments photos

These six images fill the "What MSA feels like" gallery on the home page.
Right now they are illustrated placeholders. Swap them for real MSA photos whenever you have them.

## Adding a real photo

1. **Pick a photo you're allowed to post.** Ask everyone who is clearly visible in it first. Wide shots,
   hands, food, the prayer room or the back of a crowd work well when someone would rather not be shown.
2. **Export it as WebP (or JPG) about 1200px wide.** Squoosh (https://squoosh.app) does this in the browser.
   Aim for under 300 KB.
3. **Put it in this folder** (`public/moments/`). Use a short lowercase name, for example `iftar-2027.webp`.
4. **Point the gallery at it** in `lib/data.ts`, in the `moments` list:

   ```ts
   { title: "Ramadan iftars", caption: "Breaking our fast together at Maghrib",
     photo: "/moments/iftar-2027.webp", width: 1200, height: 900 },
   ```

   `width` and `height` must be the photo's real size in pixels (check them in Finder with Get Info, or in
   Squoosh). The gallery keeps each photo's own shape, so tall and wide photos mix into the masonry.
5. **Delete the placeholder** you replaced, so it doesn't get published with the site.

You can add more than six; the masonry makes room for them. Every photo gets the same soft film look
automatically and turns to full colour when someone hovers over it, so photos from different phones still
look like one set.
