let hadithDiv = document.getElementById('hadith')
let loadMoreBtn = document.getElementById('loadMore')
let currentPage = 1;

const apiKey = '$2y$10$cg5iTHVccFzzTRL80tc9IuNfJQZ6PXiXCRHEoxLDsgz4uLjvS6MK6';

function loadHadiths(page) {
    const apiUrl = `https://hadithapi.com/api/hadiths?apiKey=${apiKey}&page=${page}`;
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            console.log(data.hadiths.data[0].hadithArabic)
            data.hadiths.data.forEach(Alhadith => {
                hadithDiv.innerHTML += `
                    <div class="hadith-item fs-4 lh-lg" style="padding: 20px; margin-bottom: 10px; border-radius: 5px;">
                        <p class="hadith-text">${Alhadith.hadithArabic}</p>
                    </div>
                `;
            });
            if (!data.hadiths.next_page_url){
                loadMoreBtn.style.display = 'none';
            }
            
        })
        .catch(error => {
            console.log(error);
        });
}
loadHadiths(currentPage);

loadMoreBtn.addEventListener('click',() => {
    currentPage++;
    loadHadiths(currentPage);
})