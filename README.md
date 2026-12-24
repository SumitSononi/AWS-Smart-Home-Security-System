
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
![Amazon S3 Bucket](/s3-bucket.png)

### 2. AWS Lambda – Serverless Processing
### AWS Lambda Function – Screenshot 1
![AWS Lambda Function 1](/lambda-function%201.png)

### AWS Lambda Function – Screenshot 2
![AWS Lambda Function 2](/lambda-function%202.png)

### 3. Amazon Rekognition – Face Recognition
![Amazon Rekognition Collection](/rekognition-collection.png)

### 4. Amazon DynamoDB – Visitor Information
![Amazon DynamoDB Table](/dynamodb-table.png)

### 5. Amazon SNS – Security Notifications
![Amazon SNS Notification](/sns-notification.png)

### 6. AWS IAM – Access Management
![AWS IAM Role](/iam-role.png)

### 7. S3 Event Trigger – Automation
![S3 Lambda Trigger](/s3-lambda-trigger.png)


## Project Workflow

1. A visitor image is uploaded to the Amazon S3 bucket.
2. The S3 event notification triggers an AWS Lambda function.
3. Lambda processes the uploaded image and invokes Amazon Rekognition.
4. Rekognition compares the detected face against the existing face collection.
5. The application checks the visitor information using Amazon DynamoDB.
6. Based on the comparison result, the application identifies the visitor according to the implemented matching logic.
7. Amazon SNS sends an alert when an unauthorized visitor is detected.

## Architecture Diagram

![AWS Smart Home Security Architecture](/aws-architecture.png)

Key Features

Automated visitor image processing.

Face comparison using Amazon Rekognition.

Event-driven execution with AWS Lambda.

Visitor information management.

Automated security notifications.

Serverless cloud architecture.


## Implementation Details

### Amazon S3
Configured an S3 bucket to store visitor images and initiate event-driven processing.

### AWS Lambda
Developed Lambda functions to coordinate image processing and integrate AWS services.

### Amazon Rekognition
Used Rekognition Face Collection functionality to compare visitor faces with previously indexed faces.

### Amazon DynamoDB
Used DynamoDB to store and retrieve visitor-related information.

### Amazon SNS
Configured notification functionality to send security alerts.

### AWS IAM
Configured appropriate permissions for communication between AWS services.

## Project Outcome

Successfully developed an AWS-based smart home security workflow integrating cloud storage, serverless computing, facial analysis, database management and automated notifications.

The project demonstrates practical knowledge of AWS serverless architecture, event-driven processing and cloud service integration.

## Future Enhancements

- Add a web-based security monitoring dashboard.
- Implement visitor activity history.
- Improve notification customization.
- Add additional security and monitoring features.

## Author
**Project Developer:** [Sumit Sononi]

**Project Year:** 2025

**Cloud Platform:** Amazon Web Services (AWS)
