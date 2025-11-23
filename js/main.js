// 1. hiệu ứng banner
// lấy tất cả ảnh trong class banner
const banners = document.querySelectorAll('.banner img');
// biến đếm vị trí hiện tại
let index = 0;
// ẩn tất cả các ảnh trừ ảnh đầu tiên
banners.forEach((img, i) => {
    // nếu hiện tại ảnh có index là 0 thì hiển thị ảnh đầu tiên, còn ko thì ẩn đi ảnh đó
    img.style.display = i === 0 ? 'block' : 'none';
});

// hàm đổi ảnh
function changeBanner() {
    // Ẩn ảnh hiện tại
    banners[index].style.display = 'none';
    // tăng index đổi ảnh liên tục, khi đến ảnh cuối quay lại ảnh đầu
    index = (index + 1) % banners.length;
    // hiện ảnh mới
    banners[index].style.display = 'block';

}
// gọi hàm, đổi ảnh sau 5s
setInterval(changeBanner, 5000);

// 3. lắng nghe sự kiện thêm vào giỏ hàng
function initAddToCartButtons() {
    // 3. lắng nghe sự kiện thêm vào giỏ hàng
    let addProductCart = document.querySelectorAll('.addCart');
    let productNumber = document.querySelector('#quantity');
    // số lượng giỏ hàng hiện tại là 0 nếu lớn hơn 0 load lại trang sẽ lấy ra số lượng và hiển thị
    let quantity = parseInt(localStorage.getItem('cartCount')) || 0;
    // cập nhật số trong giỏ hàng khi load lại trang
    productNumber.textContent = quantity;
    // Tạo instance Bootstrap Toast
    const toastEl = document.querySelector('#cartToast');
    const toast = new bootstrap.Toast(toastEl, { delay: 2000 });
    // let quantity = 0;
    // gắn tất cả sự kiện click tăng số lượng sản phẩm cho từng nút của sản phẩm
    addProductCart.forEach(btn => {
        btn.addEventListener('click', () => {
            quantity++;
            // cập nhật số hiển thị             
            productNumber.textContent = quantity;
            // lưu vào local storage khi load lại trang vẫn còn lưu số lượng giỏ hàng
            localStorage.setItem('cartCount', quantity);

            // Hiển thị thông báo đã thêm vào giỏ hàng
            toast.show();
        })
    })
}


// 2. gọi api đổ dữ liệu product lên trang chủ
fetch("http://localhost:3000/products")
    .then(res => res.json())
    .then(data => {
        const allProducts = document.querySelector('#products');
        // tạo ra thẻ html để hiển thị dữ liệu bên trong, dùng map truy cập vào data của sản phẩm
        allProducts.innerHTML = data.map(p => `
            <div class = 'card'>
                <img src="${p.image}" alt="${p.name}">
                <h4>${p.name}</h4>
                <p class="price">${p.price.toLocaleString()}₫</p>
                <p class="info"><i class="fa-solid fa-truck-fast"></i> ${p.info}</p>
                <button class="addCart">Thêm Vào Giỏ Hàng</button>
            </div>
        `).join("");

        // sau khi render xong, gọi hàm gắn sự kiện thêm giỏ hàng
        initAddToCartButtons();

    })

    .catch(error => {
        console.log('Lỗi call API', error);
    })



// 4. gọi api iphone
fetch('http://localhost:3000/iphone')
    .then(res => res.json())
    .then(data => {
        const iphones = document.querySelector('.addIphone');
        iphones.innerHTML = data.map(i => `
            <div class = 'card'>
            <img src="${i.image}" alt="${i.name}">
                <h4>${i.name}</h4>
                <p class="price">${i.price.toLocaleString()}₫</p>
                 <p class="oldPrice">${i.old_price ? i.old_price.toLocaleString() + '₫' : ''}</p>
                <p class="salePrice">${i.sale || ''}</p>
                <p class="info"><i class="fa-solid fa-truck-fast"></i> ${i.info}</p>
                <button class="addCart">Thêm Vào Giỏ Hàng</button>
            </div>
        `).join("");

        // sau khi render xong, gọi hàm gắn sự kiện thêm giỏ hàng
        initAddToCartButtons();
    })
    .catch(error => {
        console.log('Lỗi call API', error);
    })

// 5. gọi api samsung
fetch('http://localhost:3000/samsung')
    .then(res => res.json())
    .then(data => {
        const samsungs = document.querySelector('.allSamSung');
        samsungs.innerHTML = data.map(s => `
                 <div class = 'card'>
            <img src="${s.image}" alt="${s.name}">
                <h4>${s.name}</h4>
                <p class="price">${s.price.toLocaleString()}₫</p>
                 <p class="oldPrice">${s.old_price ? s.old_price.toLocaleString() + '₫' : ''}</p>
                <p class="salePrice">${s.sale || ''}</p>
                <p class="info"><i class="fa-solid fa-truck-fast"></i> ${s.info}</p>
                <button class="addCart">Thêm Vào Giỏ Hàng</button>
            </div>
            `).join("");
        // sau khi render xong, gọi hàm gắn sự kiện thêm giỏ hàng
        initAddToCartButtons();
    })

    .catch(error => {
        console.log('Lỗi gọi Api', error);
    })

// 6. tìm kiếm sản phẩm mảng chung
let allProducts = [];

async function loadData() {
    const res = await fetch('http://localhost:3000/products');
    const data1 = await res.json();

    const res1 = await fetch('http://localhost:3000/iphone');
    const data2 = await res1.json();

    const res2 = await fetch('http://localhost:3000/samsung');
    const data3 = await res2.json();

    // nối mảng
    allProducts = [...data1, ...data2, ...data3];

    renderProducts(allProducts);
}

loadData();


// tìm kiếm sản phẩm
document.querySelector('#mySearch').addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase().trim();
    // lọc sản phẩm theo keyword
    const showProducts = allProducts.filter(item =>
        // tìm kiếm name của sản phẩm khi gọi api ko phân biệt chữ hoa chữ thường
        item.name.toLowerCase().includes(keyword)
    )
    //    thêm nội dung tìm kiếm
    const status = document.querySelector('#searchStatus');
    // nếu chưa nhập gì vào thanh tìm kiếm thì chưa hiển thị gì
    if (keyword.length === 0) {
        status.textContent = '';
    }
    // nếu keyword tên sản phẩm lớn hơn ko thì thông báo hợp lệ
    else if (showProducts.length > 0) {
        status.textContent = 'Sản phầm tìm kiếm: ';
        status.style.color = 'red';
        status.style.fontWeight = 'bold';
    }
    // nếu ko tìm thấy sản phẩm
    else {
        status.textContent = 'Không tìm thấy sản phẩm';
        status.style.fontWeight = 'bold';
    }

    renderProducts(showProducts);
});


// render sản phẩm
function renderProducts(list) {
    const container = document.querySelector('#products');
    container.innerHTML = '';

    list.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="${p.name}">
                <h4>${p.name}</h4>
                <p>${p.price.toLocaleString()}đ</p>
                <span>${p.info}</span>
            </div>
        `;
    });
}

// 6. tìm kiếm sản phẩm  -> call API , filter
// mảng chung
// let addProduct = [];
// async function loadData() {
//     // gọi api của các products
//     const res = await fetch('http://localhost:3000/products');
//     // chuyển kiểu json thành object
//     const data1 = await res.json();

//     // gọi api của các iphone
//     const res1 = await fetch('http://localhost:3000/iphone');
//     //  chuyển kiểu json thành object
//     const data2 = await res1.json();

//     // gọi api của các samsung
//     const res2 = await fetch('http://localhost:3000/samsung');
//     //  chuyển kiểu json thành object
//     const data3 = await res2.json();

//     // nối mảng gọp các mảng lại với nhau
//     allProducts = [...data1, ...data2, ...data3];

//     // render dữ liệu gọi được
//     renderProducts(allProducts);

// }
// // gọi hàm
// loadData();

// // tìm kiếm sản phẩm với filter
// document.querySelector('#mySearch').addEventListener('input', (e) => {
//     // tìm kiếm sản phẩm theo keyword nhập vào, chuyển chữ hoa thành chữ thường, xóa khoảng trắng 2 đầu
//     const keyword = e.target.value.toLowerCase().trim();

//     // tìm kiếm sản phẩm trong hàm allProducts
//     const showProducts = allProducts.filter(item =>
//         // tìm kiếm name sản phẩm bên trong hàm allProducts includes kiểm tra keyword nhập vào có sản phẩm hay ko
//         item.name.toLowerCase().includes(keyword)
//     );

//     renderProducts(showProducts);

// });

// // render dữ liệu ra giao diện
// function renderProducts(list) {
//     // id của products
//     const container = document.querySelector('#products');
//     container.innerHTML = '';

//     list.forEach(p => {
//         // tạo ra div để hiển thị sản phẩm tìm kiếm
//         container.innerHTML += `
//                 <div class="product-item">
//                     <img src="${p.image}"  alt="${p.name}>
//                     <h4>${p.name}</h4>
//                     <p>${p.price.toLocaleString()}đ</p>
//                     <span>${p.info}</span>
//                 </div>
//             `
//     })

// }
