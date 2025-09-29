const nameFormHome = document.getElementById('name-form-home');
const nameFormAway = document.getElementById('name-form-away');
const positionSelectHome = document.getElementById('position-select-home');
const positionSelectAway = document.getElementById('position-select-away');
const addBtnHome = document.getElementById('add-btn-home');
const addBtnAway = document.getElementById('add-btn-away');
const pitchWrapper = document.getElementById('pitch-img-wrapper');

// console.log(document.getElementsByClassName('HGK'));

class HomePlayer {
    constructor() {
        this.name = nameFormHome.value;
        this.position = positionSelectHome.value;
    }
    formateHome() {
        let HTMLText = `<div class="player-${this.position}">
            <span class="icon-${this.position}"></span>
            <span class="details-${this.position}">${this.name}</span>
        </div>`;
        let preExisting = document.getElementsByClassName(`player-${this.position}`);

        if (preExisting.length == 0) {
            pitchWrapper.innerHTML += HTMLText;
        }
        else {
            // document.getElementsByClassName(`player-${this.position}`)[0].outerHTML = HTMLText;
            console.log('preExisting:', preExisting[0].outerHTML);
            preExisting[0].outerHTML = HTMLText;
        }
    }
};

class AwayPlayer {
    constructor() {
        this.name = nameFormAway.value;
        this.position = positionSelectAway.value;
    }
    formateAway() {
        let HTMLText = `<div class="player-${this.position}">
            <span class="icon-${this.position}"></span>
            <span class="details-${this.position}">${this.name}</span>
        </div>`;
        let preExisting = document.getElementsByClassName(`player-${this.position}`);

        if (preExisting.length == 0) {
            pitchWrapper.innerHTML += HTMLText;
        }
        else {
            // document.getElementsByClassName(`player-${this.position}`)[0].outerHTML = HTMLText;
            console.log('preExisting:', preExisting[0].outerHTML);
            preExisting[0].outerHTML = HTMLText;
        }
    }
};

function createHomePlayer() {
    const createdHomePlayer = new HomePlayer;
    console.log(createdHomePlayer);
    createdHomePlayer.formateHome();
}

function createAwayPlayer() {
    const createdAwayPlayer = new AwayPlayer;
    console.log(createdAwayPlayer);
    createdAwayPlayer.formateAway();
}

function resetFormation() {
    pitchWrapper.innerHTML = `<img src="./pitch.jpg" alt="pitch-image" id="pitch-img">`;
}