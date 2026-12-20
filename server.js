let express = require('express')

let app = express()

let bodyParser = require('body-parser')

let session = require('express-session')
if (!process.env.SESSION_SECRET) {
  throw new Error('La variable SESSION_SECRET doit être définie')
}
// Moteur de template
app.set('view engine', 'ejs')
/* -----------------------------------Middleware ------------------------------------------------------*/
app.use('/assets', express.static('public'))

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }))
 
// parse application/json
app.use(bodyParser.json())
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  }))

  app.use(require('./middlewares/flash'))

/*-------------------------------------- Routes ------------------------------------------------------*/
app.get('/', (request, response) =>{
    let Message = require('./models/message')
    Message.all(function(messages){
        response.render('pages/index', {messages : messages})
    })
    
})

app.post('/', (request, response) =>{
    if (request.body.message === undefined || request.body.message === ''){
        request.flash('error', "Vous n'avez pas posté de message:(")
        response.redirect('/')
    }
    else{
       let Message = require('./models/message')  
       Message.create(request.body.message, function(){
          request.flash('success', "Merci:)") 
          response.redirect('/') 
       }) 
    }
})

app.listen(8080)