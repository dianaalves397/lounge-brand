/**
 * printful/printful-modules.js
 *
 * Funções de referência para a Printful API v1 + v2.
 * Podem ser coladas em nós "Code" do n8n ou usadas num script Node standalone.
 *
 * IMPORTANTE sobre versões:
 * - V2 (/v2/...) → melhor para LER o catálogo (produtos, variantes, preços,
 *   capacidades). É o que usamos para VALIDAR.
 * - V1 (/store/products) → necessário para CRIAR produtos na loja (sync
 *   products / drafts). A gestão de produtos ainda não existe na v2.
 *
 * O token nunca é hardcoded — vem de process.env.PRINTFUL_API_TOKEN.
 */

const BASE_V1 = "https://api.printful.com";
const BASE_V2 = "https://api.printful.com/v2";

function authHeaders() {
  return {
    Authorization: `Bearer ${process.env.PRINTFUL_API_TOKEN}`,
    "Content-Type": "application/json",
  };
}

async function pfFetch(url, init = {}) {
  const res = await fetch(url, { ...init, headers: { ...authHeaders(), ...(init.headers || {}) } });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message || data?.detail || data?.title || `Printful ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

/* ---------- PESQUISAR PRODUTOS (validação) ---------- */

// Lista produtos do catálogo, com filtros opcionais (técnica, categoria, cor…).
async function searchProducts({ techniques, categoryIds, colors, limit = 20, offset = 0 } = {}) {
  const params = new URLSearchParams();
  if (techniques) params.set("techniques", [].concat(techniques).join(","));
  if (categoryIds) params.set("category_ids", [].concat(categoryIds).join(","));
  if (colors) params.set("colors", [].concat(colors).join(","));
  params.set("limit", String(limit));
  params.set("offset", String(offset));
  return pfFetch(`${BASE_V2}/catalog-products?${params.toString()}`);
}

// Detalhe completo de um produto: techniques, placements, layers, options.
async function getProduct(productId) {
  return pfFetch(`${BASE_V2}/catalog-products/${productId}`);
}

/* ---------- OBTER VARIANTES ---------- */

// Todas as variantes (cor + tamanho + variant_id + placement_dimensions).
async function getVariants(productId) {
  return pfFetch(`${BASE_V2}/catalog-products/${productId}/catalog-variants`);
}

/* ---------- VERIFICAR CAPACIDADES (usado na validação) ---------- */

// Devolve um resumo do que o produto suporta, para validar contra a spec.
async function getCapabilities(productId) {
  const { data: product } = await getProduct(productId);
  return {
    id: product.id,
    name: product.name,
    techniques: (product.techniques || []).map((t) => t.key),
    placements: (product.placements || []).map((p) => p.placement),
    conflicting: (product.placements || []).flatMap((p) => p.conflicting_placements || []),
    colors: (product.colors || []).map((c) => c.name),
    sizes: product.sizes || [],
  };
}

/* ---------- PREÇOS ---------- */

async function getVariantPrice(variantId, currency = "EUR") {
  return pfFetch(`${BASE_V2}/catalog-variants/${variantId}/prices?currency=${currency}`);
}

/* ---------- ENVIAR FICHEIROS ---------- */

// Regista um ficheiro (por URL público, ex. Cloudinary) na file library.
async function addFile(url, options = {}) {
  return pfFetch(`${BASE_V2}/files`, {
    method: "POST",
    body: JSON.stringify({ url, ...options }),
  });
}

/* ---------- CRIAR PRODUTO (DRAFT na loja) ---------- */

// Cria um sync product na loja Printful. Fica como rascunho para reveres,
// ajustares o preço e publicares manualmente na Printful.
async function createDraftProduct({ name, variantId, retailPrice, fileUrl, placement = "default" }) {
  const body = {
    sync_product: { name },
    sync_variants: [
      {
        variant_id: variantId,
        retail_price: String(retailPrice ?? ""),
        files: [{ type: placement, url: fileUrl }],
      },
    ],
  };
  return pfFetch(`${BASE_V1}/store/products`, {
    method: "POST",
    headers: { "X-PF-Store-Id": process.env.PRINTFUL_STORE_ID },
    body: JSON.stringify(body),
  });
}

/* ---------- SINCRONIZAR / ATUALIZAR ---------- */

async function getStoreProduct(syncProductId) {
  return pfFetch(`${BASE_V1}/store/products/${syncProductId}`, {
    headers: { "X-PF-Store-Id": process.env.PRINTFUL_STORE_ID },
  });
}

async function updateRetailPrice(syncVariantId, retailPrice) {
  return pfFetch(`${BASE_V1}/store/variants/${syncVariantId}`, {
    method: "PUT",
    headers: { "X-PF-Store-Id": process.env.PRINTFUL_STORE_ID },
    body: JSON.stringify({ retail_price: String(retailPrice) }),
  });
}

/* ---------- WEBHOOKS (eventos) ---------- */

async function setupWebhook(callbackUrl, events = ["package_shipped", "product_updated"]) {
  return pfFetch(`${BASE_V1}/webhooks`, {
    method: "POST",
    headers: { "X-PF-Store-Id": process.env.PRINTFUL_STORE_ID },
    body: JSON.stringify({ url: callbackUrl, types: events }),
  });
}

module.exports = {
  searchProducts,
  getProduct,
  getVariants,
  getCapabilities,
  getVariantPrice,
  addFile,
  createDraftProduct,
  getStoreProduct,
  updateRetailPrice,
  setupWebhook,
};
