function wishPage(){var items=wish.map(by).filter(Boolean);return '<h1 class="sec">Wishlist</h1>'+(items.length?grid(items):'<p>No items in your wishlist yet.</p>')}
