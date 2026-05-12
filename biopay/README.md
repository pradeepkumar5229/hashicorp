# BioPay - Fintech Mobile App

BioPay is a modular fintech starter app with:
- **Frontend**: React Native (Expo)
- **Backend**: Node.js + Express + JWT
- **Database**: SQLite (`Users`, `Wallets`, `Transactions`, `Loans`)
- **Payments**: Razorpay integration wrapper for UPI-ready transaction flow

## Architecture

```
biopay/
  backend/
    src/
      modules/
        auth/
        wallet/
        loan/
      middleware/
      config/
      docs/
  frontend/
    src/
      screens/
      api/
      context/
      components/
```

## Backend Setup

```bash
cd biopay/backend
npm install
cp .env.example .env
npm run dev
```

Server runs on `http://localhost:4000` by default.

API documentation: `backend/src/docs/api.md`

## Frontend Setup

```bash
cd biopay/frontend
npm install
# set API host if needed
export EXPO_PUBLIC_API_BASE_URL=http://localhost:4000
npm start
```

## Implemented API Endpoints

- `POST /register`
- `POST /login`
- `GET /wallet/balance`
- `POST /wallet/send`
- `GET /wallet/transactions`
- `POST /loan/create`
- `POST /loan/accept`

## Razorpay Notes

`wallet/razorpayService.js` uses Razorpay order creation when `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are configured. If unavailable, it returns a mock provider reference for local development.

## Error Handling

All errors follow a common JSON envelope:

```json
{
  "error": {
    "message": "...",
    "statusCode": 400
  }
}
```
