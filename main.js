'use strict';

{
  const start = document.getElementById('start');
  const time = document.getElementById('time');
  const alphabet = document.getElementById('alphabet');
  const inputText = document.getElementById('input-text');

  // ==============================================================

  //タイマーの表示内容を作成
  let startTime;
  function countUP() {
    const d = new Date(Date.now() - startTime);
    const m = String(d.getMinutes()).padStart(2, '0');
    const s = String(d.getSeconds()).padStart(2, '0');
    time.textContent = `経過時間 ${m}:${s}`;

    setTimeout(() => {
      countUP();
    }, 100);
  }
  // ==============================================================

  //スタートボタンを押したらタイマーが進む
  start.addEventListener('click', () => {
    startTime = Date.now();
    countUP();
  });

  // ==============================================================

  //A〜Zまでの配列
  const alphabetAnswer = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
    'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
    'U', 'V', 'W', 'X', 'Y', 'Z'
  ];

  let index = 0;

  //プレイヤーがAをタイピングしたらイベントを追加
  inputText.addEventListener('input', () => {

    //配列の文字を取得
    alphabetAnswer[index];
    //タイピングした文字を取得
    inputText.value;

    //タイピングした文字と配列の文字が同じなら次に進む
    if (inputText.value === alphabetAnswer[index]) {
      index++;
      alphabet.textContent = alphabetAnswer[index];
      inputText.value = '';
    }
  });
}