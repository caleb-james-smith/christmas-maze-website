# christmas-maze-website
Christmas maze game for browser.

Guide a Christmas character through each maze, collect every item to unlock the door, and reach the
Christmas tree, while avoiding the enemies along the way.

## Status
In development: Phase 1 of 6 is done (the page draws the level 1 maze). See the docs:
- [docs/SPEC.md](docs/SPEC.md): game specification
- [docs/PLAN.md](docs/PLAN.md): build plan and phases

## Running
Plain HTML, CSS, and JavaScript, with no build step. Serve the folder and open it in a browser:

```sh
python3 -m http.server
# then visit http://localhost:8000
# maze logic tests: http://localhost:8000/tests/maze.test.html
```
