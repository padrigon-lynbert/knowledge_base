const search = document.getElementById('search');
const results = document.getElementById('results');

let selectedCompany = null;
let selectedDetailBox = null;

function renderDetails() {

    if (!selectedCompany || !selectedDetailBox) return;

    selectedDetailBox.innerHTML = '';

    for (const key in selectedCompany) {
        if (key === 'Compay') continue; //dont output company

        const checkboxes = document.querySelectorAll('#checkbox input');
        console.log(checkboxes.length);

        let show = false;
        for (let i = 0; i < checkboxes.length; i++) {
            if (checkboxes[i].checked && checkboxes[i].value === key) {
                show = true;
                break;
            }
        }

        if (!show) continue;

        const value = selectedCompany[key] === null ? 'N/A' : selectedCompany[key];

        const row = document.createElement('div');
        row.textContent = `${key}: ${value}`;
        row.classList.add('detail-row')
        selectedDetailBox.appendChild(row);
    }
}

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

            selectedCompany = company;
            selectedDetailBox = detailBox;

            li.appendChild(detailBox);
            renderDetails();

        });
        results.appendChild(li);
    });
});

document.getElementById('checkbox').addEventListener('change', (e) => {
    if (e.target.tagName === 'INPUT') {
        renderDetails();
    }
});
