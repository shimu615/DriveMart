const express = require('express');
const path = require('path');
const db = require('./db');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
const clean = value => String(value ?? '').trim();
app.get('/api/vehicles', (req,res) => {
 const { q='', brand='', type='', maxPrice='', sort='newest' } = req.query;
 let sql = `SELECT * FROM vehicles WHERE status='available'`, args=[];
 if (q) { sql += ` AND (title LIKE ? OR brand LIKE ? OR model LIKE ? OR location LIKE ?)`; const s=`%${q}%`; args.push(s,s,s,s); }
 if (brand) { sql += ' AND brand = ?'; args.push(brand); }
 if (type) { sql += ' AND fuel = ?'; args.push(type); }
 if (maxPrice && Number(maxPrice)>0) { sql += ' AND price <= ?'; args.push(Number(maxPrice)); }
 sql += sort === 'low' ? ' ORDER BY price ASC' : sort === 'high' ? ' ORDER BY price DESC' : ' ORDER BY created_at DESC, id DESC';
 res.json(db.prepare(sql).all(...args));
});
app.get('/api/vehicles/:id', (req,res) => {
 const vehicle = db.prepare('SELECT * FROM vehicles WHERE id=?').get(Number(req.params.id));
 if (!vehicle) return res.status(404).json({error:'Vehicle not found'});
 res.json(vehicle);
});
app.post('/api/vehicles', (req,res) => {
 const v=req.body;
 const required=['title','brand','model','year','price','mileage','fuel','transmission','location','description','seller','phone'];
 if (required.some(k => clean(v[k])==='')) return res.status(400).json({error:'Please complete all required fields.'});
 if (!Number.isFinite(Number(v.price)) || Number(v.price)<=0 || !Number.isFinite(Number(v.year))) return res.status(400).json({error:'Enter a valid year and price.'});
 const result=db.prepare(`INSERT INTO vehicles (title,brand,model,year,price,mileage,fuel,transmission,location,image,description,seller,phone) VALUES (@title,@brand,@model,@year,@price,@mileage,@fuel,@transmission,@location,@image,@description,@seller,@phone)`).run({ ...v, title:clean(v.title), brand:clean(v.brand), model:clean(v.model), year:Number(v.year), price:Number(v.price), mileage:Number(v.mileage)||0, location:clean(v.location), image:clean(v.image), description:clean(v.description), seller:clean(v.seller), phone:clean(v.phone), fuel:clean(v.fuel), transmission:clean(v.transmission) });
 res.status(201).json({id:result.lastInsertRowid,message:'Your vehicle listing is live.'});
});
app.post('/api/inquiries', (req,res) => {
 const v=req.body;
 if (!v.vehicle_id || !clean(v.buyer_name) || !clean(v.buyer_email) || !clean(v.message)) return res.status(400).json({error:'Name, email and message are required.'});
 if (!db.prepare('SELECT id FROM vehicles WHERE id=? AND status=?').get(Number(v.vehicle_id),'available')) return res.status(404).json({error:'Vehicle is no longer available.'});
 db.prepare('INSERT INTO inquiries (vehicle_id,buyer_name,buyer_email,buyer_phone,message) VALUES (?,?,?,?,?)').run(Number(v.vehicle_id),clean(v.buyer_name),clean(v.buyer_email),clean(v.buyer_phone),clean(v.message));
 res.status(201).json({message:'Inquiry sent. The seller can contact you.'});
});
app.get('/api/brands', (req,res) => res.json(db.prepare("SELECT DISTINCT brand FROM vehicles WHERE status='available' ORDER BY brand").all().map(x=>x.brand)));
app.get('*', (req,res) => res.sendFile(path.join(__dirname,'..','public','index.html')));
app.listen(PORT,()=>console.log(`DriveMart running at http://localhost:${PORT}`));
