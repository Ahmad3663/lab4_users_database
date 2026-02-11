# COMP 3133 - Lab 04 (Mongoose Validation)

## Run
1) Install:
```bash
npm install
```

2) Create `.env` (copy from `.env.example`) and set:
- `MONGODB_URI`
- `PORT` (optional, default 8081)

3) Start server:
```bash
npm start
```

API:
- POST http://localhost:8081/users

## Seed with provided JSON
Copy `UsersData.json` into this project folder (already included in this submission) then run:
```bash
npm run seed
```

## Postman screenshots (for submission)
Test validation errors (username length, invalid email, duplicate email, invalid city, invalid zipcode, invalid phone, invalid website URL).
Put screenshots into a Word document (do not include screenshots in the project zip).
