document.getElementById('contact-form').addEventListener('submit', function(event) {
event.preventDefault();

emailjs.sendForm('SERVICE_ID','TEMPLATE_ID',this,'USER_ID')
.then(function(){
alert('Message envoyé !');
document.getElementById('contact-form').reset();
}, function(error){
alert('Erreur: ' + JSON.stringify(error));
});
});