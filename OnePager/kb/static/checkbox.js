document.addEventListener('DOMContentLoaded', async () => {

    const checkboxContainer = document.getElementById('checkbox');

    // fetch once just to get columns
    const response = await fetch('/kb/search/?term=');
    const data = await response.json();

    const columns = data.columns;

    // checkboxContainer.innerHTML = 'Filters';

    for (let i = 0; i < columns.length; i++) {

        const wrapper = document.createElement('div');

        const input = document.createElement('input');
        input.type = 'checkbox';

        const label = document.createElement('span');
        label.textContent = columns[i];

        wrapper.appendChild(input);
        wrapper.appendChild(label);

        checkboxContainer.appendChild(wrapper);
    }

});