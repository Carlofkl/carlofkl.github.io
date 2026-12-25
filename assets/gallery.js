const localPhotography = [
  "photography/Beijing, China/23088BB1-7470-4D1E-A384-917B4D339316_1_102_o.jpeg",
  "photography/Beijing, China/2A3E5009-01F2-4A32-AEB0-EE086E03CDFA_1_105_c.jpeg",
  "photography/Beijing, China/8CEB1CE7-36AD-48FA-848F-0F4885C30E4F_1_102_o.jpeg",
  "photography/Beijing, China/9E1CB6CD-AD6B-420D-AC61-E9E669B02E5E_4_5005_c.jpeg",
  "photography/Beijing, China/E85C7943-2080-48D5-A098-3446D7EA1886_1_102_o.jpeg",
  "photography/Bergen, Norway/1EE61E77-EE2F-4110-8978-FD1201AFAA12_1_105_c.jpeg",
  "photography/Bergen, Norway/260F53D7-3151-4299-867A-22E8DF2385D4_1_105_c.jpeg",
  "photography/Bergen, Norway/62BCC107-5118-4183-AF9B-D163960379B0_1_102_o.jpeg",
  "photography/Bergen, Norway/A833CA2E-1B12-48C6-8302-D64C042E9B4F_1_105_c.jpeg",
  "photography/Bergen, Norway/F67817FB-BEA6-4F10-82B9-F52FB8DED2BB_1_102_o.jpeg",
  "photography/Hainan, China/779055E1-E3D9-4AB1-90FE-66997D54DC6A_1_105_c.jpeg",
  "photography/Hainan, China/VCG211586894263.jpg",
  "photography/Harbin, China/02.jpg",
  "photography/Harbin, China/04.jpg",
  "photography/Harbin, China/05.jpg",
  "photography/Harbin, China/06.jpg",
  "photography/Harbin, China/14.JPG",
  "photography/London, UK/07.jpg",
  "photography/London, UK/6920201A-C10F-44E6-ACE1-433BA301DA58_1_105_c.jpeg",
  "photography/London, UK/73936B7D-27F7-4DDB-B1E6-64770339F084_1_105_c.jpeg",
  "photography/London, UK/B3E77E00-8286-4644-8DB1-A1A8882C82CE_1_105_c.jpeg",
  "photography/London, UK/BEE20B9A-372E-4AB5-B7BB-3DF0A797DD09_1_105_c.jpeg",
  "photography/Mohe, China/26B3CBD7-6E58-4BBB-8634-643D1411D553_1_105_c.jpeg",
  "photography/Niagara Falls, Canada/1.png",
  "photography/Niagara Falls, Canada/10.jpg",
  "photography/Niagara Falls, Canada/13.jpg",
  "photography/Shenzhen, China/09.jpg",
  "photography/Sichuan, China/01.jpg",
  "photography/Sichuan, China/07.jpg",
  "photography/Sichuan, China/11.jpg",
  "photography/Sichuan, China/16.jpg",
  "photography/Sichuan, China/19A1E4E9-321A-4D13-BD3F-768A24A46115_4_5005_c.jpeg",
  "photography/Sichuan, China/34421271-2F41-418B-B3F9-8084008C56BE_4_5005_c.jpeg",
  "photography/Sichuan, China/VCG211488598575.jpg",
  "photography/Toronto, Canada/08.jpg",
  "photography/Toronto, Canada/15.jpg",
  "photography/Wuxi, China/12.jpg",
  "photography/Xinjiang, China/70E83895-5BB4-421A-ABBD-378F61F0F64A_4_5005_c.jpeg",
  "photography/Xinjiang, China/F8260EFA-2F7F-4681-8F4B-E21442A6DE25_4_5005_c.jpeg",
  "photography/Xinjiang, China/VCG211587083276.jpg"
];

const tabs = Array.from(document.querySelectorAll('.albums a'));
const gallery = document.querySelector('.gallery');
const emptyMessage = document.querySelector('.empty-message');
const photos = new Map();
const imageFile = /\.(jpe?g|png|webp|avif|gif)$/i;


function addPhoto(parts, file) {
  const album = parts[0];
  const name = parts.at(-1);
  if (parts.length < 2 || !imageFile.test(name) || parts.some(part => part.startsWith('.'))) return;
  const place = parts.length > 2 ? parts.at(-2) : '';
  const url = file ? URL.createObjectURL(file) : 'img/life/' + parts.map(encodeURIComponent).join('/');
  if (!photos.has(album)) photos.set(album, []);
  photos.get(album).push([url, name, place]);
}

const viewer = document.querySelector('#viewer');
const fullPhoto = viewer.querySelector('img');
const previous = viewer.querySelector('#previous');
const next = viewer.querySelector('#next');
let currentIndex = 0;

function showPhoto(index) {
  const count = gallery.children.length;
  currentIndex = (index + count) % count;
  const item = gallery.children[currentIndex];
  const photo = item.querySelector('img');
  const place = item.querySelector('span')?.textContent;
  fullPhoto.src = photo.src;
  fullPhoto.alt = photo.alt;
  viewer.querySelector('#position').textContent =
    (place ? place + ' · ' : '') + (currentIndex + 1) + ' / ' + count;
  previous.hidden = next.hidden = count < 2;
  if (!viewer.open) viewer.showModal();
}

for (const area of [gallery, viewer]) {
  area.addEventListener('contextmenu', event => event.preventDefault());
  area.addEventListener('dragstart', event => event.preventDefault());
}
previous.onclick = () => showPhoto(currentIndex - 1);
next.onclick = () => showPhoto(currentIndex + 1);
viewer.querySelector('#close').onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
};
let startX;
fullPhoto.ontouchstart = event => {
  startX = event.touches.length === 1 ? event.touches[0].clientX : null;
};
fullPhoto.ontouchend = event => {
  if (startX === null || event.touches.length) return;
  const distance = event.changedTouches[0].clientX - startX;
  if (Math.abs(distance) > 50) showPhoto(currentIndex + (distance < 0 ? 1 : -1));
  startX = null;
};

function layoutPhotos() {
  const style = getComputedStyle(gallery);
  const columns = Number(style.getPropertyValue('--columns'));
  const gap = parseFloat(style.columnGap);
  const width = gallery.clientWidth;
  if (!width) return;

  const items = Array.from(gallery.children);
  for (let start = 0; start < items.length;) {
    const remaining = items.length - start;
    // Vary row height without reshuffling when the window is resized.
    const fewer = columns >= 4 && Number(items[start].dataset.random) < 0.45;
    let count = Math.min(remaining, fewer ? columns - 1 : columns);
    if (remaining === count + 1 && count > 2) count--;
    const row = items.slice(start, start + count);
    const ratios = row.map(item => {
      const image = item.firstElementChild;
      return image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
    });
    const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
    const available = width - gap * (count - 1);
    const shortRow = count < columns - 1 || count === 1;
    const height = available / (shortRow ? Math.max(total, columns) : total);
    row.forEach((item, i) => {
      item.style.width = Math.floor(height * ratios[i] * 64) / 64 + 'px';
    });
    start += count;
  }
}

let frame;
function scheduleLayout() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(layoutPhotos);
}
new ResizeObserver(scheduleLayout).observe(gallery);

function selectAlbum() {
  if (viewer.open) viewer.close();
  const active = tabs.find(tab => tab.hash === location.hash) || tabs[0];
  for (const tab of tabs) {
    if (tab === active) tab.setAttribute('aria-current', 'true');
    else tab.removeAttribute('aria-current');
  }
  const album = active.hash.slice(1);
  const files = photos.get(album);
  emptyMessage.hidden = Boolean(files?.length);
  gallery.setAttribute('aria-label', active.textContent);
  const entries = Array.from(files || []);
  for (let i = entries.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }
  gallery.replaceChildren(...entries.map(([url, name, place], index) => {
    const button = document.createElement('button');
    button.dataset.random = Math.random();
    button.onclick = () => showPhoto(index);
    const image = new Image();
    image.onload = scheduleLayout;
    image.draggable = false;
    image.src = url;
    image.alt = name.replace(imageFile, '');
    button.append(image);
    if (place) {
      const caption = document.createElement('span');
      caption.textContent = place;
      button.append(caption);
    }
    return button;
  }));
  layoutPhotos();
}

async function loadAlbums() {
  if (location.protocol === 'file:') {
    for (const path of localPhotography) addPhoto(path.split('/'));
    const preview = document.querySelector('.preview');
    preview.hidden = false;
    preview.querySelector('input').addEventListener('change', event => {
      const selectedRoot = event.target.files[0]?.webkitRelativePath.split('/')[0];
      for (const [album, entries] of photos) {
        if (selectedRoot !== 'life' && selectedRoot !== album) continue;
        for (const [url] of entries) URL.revokeObjectURL(url);
      }
      if (selectedRoot === 'life') photos.clear();
      else photos.delete(selectedRoot);
      for (const file of event.target.files) {
        const parts = file.webkitRelativePath.split('/');
        const start = parts[0] === 'life' ? 1 : 0;
        addPhoto(parts.slice(start), file);
      }
      selectAlbum();
    });
  } else {
    const response = await fetch('img/life/photos.json', { cache: 'no-cache' });
    const paths = await response.json();
    for (const path of paths) {
      if (path.startsWith('/img/life/')) addPhoto(path.slice('/img/life/'.length).split('/'));
    }
  }
}

window.addEventListener('hashchange', selectAlbum);
loadAlbums().catch(error => {
  console.error(error);
  for (const path of localPhotography) addPhoto(path.split('/'));
}).finally(selectAlbum);
