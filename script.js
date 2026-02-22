function switchTab(tab){
    if (tab == 'Menu'){
        document.querySelector('.menu').classList.remove("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.remove("hidden");
        document.querySelector('.learn').classList.add("hidden");
        simStop();
        settingsStop();
    }
    if (tab == 'donate'){
        document.querySelector('.donate').classList.remove("hidden");
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.remove("hidden");
        document.querySelector('.learn').classList.add("hidden");
        simStop();
        settingsStop();
    }
    if (tab == 'sim'){
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.add("hidden");
        document.querySelector('.learn').classList.add("hidden");
        settingsStop();
        sim();
        
    }
    if (tab == 'learn'){
        document.querySelector('.learn').classList.remove("hidden");
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.remove("hidden");
        simStop();
        settingsStop();
    }
    if (tab == 'settings'){
        document.querySelector('.learn').classList.add("hidden");
        document.querySelector('.menu').classList.add("hidden");
        document.querySelector('.donate').classList.add("hidden");
        document.querySelector('.bottom-bar').classList.add("hidden");
        simStop();
        settings();
    }
}

function donate(){
    window.open(" https://oceanconservancy.org")
}