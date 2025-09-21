const crypto = require('crypto');
const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.TABLE_NAME;

exports.createShortenUrlHandler = async (event) => {
  const body = JSON.parse(event.body);
  const originalUrl = body.url;

  // Generate 6-char random string
  const shortId = crypto.randomBytes(3).toString('hex');

  // Set TTL to 7 days
  const ttl = Math.floor(Date.now() / 1000) + 7*24*60*60;

  // Store in DynamoDB
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: { id: shortId, originalUrl, expiry: ttl }
  }).promise();

  return {
    statusCode: 200,
    body: JSON.stringify({ shortId, originalUrl }),
  };
};
