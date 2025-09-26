const get = (tg) => document.querySelector(tg);
const getAll = (tg) => document.querySelectorAll(tg);

const gnblis = getAll('#header .gnb li h2');
const list = getAll('#header .gnb li .list');
// const list = getAll('#header .gnb li');
const header = get('#header');
const bg = get('#header .bg');
const visual = get('.visual');
const vlis = getAll('.visual .visual-content .circle li');
const obli = getAll('.visual .ob li ');
const span = get('.visual .visual-content .con1 span:first-child');
const uhs = getAll('.gnb ul li h2');
const ctu = get('#header .box .ctu');
const logo = get('.logo a img');

let arr = [];

let cnt = 0,
    timer = null,
    interval = 5000;

const banner = () => {
    visual.style.backgroundImage = `url(TrustAccurateDynamicImpartial_images/main-visual-0${cnt}.jpg)`;
    obli.forEach((item, idx) => {
        item.classList.remove('on');
    });
    obli[cnt].classList.add('on');
    span.textContent = `0${cnt + 1}`;
};
obli[cnt].classList.add('on');
span.textContent = `0${cnt + 1}`;
const make = () => {
    cnt = cnt > 1 ? (cnt = 0) : cnt + 1;
    banner();
};
vlis.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        cnt = idx;
        banner();
        clearInterval(timer);
        timer = setInterval(make, interval);
    });
});

list.forEach((item, idx) => {
    arr.push(item.offsetHeight);
});
gnblis.forEach((item, idx) => {
    item.addEventListener('mouseenter', (e) => {
        cnt = idx;
        list.forEach((item, dx) => {
            item.classList.remove('on');
            gnblis[dx].classList.remove('on');
        });
        list[idx].classList.add('on');
        item.classList.add('on');
        header.classList.add('on');
        bg.style.height = arr[idx] + 'px';
        console.log(arr[idx]);
    });
    header.addEventListener('mouseleave', (e) => {
        list[idx].classList.remove('on');
        header.classList.remove('on');
        item.classList.remove('on');
    });
});
window.addEventListener('scroll', (e) => {
    if (window.scrollY !== 0) {
        header.style.backgroundColor = '#fff';
        uhs.forEach((item, idx) => {
            item.style.color = '#333';
        });
        ctu.style.color = '#ff0000';
        ctu.style.borderColor = '#ff0000';
        logo.setAttribute('src', 'TrustAccurateDynamicImpartial_images/Heading 2 → Link.png');
    } else {
        header.style.backgroundColor = 'transparent';
        uhs.forEach((item, idx) => {
            item.style.color = '#fff';
        });
        ctu.style.color = '#fff';
        ctu.style.borderColor = '#fff';
        logo.setAttribute('src', 'TrustAccurateDynamicImpartial_images/Heading 1 → Link.png');
    }
});

timer = setInterval(make, interval);
