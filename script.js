const searchInput = document.getElementById('searchInput');
const itemList = document.getElementById('itemList');
const items = itemList.getElementsByTagName('li');

// Store original text
const originalTexts = Array.from(items).map(item => item.textContent);

searchInput.addEventListener('input', function () {
    const filter = searchInput.value.toLowerCase();

    for (let i = 0; i < items.length; i++) {
        const text = originalTexts[i];
        const lowerText = text.toLowerCase();

        if (lowerText.includes(filter)) {
            items[i].classList.remove('hidden');

            // Highlight matching text if filter is not empty
            if (filter !== '') {
                const startIndex = lowerText.indexOf(filter);
                const endIndex = startIndex + filter.length;

                const beforeMatch = text.substring(0, startIndex);
                const matchText = text.substring(startIndex, endIndex);
                const afterMatch = text.substring(endIndex);

                items[i].innerHTML = `${beforeMatch}<span class="highlight">${matchText}</span>${afterMatch}`;
            } else {
                items[i].innerHTML = text; // Reset back to original
            }
        } else {
            items[i].classList.add('hidden');
        }
    }
});
