'use strict';

const express = require('express');
const app = express();
app.use(express.static('public'));
let nextResult = null;

const port = process.env.PORT || 8000;

// おみくじの結果
const fortunes = [
    {
        name: '大吉',
        ruby: 'おおあたり',
        message: '最高！今日は何もかもうまくいく！'
    },
    {
        name: '吉',
        ruby: 'あたり',
        message: 'すごい！新しいことを始めてみよう！'
    },
    {
        name: '中吉',
        ruby: 'まあまあ',
        message: 'いいね！仲間と協力して頑張ろう！'
    },
    {
        name: '小吉',
        ruby: 'そこそこ',
        message: '大丈夫！努力が報われる時だよ！'
    },
    {
        name: '凶',
        ruby: 'あんまり',
        message: 'ちょっと心配！しっかり準備をしよう！'
    },
    {
        name: '大凶',
        ruby: 'おーまいがー',
        message: '大変！でもここから上向きになるよ！'
    }
];

app.set('view engine', 'pug');

// トップページ
app.get('/', (req, res) => {
    const result = nextResult;
    nextResult = null;

    res.render('index', { result: result });
});

// おみくじを引く
app.post('/draw', (req, res) => {
    const index = Math.floor(Math.random() * fortunes.length);
    nextResult = fortunes[index];

    res.redirect('/');
});

app.listen(port, () => {
    console.log(`Listening on ${port}`);
});