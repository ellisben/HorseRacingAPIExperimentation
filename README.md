# Horse Racing Results Visualisation

A small web project that displays UK and Ireland horse-racing results from the Horse Racing API on RapidAPI. Choose a race to see its top five runners animate across a race track and view the winner's details.

![Horse Racing API Experimentation](horseracing.png)

## How it works

- The race selector provides five race IDs.
- `script.js` requests each race from the RapidAPI endpoint and sorts runners by finishing position.
- The first five runners are displayed on the track; the winner's horse, age, jockey, trainer, and form are shown below.
- Horse images and page styling are loaded from `assets/` and `style.css`.

## Run locally

Generate an API key at RapidAPI and fill in script.js const APIKey.

Serve the project directory with a local web server, then open the address it prints:

```bash
python3 -m http.server 8000
```


## Built with

- HTML
- CSS
- JavaScript
- Horse Racing API on RapidAPI

## Documentation

[Download the PDF](BackendDev.pdf) 