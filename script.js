function switchTab(tab){
    if (tab == 'Menu'){
        document.querySelector('.menu').classList.remove("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.remove("hidden");
        simStop();
    }
    if (tab == 'donate'){
        document.querySelector('.donate').classList.remove("hidden");
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.remove("hidden");
        simStop();
    }
    if (tab == 'sim'){
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.add("hidden");
        sim();
    }
}

function donate(){
    window.open(" https://oceanconservancy.org")
}