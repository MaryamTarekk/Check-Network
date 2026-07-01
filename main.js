let title =document.querySelector('.title')
let ul =document.querySelector('ul')
let reload =document.querySelector('.reload')


window.onload=function(){
    if(window.navigator.onLine){
        
    onLine()

    }else{
    Offline()
}

}

window.addEventListener("online",function() {
        console.log("You're online");

    onLine();
});

window.addEventListener("offline",function() {
        console.log("You're offline");

    Offline();
});

reload.onclick =function(){
    window.location.reload();
}

function onLine(){
    title.innerHTML='Online Now';
    title.style.color='green';
    ul.classList.add('hide');
    reload.classList.add('hide');
}
function Offline(){
    title.innerHTML='Offline Now';
    title.style.color='#666';
    ul.classList.remove('hide');
    reload.classList.remove('hide');
}
