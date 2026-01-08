loadProducts$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadProducts),
    switchMap(() =>
      this.productService.getProducts().pipe(
        map(products => loadProductsSuccess({ products }))
      )
    )
  )
);