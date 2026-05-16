const axios = require('axios');

const ENV = process.env.APP_ENV || 'unknown';
const VK_URL = process.env.VK_URL || 'https://vk.com';
const GEO_URL = process.env.GEO_URL || 'https://json.geoiplookup.io/';

console.log('=== Конфигурация: ' + ENV + ' ===');

axios.get(VK_URL)
    .then(res => {
        console.log('GET ' + VK_URL + ' -> статус:', res.status, '| длина:', res.data.length);
    })
    .catch(err => {
        console.log('GET ' + VK_URL + ' -> ошибка:', err.message);
    });

axios.get(GEO_URL)
    .then(res => {
        console.log('GET ' + GEO_URL + ' -> статус:', res.status);
        console.log(JSON.stringify(res.data, null, 2));
    })
    .catch(err => {
        console.log('GET ' + GEO_URL + ' -> ошибка:', err.message);
    });
