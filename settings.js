let runSettings = false;
let simSettings=[false,false,false,false];
function settings() {
    runSettings = true;
};

function settingsStop() {
    runSettings = false;
    canvas.remove();
}