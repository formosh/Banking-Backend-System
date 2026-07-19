# Banking Backend System

A production-grade banking backend featuring user authentication, account management, ledger-based transactions, and secure REST APIs.

## Features

- **Authentication & Security:** Implemented JWT authentication, bcrypt password encryption, authorization middleware, token blacklisting, and email verification workflows.
- **Data Modeling:** Designed robust MongoDB schemas for Users, Accounts, Transactions, Ledger, and Token Blacklisting using Mongoose ODM.
- **Account Management:** Secure APIs for account creation, balance retrieval, deposits, withdrawals, and money transfers.
- **Ledger-Driven Accounting:** Implemented a reliable ledger-driven accounting model. Balance computation and transaction traceability are achieved using the MongoDB Aggregation Pipeline, guaranteeing data consistency.
- **Idempotent Transactions:** Built idempotent transaction processing to ensure that repeated requests (due to network failures or retries) do not result in duplicate transactions or balance discrepancies.
- **Reliability:** Follows backend best practices for security, scalability, and ACID-compliant transaction data consistency with MongoDB Sessions.

## Tech Stack

- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose** (ODM)
- **JWT** (JSON Web Tokens)
- **Bcrypt.js** (Password Hashing)
- **Nodemailer** (Email Services)
