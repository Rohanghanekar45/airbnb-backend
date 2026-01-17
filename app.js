// Core Module
const path = require('path');

// External Module
const express = require('express');
const session = require('express-session')
const MongoDBStore = require('connect-mongodb-session')(session);
const multer  = require('multer')
const db_path = "mongodb+srv://root:root@newbie.9havagm.mongodb.net/airbnb?appName=newbie";


//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const authRouter = require("./routes/authRouter")
const rootDir = require("./utils/pathUtil");
const errorhandler = require("./controllers/error");
const { default: mongoose } = require('mongoose');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

const store = new MongoDBStore({
  uri: db_path,
  collection: 'sessions'
})

const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  const charactersLength = characters.length; 
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: (req,file,cb) => {
    cb(null, randomString(10) + '-' + file.originalname);

  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg') {
    cb(null, true);   
  } else {
    cb(null, false);  
  }
};

const multeroptions = {
  storage,
  fileFilter,
};

app.use(express.urlencoded());
app.use(multer(multeroptions).single('photo'));
app.use(express.static(path.join(rootDir, 'public')));
app.use('/uploads', express.static(path.join(rootDir, 'uploads')));
app.use('/host/uploads', express.static(path.join(rootDir, 'uploads')));


app.use(session({
  secret: 'demo user',
  resave: false,
  saveUninitialized: true,
  store
}))


app.use((req, res, next) => {
  
  req.isLoggedIn = req.session.isLoggedIn;

  next();
});




app.use(authRouter);
app.use(storeRouter);
app.use("/host", (req,res, next) => {
  if(req.isLoggedIn) {
    next();
  }
  else {
    res.redirect("/login");
  }
});

app.use("/host",hostRouter);

app.use(errorhandler.geterror); 

const PORT = 3000;

mongoose.connect(db_path).then(()=>{
  console.log('connected to mongo')
  app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
})}).catch((err)=>{
  console.log("error while connecting to mongo",err);
});