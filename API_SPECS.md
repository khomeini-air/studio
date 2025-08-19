# Backend API Specification

This document outlines the JSON response formats expected by the ConcertConnect frontend application.

## 1. List All Concerts

- **Endpoint:** `GET /concerts`
- **Description:** Retrieves a list of all available concerts.
- **Success Response:** `200 OK`
- **Body:** A JSON array of concert objects.

### Concert Object Structure

```json
{
  "id": "string",
  "artist": "string",
  "date": "string (ISO 8601 format, e.g., '2024-09-15T20:00:00Z')",
  "location": "string",
  "venue": "string",
  "price": "number",
  "capacity": "number",
  "seatsRemaining": "number",
  "imageUrl": "string (URL to an image)",
  "imageHint": "string (one or two keywords for AI image search hints)"
}
```

### Example Response

```json
[
  {
    "id": "1",
    "artist": "The Lumineers",
    "date": "2024-10-26T19:00:00Z",
    "location": "New York, NY",
    "venue": "Madison Square Garden",
    "price": 75.00,
    "capacity": 20000,
    "seatsRemaining": 5000,
    "imageUrl": "https://placehold.co/600x400.png",
    "imageHint": "folk band"
  }
]
```

## 2. Book a Ticket

- **Endpoint:** `POST /user/{user-id}/concert/book`
- **Description:** Books a ticket for a specific concert for a given user.
- **Request Body:**
  ```json
  {
    "concertId": "string"
  }
  ```

### Success Response

- **Status Code:** `200 OK` or `204 No Content`
- **Body:** Can be empty. The frontend only checks for a successful status code.

### Error Response

- **Status Code:** `4xx` (e.g., `400 Bad Request`, `404 Not Found`, `409 Conflict`)
- **Body:** A JSON object with a `message` property.

#### Example Error Body

```json
{
  "message": "Sorry, this concert is already sold out."
}
```
