const search = document.getElementById('search');
const results = document.getElementById('results');

search.addEventListener('input', async () => {
    const term = search.value;

    const response = await fetch(`/kb/search/?term=${term}`);
    const data = await response.json();

    results.innerHTML = '';


    data.results.forEach( item => {
        const li = document.createElement('li');
        li.textContent = item;
        li.classList.add('result-item');

        li.addEventListener('click', async () => {

            // prevent duplicate expansion
            if (li.querySelector('.detail-box')) {
                li.querySelector('.detail-box').remove();
                return;
            }

            const response = await fetch(
                `/kb/detail/?name=${encodeURIComponent(item)}`
            );

            const data = await response.json();
            const company = data.data?.[0];
            if (!company) return;

            const detailBox = document.createElement('div');
            detailBox.classList.add('detail-box');

            for (const key in company) {
                const value = company[key] === null ? 'N/A' : company[key];

                const row = document.createElement('div');
                row.textContent = `${key}: ${value}`;
                detailBox.appendChild(row);
            }

            li.appendChild(detailBox);
        });

        results.appendChild(li);

    });


});