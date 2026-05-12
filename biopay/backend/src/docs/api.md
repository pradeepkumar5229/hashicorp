# BioPay API Documentation

## Authentication
All protected routes expect:

`Authorization: Bearer <jwt_token>`

---

## POST /register
Create a new user and wallet.

Body:
```json
{
  "fullName": "Asha Singh",
  "email": "asha@example.com",
  "upiId": "asha@okaxis",
  "password": "Pass@123"
}
```

## POST /login
Authenticate existing user.

Body:
```json
{
  "email": "asha@example.com",
  "password": "Pass@123"
}
```

## GET /wallet/balance
Returns wallet balance for authenticated user.

## POST /wallet/send
Send wallet funds via UPI.

Body:
```json
{
  "receiverUpiId": "rahul@okhdfcbank",
  "amount": 250,
  "note": "Dinner split"
}
```

## GET /wallet/transactions
Returns transaction history (sent and received).

## POST /loan/create
Create promissory note request.

Body:
```json
{
  "borrowerUpiId": "rahul@okhdfcbank",
  "amount": 1200,
  "purpose": "Short-term loan",
  "terms": "Repay in 30 days"
}
```

## POST /loan/accept
Borrower accepts promissory note.

Body:
```json
{
  "loanId": "<uuid>"
}
```

## Error Envelope
```json
{
  "error": {
    "message": "Human-readable error message",
    "statusCode": 400
  }
}
```
