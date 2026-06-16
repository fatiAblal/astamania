module.exports = (req, res, next) => {
  if(req.session.user){ 
    return next();
  }
  else{
    return res.status(401).send('Utente non autenticato!');
  }
};
