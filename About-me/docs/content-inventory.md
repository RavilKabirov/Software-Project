# Content and media inventory

## Content source and owner

| Content | EN/RU/KK source | Owner/status |
|---|---|---|
| Profile, tagline, journey, project/interests descriptions | Owner-provided text attachments and follow-up instructions in this chat; translated copy is in `src/app/app.ts` | Ravil Kabirov; owner should review final translations. |
| Skills and courses | User message in this chat | Owner-provided; three-language render implemented. |
| University and Information Systems program; Almaty | Owner-provided website content in this conversation | Public only by owner choice. |
| Previous school | User supplied “КГУОШ №50” in this conversation | Added to Quick Facts; school name is shown consistently in every locale. |
| Awards/achievements | Owner chose not to include them | Intentionally omitted. |
| Contacts | Public GitHub and Instagram URLs present in source | Verify ownership and continued publication permission. |

## Local assets

| Asset group/path | Source/owner | Use / rights state |
|---|---|---|
| `public/images/journey-01.jpg` through `journey-04.jpg` | User supplied four photos; second was replaced by `52.jpg` | Timeline; owner confirms publication rights. |
| `public/audio/frutiger-strannoe.mp3`, `frutiger-aero.mp3`, `masayoshi.mp3` | User supplied three audio files in that order | Playlist; owner confirms publication rights. |
| `public/images/fruti.png`, `ya.png`, `cloud-divider.png`, `xp-*.png` | Source is not fully documented in repo | Visual/site artwork; owner confirms publication rights; keep known credits where available. |
| `public/images/fr.jpg`, `frutiger-collage*.png`, `interest-*.png`, `project-*.jpg/png`, `planet-logo*.png`, `sky-clouds.png`, `lagoon-city.png` | Mixed project/user/reference materials; individual authors/licenses not recorded consistently | Owner confirms publication rights. Some files may be unused; audit references before release and remove only after confirming. |
| `public/videos/bliss-windows-xp.mp4` | Referenced source page: MoeWalls (see site References) | Background video; owner confirms publication rights. |
| `public/videos/bliss-windows-xp-moewalls-com.mp4` | Provenance/usage in current code unclear | Appears unreferenced by `src`; audit usage before removing. Owner confirms publication rights. |
| `public/fonts/*` | Bundled font files with `OFL.txt` and README | Owner confirms publication rights; retain the bundled license/notice files. |
| `public/favicon.ico` | Existing project asset | Owner confirms publication rights; original source not recorded. |
| YouTube `qQu5Ag8uQ68` | User supplied link | Embedded in Music section using youtube-nocookie host; owner confirms permission to use the link/embed. Video delivery remains controlled by YouTube/uploader. |

## Asset audit status

The owner confirmed publication rights for the submitted site media. This is recorded as an owner statement, not as formal license documentation, and does not identify every original creator. Asset references were checked against the Angular template and code. `dolph.png` is present in the public folder but is not referenced by the current template/code; it was previously supplied for a banner and later reverted. Remove it from the release bundle only after confirming it is no longer needed.
