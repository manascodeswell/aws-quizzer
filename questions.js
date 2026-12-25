/*
 * 20 Easy AWS & Cloud Computing Quiz Questions
 * Designed for college student / beginner AWS Community Day interactive sessions.
 */
window.AWS_QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Cloud Basics",
    question: "What does AWS stand for?",
    options: [
      "Amazon Web Services",
      "Advanced Web Storage",
      "Automated Window Servers",
      "Amazon Wireless Systems"
    ],
    answer: 0,
    explanation: "AWS stands for Amazon Web Services, Amazon's comprehensive cloud computing platform launched in 2006."
  },
  {
    id: 2,
    category: "Cloud Basics",
    question: "Which statement best describes cloud computing?",
    options: [
      "Storing files only on a USB flash drive",
      "Renting computing power, storage, and services over the internet on demand",
      "Buying your own physical server rack for a home office",
      "Using software only when completely offline"
    ],
    answer: 1,
    explanation: "Cloud computing gives you on-demand access to servers, storage, databases, and apps over the internet instead of owning hardware."
  },
  {
    id: 3,
    category: "Storage",
    question: "Which AWS service is primarily used to store files like images, videos, documents, and backups?",
    options: [
      "Amazon EC2",
      "AWS IAM",
      "Amazon S3",
      "Amazon VPC"
    ],
    answer: 2,
    explanation: "Amazon S3 (Simple Storage Service) is object storage built to store and retrieve any amount of data from anywhere."
  },
  {
    id: 4,
    category: "Compute",
    question: "What does Amazon EC2 provide?",
    options: [
      "Domain name registration",
      "Email newsletter campaigns",
      "A physical laptop shipped to your house",
      "Resizable virtual servers in the cloud"
    ],
    answer: 3,
    explanation: "Amazon EC2 (Elastic Compute Cloud) lets you launch virtual machines (instances) in the cloud in minutes."
  },
  {
    id: 5,
    category: "Compute",
    question: "Which AWS service lets you run code without provisioning or managing servers?",
    options: [
      "AWS Lambda",
      "Amazon EBS",
      "Amazon Route 53",
      "AWS Snowball"
    ],
    answer: 0,
    explanation: "AWS Lambda is a serverless compute service that runs your code automatically in response to events and charges only for compute time used."
  },
  {
    id: 6,
    category: "Security",
    question: "Which AWS service is used to manage users, groups, roles, and access permissions?",
    options: [
      "Amazon CloudFront",
      "AWS IAM",
      "Amazon RDS",
      "AWS Glue"
    ],
    answer: 1,
    explanation: "AWS IAM (Identity and Access Management) helps you securely control who can access your AWS resources and what actions they can take."
  },
  {
    id: 7,
    category: "Infrastructure",
    question: "In AWS, what is a Region?",
    options: [
      "A single Wi-Fi router inside a building",
      "A billing invoice sent every month",
      "A geographical area around the world that contains multiple data centers",
      "A type of programming language"
    ],
    answer: 2,
    explanation: "An AWS Region is a physical location in the world (such as Mumbai, Tokyo, or Northern Virginia) where AWS clusters data centers."
  },
  {
    id: 8,
    category: "Infrastructure",
    question: "What is an Availability Zone (AZ) in AWS?",
    options: [
      "A discount coupon for AWS training exams",
      "A mobile app for checking AWS news",
      "A list of supported web browsers",
      "One or more isolated data centers in a Region with redundant power"
    ],
    answer: 3,
    explanation: "Availability Zones are physically separated data centers within a Region, helping you build highly available apps."
  },
  {
    id: 9,
    category: "Security",
    question: "Under the AWS Shared Responsibility Model, who is responsible for securing the physical data centers?",
    options: [
      "AWS",
      "Every individual student user",
      "Your internet service provider",
      "No one"
    ],
    answer: 0,
    explanation: "AWS handles security OF the cloud (physical data centers, hardware, and global network). Customers handle security IN the cloud (data, passwords, permissions)."
  },
  {
    id: 10,
    category: "Pricing",
    question: "What does AWS's 'pay-as-you-go' pricing model mean?",
    options: [
      "You must sign a 10-year hardware contract",
      "You pay only for the cloud resources you actually use",
      "Every AWS service costs a flat $500 per month",
      "You pay for servers even after deleting them"
    ],
    answer: 1,
    explanation: "Pay-as-you-go pricing lets you scale resources up or down and pay only for what you consume, with no large upfront hardware purchase."
  },
  {
    id: 11,
    category: "Databases",
    question: "Which AWS service is a fast, fully managed NoSQL key-value database?",
    options: [
      "Amazon EC2",
      "Amazon S3",
      "Amazon DynamoDB",
      "Amazon CloudWatch"
    ],
    answer: 2,
    explanation: "Amazon DynamoDB is a serverless NoSQL database designed for single-digit millisecond performance at any scale."
  },
  {
    id: 12,
    category: "Databases",
    question: "Which AWS service makes it easy to set up and run relational databases like MySQL or PostgreSQL?",
    options: [
      "Amazon Rekognition",
      "Amazon SNS",
      "AWS Amplify",
      "Amazon RDS"
    ],
    answer: 3,
    explanation: "Amazon RDS (Relational Database Service) automates tasks like backups, patching, and scaling for popular SQL databases."
  },
  {
    id: 13,
    category: "Networking",
    question: "What does VPC stand for in AWS?",
    options: [
      "Virtual Private Cloud",
      "Verified Public Computer",
      "Visual Processing Console",
      "Variable Power Cluster"
    ],
    answer: 0,
    explanation: "Amazon VPC (Virtual Private Cloud) lets you launch AWS resources inside your own logically isolated virtual network."
  },
  {
    id: 14,
    category: "Networking",
    question: "Which AWS service delivers websites, images, and videos faster to users around the world using edge locations?",
    options: [
      "AWS CloudTrail",
      "Amazon CloudFront",
      "Amazon Athena",
      "AWS Budgets"
    ],
    answer: 1,
    explanation: "Amazon CloudFront is a Content Delivery Network (CDN) that caches content closer to users to reduce latency."
  },
  {
    id: 15,
    category: "Pricing",
    question: "Which free AWS tool helps you estimate the monthly cost of AWS services before you build?",
    options: [
      "Amazon Polly",
      "AWS CodeCommit",
      "AWS Pricing Calculator",
      "Amazon Inspector"
    ],
    answer: 2,
    explanation: "The AWS Pricing Calculator lets you model your architecture and estimate expected monthly costs before deploying."
  },
  {
    id: 16,
    category: "Compute",
    question: "Which AWS feature automatically adds or removes EC2 servers based on traffic demand?",
    options: [
      "Amazon S3 Versioning",
      "AWS IAM Policies",
      "Amazon Glacier",
      "Amazon EC2 Auto Scaling"
    ],
    answer: 3,
    explanation: "EC2 Auto Scaling keeps your app responsive during traffic spikes and saves money when traffic drops."
  },
  {
    id: 17,
    category: "Networking",
    question: "Which AWS service handles domain name registration and DNS routing (translating domain names to IP addresses)?",
    options: [
      "Amazon Route 53",
      "Amazon EFS",
      "AWS Secrets Manager",
      "Amazon Cognito"
    ],
    answer: 0,
    explanation: "Amazon Route 53 is a scalable Domain Name System (DNS) web service — named after TCP/UDP port 53 used by DNS."
  },
  {
    id: 18,
    category: "Monitoring",
    question: "What is the main purpose of Amazon CloudWatch?",
    options: [
      "Designing mobile UI wireframes",
      "Monitoring metrics, collecting logs, and triggering alarms",
      "Hosting WordPress blogs directly",
      "Translating text between languages"
    ],
    answer: 1,
    explanation: "Amazon CloudWatch observes your AWS resources and apps by tracking performance metrics, logs, and automated alarms."
  },
  {
    id: 19,
    category: "Storage",
    question: "Which AWS service lets you host a simple static website (HTML, CSS, and JavaScript) directly at very low cost?",
    options: [
      "Amazon SQS",
      "Amazon RDS",
      "Amazon S3",
      "AWS Direct Connect"
    ],
    answer: 2,
    explanation: "Amazon S3 supports static website hosting directly from a bucket — ideal for portfolios, event pages, and student demos."
  },
  {
    id: 20,
    category: "Cloud Basics",
    question: "What is it called when an organization combines its own on-premises servers with a public cloud like AWS?",
    options: [
      "Offline cloud",
      "Local-only hosting",
      "Single-server mode",
      "Hybrid cloud"
    ],
    answer: 3,
    explanation: "A hybrid cloud connects private/on-premises infrastructure with a public cloud so workloads can run where they fit best."
  }
];
