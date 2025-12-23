# TicketBoss - Event Ticketing API

TicketBoss is a simple yet robust system to book seats for tech events. It ensures that we never sell more than 500 seats and implements optimistic locking to handle concurrent reservation requests safely.

## Setup Instructions

### Prerequisites
- Node.js 
- MongoDB 
- npm

### Installation

1. **Clone/Navigate to the project directory:**
   ```bash
   cd TicketBoss
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory with the following variables:
   ```
   PORT=8080
   MONGODB_URL='your_mongodb_url'
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   The server will start on `http://localhost:8080` and automatically create the default event with 500 available seats.


## API Documentation

### Base URL
```
http://localhost:8080/api
```

### 1. Reserve Seats
**Endpoint:** `POST /reservation`

**Request Body:**
```json
{
  "partnerId": "partner-123",
  "seats": 5
}
```

**Success Response (201 Created):**
```json
{
  "reservationId": "5481f77bcfhdsbf48799439011",
  "allocatedSeats": 5,
  "status": "Confirmed"
}
```

### 2. Get Event Details
**Endpoint:** `GET /reservation`

**Request Body:** None

**Success Response (200 OK):**
```json
[
  {
    "eventId": "node-meetup-2025",
    "eventName": "Node.js Meet-up",
    "totalSeats": 500,
    "availableSeats": 495,
    "version": 1
  }
]
```

### 3. Cancel Reservation
**Endpoint:** `DELETE /reservation/:reservationId`

**Success Response (204 No Content):**
```json
{ "message": "Seat is cancelled" }
```

## Technical Decisions

### Architecture
- **Framework:** Express.js for lightweight and efficient API handling
- **Pattern:** MVC (Model-View-Controller) architecture with separation of concerns
  - **Models:** Database schemas using Mongoose
  - **Controllers:** Business logic for handling requests
  - **Routes:** API endpoint definitions

### Storage Method
- **Database:** MongoDB with Mongoose ODM
- **Collections:**
  - **Events:** Stores event details (seats, availability)
  - **Reservations:** Stores booking records linked to partners

### Concurrency Handling
- **Optimistic Locking:** Uses a `version` field on the Event model to prevent race conditions
  - When a seat is reserved, the version is incremented
  - Update only succeeds if the version matches, preventing double-booking in concurrent scenarios
  - If another request modifies the event, the update fails safely

### Key Assumptions
1. **Single Event:** The system is designed for a single event ("node-meetup-2025") with 500 total seats
2. **Seat Limits:** Partners can reserve between 1-10 seats per request
3. **Partner IDs:** Partners are identified by unique string IDs
4. **Permanent Deletion:** Canceling a reservation permanently removes it from the database
5. **No Authentication:** The API assumes trusted partners; no authentication/authorization implemented
6. **No Email Notifications:** Reservations are confirmed instantly without external notifications

### Dependencies
- **express:** Web framework for routing and middleware
- **mongoose:** MongoDB object modeling
- **dotenv:** Environment variable management
- **nodemon:** Development tool for auto-restarting the server