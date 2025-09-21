const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.TABLE_NAME;

exports.getShortenUrlHandler = async (event) => {
  const shortId = event.pathParameters.shortId;

  // Lookup in DynamoDB
  const result = await dynamo.get({
    TableName: TABLE_NAME,
    Key: { id: shortId }
  }).promise();

  if (!result.Item) {
    return {
      statusCode: 404,
      body: JSON.stringify({ message: 'Short URL not found' })
    };
  }

  const originalUrl = result.Item.originalUrl;

  // Redirect to original URL
  return {
    statusCode: 302,
    headers: {
      Location: originalUrl
    }
  };
};
