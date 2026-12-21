# Stefan, personal website

A one-page portfolio site in plain HTML, CSS and JavaScript, served with Vite.

## Files
- `index.html`: page content (hero, work, how I work, services, contact)
- `styles.css`: all styling (colours are the variables at the top)
- `script.js`: the project cards, steps and services lists, plus the calendar in the hero drawing

## Run it
The first time, install the dev server:

```
npm install
```

Then start it (it opens the site in your browser and reloads when you save):

```
npm run dev
```

`npm run build` makes a ready-to-upload copy in `dist/`, and `npm run preview` serves that copy.

## Still to fill in
- Real email and phone in the contact section (`index.html`, search for `example.com`)
- Projects: edit the `projects` array in `script.js`
