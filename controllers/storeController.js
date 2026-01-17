const Home = require('../models/home');
const User = require('../models/user');

exports.getIndex = (req, res, next) => {
  console.log('session is:',req.session.isLoggedIn);
  Home.find().then(registeredHomes =>
    res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "home",
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    })
  );
};

exports.getHomes = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render('store/home-list', { 
      registeredHomes,          
      pageTitle: 'Homes List' ,
      currentPage: 'homes',
      isLoggedIn:req.isLoggedIn,
      user: req.session.user,
    });
  });
};


exports.getBookings = (req, res, next) => {
  res.render('store/bookings', { 
    pageTitle: 'Your Bookings' ,
    currentPage: 'bookings',
    isLoggedIn:req.isLoggedIn,
    user: req.session.user,
  });
}



exports.getFavouriteList = async (req, res, next) => {

  const user_id = req.session.user._id;
  const user = await User.findById(user_id).populate('favourites');
  
      res.render("store/favourite-list", {
        favouriteHomes: user.favourites,
        pageTitle: "My Favourites",
        currentPage: "favourites",
        isLoggedIn:req.isLoggedIn,
        user: req.session.user,
      }) 
  

};

exports.postAddToFavourite = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId);

  if(!user.favourites.includes(homeId)) {

    user.favourites.push(homeId);
    await user.save();
  }

res.redirect("/favourites");

 



 
  
 
}

exports.postDeleteFavourites = async (req, res, next) => {
  const delId = req.params.homeId;
  
  const userId = req.session.user._id;
  const user = await User.findById(userId);

  if(user.favourites.includes(delId)) {
    user.favourites = user.favourites.filter(fav => fav != delId);
    await user.save();
  }

  res.redirect("/favourites");
    
  
  
}

exports.getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log(homeId);
  Home.findById(homeId).then(home=>{
      if(!home) {
        console.log("home not found");
        res.redirect("/homes")
      }
      else {

        console.log("home details found", home);
  
        res.render("store/home-detail", {
          home : home,
          pageTitle: "Home Details",
          currentPage: 'homes',
          isLoggedIn:req.isLoggedIn,
          user: req.session.user,
        })
      }

    })
}