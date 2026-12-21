function keisan() {
    var kotsuhi = Number(document.getElementById('kotsuhi').value);
    var shukuhaku = Number(document.getElementById('shukuhaku').value);
    var haku = Number(document.getElementById('haku').value);
    var shokuhi = Number(document.getElementById('shokuhi').value);
    var sonota = Number(document.getElementById('sonota').value);

    var goukei = kotsuhi + shukuhaku * haku + shokuhi + sonota;

    if (kotsuhi < 0 || shukuhaku < 0 || haku < 0 || shokuhi < 0 || sonota < 0) {
        document.getElementById('goukei').innerHTML =
        '0以上の数字を入力してください。';
    } else {
        document.getElementById('goukei').innerHTML =
        '旅行に必要な費用は' + goukei + '円です。';
    }
}
