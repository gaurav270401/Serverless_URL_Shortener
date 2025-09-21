# AWS Serverless URL Shortener 🚀

This project is a serverless URL shortener built using AWS CDK.

## Tech Stack
- AWS CDK (Infrastructure as Code)
- AWS Lambda (backend compute)
- DynamoDB (database for URLs with TTL expiry)
- API Gateway (REST endpoints)

## Features
- Shorten a given URL and store it in DynamoDB
- Retrieve original URL by short ID
- TTL support (automatic expiration of URLs)

## API Endpoints
- POST `/create` → create short URL
- GET `/{shortId}` → redirect to original URL

## How to Deploy
```bash
cdk synth
cdk deploy
