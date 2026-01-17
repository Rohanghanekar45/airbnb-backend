const home = require("../models/home");
const Home = require("../models/home");
const fs = require('fs');

exports.getAddHome = (req, res, next) => {
  res.render('host/edit-home', {
    pageTitle: 'Add New Home',
    currentPage: 'add-home',
    editing : false,
    isLoggedIn:req.isLoggedIn,
    user: req.session.user,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';
  

  Home.findById(homeId).then(home=>{
    if(!home) {
      console.log("home not found for editing");
      return res.redirect("/host/host-home-list");
    }
    console.log(homeId,editing,home);
    res.render('host/edit-home', {
      home: home,
      pageTitle: 'Edit your Home',
      currentPage: 'host-homes',
      editing: editing,
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });
  }) 
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, pricePerNight, location } = req.body;

  const home = new Home({houseName, pricePerNight, location});
  home._id = id;
  Home.findById(id).then((home) => {
    home.houseName = houseName;
    home.pricePerNight = pricePerNight;
    home.location = location;
    
    if(req.file) {
      fs.unlink(home.photo, (err) => {
        if (err) {
          console.log('Error deleting old image file:', err);
        }
      });
      home.photo = req.file.path;
    }

    home.save().then((result)=> {
      console.log('Home updated successfully',result);
    }).catch((err) => {
      console.log('error while updating',err);
    })
    res.redirect('/host/host-home-list');
  }).catch((err) => {
    console.log('error while finding home',err);
  })
};
 
exports.getHostHomes = (req, res, next) => {
    Home.find().then(registeredHomes =>
      res.render('host/host-home-list', {
        registeredHomes: registeredHomes,
        pageTitle: "Host Homes List",
        currentPage: 'host-homes',
        isLoggedIn:req.isLoggedIn,
        user: req.session.user,
      })
    );
  };

  

exports.postAddHome = (req, res, next) => {
  const { houseName, pricePerNight, location } = req.body;
  console.log(req.file);

  if(!req.file) {
    return res.status(422).send("np image provideded");
  }

  const photo = req.file.path;

  const home = new Home({houseName, pricePerNight, location, photo});
  home.save().then(()=> {
    console.log('Home saved successfully');
  }) 
  res.redirect('/host/host-home-list');
};  

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;

  
  
  console.log(homeId);
  Home.findByIdAndDelete(homeId).then(()=>{
    console.log('home deleted successfully');
  }).catch((error) => {
    console.log("error while deleting",error);
  }) 
    res.redirect('/host/host-home-list');
};  




    