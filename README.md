# AWS-Smart-Home-Security-System
# AWS Smart Home Security System

## Project Overview
An intelligent home security solution developed using AWS cloud services to identify visitors and send automated security alerts.

## Technologies Used
- Amazon S3
- AWS Lambda
- Amazon Rekognition
- Amazon DynamoDB
- Amazon SNS
- AWS IAM

## Project Workflow
1. Visitor images are uploaded to Amazon S3.
2. S3 triggers an AWS Lambda function.
3. Lambda invokes Amazon Rekognition for face analysis.
4. Visitor information is compared against known facial records.
5. DynamoDB stores relevant visitor information.
6. Amazon SNS sends SMS and email notifications when an unauthorized visitor is detected.

## Key Features
- Automated visitor image processing.
- Face detection and comparison.
- Event-driven Lambda execution.
- Visitor data management.
- Automated security notifications.
- Serverless cloud architecture.

## AWS Services and Their Roles

| AWS Service | Purpose |
|---|---|
| S3 | Image storage |
| Lambda | Backend processing |
| Rekognition | Face analysis |
| DynamoDB | Data storage |
| SNS | Notifications |
| IAM | Access management |

## Project Benefits
- Automated visitor monitoring.
- Reduced manual security monitoring.
- Scalable cloud architecture.
- Event-driven serverless processing.

## Project Details
- **Project:** AWS Smart Home Security System
- **Platform:** Amazon Web Services
- **Year:** 2025
