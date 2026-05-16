axios.get('https://vk.com')
    .then(res => {
        document.getElementById('vk-result').textContent =
            'Статус: ' + res.status + '\nДлина ответа: ' + res.data.length + ' символов';
    })
    .catch(err => {
        document.getElementById('vk-result').textContent =
            'Ошибка: ' + (err.message || err);
    });

axios.get('https://json.geoiplookup.io/')
    .then(res => {
        document.getElementById('geo-result').textContent =
            JSON.stringify(res.data, null, 2);
    })
    .catch(err => {
        document.getElementById('geo-result').textContent =
            'Ошибка: ' + (err.message || err);
    });
