The project structure of this project is following the https://github.com/alan2207/bulletproof-react, with slight modification. Here will be listed some of modification and opinion about the project structure.

## Routes

- routes component defined inside `src/app/routes`. nested routes are inside folders with the folder name as first path, and the file inside it as second and more path.
- in `app` folder, neste dlayout has root, while in auth not. this due to dahboard layout is preferrably to not have multiple instance, since it will contain sidebar. while auth doesnt matter.
