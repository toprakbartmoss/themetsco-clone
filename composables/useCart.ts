import type { Product, ProductSummary, Size } from '~/types'

/** Sepete ekleme akışı: store'a ekle → toast → mini sepeti aç */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  function add(product: Product | ProductSummary, size: Size, quantity = 1, color?: string) {
    const colorName = color ?? product.colors[0]?.name ?? 'Siyah'
    cart.addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.src ?? '',
      size,
      color: colorName,
      price: product.price,
      oldPrice: product.oldPrice,
      quantity,
    })
    toast.success('Ürün sepetinize eklendi.')
    ui.openDrawer('mini-cart')
  }

  return { cart, add }
}
