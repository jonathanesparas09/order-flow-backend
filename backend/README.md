# Order Application Backend

A Node.js/Express API for processing and managing orders with validation and structured responses.

## Features

- **Order Processing**: Validate and process customer orders with item pricing
- **Input Validation**: Comprehensive validation for order requests
- **Structured Responses**: Consistent API response format
- **Error Handling**: Proper error codes and messages
- **Unit Testing**: Full test coverage for services and controllers

## API Endpoints

### POST /orders

Submit a new order for processing.

**Request Body:**

```json
{
  "items": [
    {
      "id": "item_1",
      "quantity": 2
    }
  ],
  "customer": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Success Response (201):**

```json
{
  "orderId": "ord_1234567890",
  "status": "CONFIRMED",
  "total": 4200
}
```

**Error Response (400):**

```json
{
  "status": "REJECTED",
  "reason": "ORDER_TOTAL_TOO_HIGH",
  "orderId": "ord_1234567890"
}
```

## Business Rules

- **Item Validation**: All items must have valid IDs and positive quantities
- **Customer Validation**: Name and email are required
- **Quantity Limits**: Individual item quantities cannot exceed the configured maximum
- **Order Total**: Total order amount cannot exceed the configured maximum
- **Unknown Items**: Orders with unknown item IDs are rejected

## Configuration

The application uses a `config` directory with the following settings:

- `default.json`: General application settings including limits

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Testing

```bash
npm run test
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── middlewares/     # Express middleware
│   ├── models/         # TypeScript interfaces
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   ├── app.ts          # Express app setup
│   └── index.ts        # Application entry point
├── tests/              # Unit tests
├── config/             # Configuration files
└── package.json
```

## Technologies

- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type-safe JavaScript
- **Mocha & Chai** - Testing framework
- **Sinon** - Test doubles
- **ts-node-dev** - Development server
