const express = require('express');
const exphbs = require('express-handlebars');
const api = require('./routes/api.js')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const Users = require('./models/users');
const { static } = require('express');
const path = require('path');
const bcrypt = require('bcryptjs')
const jwt = require("jsonwebtoken")
const auth = require("./auth");
const lpauth = require("./lpauth");
const adminAuth = require("./adminAuth.js");
const dotenv = require('dotenv').config();
const { body, validationResult } = require('express-validator');
const axios = require('axios').default;
var cookieParser = require('cookie-parser')


const authToken = process.env.authToken
const DB_URL = process.env.DB_URL

const conn = mongoose.connect(DB_URL, {
    useUnifiedTopology: true,
    useNewUrlParser: true
}).then((client) => {
    console.log('Connected to Database')

}).catch(error => { console.log(error) })

const app = express();

var hbs = exphbs.create({
    extname: '.hbs',
    layoutsDir: __dirname + '/views/layouts',
    partialsDir: __dirname + '/views/partials',
    // Specify helpers which are only registered on this instance.
    helpers: {
        foo: function (str) { return (parseFloat((parseFloat(str, 10) * 0.7 * 100)).toFixed(2)); },
        json:   function (str) { JSON.stringify(str);},
        bar: function (str) { return (parseFloat(str, 10)).toFixed(2); },
        dollarToVc: function (str) { return (parseFloat(parseFloat(str, 10) * 100).toFixed(2)); },
        sysToHuman: function (str) {t
            if (str === "apple") return "Apple Gift Card"
            else if (str === "google") return "Google Gift Card"
            else if (str === "amazon") return "Amazon Gift Card"
            else return "N/A"
        }
    }
});


app.engine('.hbs', hbs.engine)
app.set('view engine', '.hbs');
app.use(bodyParser.json());
app.set('trust proxy', true)
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api', api)
app.use(cookieParser())
app.use(static(path.join(__dirname, 'public'),{dotfiles: 'allow'}))

/**
 * Renders the landing page.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/', lpauth, async function (req, res, next) {
    try {
        const user = await Users.findById((req.user.id));
        res.render('landing1', { layout: 'landing', User: user.toObject() });
    }
    catch(e) {
        const user = ""
        res.render('landing1', { layout: 'landing', User: user });
    }
});
/**
 * Renders the landing page with a countdown timer.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/vc1000', lpauth, async function (req, res, next) {

    try {
        const user = await Users.findById((req.user.id));
        res.render('landing1', { layout: 'landing', User: user.toObject() });
    }
    catch(e) {
        const user = ""
        res.render('landing1', { layout: 'landing',countdown: true, User: user });
    }

});
/**
 * Renders the login page.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/login', function (req, res, next) {
    res.render('login', { layout: 'main' });
});
/**
 * Renders the opt-in page.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/optin', function (req, res, next) {
    res.render('optin', { layout: 'main' });
});
/**
 * Renders the opt-in page for virtual currency.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/optinvc', function (req, res, next) {
    res.render('optinvc', { layout: 'mainOptin' });
});

/**
 * Renders the thank you page.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/thankyou', function (req, res, next) {
    res.render('thankyou', { layout: 'main' });
});

/**
 * Renders the registration page.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/register', function (req, res, next) {
    res.render('register', { layout: 'main' });
});
/**
 * Renders the payments page for authenticated users.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @param {import('express').NextFunction} next The next middleware function.
 */
app.get('/payments', auth, async function (req, res, next) {

    const user = await Users.findById(req.user.id);
    res.render('payments', { layout: 'loggedin', User: user.toObject() });

});
/**
 * Handles postback requests from offer walls.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 */
app.get('/postb', async (req, res) => {
    try {
        const { offer_id, payout, affid } = req.query
        console.log(affid)
        let user = await Users.findOne({
            affid: affid
        });


        console.log(offer_id)
        console.log(payout)

        user.updateOne({
            $inc: {
                balance: payout
            }
        }, function (err, user) {
            if (err) throw err
            console.log(user)
            console.log("update user complete")
        })
    } catch(e) { }
    res.status(200)

})
/**
 * Handles user registration.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @returns {Promise<void>}
 */
app.post('/register', [
    body('email').isEmail().withMessage("Invalid email"),
    body('password').isLength({ min: 8 }).withMessage("Invalid password minimum characters: 8")
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors.array())
        return res.status(400).json({ errors: errors.array() });
    }
    const {
        email,
        password,
        fname,
        lname,
        country,
        state,
        wfrom,
        prefpayment,
        wexp

    } = req.body;
    console.log(email)
    let user = await Users.findOne({
        email
    });
    //console.log(user)
    if (user) {
        //console.log(user)
        return res.status(400).json({ errors: [{msg:'User Already Exists'}] })

    }
    let affid = await Users.collection.countDocuments() + 10047
    console.log(Users.collection.countDocuments())
    //else add it to the Users model
    user = new Users({
        email,
        password,
        fname,
        lname,
        country,
        state,
        wfrom,
        wexp,
        affid,
        prefpayment,
        role: "user",
        balance: 10.0
    });

    //hash password

    const salt = await bcrypt.genSalt(10);

    user.password = await bcrypt.hash(password, salt);

    //save password

    await user.save().then((result) => { console.log(result) })
    const payload = {
        user: {
            id: user.id,
            role: "user"
        }
    };
    jwt.sign(
        payload,
        authToken, {
        expiresIn: '9h'
    },
        (err, token) => {
            if (err) throw err;
            res.cookie('token', token, {
                expires: new Date(Date.now() + 9 * 3600000),
                sameSite: true
            }).status(200).json({
                token
            });
        }
    );
})
/**
 * Handles user login.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @returns {Promise<void>}
 */
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    let user = await Users.findOne({
        email
    });
    if (!user)
        return res.status(400).json({
            message: "User Not Exist"
        });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        return res.status(400).json({
            message: "Incorrect Password !"
        });
    const payload = {
        user: {
            id: user.id,
            role: user.role
        }
    };

    jwt.sign(
        payload,
        authToken,
        {
            expiresIn: '9h'
        },
        (err, token) => {
            if (err) throw err;
            res.cookie('token', token, {
                expires: new Date(Date.now() + 9 * 3600000),
                sameSite: true
            }).status(200).redirect('/dashboard')
        }
    );
})
/**
 * Determines the device type from the user agent string.
 * @param {string} ua - The user agent string.
 * @returns {string} The device type (e.g., "ipad", "android", "iphone", "desktop").
 */
function getDeviceType(ua) {
    if (/(ipad)|(android(?!.*mobi))/i.test(ua)) {
        return "ipad";
    }
    if (/(Android)/.test(ua)) return "android";
    else if (/(iPhone)/.test(ua)) return "iphone";
    return "desktop";
};
/**
 * Renders the user dashboard.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @returns {Promise<void>}
 */
app.get("/dashboard", auth, async (req, res) => {
    try {
        let countryCode = 'NA'
        const user = await Users.findById(req.user.id);
        axios.get('https://geolocation-db.com/json/09ba3820-0f88-11eb-9ba6-e1dd7dece2b8/' + req.ip)
            .then(function (response) {

                //console.log(response.data.country_code)
                axios.get('https://mobverify.com/api/v1/?affiliateid=74530&country=' + response.data.country_code + '&device=' + getDeviceType(req.get('User-Agent')) + '&ctype=15&aff_sub5=' + user.affid, function (data) {
                }).then(function (response) {

                    let RTET = 0.0
                    response.data.offers.forEach((offer) => {
                        RTET += parseFloat((offer.payout) * 0.7 * 100);
                    })
                    res.render('dashboard', { layout: 'loggedin.hbs', User: user.toObject(), ip: req.iq, offers: response.data, RTET: RTET.toFixed(2) });
                }).catch((response) = {

                })
            });

    } catch (e) {
        res.send({ message: "Error in Fetching user" });
    }
});

/**
 * Renders the admin dashboard.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @returns {Promise<void>}
 */
app.get("/admin", adminAuth, async (req, res) => {
    try {

        const user = await Users.findById(req.user.id);

        let role = user.role
        
        if (role==="admin"){
            
        Users.find({}, function(err, users) {
            if (err) {
               console.log(err);
            } else {
                
                users.forEach((eachUser,index)=>{
             
              })
            }
         
            res.render('admin',{ layout: 'loggedin.hbs', Admin: user.toObject(), allUsers:JSON.stringify(users)})
           
          })
          


        }
        else{
            res.send('BUSTED!')
        }
        

    } catch (e) {

        res.send({ message: "Error in Fetching user" });

    }
});
/**
 * Handles POST requests to the admin endpoint.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 * @returns {Promise<void>}
 */
app.post('/admin',adminAuth, async (req, res) => {
    const value = await req.to_range

    console.log(value)
    res.json({rangeVal:value})
    
});
/**
 * Renders the FAQ page for authenticated users.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 */
app.get("/faq", auth, async (req, res) => {
    try {
        
        const user = await Users.findById(req.user.id);
        res.render('faq',  { layout: 'loggedin.hbs', User: user.toObject() });

    } catch (e) {
        res.send({ message: "Error in Fetching user" });

    }
});
/**
 * Renders the tutorial page for authenticated users.
 * @param {import('express').Request} req The request object.
 * @param {import('express').Response} res The response object.
 */
app.get("/tutorial", auth, async (req, res) => {
    try {
        
        const user = await Users.findById(req.user.id);
        res.render('tutorial',  { layout: 'loggedin.hbs', User: user.toObject() });

    } catch (e) {
        res.send({ message: "Error in Fetching user" });

    }
});

app.listen(3001, () => console.log("Started at 3001"));