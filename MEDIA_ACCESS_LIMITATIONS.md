# Research media access and limitations

This version discourages casual saving of the displayed experimental photographs and videos.

What was implemented:
- Native HTML5 video controls hide **Download** in browsers supporting `controlsList="nodownload"`.
- Right-click/context menus are suppressed over research images, videos, the portrait, and enlarged research images.
- Dragging these images to save them is blocked in supported browsers.
- Long-press image save menus are discouraged in Safari/WebKit.
- The paper, poster, abstract and CV PDFs remain available and unchanged.
- Unused duplicate original media files were excluded from this release to avoid unnecessary public exposure.

**Important security limitation:** On public GitHub Pages, anybody who can view a photograph or play a video can also retrieve its media URL with browser developer tools, view the page source, use network requests or screen-record it. `controlsList="nodownload"`, right-click suppression and `noimageindex` are browser conveniences, **not a media access-control system**. GitHub also lets people download or clone a public repository. Previous versions of publicly committed videos or photographs can remain accessible in Git history or caches after a new upload.

For genuine access control, the unprotected originals must **not be in a public GitHub repository or its history**. Keep them in private storage and use an authenticated media service with access control / signed URLs, or publish only lower-resolution and watermarked previews. Even protected playback cannot stop screenshots or screen recordings.

The website remains a fully working visual portfolio with playable videos and original experimental stills.
