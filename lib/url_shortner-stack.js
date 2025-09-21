const { Stack, Duration } = require('aws-cdk-lib');
const lambda = require('aws-cdk-lib/aws-lambda');
const apiGateway = require('aws-cdk-lib/aws-apigateway')
const dynamoDB = require('aws-cdk-lib/aws-dynamodb')

class UrlShortnerStack extends Stack {
  /**
   *
   * @param {Construct} scope
   * @param {string} id
   * @param {StackProps=} props
   */
  constructor(scope, id, props) {
    super(scope, id, props);


	const urlsDB = new dynamoDB.Table(this,'urlsDB',{
		tableName:"urlsDB",
		partitionKey:{
			name:'id',
			type:dynamoDB.AttributeType.STRING
		},
		billingMode: dynamoDB.BillingMode.PAY_PER_REQUEST,
		timeToLiveAttribute:'expiry'
	});

	const makeUrlShorten = new lambda.Function(this,'shortenUrlLambdaFunction',{
		functionName:"makeShortenUrlLambdaFunction",
		runtime:lambda.Runtime.NODEJS_22_X,
		handler:'createShortenUrl.createShortenUrlHandler',
		code: lambda.Code.fromAsset('lambda'),
		environment: {
			TABLE_NAME: urlsDB.tableName,
		},
	});

	const getShortenUrl = new lambda.Function(this,'getShortenUrlLambdaFunction',{
		functionName:"getShortenUrlLambdaFunction",
		runtime:lambda.Runtime.NODEJS_22_X,
		handler:'getShortenUrl.getShortenUrlHandler',
		code: lambda.Code.fromAsset('lambda'),
		environment: {
			TABLE_NAME: urlsDB.tableName,
		},
	});

	urlsDB.grantReadWriteData(makeUrlShorten);
	urlsDB.grantReadWriteData(getShortenUrl);


	const shortenUrlApi = new apiGateway.RestApi(this,'ShortenUrlApi',{
		restApiName:'ShortenUrlApi'
	});

	const createResource = shortenUrlApi.root.addResource('create');
	createResource.addMethod('POST',new apiGateway.LambdaIntegration(makeUrlShorten));


	const getResource = shortenUrlApi.root.addResource('{shortId}');
	getResource.addMethod('GET',new apiGateway.LambdaIntegration(getShortenUrl));


  }
}

module.exports = { UrlShortnerStack }
