#!/usr/bin/env node

const cdk = require('aws-cdk-lib');
const { UrlShortnerStack } = require('../lib/url_shortner-stack');

const app = new cdk.App();
new UrlShortnerStack(app, 'UrlShortnerStack');
