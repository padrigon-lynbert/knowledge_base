document.addEventListener('DOMContentLoaded', async () => {

    const checkboxContainer = document.getElementById('checkbox');

    // fetch once just to get columns
    const response = await fetch('/kb/search/?term=');
    const data = await response.json();

    const columns = data.columns;

    // checkboxContainer.innerHTML = 'Filters';

    for (let i = 0; i < columns.length; i++) {
        if (i === 0) continue;

        const wrapper = document.createElement('div');

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = i < 7; //only first seven is checked by default
        input.value = columns[i] //this will name of the column tie it in the checkbox in UI

        const label = document.createElement('span');
        label.textContent = columns[i];

        wrapper.appendChild(input);
        wrapper.appendChild(label);

        checkboxContainer.appendChild(wrapper);

        if (i === 6){
            const title = document.createElement('h3');
            title.textContent = "Residential Non-Member";
            checkboxContainer.appendChild(title);
        } else if (i === 13) {
            const title = document.createElement('h3');
            title.textContent = "Residential Member";
            checkboxContainer.appendChild(title);
        } else if (i === 18) {
            const title = document.createElement('h3');
            title.textContent = "Commercial: Non-Member";
            checkboxContainer.appendChild(title);
        } else if (i === 22) {
            const title = document.createElement('h3');
            title.textContent = "Commercial: Member";
            checkboxContainer.appendChild(title);
        } 
    }

});