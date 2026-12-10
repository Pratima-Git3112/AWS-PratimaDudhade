# AWS Deployment Assignment

This project demonstrates three methods of deploying a Flask backend and Express frontend on AWS.

## Project Structure

- `backend/` - Flask backend source code and requirements.
- `frontend/` - Express frontend source code and public files.
- `deployment/` - Deployment-related folders.
- `screenshots/` - Screenshots of all three deployment tasks.
- `documentation/` - Detailed deployment documentation for each task.

## Task 1: Single EC2 Deployment

Deployed the Flask backend and Express frontend on one AWS EC2 instance.

Application URL: http://13.206.80.61:3000

## Task 2: Separate EC2 Deployment

Deployed the Flask backend and Express frontend on two separate EC2 instances, with private communication between them.

Application URL: http://3.110.160.53:3000

## Task 3: Docker, ECR and ECS Deployment

Containerized the Flask backend and Express frontend using Docker, pushed images to Amazon ECR, and deployed them using Amazon ECS with Fargate.

Application URL: http://13.235.104.109:3000/

## Documentation

Detailed step-by-step deployment procedures, configurations, commands, and screenshots are available in the `documentation/` and `screenshots/` folders.

## GitHub Repository

https://github.com/Pratima-Git3112/AWS-PratimaDudhade

## Note

The application URLs use public IP addresses and may become unavailable if the corresponding AWS resources are stopped, changed, or deleted.
