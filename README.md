# BoilerPlates.PDF_Parser_Lambda

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green?logo=node.js)](https://nodejs.org)
[![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-orange?logo=awslambda)](https://aws.amazon.com/lambda/)
[![AWS S3](https://img.shields.io/badge/AWS-S3-blue?logo=amazons3)](https://aws.amazon.com/s3/)
[![SQS](https://img.shields.io/badge/AWS-SQS-FF9900?logo=amazonaws)](https://aws.amazon.com/sqs/)
[![PDF Parse](https://img.shields.io/badge/PDF-Parse-red?logo=adobeacrobatreader)](https://github.com/modesty/pdf2json)

AWS Lambda function that processes SQS messages containing PDF file details, downloads PDF files from S3, extracts text content, and stores the parsed data back to S3.

---

## 📖 Overview

This project is an **AWS Lambda function** that:

1. Listens to **SQS messages**
2. Downloads **PDF files** from S3 using the provided file key
3. Extracts text content from PDF using **pdf-parse**
4. Generates a **JSON file** with extracted text and metadata
5. Stores the parsed data in an **S3 bucket**

---

## ⚙️ Architecture

```

SQS → Lambda → S3 (Download PDF) → PDF Parse → S3 (Upload JSON)

```

---

## 🛠 Tech Stack

- **Runtime**: Node.js 22.x
- **AWS Services**: Lambda, S3, SQS
- **Libraries**:
  - [pdf-parse](https://github.com/modesty/pdf2json) – PDF text extraction
  - [@aws-sdk/client-s3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/) – S3 operations

---

## 📦 Installation & Setup

Clone the repository:

```bash
git clone https://github.com/ThisIsTheWizard/BoilerPlates.PDF_Parser_Lambda.git

cd BoilerPlates.PDF_Parser_Lambda
```

Install dependencies:

```bash
npm install
```

Run the service using AWS SAM CLI:

```bash
npm run dev
```

---

## 📩 Example SQS Message

```json
{ "file_key": "documents/sample.pdf" }
```

---

## 📝 License

This boilerplate is provided under the MIT License.
Feel free to use and modify it for your projects.

---

👋 Created by [Elias Shekh](https://sheikhthewizard.world).
If you find this useful, ⭐ the repo or reach out!
