# Owner RFI flow – case study prototype

A clickable, mobile-first prototype of Evolve's Owner Request for Information (RFI) flow, made for a design case study.

**Live prototype:** (https://jaitudor1.github.io/owner-rfi-prototype/?version=new#contact)

## What's in it

The flow follows today's desktop order:

Get started → Property type → Bedrooms → **Address (redesigned)** → Currently renting → Furnished → Timeline → **Contact info (redesigned)** → Book a call → Confirmation

Steps that weren't redesigned are kept as close to today's flow as possible, so the two changes are easy to judge in context.

### Current vs. new

The black bar at the top switches between versions. You can also link to either one directly:

- `?version=new`: the redesigned Address and Contact info steps (default)
- `?version=current`: today's versions of both steps

### What changed in the new version

**Address**
- A short line explaining why we ask for the address, plus a plain-language privacy note
- "Can't find it? Enter it manually" switches to separate address fields, so owners whose address doesn't come up aren't stuck
- "Don't own a property yet? Explore other options" opens a card with paths for owners who don't have a property yet
- The "$1M liability coverage" label is removed from this step

**Moment of delight**
- After the last property question, a short confirmation ("Your home's details are in") rewards the owner before the final step. It moves on automatically, and a tap skips it

**Contact info**
- A line explaining why we ask, written for the owner
- A "What happens next" timeline of the three steps after this screen
- The privacy note in the same gray card as the Address step
- The button says "Schedule call" instead of "Complete", since owners still pick a time on the next screen

## Notes and assumptions

- Photos are placeholders.
- Only the "rent out my property" path is built out. Other Get Started choices continue through the same flow.
- Nothing is submitted or stored. Typed details are only used to fill in the confirmation screen.
- Calendar dates are generated from today's date. The advisor's name is a placeholder.
- Respects the device's reduced-motion setting.

## Tech

Plain HTML, CSS and JavaScript with no build step or dependencies (fonts load from Google Fonts).

- `index.html`: page structure and the version switch
- `styles.css`: styles
- `app.js`: flow, screens and interactions

To run it locally, open `index.html` in a browser.

## Publish with GitHub Pages

1. Create a new public repository on GitHub and upload these files to the root (Add file → Upload files).
2. Go to Settings → Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute or two, the site appears at `https://<your-username>.github.io/<repo-name>/`.
