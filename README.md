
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



## AWS Implementation Screenshots

### 1. Amazon S3 – Image Storage
![Amazon S3 Bucket](screenshots/s3-bucket.png)

### 2. AWS Lambda – Serverless Processing
![AWS Lambda Function](screenshots/lambda-function.png)

### 3. Amazon Rekognition – Face Recognition
![Amazon Rekognition Collection](screenshots/rekognition-collection.png)

### 4. Amazon DynamoDB – Visitor Information
![Amazon DynamoDB Table](screenshots/dynamodb-table.png)

### 5. Amazon SNS – Security Notifications
![Amazon SNS Notification](screenshots/sns-notification.png)

### 6. AWS IAM – Access Management
![AWS IAM Role](screenshots/iam-role.png)

### 7. S3 Event Trigger – Automation
![S3 Lambda Trigger](screenshots/s3-lambda-trigger.png)
