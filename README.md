# christmas-maze-website
Christmas maze game for browser.

Guide a Christmas character through each maze, collect every item to unlock the door, and reach the
Christmas tree, while avoiding the enemies along the way.

## Status
In development: Phase 4 of 6 is done (level 1 can be played from the title screen to the win screen, without enemies yet). See the docs:
- [docs/SPEC.md](docs/SPEC.md): game specification
- [docs/PLAN.md](docs/PLAN.md): build plan and phases

## Running
Plain HTML, CSS, and JavaScript, with no build step. Serve the folder and open it in a browser:

```sh
python3 -m http.server
# then visit http://localhost:8000
# maze logic tests: http://localhost:8000/tests/maze.test.html
```
