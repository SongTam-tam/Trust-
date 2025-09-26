const get = (target) => document.querySelector(target);
const getAll = (target) => document.querySelectorAll(target);
const $visual = getAll('#visual');
const $img = get('#visual a img');
const $paging = getAll('#visual .paging li');

let cnt = 0,
    timer = null,
    imgurl,
    interval = 3000;

const make = () => {
    cnt = cnt > 1 ? (cnt = 0) : cnt + 1;
    imgurl = `images/mainVisual${cnt}.jpg`;
    $img.setAttribute('src', imgurl);
    $img.animate({ opacity: [0, 1] }, 700);
};

timer = setInterval(make, interval);
