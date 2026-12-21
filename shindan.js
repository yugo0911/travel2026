function shindan() {
    var kokunai = document.getElementById('kokunai').checked;
    var kaigai = document.getElementById('kaigai').checked;
    var umi = document.getElementById('umi').checked;
    var kankou = document.getElementById('kankou').checked;

    if (kokunai && umi) {
        document.getElementById('kekka').innerHTML =
        'あなたにおすすめの旅行先は沖縄です！';
    } else if (kokunai && kankou) {
        document.getElementById('kekka').innerHTML =
        'あなたにおすすめの旅行先は京都です！';
    } else if (kaigai && umi) {
        document.getElementById('kekka').innerHTML =
        'あなたにおすすめの旅行先はハワイです！';
    } else if (kaigai && kankou) {
        document.getElementById('kekka').innerHTML =
        'あなたにおすすめの旅行先は台湾です！';
    } else {
        document.getElementById('kekka').innerHTML =
        '両方の質問に回答してください。';
    }
}
