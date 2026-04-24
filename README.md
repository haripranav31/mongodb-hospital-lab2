# MongoDB Lab 2 - Hospital Collection

This repository contains MongoDB queries for creating and working with a `Hospital` collection inside the `MedicalDB` database.

## Objective

Create a MongoDB collection named `Hospital` with the following fields:

- patient_id
- patient_name
- age
- disease
- doctor_name
- admission_date

## How to Run

### Option 1: Run in MongoDB Shell

1. Open MongoDB Shell / mongosh.
2. Copy the queries from `hospital_lab2.mongodb.js`.
3. Paste and execute them one by one.

### Option 2: Run the file directly

If MongoDB is installed and running, open Terminal inside this folder and run:

```bash
mongosh < hospital_lab2.mongodb.js
```

## Topics Covered

- Creating and using a database
- Inserting one document using `insertOne()`
- Inserting multiple documents using `insertMany()`
- Displaying records using `find()`
- Projection
- Comparison operators
- Updating records using `updateOne()` and `updateMany()`
- Adding a new field using `$set`
- Deleting records using `deleteOne()` and `deleteMany()`
- Sorting, limiting, and skipping records

## Collection Used

Database: `MedicalDB`

Collection: `Hospital`
