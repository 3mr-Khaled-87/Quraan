

const apiUrl = `https://raw.githubusercontent.com/nawafalqari/azkar-api/56df51279ab6eb86dc2f6202c7de26c8948331c1/azkar.json`;

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('azkar-nav');
    const content = document.getElementById('azkar-content');

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {

            console.log(data); // عرض البيانات في وحدة التحكم لتسهيل التصحيح
            // استخراج العناوين (المفاتيح)
            const categories = Object.keys(data);
            // بناء قائمة التنقل
            nav.innerHTML = categories.map((cat, i) => `<button class="btn btn-outline-primary m-1" data-cat="${cat}">${cat}</button>`).join('');

            // عرض أول قسم افتراضيًا
            showCategory(categories[0]);

            // حدث عند الضغط على زر
            nav.addEventListener('click', (e) => {
                if (e.target.dataset.cat) {
                    showCategory(e.target.dataset.cat);
                }
            });

            function showCategory(category) {
                const azkarArr = data[category];
                let html = `<h2 class="mb-4">${category}</h2>`;
                azkarArr.forEach(item => {
                    // بعض العناصر قد تكون مصفوفة أو كائن
                    if (Array.isArray(item)) {
                        item.forEach(zkr => {
                            html += renderZikr(zkr);
                        });
                    } else {
                        html += renderZikr(item);
                    }
                });
                content.innerHTML = html;
            }

            function renderZikr(zkr) {
                if (!zkr || !zkr.content) return '';
                // تنظيف النص من الرموز غير المرغوبة
                let cleanContent = zkr.content
                    .replace(/\\n|\n|\/n|<br\s*\/?\s*>/g, ' ')
                    .replace(/["'،,:؛\[\]{}()<>]/g, '')
                    .replace(/\s{2,}/g, ' ')
                    .trim();

                // إذا كان المرجع يحتوي على اسم السورة ورقم الآية، أضفهم بين قوسين في نهاية الذكر
                let ref = '';
                if (zkr.reference && /\[.*\d+.*\]/.test(zkr.reference)) {
                    // استخراج اسم السورة ورقم الآية فقط
                    const match = zkr.reference.match(/\[([^\]]+)\]/);
                    if (match) {
                        ref = ` <span class="azkar-ayah-ref">(${match[1].replace(/\\n|\n|\/n/g, '').trim()})</span>`;
                    }
                }

                return `
                    <div class="card mb-3">
                        <div class="card-body">
                            <div class="fs-4 lh-lg">${cleanContent}${ref}</div>
                            ${zkr.count && zkr.count !== 'stop' ? `<div class="badge bg-info text-dark mt-2">عدد التكرار: ${zkr.count}</div>` : ''}
                            ${zkr.description ? `<div class="text-muted mt-2">${zkr.description}</div>` : ''}
                            ${zkr.reference && !ref ? `<div class="text-secondary mt-2">${zkr.reference}</div>` : ''}
                        </div>
                    </div>
                `;
            }
        })
        .catch(error => {
            content.innerHTML = '<div class="alert alert-danger">حدث خطأ أثناء تحميل الأذكار.</div>';
            console.log(error);
        });
});