# PeopleSpa

Single Page Application (Angular 7) to manage a list of people using the REST API:

`http://localhost:3000/person/`

This project was generated with Angular CLI `7.3.10`.

## Prerequisites

- Node.js + npm
- REST API running locally at `http://localhost:3000`

## Setup

From this folder (`people-spa`):

- `npm install`

## Run (development)

- Start the backend API (your server)
- Start Angular:
  - `npm start`
- Open:
  - `http://localhost:4200/`

## Views / Routes

- List all people
  - `GET /person`
  - UI: `http://localhost:4200/people`

- Edit a person
  - `GET /person/:id` (if supported by backend)
  - `PUT /person/:id`
  - UI: `http://localhost:4200/people/<_id>/edit`

- Delete a person
  - `DELETE /person/:id`
  - UI: `http://localhost:4200/people/<_id>/delete`

Note: The identifier field is `_id`.

## API configuration

The API base URL is configured in:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

`apiBaseUrl: 'http://localhost:3000/person/'`

## Troubleshooting

### Node 17+ / Node 20 build error (OpenSSL)

Angular 7 uses an older Webpack version which can fail on newer Node versions with:

`ERR_OSSL_EVP_UNSUPPORTED`

This project includes a Windows-compatible workaround in `package.json` scripts:

`set NODE_OPTIONS=--openssl-legacy-provider && ...`

If you change scripts, keep that workaround or use an older Node (Node 10/12 was typical for Angular 7).

### 404 on `GET /person/:id`

If your backend does not implement `GET /person/:id`, the Edit/Delete pages may fail to load person details.
In that case, ensure your backend supports it, or adjust the frontend to load the person from the list endpoint.
