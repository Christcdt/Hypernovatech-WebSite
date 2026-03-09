document.addEventListener('DOMContentLoaded',function(){
    let acc = 0;
    const link = document.getElementById('myLink');
    const button = document.getElementById('myButton');
    button.addEventListener('click', function() {
        link.innerHTML ='';
        acc++;
        link.innerHTML += "<a href=\"panier.html\">Panier 🛒</a>" +"<a href=\"panier.html\" id=\"number_color\"> " + acc + "</a>";
    });
});

animation_js/panier.js