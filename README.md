# Volgistics API Proxy

A lightweight proxy for the Volgistics API, using the [volgistics-api-client](https://github.com/pooh-bear/volgistics-api-client) library. Securely proxies and abstracts the API for a single VicNet organization for use in other applications.

## Installation

### Docker
1. Clone the repository:

```bash
git clone https://github.com/pooh-bear/volgistics-api-proxy.git
cd volgistics-api-proxy
```

2. Add your environment variables to the `.env` file, or set them in the Docker Compose file:
```
AUTH_EMAIL=[Volgistics user email]
AUTH_PASSWORD=*** user password]
ORG_ID=[Volgistics organization ID, identifiable in the VicNet URL]
API_KEY=[X-API-Key header value, see volgistics-api-client README]
APP_API_KEY=*** secure API key of your choosing]
```

3. Run the server:
```bash
docker compose up -d
```

The server will be available at `http://localhost:13000`.


### Manually

1. Clone and install dependencies:
```bash
git clone https://github.com/pooh-bear/volgistics-api-proxy.git
cd volgistics-api-proxy
yarn
```

2. Create a `.env` file with the following variables:
```
AUTH_EMAIL=[Volgistics user email]
AUTH_PASSWORD=*** user password]
ORG_ID=[Volgistics organization ID, identifiable in the VicNet URL]
API_KEY=[X-API-Key header value from the Volgistics Angular app]
APP_API_KEY=*** secure API key of your choosing]
PORT=[Port to run the server on, defaults to 3000]
```

3. Run the server:
```bash
yarn start
```

## Usage

All endpoints require the `Authorization: Bearer $APP_API_KEY` header.

### Get Schedule

```bash
curl -H "Authorization: Bearer $APP_API_KEY" http://localhost:3000/schedule
```

### Get Schedule with Prefix

```bash
curl -H "Authorization: Bearer $APP_API_KEY" http://localhost:3000/schedule?prefix=Volunteer%20Services
```

### Add a Shift

```bash
curl -X POST http://localhost:3000/schedule \
  -H "Authorization: Bearer $APP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "jobNum": 123,
    "slotNum": 456,
    "from": "2025-01-01T09:00:00.000-05:00",
    "to": "2025-01-01T12:00:00.000-05:00",
    "slotNumbers": [456]
  }'
```

### Remove a Shift

```bash
curl -X DELETE http://localhost:3000/schedule \
  -H "Authorization: Bearer $APP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2025-01-01T09:00:00.000-05:00",
    "fillNumbers": [123456]
  }'
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/schedule` | Retrieve schedule entries (optional `?prefix=` filter) |
| `POST` | `/schedule` | Sign up for an open shift |
| `DELETE` | `/schedule` | Remove a scheduled shift |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `AUTH_EMAIL` | Yes | Volgistics user email |
| `AUTH_PASSWORD` | Yes | Volgistics user password |
| `ORG_ID` | Yes | Organization ID from the VicNet URL |
| `API_KEY` | Yes | X-API-Key header value for the Volgistics API |
| `APP_API_KEY` | Yes | Your own secure API key for authenticating with this proxy |
| `PORT` | No | Port to run the server on (defaults to 3000) |

## Health Check

```bash
curl http://localhost:3000/
# => { "up": true, "orgId": "1234", "hasApiKey": true }
```

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact
GitHub [@pooh-bear](https://github.com/pooh-bear)

## Disclaimer
This API client is a user-maintained project and is in no way affiliated with Volgistics. 
Usage of this client is subject to Volgistics' [Terms of Use](https://www.volgistics.com/terms.htm). 
No warranties are implied or given. Use at your own risk.

---

*Note: This project and its commits are primarily engineered by pooh-bear/Gabe's AI coding assistant, Frisk.*  
*Stay determined.* 💖
