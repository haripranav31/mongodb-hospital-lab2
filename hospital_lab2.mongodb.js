// MongoDB Lab 2 - Hospital Collection
// Database: MedicalDB
// Collection: Hospital

// Select or create the database
use("MedicalDB");

// Optional: Clear previous data to avoid duplicate entries while testing
db.Hospital.deleteMany({});

// Insert one document into the Hospital collection
db.Hospital.insertOne({
  patient_id: 1001,
  patient_name: "Sita Rao",
  age: 45,
  disease: "Diabetes",
  doctor_name: "Dr. Sharma",
  admission_date: "2024-08-10"
});

// Insert multiple documents into the Hospital collection
db.Hospital.insertMany([
  {
    patient_id: 1002,
    patient_name: "Arjun Kumar",
    age: 30,
    disease: "Fever",
    doctor_name: "Dr. Mehta",
    admission_date: "2024-08-12"
  },
  {
    patient_id: 1003,
    patient_name: "Lakshmi Devi",
    age: 60,
    disease: "Hypertension",
    doctor_name: "Dr. Rao",
    admission_date: "2024-08-15"
  },
  {
    patient_id: 1004,
    patient_name: "Rahul Singh",
    age: 52,
    disease: "Asthma",
    doctor_name: "Dr. Sharma",
    admission_date: "2024-08-18"
  },
  {
    patient_id: 1005,
    patient_name: "Meena Patel",
    age: 25,
    disease: "Fever",
    doctor_name: "Dr. Mehta",
    admission_date: "2024-08-20"
  }
]);

// Display all documents
print("All Hospital Records:");
db.Hospital.find();

// Projection: Display only patient name and disease
print("Patient Name and Disease Only:");
db.Hospital.find(
  {},
  { patient_name: 1, disease: 1, _id: 0 }
);

// Find patients with age greater than 40
print("Patients with Age Greater Than 40:");
db.Hospital.find({ age: { $gt: 40 } });

// Find patients treated by Dr. Sharma
print("Patients Treated by Dr. Sharma:");
db.Hospital.find({ doctor_name: "Dr. Sharma" });

// Projection with condition: Diabetes patients with doctor name
print("Diabetes Patients with Doctor Name:");
db.Hospital.find(
  { disease: "Diabetes" },
  { patient_name: 1, doctor_name: 1, _id: 0 }
);

// Update disease and doctor name for patient_id 1001
db.Hospital.updateOne(
  { patient_id: 1001 },
  { $set: { disease: "Hypertension", doctor_name: "Dr. Rao" } }
);

// Add a phone number field for patient_id 1001
db.Hospital.updateOne(
  { patient_id: 1001 },
  { $set: { phone_number: "9876543210" } }
);

// Update doctor name for all Fever patients
db.Hospital.updateMany(
  { disease: "Fever" },
  { $set: { doctor_name: "Dr. Verma" } }
);

// Display records after update operations
print("Records After Updates:");
db.Hospital.find();

// Delete one document where patient_id is 1003
db.Hospital.deleteOne({ patient_id: 1003 });

// Delete all documents where disease is Fever
db.Hospital.deleteMany({ disease: "Fever" });

// Display records after delete operations
print("Records After Delete Operations:");
db.Hospital.find();

// Sort records by age in ascending order
print("Records Sorted by Age Ascending:");
db.Hospital.find().sort({ age: 1 });

// Limit output to first 3 documents
print("First 3 Records:");
db.Hospital.find().limit(3);

// Skip first 2 documents and display remaining records
print("Records After Skipping First 2:");
db.Hospital.find().skip(2);
