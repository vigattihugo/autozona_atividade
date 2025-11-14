document.addEventListener("DOMContentLoaded", async () => {
    const categoriesContainer = document.getElementById("categories");
    const gridContainer = document.getElementById("grid");
    const cartItemsContainer = document.getElementById("cartItems");
    const totalElement = document.getElementById("total");
    const searchInput = document.getElementById("search");
  
    let data = await window.api.getProducts();
    let currentCategory = null;
    let cart = [];
  
    // ====== Renderizar Categorias ======
    function renderCategories() {
      categoriesContainer.innerHTML = "";
      data.categorias.forEach((cat) => {
        const btn = document.createElement("button");
        btn.textContent = cat.nome;
        btn.onclick = () => {
          currentCategory = cat;
          renderProducts(cat.produtos);
          setActiveButton(btn);
        };
        categoriesContainer.appendChild(btn);
      });
    }
  
    function setActiveButton(activeBtn) {
      document.querySelectorAll(".categories button").forEach((btn) => {
        btn.classList.remove("active");
      });
      activeBtn.classList.add("active");
    }
  
    // ====== Renderizar Produtos ======
    function renderProducts(products) {
      gridContainer.innerHTML = "";
      products.forEach((p) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${p.imagem}" alt="${p.nome}">
          <div class="info">
            <div class="title">${p.nome}</div>
            <div class="desc">${p.descricao}</div>
            <div class="price">R$ ${p.preco.toFixed(2)}</div>
            <button>Adicionar</button>
          </div>
        `;
        card.querySelector("button").onclick = () => addToCart(p);
        gridContainer.appendChild(card);
      });
    }
  
    // ====== Buscar Produtos ======
    searchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      if (!term) {
        if (currentCategory) renderProducts(currentCategory.produtos);
        return;
      }
      const filtered = data.categorias
        .flatMap((c) => c.produtos)
        .filter((p) => p.nome.toLowerCase().includes(term));
      renderProducts(filtered);
    });
  
    // ====== Carrinho ======
    function addToCart(produto) {
      const item = cart.find((i) => i.id === produto.id);
      if (item) {
        item.qtd++;
      } else {
        cart.push({ ...produto, qtd: 1 });
      }
      renderCart();
    }
  
    function renderCart() {
      cartItemsContainer.innerHTML = "";
      let total = 0;
  
      cart.forEach((item) => {
        const subtotal = item.preco * item.qtd;
        total += subtotal;
  
        const el = document.createElement("div");
        el.className = "cart-item";
        el.innerHTML = `
          <div>
            <div class="name">${item.nome}</div>
            <div class="qtd">
              <button class="menos">-</button>
              <span>${item.qtd}</span>
              <button class="mais">+</button>
            </div>
          </div>
          <div class="subtotal">R$ ${subtotal.toFixed(2)}</div>
        `;
  
        el.querySelector(".menos").onclick = () => updateQtd(item, -1);
        el.querySelector(".mais").onclick = () => updateQtd(item, +1);
        cartItemsContainer.appendChild(el);
      });
  
      totalElement.textContent = `R$ ${total.toFixed(2)}`;
    }
  
    function updateQtd(item, delta) {
      item.qtd += delta;
      if (item.qtd <= 0) cart = cart.filter((i) => i.id !== item.id);
      renderCart();
    }
  
    // ====== Inicializar ======
    renderCategories();
    if (data.categorias.length > 0) {
      currentCategory = data.categorias[0];
      renderProducts(currentCategory.produtos);
    }
  });
  
