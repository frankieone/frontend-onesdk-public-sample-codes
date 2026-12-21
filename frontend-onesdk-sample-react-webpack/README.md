# Initialize the project

This sample builds with plain webpack 5 (see `webpack.config.js`). It used to use `react-scripts`
(Create React App), which is no longer maintained and pinned build tools with known vulnerabilities.
The commands and `REACT_APP_*` variables work as before.

> [!WARNING]
> **Local development only: never put your API key in a browser or app.**
> This sample creates the OneSDK session in the browser with your API key so it can run without a backend.
> Anyone who opens a page built this way can read the key and use your account.
> In production, create the individual and the OneSDK session on your server (with the entity's `entityId`)
> and pass only the session token to the browser. See [Production integration](../README.md#production-integration-create-the-session-on-your-server).

<!-- onesdk-key-warning -->

# .ENV credential

create <code>.env</code> file in the root directory of the repo
and copy env.example content into the file
fill out the required credentials with the credentials acquired from frankie one

# Start the project

to start the project in dev mode (http://localhost:3000)
<code>npm start</code>

to build for production into `build/` and serve it
<code>npm run build</code>
<code>npx serve -s build</code>

Environment variables: only variables whose names start with `REACT_APP_` reach the app, read from the
shell or from `.env.<mode>.local`, `.env.local`, `.env.<mode>` and `.env` (first match wins; `<mode>` is
`development` for `npm start` and `production` for `npm run build`), as with Create React App. Set
`PUBLIC_URL` to serve the build from a sub-path. Node.js 22.12 or later is required (sanitize-html, pulled in by the OneSDK, needs it).

## Package manager

The `npm` commands above are for you, and so is `npm install` if you copy this sample into your own project; leave out the `packageManager` field of `package.json` when you do. Contributors to this repository use pnpm 11 (Node 22.13 or later; `brew install pnpm` or `npm install -g pnpm@11.28.13`): `pnpm install`, then `pnpm run <script>`. See the [repository README](../README.md#package-managers).
