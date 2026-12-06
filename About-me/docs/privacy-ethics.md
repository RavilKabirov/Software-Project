# Privacy and ethical review

## Data classification

| Information | Classification | Decision |
|---|---|---|
| Name, university/program, city, interests, skills, course names, projects and timeline captions | Public profile information | Displayed because supplied for the portfolio; owner should review before launch. |
| School name “КГУОШ №50” | Public profile information | Owner supplied this name and requested it as a home-page quick fact. |
| Public GitHub and Instagram profile URLs | Public contact links | Displayed; confirm the accounts and handles remain intended for public contact. |
| Selected locale | Low-risk preference | Stored in browser localStorage under `site-locale`; not transmitted by app code. |
| Home address, personal phone, grades, student documents, credentials | Private/sensitive | Omitted. |
| Awards/achievements | Owner preference | Intentionally omitted. |

## Risk review and mitigations

- **Oversharing/identity exposure:** only information intended for a public biography is included; no precise address, phone, grades or credentials. Owner must make the final disclosure choice.
- **Third-party media requests:** YouTube and outbound social links may collect data under their providers' policies. The embed uses the privacy-enhanced host. Consider click-to-load consent if required by the hosting jurisdiction or owner preference.
- **Autoplay:** browsers may block audio autoplay. The player has explicit play/pause controls and reports blocked playback. Do not promise autoplay will work for every visitor.
- **Copyright/permission:** owner confirms publication rights for submitted media. Preserve known credits in References; this confirmation is an owner statement rather than formal license documentation.
- **External links:** use `rel="noopener"` with new tabs and periodically review destinations.
- **No data submission:** no contact form, accounts, server database or visitor analytics are implemented, reducing collection risks.

## Ethics and publication checklist

- The owner confirms publication rights for site assets. Confirm consent for any identifiable other person if that was not part of the rights confirmation.
- Keep descriptions factual and written in the first person; do not add invented awards, grades, credentials or employment claims.
- Make language switching available and maintain equivalent content across EN/RU/KK.
- Confirm captions/alt text, keyboard operation, contrast, video controls and mobile readability.
- Publish only after the owner approves the final content, asset rights and public social links.
