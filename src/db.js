const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'drivemart.db'));
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS vehicles (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL, brand TEXT NOT NULL, model TEXT NOT NULL, year INTEGER NOT NULL,
 price REAL NOT NULL, mileage INTEGER NOT NULL, fuel TEXT NOT NULL, transmission TEXT NOT NULL,
 location TEXT NOT NULL, image TEXT, description TEXT NOT NULL, seller TEXT NOT NULL,
 phone TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'available', created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS inquiries (
 id INTEGER PRIMARY KEY AUTOINCREMENT, vehicle_id INTEGER NOT NULL, buyer_name TEXT NOT NULL,
 buyer_email TEXT NOT NULL, buyer_phone TEXT, message TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(vehicle_id) REFERENCES vehicles(id)
);`);
const count = db.prepare('SELECT COUNT(*) AS n FROM vehicles').get().n;
if (!count) {
 const insert = db.prepare(`INSERT INTO vehicles (title,brand,model,year,price,mileage,fuel,transmission,location,image,description,seller,phone) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`);
 const samples = [
 ['Toyota Corolla Axio — clean condition','Toyota','Corolla Axio',2018,1850000,52000,'Hybrid','Automatic','Sylhet, Bangladesh','https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=1000&q=80','Well-maintained family car. Fresh interior, smooth drive and papers up to date.','Rahim Ahmed','01700000001'],
 ['Honda Vezel — hybrid SUV','Honda','Vezel',2020,2950000,38000,'Hybrid','Automatic','Dhaka, Bangladesh','https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80','Spacious hybrid SUV with excellent fuel economy and comfortable seating.','Nusrat Jahan','01800000002'],
 ['Nissan X-Trail — family SUV','Nissan','X-Trail',2017,2250000,67000,'Petrol','Automatic','Chattogram, Bangladesh','https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80','Reliable family SUV. Test drive welcome after appointment.','Imran Hossain','01900000003'],
 ['Yamaha FZ-S FI — ready to ride','Yamaha','FZ-S FI',2022,235000,12000,'Petrol','Manual','Sylhet, Bangladesh','https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80','Motorcycle in very good condition with valid documents.','Sabbir Khan','01600000004']
 ];
 samples.forEach(v => insert.run(...v));
}
module.exports = db;
